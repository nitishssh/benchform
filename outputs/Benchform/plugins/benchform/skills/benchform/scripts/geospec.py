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
import trimesh as tm
from OCP.BRepExtrema import BRepExtrema_DistShapeShape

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


def analyze_printability(
    part: dict[str, Any],
    mesh: tm.Trimesh,
    overhang_angle_deg: float = 45.0,
    min_wall_mm: float = 0.8,
    max_overhang_pct: float = 35.0,
) -> dict[str, Any]:
    """Compute overhang area percentage, mean wall thickness proxy, and thin-feature flags."""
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
    min_dim = round(min(extents), 2)
    mean_wall = round(2.0 * vol / total_area, 2) if total_area > 0 else 0.0

    warnings: list[str] = []
    if overhang_pct > max_overhang_pct:
        warnings.append(
            f"Overhang area is {overhang_pct}% (>{max_overhang_pct}% threshold at {overhang_angle_deg:.0f} deg); supports recommended."
        )
    if min_dim < min_wall_mm:
        warnings.append(f"Minimum dimension {min_dim} mm is below {min_wall_mm} mm minimum wall target.")

    return {
        "id": part["id"],
        "name": part["name"],
        "extentsMm": [round(v, 2) for v in extents],
        "volumeMm3": round(vol, 2),
        "surfaceAreaMm2": round(total_area, 2),
        "meanThicknessMm": mean_wall,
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
    """Run deterministic B-Rep interference, clearance, PCB keep-out, and DFM checks."""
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
                if gap <= 0.05:
                    try:
                        inter = shape_a.intersect(shape_b)
                        if inter.Solids():
                            overlap_vol = float(inter.Volume())
                    except Exception:
                        overlap_vol = 0.0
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
                    try:
                        ext = BRepExtrema_DistShapeShape(shape_a.wrapped, shape_b.wrapped)
                        dist = float(ext.Value()) if ext.IsDone() else max(0.0, gap)
                    except Exception:
                        dist = max(0.0, gap)
                    status = "tight" if 0.0 < dist < min_clearance else ("contact" if dist <= 1e-4 else "ok")
                    clearances.append(
                        {
                            "partA": id_a,
                            "partB": id_b,
                            "distanceMm": round(dist, 4),
                            "status": status,
                        }
                    )

    # Check declared PCB keep-out zones against printable enclosure parts
    keep_out_checks: list[dict[str, Any]] = []
    for zone in pcb.get("keepOutsMm") or []:
        z_name = str(zone.get("name", "keepout"))
        zb = zone.get("bounds")
        if not zb or len(zb) != 2:
            continue
        x0, y0, z0 = (float(v) for v in zb[0])
        x1, y1, z1 = (float(v) for v in zb[1])
        dx, dy, dz = max(0.01, x1 - x0), max(0.01, y1 - y0), max(0.01, z1 - z0)
        zone_solid = (
            cq.Workplane("XY")
            .box(dx, dy, dz, centered=(False, False, False))
            .translate((x0, y0, z0))
            .val()
        )
        violations: list[dict[str, Any]] = []
        for part in parts:
            if part["role"] != "print":
                continue
            try:
                inter = shapes[part["id"]].intersect(zone_solid)
                vol = float(inter.Volume()) if inter.Solids() else 0.0
            except Exception:
                vol = 0.0
            if vol > 0.05:
                violations.append({"part": part["id"], "overlapVolumeMm3": round(vol, 3)})
        keep_out_checks.append(
            {
                "zone": z_name,
                "boundsMm": [[x0, y0, z0], [x1, y1, z1]],
                "passed": len(violations) == 0,
                "violations": violations,
            }
        )

    # Printability analysis for printable parts
    printability = [
        analyze_printability(
            part,
            meshes[part["id"]],
            overhang_angle_deg=overhang_angle,
            min_wall_mm=min_wall,
            max_overhang_pct=max_overhang_pct,
        )
        for part in parts
        if part["role"] == "print"
    ]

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
    passed = len(interferences) == 0 and keep_out_violations == 0 and bounds_ok

    return {
        "passed": passed,
        "summary": {
            "partCount": len(parts),
            "printableCount": len(printability),
            "interferenceCount": len(interferences),
            "keepOutViolations": keep_out_violations,
            "overhangWarnings": overhang_warnings,
            "boundsOk": bounds_ok,
        },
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
