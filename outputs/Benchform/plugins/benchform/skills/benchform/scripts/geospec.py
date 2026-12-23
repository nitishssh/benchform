"""Cross-domain rig.json manifest, exact B-Rep GeoSpec checks, and plate slicing telemetry."""

from __future__ import annotations

import copy
import json
import math
import shutil
import subprocess
import tempfile
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path
from typing import Any

import cadquery as cq
import numpy as np
import trimesh as tm
from OCP.BRepAlgoAPI import BRepAlgoAPI_Common
from OCP.BRepExtrema import BRepExtrema_DistShapeShape
from OCP.gp import gp_Dir, gp_Lin, gp_Pnt
from OCP.IntCurvesFace import IntCurvesFace_ShapeIntersector

MESH_TOLERANCE_MM = 0.04  # linear deflection used by studio.evaluate
LIMIT_EPS_MM = 1e-3  # a dimension exactly at its limit passes
CONTACT_MM = 1e-4  # parts this close are touching, not separated by a gap
WALL_SAMPLES = 6000
WALL_OPPOSED_COS = 0.9

PRINTER_PROFILES: dict[str, dict[str, Any]] = {
    "bambu_a1": {"id": "bambu_a1", "name": "Bambu Lab A1 / P1S / X1C", "bed": [256, 256, 256]},
    "bambu_a1_mini": {"id": "bambu_a1_mini", "name": "Bambu Lab A1 mini", "bed": [180, 180, 180]},
    "prusa_mk4": {"id": "prusa_mk4", "name": "Prusa MK4S", "bed": [250, 210, 220]},
    "voron_350": {"id": "voron_350", "name": "Voron 2.4 350", "bed": [350, 350, 350]},
}

MATERIALS: dict[str, dict[str, Any]] = {
    "pla": {"id": "pla", "name": "PLA", "density": 1.24, "temp": "210C/60C", "speed": 1.0},
    "petg": {"id": "petg", "name": "PETG", "density": 1.27, "temp": "245C/75C", "speed": 0.82},
    "abs": {"id": "abs", "name": "ABS", "density": 1.04, "temp": "260C/100C", "speed": 0.88},
    "tpu": {"id": "tpu", "name": "TPU", "density": 1.21, "temp": "225C/45C", "speed": 0.55},
}

DEFAULT_RIG: dict[str, Any] = {
    "schemaVersion": "1.0",
    "name": None,
    "cad": {
        "entry": None,
        "units": "mm",
        "upAxis": "Z",
        "frontAxis": "-Y",
    },
    "print": {
        "printer": "bambu_a1",
        "material": "pla",
        "layerHeightMm": 0.2,
        "infillPct": 20,
        "overhangAngleDeg": 45.0,
    },
    "geospec": {
        "checkInterference": True,
        "minClearanceMm": 0.15,
        "minWallMm": 0.8,
        "maxOverhangPct": 35.0,
        "ignorePairs": [],
        "maxBoundsMm": [256.0, 256.0, 256.0],
    },
    "pcb": {
        "entry": None,
        "boardOutlineMm": None,
        "thicknessMm": 1.6,
        "mountingHolesMm": [],
        "keepOutsMm": [],
    },
    "bindings": [],
}


def _deep_merge(base: dict[str, Any], override: dict[str, Any]) -> dict[str, Any]:
    out = copy.deepcopy(base)
    for k, v in override.items():
        if isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k] = _deep_merge(out[k], v)
        else:
            out[k] = copy.deepcopy(v)
    return out


def load_rig(project_dir: Path) -> dict[str, Any]:
    """Load rig.json from project_dir if present, merged with defaults."""
    root = project_dir.resolve()
    rig_path = root / "rig.json"
    if not rig_path.is_file():
        rig = copy.deepcopy(DEFAULT_RIG)
        rig["_hasRigFile"] = False
        rig["_rigPath"] = str(rig_path)
        return rig
    try:
        raw = json.loads(rig_path.read_text(encoding="utf8"))
    except json.JSONDecodeError as exc:
        raise ValueError(f"Invalid JSON in {rig_path}: {exc}") from exc
    if not isinstance(raw, dict):
        raise ValueError(f"{rig_path} must be a JSON object.")
    rig = _deep_merge(DEFAULT_RIG, raw)
    rig["_hasRigFile"] = True
    rig["_rigPath"] = str(rig_path)
    return rig


