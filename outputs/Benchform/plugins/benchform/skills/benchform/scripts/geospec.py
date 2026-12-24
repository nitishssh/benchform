"""Cross-domain rig.json manifest, ECAD pcb-facts overlay, exact B-Rep & swept-pose GeoSpec checks, and plate slicing."""

from __future__ import annotations

import copy
import hashlib
import itertools
import json
import math
import os
import shutil
import subprocess
import tempfile
import xml.etree.ElementTree as ET
import zipfile
from collections.abc import Iterator
from pathlib import Path
from typing import Any

import cadquery as cq
import fcl
import numpy as np
import trimesh as tm
from OCP.BRepAlgoAPI import BRepAlgoAPI_Common
from OCP.BRepExtrema import BRepExtrema_DistShapeShape
from OCP.gp import gp_Dir, gp_Lin, gp_Pnt, gp_Trsf
from OCP.IntCurvesFace import IntCurvesFace_ShapeIntersector

MESH_TOLERANCE_MM = 0.04  # linear deflection used by studio.evaluate
LIMIT_EPS_MM = 1e-3  # a dimension exactly at its limit passes
CONTACT_MM = 1e-4  # parts this close are touching, not separated by a gap
WALL_SAMPLES = 6000
WALL_OPPOSED_COS = 0.9
WALL_MARGIN = 2.0  # walls are measured up to this many times the limit, to show how close they are to it
MAX_SWEPT_POSES = 25
SWEEP_STEP_MM = 0.2  # no point of a moving part travels further between two checks
SWEEP_SKIN_MM = 0.05  # taken off each part there, so parts that only touch do not count as overlapping
MIN_SUGGEST_OVERHANG_PCT = 5.0
# As modelled, upside down, then each of the four sides down
SIDES_DOWN = ([0, 0, 0], [180, 0, 0], [90, 0, 0], [-90, 0, 0], [0, 90, 0], [0, -90, 0])

PRINTER_PROFILES: dict[str, dict[str, Any]] = {
    "bambu_a1": {"id": "bambu_a1", "name": "Bambu Lab A1", "bed": [256, 256, 256]},
    "bambu_p1s": {"id": "bambu_p1s", "name": "Bambu Lab P1S / X1C", "bed": [256, 256, 256]},
    "bambu_a1_mini": {"id": "bambu_a1_mini", "name": "Bambu Lab A1 mini", "bed": [180, 180, 180]},
    "prusa_mk4": {"id": "prusa_mk4", "name": "Prusa MK4S", "bed": [250, 210, 220]},
    "voron_350": {"id": "voron_350", "name": "Voron 2.4 350", "bed": [350, 350, 350]},
}

# stiffness, strength and layerStrength in MPa come from solid printed test bars, as published by Bambu Lab (PLA Basic,
# PETG HF, TPU 95A HF) and Polymaker (PolyLite ABS). layerStrength is what it takes to pull two layers apart.
MATERIALS: dict[str, dict[str, Any]] = {
    "pla": {
        "id": "pla", "name": "PLA", "density": 1.24, "temp": "210C/60C", "speed": 1.0,
        "stiffness": 2700, "strength": 39, "layerStrength": 35,
    },
    "petg": {
        "id": "petg", "name": "PETG", "density": 1.27, "temp": "245C/75C", "speed": 0.82,
        "stiffness": 1900, "strength": 34, "layerStrength": 23,
    },
    "abs": {
        "id": "abs", "name": "ABS", "density": 1.04, "temp": "260C/100C", "speed": 0.88,
        "stiffness": 2200, "strength": 33, "layerStrength": 28,
    },
    "tpu": {
        "id": "tpu", "name": "TPU", "density": 1.21, "temp": "225C/45C", "speed": 0.55,
        "stiffness": 10, "strength": 27, "layerStrength": 22,
    },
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
        "bedMm": None,
    },
    "geospec": {
        "checkInterference": True,
        "checkSweptJoints": True,
        "sweptSamples": 7,
        "minClearanceMm": 0.15,
        "minWallMm": 0.8,
        "maxOverhangPct": 35.0,
        "ignorePairs": [],
        "maxBoundsMm": [256.0, 256.0, 256.0],
    },
    "pcb": {
        "entry": None,
        "placement": None,
        "referencePartId": "pcb_board",
        "boardOutlineMm": None,
        "thicknessMm": 1.6,
        "mountingHolesMm": [],
        "keepOutsMm": [],
        "components": [],
        "bom": [],
    },
    "loads": [],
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


def _normalize_placement(raw: Any) -> dict[str, list[float]] | None:
    """Normalize pcb.placement (or legacy placementMm alias) to {originMm:[x,y,z], rotationDeg:[rx,ry,rz]}."""
    if not isinstance(raw, dict):
        return None
    origin = raw.get("originMm") if "originMm" in raw else raw.get("origin")
    rot = raw.get("rotationDeg") if "rotationDeg" in raw else raw.get("rotation")
    if origin is None and rot is None:
        return None
    o_vals = [float(v) for v in (origin or [0.0, 0.0, 0.0])]
    r_vals = [float(v) for v in (rot or [0.0, 0.0, 0.0])]
    if len(o_vals) != 3 or len(r_vals) != 3 or not all(math.isfinite(v) for v in (*o_vals, *r_vals)):
        raise ValueError("pcb.placement must have finite 3-element originMm and rotationDeg lists.")
    return {"originMm": o_vals, "rotationDeg": r_vals}


def _euler_xyz_matrix(rot_deg: list[float]) -> np.ndarray:
    rx, ry, rz = (math.radians(a) for a in rot_deg)
    cx, sx = math.cos(rx), math.sin(rx)
    cy, sy = math.cos(ry), math.sin(ry)
    cz, sz = math.cos(rz), math.sin(rz)
    mx = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]], dtype=float)
    my = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]], dtype=float)
    mz = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]], dtype=float)
    return mz @ my @ mx


def print_mesh(part: dict[str, Any], mesh: tm.Trimesh) -> tm.Trimesh:
    """Return the mesh turned the way the part prints (model.py print_rotation). The assembly mesh is not changed."""
    rotation = part.get("printRotation")
    if not rotation:
        return mesh
    turned = mesh.copy()
    transform = np.eye(4)
    transform[:3, :3] = _euler_xyz_matrix(rotation)
    turned.apply_transform(transform)
    return turned


def _transform_keepout_bounds(bounds: Any, placement: dict[str, list[float]] | None) -> Any:
    """Transform a board-local [[x0,y0,z0],[x1,y1,z1]] box into world space via placement."""
    if not placement:
        return copy.deepcopy(bounds)
    try:
        (x0, y0, z0), (x1, y1, z1) = ((float(v) for v in corner) for corner in bounds)
    except (TypeError, ValueError):
        return copy.deepcopy(bounds)
    rot = _euler_xyz_matrix(placement["rotationDeg"])
    origin = np.asarray(placement["originMm"], dtype=float)
    corners = np.array(list(itertools.product((x0, x1), (y0, y1), (z0, z1))), dtype=float)
    world = corners @ rot.T + origin
    lo = [round(float(v), 4) for v in world.min(axis=0)]
    hi = [round(float(v), 4) for v in world.max(axis=0)]
    return [lo, hi]