def resolve_model_path(project_dir: Path, rig: dict[str, Any] | None = None) -> Path:
    """Resolve the CadQuery model.py entry from rig.json, model.py, or cad/model.py."""
    root = project_dir.resolve()
    rig_data = rig if rig is not None else load_rig(root)
    declared = (rig_data.get("cad") or {}).get("entry")
    if declared:
        candidate = (root / declared).resolve()
        try:
            candidate.relative_to(root)
        except ValueError as exc:
            raise ValueError(f"rig.json cad.entry must stay inside project directory: {declared!r}") from exc
        return candidate
    if (root / "model.py").is_file():
        return root / "model.py"
    if (root / "cad" / "model.py").is_file():
        return root / "cad" / "model.py"
    return root / "model.py"


def _aabb_gap(b1: Any, b2: Any) -> float:
    """Return Chebyshev separation between two 3D bounding boxes (<=0 if overlapping)."""
    gaps = [
        max(float(b1[0][ax] - b2[1][ax]), float(b2[0][ax] - b1[1][ax]))
        for ax in range(3)
    ]
    return max(gaps)


def _common_volume(a: Any, b: Any) -> float:
    """Return the exact shared volume of two shapes, raising if the kernel cannot compute it."""
    op = BRepAlgoAPI_Common(a.wrapped, b.wrapped)
    if not op.IsDone():
        raise RuntimeError("OCCT could not intersect the shapes")
    return float(cq.Shape.cast(op.Shape()).Volume())


def _exact_distance(a: Any, b: Any) -> float:
    """Return the exact minimum distance between two shapes, raising if the kernel cannot compute it."""
    ext = BRepExtrema_DistShapeShape(a.wrapped, b.wrapped)
    if not ext.IsDone():
        raise RuntimeError("OCCT could not measure the distance between the shapes")
    return float(ext.Value())


def _thin_wall_candidates(mesh: tm.Trimesh, reach: float) -> list[tuple[float, Any, Any]]:
    """Cast inward rays from the mesh surface; return (thickness, point, direction) for opposed walls within reach.

    Every triangle is sampled at its centroid and large triangles get extra evenly spread points.
    Only exits facing roughly away from the entry count, so sharp corners and chamfers are not walls.
    """
    tris = np.asarray(mesh.triangles)
    normals = np.asarray(mesh.face_normals)
    areas = np.asarray(mesh.area_faces)
    extra = np.floor(areas / (areas.sum() / WALL_SAMPLES)).astype(int)
    owner = np.concatenate([np.arange(len(tris)), np.repeat(np.arange(len(tris)), extra)])
    k = np.arange(1, int(extra.sum()) + 1)
    u, v = (k * 0.7548776662466927) % 1.0, (k * 0.5698402909980532) % 1.0
    flip = u + v > 1.0
    u, v = np.where(flip, 1.0 - u, u), np.where(flip, 1.0 - v, v)
    u = np.concatenate([np.full(len(tris), 1 / 3), u])
    v = np.concatenate([np.full(len(tris), 1 / 3), v])

    v0, e1, e2 = tris[:, 0], tris[:, 1] - tris[:, 0], tris[:, 2] - tris[:, 0]
    points = v0[owner] + u[:, None] * e1[owner] + v[:, None] * e2[owner]
    dirs = -normals[owner]
    ends = points + dirs * reach
    seg_lo, seg_hi = np.minimum(points, ends) - 1e-6, np.maximum(points, ends) + 1e-6
    tri_lo, tri_hi = tris.min(axis=1), tris.max(axis=1)

    found: list[tuple[float, Any, Any]] = []
    for start in range(0, len(points), 512):
        stop = start + 512
        near = np.ones((len(points[start:stop]), len(tris)), dtype=bool)
        for ax in range(3):
            near &= seg_lo[start:stop, ax, None] <= tri_hi[None, :, ax]
            near &= seg_hi[start:stop, ax, None] >= tri_lo[None, :, ax]
        ray, tri = np.nonzero(near)
        ray += start
        facing = np.einsum("ij,ij->i", dirs[ray], normals[tri])
        keep = facing > 1e-6  # the ray can only leave the solid through an outward-facing triangle
        ray, tri, facing = ray[keep], tri[keep], facing[keep]
        # Moller-Trumbore intersection on the surviving ray/triangle pairs
        d = dirs[ray]
        h = np.cross(d, e2[tri])
        det = np.einsum("ij,ij->i", e1[tri], h)
        ok = np.abs(det) > 1e-14
        ray, tri, facing, d, h, det = ray[ok], tri[ok], facing[ok], d[ok], h[ok], det[ok]
        s = points[ray] - v0[tri]
        q = np.cross(s, e1[tri])
        bu = np.einsum("ij,ij->i", s, h) / det
        bv = np.einsum("ij,ij->i", d, q) / det
        dist = np.einsum("ij,ij->i", e2[tri], q) / det
        hit = (bu >= -1e-9) & (bv >= -1e-9) & (bu + bv <= 1 + 1e-9) & (dist > 1e-6) & (dist <= reach)
        ray, facing, dist = ray[hit], facing[hit], dist[hit]
        order = np.lexsort((dist, ray))
        _, first = np.unique(ray[order], return_index=True)
        for idx in order[first]:
            if facing[idx] >= WALL_OPPOSED_COS:
                found.append((float(dist[idx]), points[ray[idx]], dirs[ray[idx]]))
    found.sort(key=lambda item: item[0])
    return found


def find_thin_wall(shape: Any, mesh: tm.Trimesh, min_wall_mm: float) -> tuple[float, list[float]] | None:
    """Return (thickness, location) of the thinnest wall below min_wall_mm, or None if no sample is below it.

    Candidates come from the mesh and are re-measured on the B-Rep, so tessellation error on
    curved walls cannot fail a wall that is exactly at the limit.
    """
    if min_wall_mm <= 0:
        return None
    slack = 2.0 * MESH_TOLERANCE_MM
    candidates = _thin_wall_candidates(mesh, min_wall_mm + slack)
    if not candidates:
        return None
    caster = IntCurvesFace_ShapeIntersector()
    caster.Load(shape.wrapped, 1e-6)
    best: tuple[float, list[float]] | None = None
    for approx, point, direction in candidates:
        if best is not None and approx > best[0] + slack:
            break
        line = gp_Lin(gp_Pnt(*map(float, point)), gp_Dir(*map(float, direction)))
        caster.Perform(line, -slack, min_wall_mm + 2.0 * slack)
        hits = sorted(caster.WParameter(i) for i in range(1, caster.NbPnt() + 1)) if caster.IsDone() else []
        entry = min(hits, key=abs, default=None)
        leaving = [w for w in hits if entry is not None and w > entry + 1e-4]
        if hits and not leaving:
            continue  # the exact solid extends past the limit here; the mesh hit was a sliver
        # If the exact ray missed entirely, keep the mesh value padded by its worst-case error.
        thickness = leaving[0] - entry if leaving else approx + slack
        if thickness < min_wall_mm - LIMIT_EPS_MM and (best is None or thickness < best[0]):
            best = (thickness, [round(float(c), 3) for c in point])
    return best