def _sha256_file(path: Path) -> str | None:
    if not path.is_file():
        return None
    return hashlib.sha256(path.read_bytes()).hexdigest()


def apply_pcb_facts_overlay(
    rig: dict[str, Any],
    root: Path,
    placement_override: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Overlay .benchform/pcb-facts.json onto a loaded rig dict without mutating rig.json on disk."""
    out = copy.deepcopy(rig)
    facts_path = root / ".benchform" / "pcb-facts.json"
    out["_pcbFactsPath"] = str(facts_path)
    out["_pcbFactsPresent"] = False
    out["_pcbFactsStale"] = False
    out["_pcbFactsError"] = None
    out["_pcbFactsWarning"] = None
    out["_pcbPlacementWarning"] = None

    pcb = out.setdefault("pcb", copy.deepcopy(DEFAULT_RIG["pcb"]))
    try:
        placement = _normalize_placement(
            placement_override if placement_override is not None else (pcb.get("placement") or pcb.get("placementMm"))
        )
    except ValueError as exc:
        out["_pcbFactsError"] = str(exc)
        placement = None
    if placement is not None:
        pcb["placement"] = placement

    if not facts_path.is_file():
        return out

    try:
        facts = json.loads(facts_path.read_text(encoding="utf8"))
        if not isinstance(facts, dict):
            raise ValueError("pcb-facts.json must contain a JSON object.")
    except (json.JSONDecodeError, OSError, ValueError) as exc:
        out["_pcbFactsError"] = f"Invalid .benchform/pcb-facts.json: {exc}"
        return out

    out["_pcbFactsPresent"] = True
    src_entry = facts.get("sourceEntry") or pcb.get("entry")
    stored_sha = facts.get("sourceSha256")
    if src_entry and stored_sha:
        src_path = (root / str(src_entry)).resolve()
        try:
            src_path.relative_to(root)
            current_sha = _sha256_file(src_path)
        except ValueError:
            current_sha = None
        if current_sha is not None and current_sha != stored_sha:
            out["_pcbFactsStale"] = True
            out["_pcbFactsWarning"] = (
                f"{src_entry} changed since last verify_pcb; run verify_pcb('{root}') "
                f"or 'studio.py {root} --verify-pcb' to refresh."
            )

    for key in (
        "boardOutlineMm",
        "thicknessMm",
        "mountingHolesMm",
        "components",
        "bom",
        "svgFile",
        "glbFile",
        "gerberDir",
        "gerberFileCount",
        "ercErrors",
        "drcErrors",
        "sourceSha256",
        "generatedAt",
    ):
        if key in facts and facts[key] is not None:
            pcb[key] = copy.deepcopy(facts[key])

    derived_keepouts = facts.get("keepOutsMm") or []
    if (derived_keepouts or facts.get("components")) and placement is None:
        out["_pcbPlacementWarning"] = (
            "pcb-facts.json overlaid at default origin [0,0,0]; set rig.json pcb.placement.originMm "
            "to position the PCB inside your enclosure."
        )

    # Union-merge keep-outs by name: manual rig.json keep-outs always win on name collision.
    manual_keepouts = list(pcb.get("keepOutsMm") or [])
    manual_names = {str(z.get("name", "")) for z in manual_keepouts if isinstance(z, dict)}
    merged_keepouts = list(manual_keepouts)
    for zone in derived_keepouts:
        if not isinstance(zone, dict):
            continue
        z_name = str(zone.get("name", "pcb_keepout"))
        if z_name in manual_names:
            continue
        z_copy = copy.deepcopy(zone)
        if "bounds" in z_copy:
            z_copy["bounds"] = _transform_keepout_bounds(z_copy["bounds"], placement)
        merged_keepouts.append(z_copy)
    pcb["keepOutsMm"] = merged_keepouts
    return out


def load_rig(project_dir: Path, *, placement_override: dict[str, Any] | None = None) -> dict[str, Any]:
    """Load rig.json from project_dir if present, merged with defaults and overlaid with .benchform/pcb-facts.json."""
    root = project_dir.resolve()
    rig_path = root / "rig.json"
    if not rig_path.is_file():
        rig = copy.deepcopy(DEFAULT_RIG)
        rig["_hasRigFile"] = False
        rig["_rigPath"] = str(rig_path)
        return apply_pcb_facts_overlay(rig, root, placement_override=placement_override)
    try:
        raw = json.loads(rig_path.read_text(encoding="utf8"))
    except json.JSONDecodeError as exc:
        raise ValueError(f"Invalid JSON in {rig_path}: {exc}") from exc
    if not isinstance(raw, dict):
        raise ValueError(f"{rig_path} must be a JSON object.")
    rig = _deep_merge(DEFAULT_RIG, raw)
    rig["_hasRigFile"] = True
    rig["_rigPath"] = str(rig_path)
    return apply_pcb_facts_overlay(rig, root, placement_override=placement_override)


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


def resolve_bed_dims(
    rig: dict[str, Any] | None = None,
    *,
    printer: str | None = None,
    bed: tuple[float, float, float] | None = None,
) -> tuple[dict[str, Any], tuple[float, float, float]]:
    """Resolve printer profile and bed dimensions, supporting custom rig.json print.bedMm overrides."""
    rig_data = rig or DEFAULT_RIG
    pr = rig_data.get("print") or DEFAULT_RIG["print"]
    printer_id = printer or pr.get("printer") or "bambu_a1"
    custom_bed = pr.get("bedMm")

    if bed is not None:
        bed_dims = tuple(float(v) for v in bed)
        profile = PRINTER_PROFILES.get(
            printer_id,
            {"id": printer_id, "name": f"Custom ({int(bed_dims[0])}x{int(bed_dims[1])}x{int(bed_dims[2])})", "bed": list(bed_dims)},
        )
        return profile, bed_dims

    if printer_id == "custom" or (printer is None and custom_bed is not None):
        if not isinstance(custom_bed, (list, tuple)) or len(custom_bed) != 3:
            raise ValueError("print.bedMm must be a 3-element list [width, depth, height] in mm when using custom bed.")
        bed_dims = tuple(float(v) for v in custom_bed)
        if not all(math.isfinite(v) and v > 0 for v in bed_dims):
            raise ValueError(f"print.bedMm values must be positive finite numbers (got {custom_bed!r}).")
        profile = {
            "id": "custom",
            "name": f"Custom ({int(bed_dims[0])}x{int(bed_dims[1])}x{int(bed_dims[2])})",
            "bed": list(bed_dims),
        }
        return profile, bed_dims

    if printer_id not in PRINTER_PROFILES:
        raise ValueError(
            f"Unknown printer profile: {printer_id!r}. Valid: {sorted(PRINTER_PROFILES)} (or 'custom' with print.bedMm)."
        )
    profile = PRINTER_PROFILES[printer_id]
    return profile, tuple(float(v) for v in profile["bed"])


def print_settings(rig: dict[str, Any]) -> tuple[dict[str, Any], dict[str, Any]]:
    """Return the studio's starting print settings and printer profile for a rig.

    Slicing and exports reject unsupported values; the studio must still open, so it
    falls back to defaults here and reports each one in ``warnings``.
    """
    declared, defaults = rig.get("print"), DEFAULT_RIG["print"]
    if not isinstance(declared, dict):
        declared = {}
    warnings: list[str] = []
    try:
        profile, _bed = resolve_bed_dims({"print": declared})
    except (TypeError, ValueError) as exc:
        profile = PRINTER_PROFILES[defaults["printer"]]
        warnings.append(f"rig.json: {exc} Using {profile['name']}.")

    def number_in(low: float, high: float, cast: Any) -> Any:
        def parse(value: Any) -> Any:
            number = float(value)
            if isinstance(value, bool) or not low <= number <= high:
                raise ValueError
            return cast(number)

        return parse

    parsers = {
        "material": lambda v: MATERIALS[v.lower()]["id"],
        "layerHeightMm": number_in(0.04, 1.2, float),
        "infillPct": number_in(0, 100, int),
    }
    settings: dict[str, Any] = {"printer": profile["id"]}
    for key, parse in parsers.items():
        value = declared.get(key)
        try:
            settings[key] = defaults[key] if value is None else parse(value)
        except (AttributeError, KeyError, TypeError, ValueError):
            settings[key] = defaults[key]
            warnings.append(f"rig.json print.{key} {value!r} is not supported; using {defaults[key]}.")
    return {**settings, "warnings": warnings}, profile


def _axis_angle_matrix(axis: np.ndarray, angle_rad: float) -> np.ndarray:
    norm = float(np.linalg.norm(axis))
    if norm <= 1e-12:
        return np.eye(3, dtype=float)
    ux, uy, uz = axis / norm
    c = math.cos(angle_rad)
    s = math.sin(angle_rad)
    t = 1.0 - c
    return np.array(
        [
            [t * ux * ux + c, t * ux * uy - s * uz, t * ux * uz + s * uy],
            [t * ux * uy + s * uz, t * uy * uy + c, t * uy * uz - s * ux],
            [t * ux * uz - s * uy, t * uy * uz + s * ux, t * uz * uz + c],
        ],
        dtype=float,
    )


def _joint_local_delta(joint: dict[str, Any], value: float) -> np.ndarray:
    """Compute rigid 4x4 rest-to-posed delta matrix (in mm) for a single joint about its rest pivot and axis."""
    pivot = np.asarray(joint["pivotMm"], dtype=float)
    axis = np.asarray(joint["axis"], dtype=float)
    norm = float(np.linalg.norm(axis))
    u = axis / norm if norm > 1e-12 else np.array([0.0, 0.0, 1.0])

    mat = np.eye(4, dtype=float)
    if joint["type"] == "slide":
        mat[:3, 3] = u * float(value)
        return mat
    rot = _axis_angle_matrix(u, math.radians(float(value)))
    mat[:3, :3] = rot
    mat[:3, 3] = pivot - rot @ pivot
    return mat


def compute_fk_deltas(joints: list[dict[str, Any]], pose: dict[str, float]) -> dict[str, np.ndarray]:
    """Compute canonical 4x4 row-major rest-to-posed delta matrices M_delta(q) (mm) per part ID.

    Since part geometries are baked in assembled world coordinates at q=0, applying
    M_delta(q) maps any rest point p0 -> p(q) without double-translating pivots.
    Parent deltas compose on the left: M_child_world = M_parent_world @ M_joint_local.
    """
    by_id = {j["id"]: j for j in joints}
    joint_world: dict[str, np.ndarray] = {}

    def resolve_joint(jid: str) -> np.ndarray:
        if jid in joint_world:
            return joint_world[jid]
        j = by_id[jid]
        val = float(pose.get(jid, j.get("initial", 0.0)))
        local = _joint_local_delta(j, val)
        parent_id = j.get("parent")
        world = resolve_joint(parent_id) @ local if parent_id else local
        joint_world[jid] = world
        return world

    part_deltas: dict[str, np.ndarray] = {}
    for j in joints:
        m = resolve_joint(j["id"])
        for pid in j["parts"]:
            part_deltas[pid] = m
    return part_deltas


def matrix4_to_col_major(mat: np.ndarray) -> list[float]:
    """Flatten a 4x4 row-major matrix to a 16-float column-major array (Three.js Matrix4.fromArray order)."""
    return [round(float(v), 6) for v in mat.T.reshape(16)]


def _mat4_to_gp_trsf(mat: np.ndarray) -> gp_Trsf:
    trsf = gp_Trsf()
    trsf.SetValues(
        float(mat[0, 0]), float(mat[0, 1]), float(mat[0, 2]), float(mat[0, 3]),
        float(mat[1, 0]), float(mat[1, 1]), float(mat[1, 2]), float(mat[1, 3]),
        float(mat[2, 0]), float(mat[2, 1]), float(mat[2, 2]), float(mat[2, 3]),
    )
    return trsf


def _transformed_aabb(bounds: Any, mat: np.ndarray | None) -> np.ndarray:
    if mat is None:
        return np.asarray(bounds, dtype=float)
    lo, hi = bounds[0], bounds[1]
    corners = np.array(
        list(itertools.product((float(lo[0]), float(hi[0])), (float(lo[1]), float(hi[1])), (float(lo[2]), float(hi[2])))),
        dtype=float,
    )
    pts = corners @ mat[:3, :3].T + mat[:3, 3]
    return np.vstack([pts.min(axis=0), pts.max(axis=0)])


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


def _common_volume_and_center(a: Any, b: Any) -> tuple[float, list[float] | None]:
    """Return (overlap_volume_mm3, center_point_mm) for exact B-Rep intersection."""
    op = BRepAlgoAPI_Common(a.wrapped, b.wrapped)
    if not op.IsDone():
        raise RuntimeError("OCCT could not intersect the shapes")
    inter = cq.Shape.cast(op.Shape())
    vol = float(inter.Volume())
    if vol <= 0.05:
        return vol, None
    bb = inter.BoundingBox()
    center = [
        round((bb.xmin + bb.xmax) / 2.0, 3),
        round((bb.ymin + bb.ymax) / 2.0, 3),
        round((bb.zmin + bb.zmax) / 2.0, 3),
    ]
    return vol, center


def _exact_distance(a: Any, b: Any) -> float:
    """Return the exact minimum distance between two shapes, raising if the kernel cannot compute it."""
    ext = BRepExtrema_DistShapeShape(a.wrapped, b.wrapped)
    if not ext.IsDone():
        raise RuntimeError("OCCT could not measure the distance between the shapes")
    return float(ext.Value())


def _part_ancestor_chain(joints: list[dict[str, Any]]) -> dict[str, tuple[str, ...]]:
    """Map each part ID to its immutable ancestor joint chain (used to skip intra-link swept checks)."""
    by_id = {j["id"]: j for j in joints}
    chain_cache: dict[str, tuple[str, ...]] = {}

    def jchain(jid: str) -> tuple[str, ...]:
        if jid in chain_cache:
            return chain_cache[jid]
        p = by_id[jid].get("parent")
        c = (jchain(p) if p else ()) + (jid,)
        chain_cache[jid] = c
        return c

    out: dict[str, tuple[str, ...]] = {}
    for j in joints:
        c = jchain(j["id"])
        for pid in j["parts"]:
            out[pid] = c
    return out


def _sample_swept_poses(scene: dict[str, Any], samples_per_joint: int) -> list[dict[str, float]]:
    """Generate up to MAX_SWEPT_POSES deterministic poses: extreme corners of all joints, then samples of each joint."""
    joints = scene.get("joints") or []
    if not joints or samples_per_joint <= 0:
        return []
    rest = {j["id"]: float(j.get("initial", 0.0)) for j in joints}
    seen: set[tuple[tuple[str, float], ...]] = {tuple((k, 0.0) for k in sorted(rest))}  # as modelled: checked already
    poses: list[dict[str, float]] = []

    def add_pose(p: dict[str, float]) -> None:
        if len(poses) >= MAX_SWEPT_POSES:
            return
        sig = tuple((k, round(float(v), 4)) for k, v in sorted(p.items()))
        if sig in seen:
            return
        seen.add(sig)
        poses.append({k: round(float(v), 4) for k, v in p.items()})

    add_pose(rest)

    # 1. Extreme corner combinations for multi-joint mechanisms (catches 2-joint corner clashes)
    if len(joints) >= 2:
        limit_pairs = [[float(j["limits"][0]), float(j["limits"][1])] for j in joints[:4]]
        for combo in itertools.product(*limit_pairs):
            p = dict(rest)
            for j, val in zip(joints[:4], combo):
                p[j["id"]] = val
            add_pose(p)

    # 2. Per-joint sweep samples across [lo, hi]
    n = max(2, int(samples_per_joint))
    for j in joints:
        lo, hi = float(j["limits"][0]), float(j["limits"][1])
        for k in range(n):
            val = lo + (hi - lo) * (k / (n - 1))
            p = dict(rest)
            p[j["id"]] = val
            add_pose(p)

    return poses


def _shrunk_points(mesh: tm.Trimesh, by_mm: float) -> np.ndarray:
    """Return the vertices of a mesh after moving each face inward."""
    normals = mesh.face_normals
    lhs = np.zeros((len(mesh.vertices), 3, 3))
    rhs = np.zeros((len(mesh.vertices), 3))
    for corner in mesh.faces.T:
        np.add.at(lhs, corner, normals[:, :, None] * normals[:, None, :])
        np.add.at(rhs, corner, normals)
    # Least squares: a vertex can belong to more than three faces, or to a single flat one
    return mesh.vertices - by_mm * np.einsum("vij,vj->vi", np.linalg.pinv(lhs, rcond=1e-3, hermitian=True), rhs)


def _collision_body(points: np.ndarray, faces: np.ndarray) -> fcl.CollisionObject:
    model = fcl.BVHModel()
    model.beginModel(len(faces), len(points))
    model.addSubModel(points, faces)
    model.endModel()
    return fcl.CollisionObject(model)


def _joint_sweeps(
    joints: list[dict[str, Any]], points: dict[str, np.ndarray], pairs: list[tuple[str, str]]
) -> Iterator[tuple[list[dict[str, float]], dict[tuple[str, str], int]]]:
    """Yield the poses of each joint moving alone from rest to one end, and which of them each pair needs.

    A pair is checked at every n-th pose and at the last one. Between two checks no point moves more than
    SWEEP_STEP_MM, so two parts cannot pass through each other unseen.
    """
    rest = {j["id"]: float(j.get("initial", 0.0)) for j in joints}
    chains = _part_ancestor_chain(joints)
    at_rest = compute_fk_deltas(joints, rest)
    placed = {p: tm.transform_points(v, at_rest[p]) if p in at_rest else v for p, v in points.items()}
    for joint in joints:
        jid, part = joint["id"], joint["parts"][0]
        unit = compute_fk_deltas(joints, {**rest, jid: rest[jid] + 1.0})[part] @ np.linalg.inv(at_rest[part])
        travel = {p: float(np.linalg.norm(tm.transform_points(v, unit) - v, axis=1).max()) for p, v in placed.items()}
        # Two parts can only meet where both reach, so the one closer to the axis decides
        per_unit = {
            (a, b): min(travel[a], travel[b])
            for a, b in pairs
            if (jid in chains.get(a, ())) != (jid in chains.get(b, ()))
        }
        if not per_unit:
            continue
        fastest = max(per_unit.values())
        every = {pair: max(1, int(fastest / mm)) for pair, mm in per_unit.items()}
        lo, hi = joint["limits"]
        if joint["type"] == "hinge":  # a second turn repeats the first
            hi = min(hi, rest[jid] + 360.0)
            lo = max(lo, hi - 360.0)
        for end in (lo, hi):
            steps = math.ceil(abs(end - rest[jid]) * fastest / SWEEP_STEP_MM)
            yield [{**rest, jid: round(float(v), 4)} for v in np.linspace(rest[jid], end, steps + 1)], every


def check_swept_joints(
    scene: dict[str, Any],
    shapes: dict[str, Any],
    meshes: dict[str, tm.Trimesh],
    *,
    ignore_pairs: set[tuple[str, str]],
    samples_per_joint: int = 7,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]], int]:
    """Find parts that run into each other when the joints move. Return the clashes, the errors and the pose count.

    Each joint moves alone through its whole range, without gaps. Poses of several joints together are samples: the
    frames of the simulated motion and the ends of all ranges. The exact kernel confirms every clash.
    """
    joints = scene.get("joints") or []
    samples = _sample_swept_poses(scene, samples_per_joint)
    if not joints or not samples:
        return [], [], 0

    parts = scene["parts"]
    chains = _part_ancestor_chain(joints)
    pairs: list[tuple[str, str]] = []
    for i in range(len(parts)):
        for j in range(i + 1, len(parts)):
            id_a, id_b = parts[i]["id"], parts[j]["id"]
            if tuple(sorted((id_a, id_b))) in ignore_pairs:
                continue
            # Skip pairs rigidly locked on the exact same kinematic link (including both static)
            if chains.get(id_a, ()) == chains.get(id_b, ()):
                continue
            pairs.append((id_a, id_b))

    if not pairs:
        return [], [], len(samples)

    clashes: dict[tuple[Any, ...], dict[str, Any]] = {}
    errors: list[dict[str, Any]] = []
    reported: set[tuple[str, str]] = set()

    def report(a: str, b: str, pose: dict[str, float], deltas: dict[str, np.ndarray]) -> bool:
        """Measure what two parts share in a pose. Note a clash or an error, and return whether there was one."""
        try:
            vol, center = _common_volume_and_center(
                *(shapes[p].moved(cq.Location(_mat4_to_gp_trsf(deltas[p]))) if p in deltas else shapes[p] for p in (a, b))
            )
        except Exception as exc:
            message = f"{type(exc).__name__}: {exc}"
            errors.append({"check": "sweptInterference", "subjects": [a, b], "pose": pose, "message": message})
        else:
            if vol <= 0.05:
                return False
            clashes[(a, b, *pose.values())] = {
                "partA": a,
                "partB": b,
                "overlapVolumeMm3": round(vol, 3),
                "pose": dict(pose),
                "pointMm": center,
                "severity": "fail",
            }
        reported.add((a, b))
        return True

    points = {p["id"]: _shrunk_points(meshes[p["id"]], SWEEP_SKIN_MM) for p in parts}
    bodies = {pid: _collision_body(v, meshes[pid].faces) for pid, v in points.items()}
    checked = len(samples)

    def follow(poses: list[dict[str, float]], every: dict[tuple[str, str], int]) -> None:
        """Check pairs of parts along a list of poses, each up to its first clash."""
        nonlocal checked
        checked += len(poses)
        deltas = [compute_fk_deltas(joints, pose) for pose in poses]
        places = [{pid: fcl.Transform(m[:3, :3], m[:3, 3]) for pid, m in d.items()} for d in deltas]
        for (a, b), n in every.items():
            for k in [*range(0, len(poses) - 1, n), len(poses) - 1]:
                for pid in (a, b):
                    if pid in places[k]:
                        bodies[pid].setTransform(places[k][pid])
                if fcl.collide(bodies[a], bodies[b]) and report(a, b, poses[k], deltas[k]):
                    break

    for poses, every in _joint_sweeps(joints, points, pairs):
        follow(poses, every)
    frames = (scene.get("motion") or {}).get("qpos") or []
    if len(joints) > 1 and frames:
        ids = [j["id"] for j in joints]
        follow([dict(zip(ids, frame)) for frame in frames], {pair: 1 for pair in pairs if pair not in reported})

    for pose in samples:
        deltas = compute_fk_deltas(joints, pose)
        boxes = {p["id"]: _transformed_aabb(meshes[p["id"]].bounds, deltas.get(p["id"])) for p in parts}
        for a, b in pairs:
            if (a, b) not in reported and _aabb_gap(boxes[a], boxes[b]) <= 0.05:
                report(a, b, pose, deltas)

    return list(clashes.values()), errors, checked


def _thin_wall_candidates(mesh: tm.Trimesh, reach: float) -> list[tuple[float, Any, Any]]:
    """Cast inward rays from the mesh surface; return (thickness, point, direction) for opposed walls within reach."""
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
        keep = facing > 1e-6
        ray, tri, facing = ray[keep], tri[keep], facing[keep]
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
    """Return (thickness, location) of the thinnest wall below min_wall_mm, or None if no sample is below it."""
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
            continue
        thickness = leaving[0] - entry if leaving else approx + slack
        if thickness < min_wall_mm - LIMIT_EPS_MM and (best is None or thickness < best[0]):
            best = (thickness, [round(float(c), 3) for c in point])
    return best


def _overhang_and_contact(
    normals: np.ndarray, centroids: np.ndarray, vertices: np.ndarray, areas: np.ndarray, angle_deg: float
) -> tuple[float, float]:
    """Return the area that needs support and the area that lies flat on the bed."""
    raised = centroids[:, 2] > float(vertices[:, 2].min()) + 0.2
    overhang = raised & (normals[:, 2] < -math.sin(math.radians(angle_deg)))
    contact = ~raised & (normals[:, 2] < -0.99)
    return float(areas[overhang].sum()), float(areas[contact].sum())


def suggest_print_rotation(part: dict[str, Any], mesh: tm.Trimesh, angle_deg: float) -> tuple[list[float], float] | None:
    """Return (rotation, overhang %) when another side down needs at most half the support and stands as firmly."""
    areas = mesh.area_faces
    total = float(areas.sum()) or 1.0

    def measure(rotation: list[float]) -> tuple[float, float]:
        turn = _euler_xyz_matrix(rotation).T
        return _overhang_and_contact(
            mesh.face_normals @ turn, mesh.triangles_center @ turn, mesh.vertices @ turn, areas, angle_deg
        )

    overhang, contact = measure(part.get("printRotation") or [0.0, 0.0, 0.0])
    if 100.0 * overhang / total <= MIN_SUGGEST_OVERHANG_PCT:
        return None
    options = [(*measure(rotation), rotation) for rotation in SIDES_DOWN]
    options = [o for o in options if o[0] <= overhang / 2 and o[1] >= max(contact, 1.0)]
    if not options:
        return None
    best = min(options, key=lambda o: (round(o[0], 2), -round(o[1], 2)))
    return best[2], round(100.0 * best[0] / total, 2)


def analyze_printability(
    part: dict[str, Any],
    shape: Any,
    mesh: tm.Trimesh,
    overhang_angle_deg: float = 45.0,
    min_wall_mm: float = 0.8,
    max_overhang_pct: float = 35.0,
) -> dict[str, Any]:
    """Compute overhang area percentage, mean thickness, and the thinnest wall up to twice the limit."""
    printed = print_mesh(part, mesh)
    areas = printed.area_faces
    total_area = float(areas.sum()) or 1.0
    overhang_area, _contact = _overhang_and_contact(
        printed.face_normals, printed.triangles_center, printed.vertices, areas, overhang_angle_deg
    )
    overhang_pct = round(100.0 * overhang_area / total_area, 2)

    vol = float(part["volume"])
    extents = [float(v) for v in mesh.extents]
    mean_wall = round(2.0 * vol / total_area, 2) if total_area > 0 else 0.0

    warnings: list[str] = []
    if overhang_pct > max_overhang_pct:
        warnings.append(
            f"Overhang area is {overhang_pct}% (>{max_overhang_pct}% threshold at {overhang_angle_deg:.0f} deg); supports recommended."
        )
    suggestion = suggest_print_rotation(part, mesh, overhang_angle_deg)
    if suggestion:
        warnings.append(
            f"{part['name']}: overhang drops from {overhang_pct}% to {suggestion[1]}% when printed at rotation "
            f"{suggestion[0]}. Set print_rotation = {{{part['id']!r}: {suggestion[0]}}} in model.py."
        )
    thinnest: tuple[float, list[float]] | None = None
    wall_error: str | None = None
    try:
        thinnest = find_thin_wall(shape, mesh, WALL_MARGIN * min_wall_mm)
    except Exception as exc:
        wall_error = f"{type(exc).__name__}: {exc}"
        warnings.append(f"Wall thickness could not be checked ({wall_error}).")
    thin = thinnest if thinnest and thinnest[0] < min_wall_mm - LIMIT_EPS_MM else None
    if thin:
        warnings.append(f"Wall is {thin[0]:.3f} mm near {thin[1]}, below the {min_wall_mm} mm minimum.")

    return {
        "id": part["id"],
        "name": part["name"],
        "extentsMm": [round(v, 2) for v in extents],
        "volumeMm3": round(vol, 2),
        "surfaceAreaMm2": round(total_area, 2),
        "meanThicknessMm": mean_wall,
        "wallMm": round(thinnest[0], 3) if thinnest else None,
        "wallOk": thin is None and wall_error is None,
        "thinnestWallMm": round(thin[0], 3) if thin else None,
        "thinnestWallAt": thin[1] if thin else None,
        "wallError": wall_error,
        "overhangAreaMm2": round(overhang_area, 2),
        "overhangPct": overhang_pct,
        "needsSupports": overhang_pct > max_overhang_pct,
        "printRotationDeg": part.get("printRotation") or [0, 0, 0],
        "suggestedRotationDeg": suggestion[0] if suggestion else None,
        "suggestedOverhangPct": suggestion[1] if suggestion else None,
        "warnings": warnings,
    }


def run_geospec(
    scene: dict[str, Any],
    shapes: dict[str, Any],
    meshes: dict[str, tm.Trimesh],
    rig: dict[str, Any] | None = None,
    bed: tuple[float, float, float] | None = None,
    *,
    check_swept: bool | None = None,
) -> dict[str, Any]:
    """Run deterministic B-Rep interference, clearance, swept-pose, PCB keep-out, and DFM checks."""
    rig_data = rig or DEFAULT_RIG
    gs = rig_data.get("geospec") or DEFAULT_RIG["geospec"]
    pr = rig_data.get("print") or DEFAULT_RIG["print"]
    pcb = rig_data.get("pcb") or DEFAULT_RIG["pcb"]

    _profile, bed_dims = resolve_bed_dims(rig_data, bed=bed)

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
    swept_enabled = bool(gs.get("checkSweptJoints", True)) if check_swept is None else bool(check_swept)
    swept_samples = int(gs.get("sweptSamples", 7))

    parts = scene["parts"]
    interferences: list[dict[str, Any]] = []
    clearances: list[dict[str, Any]] = []
    errors: list[dict[str, Any]] = []

    def record_error(check: str, subjects: list[str], exc: Exception | str) -> None:
        message = exc if isinstance(exc, str) else f"{type(exc).__name__}: {exc}"
        errors.append({"check": check, "subjects": subjects, "message": message})

    if rig_data.get("_pcbFactsError"):
        record_error("pcbFacts", ["pcb-facts.json"], str(rig_data["_pcbFactsError"]))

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

    swept_interferences: list[dict[str, Any]] = []
    swept_poses_checked = 0
    if swept_enabled and swept_samples > 0 and scene.get("joints"):
        overlapping = {tuple(sorted((i["partA"], i["partB"]))) for i in interferences}
        swept_interferences, swept_errs, swept_poses_checked = check_swept_joints(
            scene,
            shapes,
            meshes,
            ignore_pairs=ignore_pairs | overlapping,  # reported above
            samples_per_joint=swept_samples,
        )
        errors.extend(swept_errs)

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
    swept_violations = len(swept_interferences)
    passed = (
        not interferences
        and swept_violations == 0
        and clearance_violations == 0
        and keep_out_violations == 0
        and wall_violations == 0
        and bounds_ok
        and not errors
    )

    warnings: list[str] = []
    if rig_data.get("_pcbFactsWarning"):
        warnings.append(str(rig_data["_pcbFactsWarning"]))
    if rig_data.get("_pcbPlacementWarning"):
        warnings.append(str(rig_data["_pcbPlacementWarning"]))

    return {
        "passed": passed,
        "summary": {
            "partCount": len(parts),
            "printableCount": len(printability),
            "interferenceCount": len(interferences),
            "sweptViolations": swept_violations,
            "sweptPosesChecked": swept_poses_checked,
            "clearanceViolations": clearance_violations,
            "keepOutViolations": keep_out_violations,
            "wallViolations": wall_violations,
            # None: nothing within 1.5 mm, or no wall below twice the limit
            "smallestGapMm": min((c["distanceMm"] for c in clearances if c["status"] in ("ok", "tight")), default=None),
            "thinnestWallMm": min((p["wallMm"] for p in printability if p["wallMm"] is not None), default=None),
            "errorCount": len(errors),
            "overhangWarnings": overhang_warnings,
            "boundsOk": bounds_ok,
        },
        "errors": errors,
        "warnings": warnings,
        "interferenceChecked": bool(gs.get("checkInterference", True)),
        "ignoredPairs": sorted(list(pair) for pair in ignore_pairs),
        # Strength takes longer and has a check of its own
        "loadsNotChecked": [str(load.get("name")) for load in rig_data.get("loads") or [] if isinstance(load, dict)],
        "pcbFactsPresent": bool(rig_data.get("_pcbFactsPresent")),
        "pcbFactsStale": bool(rig_data.get("_pcbFactsStale")),
        "pcbFactsWarning": rig_data.get("_pcbFactsWarning"),
        "minClearanceMm": min_clearance,
        "minWallMm": min_wall,
        "boundsMm": overall_bounds,
        "maxBoundsMm": max_bounds,
        "bedMm": list(bed_dims),
        "interferences": interferences,
        "sweptInterferences": swept_interferences,
        "clearances": clearances,
        "keepOutChecks": keep_out_checks,
        "printability": printability,
    }


def find_orcaslicer_cli() -> Path | None:
    """Locate an externally installed OrcaSlicer CLI binary (strict AGPLv3 sidecar isolation)."""
    override = (os.environ.get("BENCHFORM_ORCASLICER") or "").strip()
    if override:
        if override.lower() in ("0", "false", "none", "off"):
            return None
        candidate = Path(override)
        return candidate if candidate.is_file() else None
    for name in ("orca-slicer", "OrcaSlicer", "orca-slicer.exe"):
        found = shutil.which(name)
        if found:
            return Path(found)
    candidates = [
        Path(r"C:\Program Files\OrcaSlicer\orca-slicer.exe"),
        Path(r"C:\Program Files\OrcaSlicer\OrcaSlicer.exe"),
        Path("/Applications/OrcaSlicer.app/Contents/MacOS/OrcaSlicer"),
    ]
    for candidate in candidates:
        if candidate.is_file():
            return candidate
    return None


# The machine preset that OrcaSlicer ships for each printer, in its vendor folder. It names its own process preset.
ORCA_PRINTERS: dict[str, tuple[str, str]] = {
    "bambu_a1": ("BBL", "Bambu Lab A1 0.4 nozzle"),
    "bambu_p1s": ("BBL", "Bambu Lab P1S 0.4 nozzle"),
    "bambu_a1_mini": ("BBL", "Bambu Lab A1 mini 0.4 nozzle"),
    "prusa_mk4": ("Prusa", "Prusa MK4S 0.4 nozzle"),
    "voron_350": ("Voron", "Voron 2.4 350 0.4 nozzle"),
}
# Filament presets to look for, best first. Names go on with the printer, as in "Bambu ABS @BBL A1".
ORCA_FILAMENTS: dict[str, tuple[str, ...]] = {
    "pla": ("Bambu PLA Basic", "Prusa Generic PLA", "Generic PLA"),
    "petg": ("Bambu PETG Basic", "Prusa Generic PETG", "Generic PETG"),
    "abs": ("Bambu ABS", "Prusa Generic ABS", "Generic ABS"),
    "tpu": ("Bambu TPU 95A", "Generic TPU"),
}
ORCA_TIMEOUT_SEC = 120


class OrcaError(Exception):
    """OrcaSlicer did not slice the plate. The message says why."""


def _find_orca_profiles(orca: Path, vendor: str) -> Path:
    """Find OrcaSlicer's own presets: beside the program, or in its settings folder once it was opened."""
    program, home = orca.resolve().parent, Path.home()
    folders = [
        program / "resources" / "profiles",  # Windows
        program.parent / "Resources" / "profiles",  # macOS
        program.parent / "resources" / "profiles",  # Linux archive
        program.parent / "share" / "OrcaSlicer" / "profiles",  # Linux package
        Path(os.environ.get("APPDATA") or home / "AppData" / "Roaming") / "OrcaSlicer" / "system",
        home / "Library" / "Application Support" / "OrcaSlicer" / "system",
        Path(os.environ.get("XDG_CONFIG_HOME") or home / ".config") / "OrcaSlicer" / "system",
    ]
    for folder in folders:
        if (folder / vendor).is_dir():
            return folder
    raise OrcaError(f"Its {vendor} printer presets were not found. Open OrcaSlicer once and add the printer there.")


def _load_orca_presets(orca: Path, printer_id: str, material: str) -> dict[str, dict[str, Any]]:
    """Read the machine, process and filament presets for a print. Each file only lists what differs from its parent,
    and OrcaSlicer's command line does not follow that link, so it is resolved here."""
    if printer_id not in ORCA_PRINTERS:
        raise OrcaError("It has no preset for a custom printer.")
    vendor, machine_name = ORCA_PRINTERS[printer_id]
    profiles = _find_orca_profiles(orca, vendor)
    files: dict[tuple[str, str], Path] = {}
    for folder in (profiles / vendor, profiles / "OrcaFilamentLibrary"):
        for kind in ("machine", "process", "filament"):
            for path in (folder / kind).rglob("*.json"):
                files.setdefault((kind, path.stem), path)

    def load(kind: str, name: str) -> dict[str, Any]:
        if (kind, name) not in files:
            raise OrcaError(f"It has no {kind} preset named {name!r}.")
        preset = json.loads(files[kind, name].read_bytes())
        parent = preset.pop("inherits", None)
        return {**(load(kind, parent) if parent else {}), **preset}

    machine = load("machine", machine_name)
    process = load("process", str(machine.get("default_print_profile")))
    process["compatible_printers"] = [machine_name]  # some vendors give a formula, which the command line ignores
    for wanted in ORCA_FILAMENTS[material]:
        for kind, name in files:
            if kind == "filament" and name.split(" @")[0] == wanted:
                filament = load(kind, name)
                if machine_name in filament.get("compatible_printers", []):
                    return {"machine": machine, "process": process, "filament": filament}
    filament = load("filament", f"Generic {material.upper()} @System")
    return {"machine": machine, "process": process, "filament": filament}


def _read_orca_result(gcode_3mf: Path) -> dict[str, Any]:
    """Read the print time and filament use from a sliced plate."""
    try:
        with zipfile.ZipFile(gcode_3mf) as zf:
            info = ET.fromstring(zf.read("Metadata/slice_info.config"))
        values = {m.get("key"): m.get("value") for m in info.iter("metadata")}
        result = {
            "grams": round(float(values["weight"]), 2),
            "meters": round(sum(float(f.get("used_m")) for f in info.iter("filament")), 2),
            "minutes": max(1, round(float(values["prediction"]) / 60.0)),
        }
    except (OSError, KeyError, TypeError, ValueError, zipfile.BadZipFile, ET.ParseError) as exc:
        raise OrcaError(f"Its slice_info.config could not be read ({type(exc).__name__}: {exc}).") from exc
    if not (result["grams"] > 0 and result["meters"] > 0):
        raise OrcaError("Its slice_info.config reports no filament.")
    return result


def _run_orca(orca: Path, work: Path, plate: tm.Scene) -> dict[str, Any]:
    """Slice one plate in a folder that holds the presets, without moving or turning its parts."""
    plate.export(file_obj=str(work / "plate.3mf"))
    command = [str(orca), "--load-settings", "machine.json;process.json", "--load-filaments", "filament.json"]
    command += ["--curr-bed-type", "Textured PEI Plate", "--arrange", "0", "--orient", "0"]
    command += ["--slice", "0", "--export-3mf", "plate.gcode.3mf", "plate.3mf"]
    for path in work.glob("*.log"):
        path.unlink()
    try:
        proc = subprocess.run(
            command,
            cwd=work,  # it writes its logs there
            capture_output=True,
            text=True,
            encoding="utf8",
            errors="replace",
            timeout=ORCA_TIMEOUT_SEC,
            check=False,
        )
    except subprocess.TimeoutExpired:
        raise OrcaError(f"It timed out after {ORCA_TIMEOUT_SEC} s.") from None
    except OSError as exc:
        raise OrcaError(f"It could not be started: {exc}.") from exc
    if proc.returncode != 0:
        log = "\n".join(path.read_text(encoding="utf8", errors="replace") for path in work.glob("*.log"))
        reason = (log.strip() or proc.stderr.strip() or proc.stdout.strip())[-500:]
        raise OrcaError(f"It stopped with code {proc.returncode}: {reason}")
    return _read_orca_result(work / "plate.gcode.3mf")


def _slice_with_orca(
    orca: Path, plate: tm.Scene, printer_id: str, material: str, layer_height_mm: float, infill_pct: int
) -> dict[str, Any]:
    """Slice a packed plate with the presets that OrcaSlicer ships for this printer and material."""
    presets = _load_orca_presets(orca, printer_id, material)
    presets["process"].update(layer_height=f"{layer_height_mm:g}", sparse_infill_density=f"{infill_pct}%")
    with tempfile.TemporaryDirectory() as td:
        work = Path(td)
        for kind, preset in presets.items():
            (work / f"{kind}.json").write_text(json.dumps({**preset, "type": kind, "from": "system"}), encoding="utf8")
        try:
            result = _run_orca(orca, work, plate)
        except OrcaError as exc:
            if "slicing or export error" not in str(exc):
                raise
            # It does not say which part it could not slice, so try them one by one.
            refused = []
            for name, mesh in plate.geometry.items():
                try:
                    _run_orca(orca, work, tm.Scene({name: mesh}))
                except OrcaError:
                    refused.append(name)
            if not refused:
                raise
            raise OrcaError(
                f"It cannot slice {', '.join(refused)}. The usual reason is an empty first layer, because the part rests "
                "on an edge or a point. Turn it onto a flat side with print_rotation, or give it one."
            ) from None
    return {**result, "presets": {kind: preset["name"] for kind, preset in presets.items()}}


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
    include_printability: bool = True,
    run_orca: bool = True,
) -> dict[str, Any]:
    """Pack printable parts onto a build plate, optionally run OrcaSlicer CLI, and return print telemetry."""
    rig_data = rig or DEFAULT_RIG
    pr = rig_data.get("print") or DEFAULT_RIG["print"]
    gs = rig_data.get("geospec") or DEFAULT_RIG["geospec"]

    profile, bed = resolve_bed_dims(rig_data, printer=printer)

    mat_id = (material or pr.get("material") or "pla").lower()
    if mat_id not in MATERIALS:
        raise ValueError(f"Unknown material: {mat_id!r}. Valid: {sorted(MATERIALS)}")
    mat = MATERIALS[mat_id]

    raw_layer = layer_height_mm if layer_height_mm is not None else pr.get("layerHeightMm", 0.2)
    try:
        layer_h = float(raw_layer)
    except (TypeError, ValueError) as exc:
        raise ValueError(
            f"layer_height_mm must be finite and between 0.04 and 1.2 mm (got {raw_layer!r}). Typical FDM values: 0.12, 0.16, 0.20, 0.28."
        ) from exc
    if not math.isfinite(layer_h) or not (0.04 <= layer_h <= 1.2):
        raise ValueError(
            f"layer_height_mm must be finite and between 0.04 and 1.2 mm (got {raw_layer!r}). Typical FDM values: 0.12, 0.16, 0.20, 0.28."
        )

    raw_infill = infill_pct if infill_pct is not None else pr.get("infillPct", 20)
    try:
        infill = int(raw_infill)
    except (TypeError, ValueError) as exc:
        raise ValueError(
            f"infill_pct must be an integer between 0 and 100 (got {raw_infill!r}). Typical values: 15-25."
        ) from exc
    if not (0 <= infill <= 100):
        raise ValueError(
            f"infill_pct must be an integer between 0 and 100 (got {raw_infill!r}). Typical values: 15-25."
        )

    overhang_angle = float(pr.get("overhangAngleDeg", 45.0))
    max_overhang_pct = float(gs.get("maxOverhangPct", 35.0))
    min_wall = float(gs.get("minWallMm", 0.8))

    printable = [p for p in scene["parts"] if p["role"] == "print"]
    if not printable:
        return {
            "passed": False,
            "slicerBackend": "benchform-analytical",
            "orcaAvailable": find_orcaslicer_cli() is not None,
            "orcaError": None,
            "error": "No printable parts (role='print') in assembly.",
            "printer": profile,
            "material": mat,
        }

    fits = True
    fit_error = None
    offsets: dict[str, list[float]] = {}
    try:
        offsets = pack_fn(scene["parts"], meshes, bed=bed)
    except ValueError as exc:
        fits = False
        fit_error = str(exc)

    total_vol_cm3 = sum(float(p["volume"]) for p in printable) / 1000.0
    printed = {p["id"]: print_mesh(p, meshes[p["id"]]) for p in printable}
    max_z = max(float(m.extents[2]) for m in printed.values())
    layers = max(1, math.ceil(max_z / layer_h))
    fill_frac = min(1.0, 0.34 + 0.66 * (infill / 100.0))
    mass_g = round(total_vol_cm3 * mat["density"] * fill_frac, 2)
    filament_m = round(mass_g / (mat["density"] * math.pi * 0.875 * 0.875), 2)
    est_minutes = max(4, round(total_vol_cm3 * (0.2 / layer_h) * (0.55 + 0.45 * infill / 100.0) * 1.65 / mat["speed"] + 4))

    part_reports: list[dict[str, Any]] = []
    overhang_warnings: list[str] = []
    if include_printability:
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
    orca = find_orcaslicer_cli()
    orca_error: str | None = None
    orca_presets: dict[str, str] | None = None

    if fits:
        plate = tm.Scene()
        min_x = min_y = 1e9
        max_x = max_y = -1e9
        for p in printable:
            m = printed[p["id"]].copy()
            m.apply_translation(offsets[p["id"]])
            min_x = min(min_x, float(m.bounds[0][0]))
            min_y = min(min_y, float(m.bounds[0][1]))
            max_x = max(max_x, float(m.bounds[1][0]))
            max_y = max(max_y, float(m.bounds[1][1]))
            if output_3mf or (run_orca and orca is not None):
                plate.add_geometry(m, node_name=p["id"], geom_name=p["id"])
        footprint = [round(max_x - min_x, 2), round(max_y - min_y, 2)]

        if output_3mf or (run_orca and orca is not None):
            if output_3mf:
                target_3mf = output_3mf.resolve()
                target_3mf.parent.mkdir(parents=True, exist_ok=True)
                plate.export(file_obj=str(target_3mf))
                exported_3mf = str(target_3mf)

            if run_orca and orca is not None:
                try:
                    sliced = _slice_with_orca(orca, plate, profile["id"], mat_id, layer_h, infill)
                except (OrcaError, OSError, ValueError) as exc:
                    orca_error = (
                        f"OrcaSlicer ({orca}) did not slice this plate, so the numbers are Benchform's rough "
                        f"estimates. {exc} Set BENCHFORM_ORCASLICER=0 to turn OrcaSlicer off."
                    )
                else:
                    slicer_backend = "orcaslicer-cli"
                    orca_presets = sliced["presets"]
                    mass_g, filament_m, est_minutes = sliced["grams"], sliced["meters"], sliced["minutes"]

    return {
        "passed": fits,
        "fitError": fit_error,
        "slicerBackend": slicer_backend,
        "orcaAvailable": orca is not None,
        "orcaError": orca_error,
        "orcaPresets": orca_presets,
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