def analyze_printability(
    part: dict[str, Any],
    shape: Any,
    mesh: tm.Trimesh,
    overhang_angle_deg: float = 45.0,
    min_wall_mm: float = 0.8,
    max_overhang_pct: float = 35.0,
) -> dict[str, Any]:
    """Compute overhang area percentage, mean thickness, and the thinnest wall below the limit."""
    normals = mesh.face_normals
    areas = mesh.area_faces
    centroids_z = mesh.triangles_center[:, 2]
    min_z = float(mesh.bounds[0][2])
    total_area = float(areas.sum()) or 1.0

    # A downward face steeper than overhang_angle_deg from vertical has normal_z < -sin(angle)
    # (e.g. horizontal roof has normal_z = -1.0; 45 deg overhang has normal_z = -0.7071).
    z_thresh = -math.sin(math.radians(overhang_angle_deg))
    not_bed = centroids_z > (min_z + 0.2)
    overhang_mask = not_bed & (normals[:, 2] < z_thresh)
    overhang_area = float(areas[overhang_mask].sum())
    overhang_pct = round(100.0 * overhang_area / total_area, 2)

    vol = float(part["volume"])
    extents = [float(v) for v in mesh.extents]
    mean_wall = round(2.0 * vol / total_area, 2) if total_area > 0 else 0.0

    warnings: list[str] = []
    if overhang_pct > max_overhang_pct:
        warnings.append(
            f"Overhang area is {overhang_pct}% (>{max_overhang_pct}% threshold at {overhang_angle_deg:.0f} deg); supports recommended."
        )
    thin: tuple[float, list[float]] | None = None
    wall_error: str | None = None
    try:
        thin = find_thin_wall(shape, mesh, min_wall_mm)
    except Exception as exc:
        wall_error = f"{type(exc).__name__}: {exc}"
        warnings.append(f"Wall thickness could not be checked ({wall_error}).")
    if thin:
        warnings.append(f"Wall is {thin[0]:.3f} mm near {thin[1]}, below the {min_wall_mm} mm minimum.")

    return {
        "id": part["id"],
        "name": part["name"],
        "extentsMm": [round(v, 2) for v in extents],
        "volumeMm3": round(vol, 2),
        "surfaceAreaMm2": round(total_area, 2),
        "meanThicknessMm": mean_wall,
        "wallOk": thin is None and wall_error is None,
        "thinnestWallMm": round(thin[0], 3) if thin else None,
        "thinnestWallAt": thin[1] if thin else None,
        "wallError": wall_error,
        "overhangAreaMm2": round(overhang_area, 2),
        "overhangPct": overhang_pct,
        "needsSupports": overhang_pct > max_overhang_pct,
        "warnings": warnings,
    }


def run_geospec(
    scene: dict[str, Any],
    shapes: dict[str, Any],
    meshes: dict[str, tm.Trimesh],
    rig: dict[str, Any] | None = None,
    bed: tuple[float, float, float] | None = None,
) -> dict[str, Any]:
    """Run deterministic B-Rep interference, clearance, PCB keep-out, and DFM checks.

    ``passed`` is False when any limit is broken or any check could not be completed.
    Touching parts are reported as "contact" and allowed; overhangs are advisory.
    """
    rig_data = rig or DEFAULT_RIG
    gs = rig_data.get("geospec") or DEFAULT_RIG["geospec"]
    pr = rig_data.get("print") or DEFAULT_RIG["print"]
    pcb = rig_data.get("pcb") or DEFAULT_RIG["pcb"]

    printer_id = pr.get("printer") or "bambu_a1"
    profile = PRINTER_PROFILES.get(printer_id, PRINTER_PROFILES["bambu_a1"])
    bed_dims = tuple(float(v) for v in (bed or profile["bed"]))

    ignore_pairs = {
        tuple(sorted((str(a), str(b))))
        for pair in (gs.get("ignorePairs") or [])
        if isinstance(pair, (list, tuple)) and len(pair) == 2
        for a, b in [pair]
    }
    min_clearance = float(gs.get("minClearanceMm", 0.15))
    min_wall = float(gs.get("minWallMm", 0.8))
    overhang_angle = float(pr.get("overhangAngleDeg", 45.0))
    max_overhang_pct = float(gs.get("maxOverhangPct", 35.0))

    parts = scene["parts"]
    interferences: list[dict[str, Any]] = []
    clearances: list[dict[str, Any]] = []
    errors: list[dict[str, Any]] = []

    def record_error(check: str, subjects: list[str], exc: Exception | str) -> None:
        message = exc if isinstance(exc, str) else f"{type(exc).__name__}: {exc}"
        errors.append({"check": check, "subjects": subjects, "message": message})

    if gs.get("checkInterference", True):
        for i in range(len(parts)):
            for j in range(i + 1, len(parts)):
                id_a = parts[i]["id"]
                id_b = parts[j]["id"]
                pair_key = tuple(sorted((id_a, id_b)))
                if pair_key in ignore_pairs:
                    continue
                gap = _aabb_gap(meshes[id_a].bounds, meshes[id_b].bounds)
                if gap > max(min_clearance, 1.0) + 0.5:
                    continue
                shape_a = shapes[id_a]
                shape_b = shapes[id_b]
                overlap_vol = 0.0
                failed = False
                if gap <= 0.05:
                    try:
                        overlap_vol = _common_volume(shape_a, shape_b)
                    except Exception as exc:
                        failed = True
                        record_error("interference", [id_a, id_b], exc)
                if overlap_vol > 0.05:
                    interferences.append(
                        {
                            "partA": id_a,
                            "partB": id_b,
                            "overlapVolumeMm3": round(overlap_vol, 3),
                            "severity": "fail",
                        }
                    )
                else:
                    dist: float | None = None
                    try:
                        dist = _exact_distance(shape_a, shape_b)
                    except Exception as exc:
                        failed = True
                        record_error("clearance", [id_a, id_b], exc)
                    if failed or dist is None:
                        status = "error"
                    elif dist <= CONTACT_MM:
                        status = "contact"
                    elif dist < min_clearance - LIMIT_EPS_MM:
                        status = "tight"
                    else:
                        status = "ok"
                    clearances.append(
                        {
                            "partA": id_a,
                            "partB": id_b,
                            "distanceMm": None if dist is None else round(dist, 4),
                            "status": status,
                        }
                    )

    # Check declared PCB keep-out zones against printable enclosure parts
    keep_out_checks: list[dict[str, Any]] = []
    for zone in pcb.get("keepOutsMm") or []:
        z_name = str(zone.get("name", "keepout"))
        zb = zone.get("bounds")
        try:
            (x0, y0, z0), (x1, y1, z1) = ((float(v) for v in corner) for corner in zb)
            dx, dy, dz = x1 - x0, y1 - y0, z1 - z0
            if not all(math.isfinite(d) and d > 0 for d in (dx, dy, dz)):
                raise ValueError
        except (TypeError, ValueError):
            message = "bounds must be [[minX, minY, minZ], [maxX, maxY, maxZ]] with each max above its min"
            record_error("keepOut", [z_name], message)
            keep_out_checks.append({"zone": z_name, "boundsMm": zb, "passed": False, "violations": []})
            continue
        zone_solid = (
            cq.Workplane("XY")
            .box(dx, dy, dz, centered=(False, False, False))
            .translate((x0, y0, z0))
            .val()
        )
        violations: list[dict[str, Any]] = []
        zone_failed = False
        for part in parts:
            if part["role"] != "print":
                continue
            try:
                vol = _common_volume(shapes[part["id"]], zone_solid)
            except Exception as exc:
                zone_failed = True
                record_error("keepOut", [z_name, part["id"]], exc)
                continue
            if vol > 0.05:
                violations.append({"part": part["id"], "overlapVolumeMm3": round(vol, 3)})
        keep_out_checks.append(
            {
                "zone": z_name,
                "boundsMm": [[x0, y0, z0], [x1, y1, z1]],
                "passed": not violations and not zone_failed,
                "violations": violations,
            }
        )

    # Printability analysis for printable parts
    printability = [
        analyze_printability(
            part,
            shapes[part["id"]],
            meshes[part["id"]],
            overhang_angle_deg=overhang_angle,
            min_wall_mm=min_wall,
            max_overhang_pct=max_overhang_pct,
        )
        for part in parts
        if part["role"] == "print"
    ]
    for item in printability:
        if item["wallError"]:
            record_error("wall", [item["id"]], item["wallError"])

    # Overall assembly bounds
    if meshes:
        all_mins = [min(float(m.bounds[0][ax]) for m in meshes.values()) for ax in range(3)]
        all_maxs = [max(float(m.bounds[1][ax]) for m in meshes.values()) for ax in range(3)]
        overall_bounds = [round(all_maxs[ax] - all_mins[ax], 2) for ax in range(3)]
    else:
        overall_bounds = [0.0, 0.0, 0.0]

    max_bounds = [float(v) for v in (gs.get("maxBoundsMm") or bed_dims)]
    bounds_ok = all(overall_bounds[ax] <= max_bounds[ax] + 1e-3 for ax in range(3))

    keep_out_violations = sum(len(z["violations"]) for z in keep_out_checks)
    overhang_warnings = sum(1 for item in printability if item["needsSupports"])
    clearance_violations = sum(1 for c in clearances if c["status"] == "tight")
    wall_violations = sum(1 for item in printability if item["thinnestWallMm"] is not None)
    passed = (
        not interferences
        and clearance_violations == 0
        and keep_out_violations == 0
        and wall_violations == 0
        and bounds_ok
        and not errors
    )

    return {
        "passed": passed,
        "summary": {
            "partCount": len(parts),
            "printableCount": len(printability),
            "interferenceCount": len(interferences),
            "clearanceViolations": clearance_violations,
            "keepOutViolations": keep_out_violations,
            "wallViolations": wall_violations,
            "errorCount": len(errors),
            "overhangWarnings": overhang_warnings,
            "boundsOk": bounds_ok,
        },
        "errors": errors,
        "interferenceChecked": bool(gs.get("checkInterference", True)),
        "ignoredPairs": sorted(list(pair) for pair in ignore_pairs),
        "minClearanceMm": min_clearance,
        "minWallMm": min_wall,
        "boundsMm": overall_bounds,
        "maxBoundsMm": max_bounds,
        "bedMm": list(bed_dims),
        "interferences": interferences,
        "clearances": clearances,
        "keepOutChecks": keep_out_checks,
        "printability": printability,
    }


def find_orcaslicer_cli() -> Path | None:
    """Locate an externally installed OrcaSlicer CLI binary (strict AGPLv3 sidecar isolation)."""
    for name in ("orca-slicer", "OrcaSlicer", "orca-slicer.exe"):
        found = shutil.which(name)
        if found:
            return Path(found)
    win_candidates = [
        Path(r"C:\Program Files\OrcaSlicer\orca-slicer.exe"),
        Path(r"C:\Program Files\OrcaSlicer\OrcaSlicer.exe"),
    ]
    for candidate in win_candidates:
        if candidate.is_file():
            return candidate
    return None


def _parse_orca_slice_info(gcode_3mf: Path) -> dict[str, Any] | None:
    """Extract estimated print time & filament weight from an OrcaSlicer .gcode.3mf archive."""
    if not gcode_3mf.is_file():
        return None
    try:
        with zipfile.ZipFile(gcode_3mf) as zf:
            info_name = next((n for n in zf.namelist() if n.endswith("slice_info.config")), None)
            if not info_name:
                return None
            root = ET.fromstring(zf.read(info_name))
            meta: dict[str, str] = {}
            for elem in root.iter("metadata"):
                key = elem.attrib.get("key")
                val = elem.attrib.get("value")
                if key and val is not None:
                    meta[key] = val
            return {
                "estimatedSeconds": float(meta["prediction"]) if "prediction" in meta else None,
                "estimatedFilamentG": float(meta["weight"]) if "weight" in meta else None,
                "rawMetadata": meta,
            }
    except Exception:
        return None


def slice_plate_analysis(
    scene: dict[str, Any],
    shapes: dict[str, Any],
    meshes: dict[str, tm.Trimesh],
    pack_fn: Any,
    rig: dict[str, Any] | None = None,
    *,
    printer: str | None = None,
    material: str | None = None,
    layer_height_mm: float | None = None,
    infill_pct: int | None = None,
    output_3mf: Path | None = None,
) -> dict[str, Any]:
    """Pack printable parts onto a build plate, run OrcaSlicer CLI if installed, and return print telemetry."""
    rig_data = rig or DEFAULT_RIG
    pr = rig_data.get("print") or DEFAULT_RIG["print"]
    gs = rig_data.get("geospec") or DEFAULT_RIG["geospec"]

    printer_id = printer or pr.get("printer") or "bambu_a1"
    if printer_id not in PRINTER_PROFILES:
        raise ValueError(f"Unknown printer profile: {printer_id!r}. Valid: {sorted(PRINTER_PROFILES)}")
    profile = PRINTER_PROFILES[printer_id]
    bed = tuple(float(v) for v in profile["bed"])

    mat_id = (material or pr.get("material") or "pla").lower()
    if mat_id not in MATERIALS:
        raise ValueError(f"Unknown material: {mat_id!r}. Valid: {sorted(MATERIALS)}")
    mat = MATERIALS[mat_id]

    layer_h = float(layer_height_mm if layer_height_mm is not None else pr.get("layerHeightMm", 0.2))
    infill = int(infill_pct if infill_pct is not None else pr.get("infillPct", 20))
    overhang_angle = float(pr.get("overhangAngleDeg", 45.0))
    max_overhang_pct = float(gs.get("maxOverhangPct", 35.0))
    min_wall = float(gs.get("minWallMm", 0.8))

    printable = [p for p in scene["parts"] if p["role"] == "print"]
    if not printable:
        return {
            "passed": False,
            "slicerBackend": "benchform-analytical",
            "error": "No printable parts (role='print') in assembly.",
            "printer": profile,
        }

    fits = True
    fit_error = None
    offsets: dict[str, list[float]] = {}
    try:
        offsets = pack_fn(scene["parts"], meshes, bed=bed)
    except ValueError as exc:
        fits = False
        fit_error = str(exc)

    # Analytical telemetry
    total_vol_cm3 = sum(float(p["volume"]) for p in printable) / 1000.0
    max_z = max(float(meshes[p["id"]].extents[2]) for p in printable)
    layers = max(1, math.ceil(max_z / layer_h))
    fill_frac = min(1.0, 0.34 + 0.66 * (infill / 100.0))
    mass_g = round(total_vol_cm3 * mat["density"] * fill_frac, 2)
    filament_m = round(mass_g / (mat["density"] * math.pi * 0.875 * 0.875), 2)
    est_minutes = max(4, round(total_vol_cm3 * (0.2 / layer_h) * (0.55 + 0.45 * infill / 100.0) * 1.65 / mat["speed"] + 4))

    part_reports = [
        analyze_printability(
            p,
            shapes[p["id"]],
            meshes[p["id"]],
            overhang_angle_deg=overhang_angle,
            min_wall_mm=min_wall,
            max_overhang_pct=max_overhang_pct,
        )
        for p in printable
    ]
    overhang_warnings = [w for r in part_reports for w in r["warnings"]]

    footprint = [0.0, 0.0]
    exported_3mf: str | None = None
    slicer_backend = "benchform-analytical"
    orca_info = None

    if fits:
        plate = tm.Scene()
        min_x = min_y = 1e9
        max_x = max_y = -1e9
        for p in printable:
            m = meshes[p["id"]].copy()
            m.apply_translation(offsets[p["id"]])
            min_x = min(min_x, float(m.bounds[0][0]))
            min_y = min(min_y, float(m.bounds[0][1]))
            max_x = max(max_x, float(m.bounds[1][0]))
            max_y = max(max_y, float(m.bounds[1][1]))
            plate.add_geometry(m, node_name=p["id"], geom_name=p["id"])
        footprint = [round(max_x - min_x, 2), round(max_y - min_y, 2)]

        with tempfile.TemporaryDirectory() as td:
            target_3mf = output_3mf.resolve() if output_3mf else (Path(td) / "plate.3mf")
            target_3mf.parent.mkdir(parents=True, exist_ok=True)
            plate.export(file_obj=str(target_3mf))
            if output_3mf:
                exported_3mf = str(target_3mf)

            # Optional isolated OrcaSlicer CLI sidecar invocation (strict AGPLv3 boundary)
            orca = find_orcaslicer_cli()
            if orca is not None:
                out_dir = Path(td) / "orca_out"
                out_dir.mkdir(exist_ok=True)
                try:
                    proc = subprocess.run(
                        [str(orca), "--slice", "0", "--outputdir", str(out_dir), str(target_3mf)],
                        capture_output=True,
                        text=True,
                        timeout=45,
                        check=False,
                    )
                    if proc.returncode == 0:
                        gcode_3mf = next(out_dir.glob("*.gcode.3mf"), None)
                        if gcode_3mf:
                            orca_info = _parse_orca_slice_info(gcode_3mf)
                            if orca_info:
                                slicer_backend = "orcaslicer-cli"
                                if orca_info.get("estimatedFilamentG"):
                                    mass_g = round(float(orca_info["estimatedFilamentG"]), 2)
                                if orca_info.get("estimatedSeconds"):
                                    est_minutes = max(1, round(float(orca_info["estimatedSeconds"]) / 60.0))
                except Exception:
                    pass

    return {
        "passed": fits,
        "fitError": fit_error,
        "slicerBackend": slicer_backend,
        "orcaAvailable": find_orcaslicer_cli() is not None,
        "printer": profile,
        "material": mat,
        "layerHeightMm": layer_h,
        "infillPct": infill,
        "layers": layers,
        "maxHeightMm": round(max_z, 2),
        "footprintMm": footprint,
        "estimatedFilamentG": mass_g,
        "estimatedFilamentM": filament_m,
        "estimatedPrintMinutes": est_minutes,
        "plateOffsets": offsets,
        "parts": part_reports,
        "warnings": overhang_warnings,
        "exported3mf": exported_3mf,
    }
