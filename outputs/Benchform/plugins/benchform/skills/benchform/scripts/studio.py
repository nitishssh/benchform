# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2","python-fcl==0.7.0.11"]
# ///
"""Benchform local 3D CAD studio server, multi-joint MuJoCo solver, and manufacturing exporter."""

from __future__ import annotations

import argparse
import gzip
import io
import json
import math
import re
import runpy
import secrets
import shutil
import sys
import tempfile
import threading
import time
import urllib.parse
import webbrowser
import zipfile
from collections import OrderedDict
from contextlib import nullcontext
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from types import SimpleNamespace
from typing import Any
from xml.sax.saxutils import escape as xml_escape

import cadquery as cq
import mujoco as mj
import numpy as np
import trimesh as tm

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))
import geospec as gs
import lab
import loads
import pcb_bridge
from experiments import Log, Status, read_json, set_approval, shape_hash
from goal import read_goal

ASSETS = SCRIPTS_DIR.parent / "assets"
HEX_COLOR_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
PART_KEY_RE = re.compile(r"^[a-z][a-z0-9_-]*$")
JOINT_ID_RE = re.compile(r"^[a-zA-Z][a-zA-Z0-9_-]*$")
FLAT_PCB_FILE_RE = re.compile(r"^[a-zA-Z0-9._-]+$")
ALLOWED_PCB_MIMES: dict[str, str] = {
    ".glb": "model/gltf-binary",
    ".gltf": "model/gltf+json",
    ".svg": "image/svg+xml; charset=utf-8",
    ".json": "application/json; charset=utf-8",
}
MAX_POST_BYTES = 65_536
MAX_PCB_FILE_BYTES = 25 * 1024 * 1024
SLICE_CACHE_MAX = 16
GZIP_MIN_BYTES = 4_096

PRINTER_PROFILES = gs.PRINTER_PROFILES
DEFAULT_BED: tuple[float, float, float] = (256.0, 256.0, 256.0)


def _normalize_joints(
    raw_joints: Any,
    legacy_joint: Any,
    part_ids: set[str],
) -> tuple[list[dict[str, Any]], dict[str, Any] | None]:
    """Validate and normalize progressive-disclosure joints[] or legacy single joint into canonical schema."""
    if raw_joints is not None and legacy_joint is not None:
        raise ValueError(
            "model.py defines both 'joints' and legacy 'joint'; remove legacy 'joint' when using 'joints'."
        )

    items: list[dict[str, Any]] = []
    if raw_joints is not None:
        if not isinstance(raw_joints, list):
            raise ValueError("joints must be a list of joint dictionaries.")
        items = list(raw_joints)
    elif legacy_joint is not None:
        if not isinstance(legacy_joint, dict):
            raise ValueError("joint must be a dictionary.")
        items = [legacy_joint]

    if not items:
        return [], None

    normalized: list[dict[str, Any]] = []
    seen_ids: set[str] = set()
    assigned_parts: set[str] = set()

    for idx, raw in enumerate(items):
        if not isinstance(raw, dict):
            raise ValueError(f"Joint entry #{idx} must be a dictionary.")
        jid = str(raw.get("id") or raw.get("name") or f"joint_{idx}").strip()
        if not JOINT_ID_RE.fullmatch(jid):
            jid_clean = re.sub(r"[^a-zA-Z0-9_-]+", "_", jid).strip("_") or f"joint_{idx}"
            if not jid_clean[0].isalpha():
                jid_clean = f"j_{jid_clean}"
            jid = jid_clean
        if jid in seen_ids:
            raise ValueError(f"Duplicate joint id: {jid!r}.")
        seen_ids.add(jid)

        name = str(raw.get("name") or jid)
        jtype = str(raw.get("type") or "hinge").lower()
        if jtype not in ("hinge", "slide"):
            raise ValueError(f"Joint {jid!r} has invalid type {jtype!r}; expected 'hinge' or 'slide'.")

        raw_parts = raw.get("parts")
        if raw_parts is None and "part" in raw:
            raw_parts = [raw["part"]]
        if raw_parts is None and "moving" in raw:
            raw_parts = raw["moving"]
        if not isinstance(raw_parts, (list, tuple)) or not raw_parts:
            raise ValueError(f"Joint {jid!r} must specify non-empty 'parts' (or 'part' / 'moving').")
        parts = [str(p) for p in raw_parts]
        unknown = [p for p in parts if p not in part_ids]
        if unknown:
            raise ValueError(
                f"Joint {jid!r} references unknown part(s) {unknown}; valid part IDs: {sorted(part_ids)}."
            )
        dup_parts = [p for p in parts if p in assigned_parts]
        if dup_parts:
            raise ValueError(f"Part(s) {dup_parts} cannot be owned by multiple joints (conflict on {jid!r}).")
        assigned_parts.update(parts)

        if "limits" in raw and raw["limits"] is not None:
            lim = raw["limits"]
            if not isinstance(lim, (list, tuple)) or len(lim) != 2:
                raise ValueError(f"Joint {jid!r} limits must be [min, max] (got {lim!r}).")
            lo, hi = float(lim[0]), float(lim[1])
        elif "limit" in raw and raw["limit"] is not None:
            lim_val = abs(float(raw["limit"]))
            lo, hi = -lim_val, lim_val
        else:
            raise ValueError(f"Joint {jid!r} must specify 'limits': [min, max] (or scalar 'limit').")
        if not (math.isfinite(lo) and math.isfinite(hi)) or lo > hi:
            raise ValueError(f"Joint {jid!r} has invalid limits [{lo}, {hi}].")

        pivot_raw = raw.get("pivotMm") if "pivotMm" in raw else raw.get("pivot")
        pivot = [float(v) for v in (pivot_raw if pivot_raw is not None else [0.0, 0.0, 0.0])]
        if len(pivot) != 3 or not all(math.isfinite(v) for v in pivot):
            raise ValueError(f"Joint {jid!r} pivotMm must be 3 finite numbers [x, y, z].")

        axis_raw = raw.get("axis") if raw.get("axis") is not None else [0.0, 0.0, 1.0]
        axis = [float(v) for v in axis_raw]
        if len(axis) != 3 or not all(math.isfinite(v) for v in axis) or math.sqrt(sum(v * v for v in axis)) < 1e-9:
            raise ValueError(f"Joint {jid!r} axis must be a non-zero 3-vector.")

        initial_raw = raw.get("initial") if "initial" in raw else raw.get("default", 0.0)
        initial = float(initial_raw)
        if not math.isfinite(initial) or not (lo - 1e-6 <= initial <= hi + 1e-6):
            raise ValueError(f"Joint {jid!r} initial value {initial} must lie within limits [{lo}, {hi}].")

        damping = float(raw.get("damping", 0.004))
        torque = float(raw.get("torque", 0.03))
        if not math.isfinite(damping) or damping < 0:
            raise ValueError(f"Joint {jid!r} damping must be >= 0.")
        if not math.isfinite(torque) or torque <= 0:
            raise ValueError(f"Joint {jid!r} torque must be > 0.")

        parent = raw.get("parent")
        parent_id = str(parent) if parent is not None and str(parent).strip() else None

        entry: dict[str, Any] = {
            "id": jid,
            "name": name,
            "parent": parent_id,
            "type": jtype,
            "parts": parts,
            "pivotMm": pivot,
            "axis": axis,
            "limits": [lo, hi],
            "initial": initial,
            "damping": damping,
            "torque": torque,
            "unit": "deg" if jtype == "hinge" else "mm",
        }
        if "inertia" in raw and raw["inertia"] is not None:
            entry["inertia"] = float(raw["inertia"])
        normalized.append(entry)

    # Validate parent references & detect cycles cleanly with exact cycle path
    by_id = {j["id"]: j for j in normalized}
    for j in normalized:
        p = j["parent"]
        if p is not None and p not in by_id:
            raise ValueError(
                f"Joint {j['id']!r} references unknown parent {p!r}; valid joint IDs: {sorted(by_id)}."
            )

    state: dict[str, int] = {}  # 0=unvisited, 1=visiting, 2=done
    path_stack: list[str] = []

    def dfs(jid: str) -> None:
        state[jid] = 1
        path_stack.append(jid)
        p = by_id[jid]["parent"]
        if p is not None:
            if state.get(p) == 1:
                cycle = path_stack[path_stack.index(p) :] + [p]
                raise ValueError(
                    f"Cyclic joint parent chain detected: {' -> '.join(cycle)}. Fix: set parent=None on the root joint."
                )
            if state.get(p, 0) == 0:
                dfs(p)
        path_stack.pop()
        state[jid] = 2

    for j in normalized:
        if state.get(j["id"], 0) == 0:
            dfs(j["id"])

    # Preserve legacy single-joint shim when input used legacy_joint OR single origin Z-hinge
    shim: dict[str, Any] | None = None
    if legacy_joint is not None:
        shim = dict(legacy_joint)
    elif len(normalized) == 1:
        j0 = normalized[0]
        if (
            j0["type"] == "hinge"
            and j0["parent"] is None
            and all(abs(v) < 1e-6 for v in j0["pivotMm"])
            and abs(j0["axis"][0]) < 1e-6
            and abs(j0["axis"][1]) < 1e-6
            and abs(abs(j0["axis"][2]) - 1.0) < 1e-6
            and abs(j0["limits"][0] + j0["limits"][1]) < 1e-6
        ):
            shim = {
                "name": j0["name"],
                "moving": list(j0["parts"]),
                "limit": abs(j0["limits"][1]),
                "inertia": j0.get("inertia", 1e-4),
                "damping": j0["damping"],
                "torque": j0["torque"],
            }

    return normalized, shim


def _link_si_inertial(joint: dict[str, Any], meshes: dict[str, tm.Trimesh]) -> tuple[list[float], float, list[float]]:
    """Compute SI body-local (com_m, mass_kg, fullinertia_6) from watertight part meshes (mm -> m)."""
    pivot_mm = np.asarray(joint["pivotMm"], dtype=float)
    if "inertia" in joint and joint["inertia"] is not None:
        val = max(float(joint["inertia"]), 1e-9)
        return [0.0, 0.0, 0.0], 0.1, [val, val, val, 0.0, 0.0, 0.0]

    density = 1240.0  # kg/m^3 (PLA/PETG baseline)
    total_mass = 0.0
    com_weighted = np.zeros(3, dtype=float)
    part_entries: list[tuple[float, np.ndarray, np.ndarray]] = []

    for pid in joint["parts"]:
        mesh = meshes[pid]
        vol_mm3 = max(float(mesh.volume), 1e-3)
        mass_i = max(vol_mm3 * 1e-9 * density, 1e-4)
        com_i_m = (np.asarray(mesh.center_mass, dtype=float) - pivot_mm) * 1e-3
        # trimesh moment_inertia is in mm^5 for unit density; convert to kg*m^2 (1e-15 * density)
        iner_i = np.asarray(mesh.moment_inertia, dtype=float) * (1e-15 * density)
        total_mass += mass_i
        com_weighted += mass_i * com_i_m
        part_entries.append((mass_i, com_i_m, iner_i))

    com_m = com_weighted / total_mass
    # Combine via parallel-axis theorem about link COM
    iner_total = np.zeros((3, 3), dtype=float)
    for mass_i, com_i_m, iner_i in part_entries:
        r = com_i_m - com_m
        r2 = float(np.dot(r, r))
        iner_total += iner_i + mass_i * (r2 * np.eye(3) - np.outer(r, r))

    # Symmetrize & clamp eigenvalues >= 1e-9 so MuJoCo always accepts positive-definite fullinertia
    iner_sym = 0.5 * (iner_total + iner_total.T)
    eigvals, eigvecs = np.linalg.eigh(iner_sym)
    eigvals = np.maximum(eigvals, 1e-9)
    # Enforce triangle inequality I_a + I_b > I_c for rigid-body physicality
    order = np.argsort(eigvals)
    if eigvals[order[0]] + eigvals[order[1]] <= eigvals[order[2]]:
        eigvals[order[0]] = max(eigvals[order[0]], 0.51 * eigvals[order[2]])
        eigvals[order[1]] = max(eigvals[order[1]], 0.51 * eigvals[order[2]])
    iner_pd = eigvecs @ np.diag(eigvals) @ eigvecs.T

    fullinertia = [
        float(iner_pd[0, 0]),
        float(iner_pd[1, 1]),
        float(iner_pd[2, 2]),
        float(iner_pd[0, 1]),
        float(iner_pd[0, 2]),
        float(iner_pd[1, 2]),
    ]
    return [float(c) for c in com_m], max(total_mass, 1e-4), fullinertia


def _build_mjcf(joints: list[dict[str, Any]], meshes: dict[str, tm.Trimesh], *, gravity: bool = False) -> str:
    """Build nested parent-child MJCF XML in SI units (meters, kg, kg*m^2)."""
    by_id = {j["id"]: j for j in joints}
    children: dict[str | None, list[dict[str, Any]]] = {}
    for j in joints:
        children.setdefault(j["parent"], []).append(j)

    def render_body(j: dict[str, Any], parent_pivot_mm: np.ndarray) -> str:
        pivot_mm = np.asarray(j["pivotMm"], dtype=float)
        rel_m = (pivot_mm - parent_pivot_mm) * 1e-3
        com_m, mass_kg, fi = _link_si_inertial(j, meshes)
        axis = np.asarray(j["axis"], dtype=float)
        axis = axis / float(np.linalg.norm(axis))
        lo, hi = j["limits"]
        if j["type"] == "slide":
            range_str = f"{lo * 1e-3:.6f} {hi * 1e-3:.6f}"
        else:
            range_str = f"{lo:.6f} {hi:.6f}"
        name_attr = xml_escape(j["id"])
        child_xml = "".join(render_body(c, pivot_mm) for c in children.get(j["id"], []))
        return (
            f'<body name="b_{name_attr}" pos="{rel_m[0]:.6f} {rel_m[1]:.6f} {rel_m[2]:.6f}">'
            f'<inertial pos="{com_m[0]:.6f} {com_m[1]:.6f} {com_m[2]:.6f}" '
            f'mass="{mass_kg:.6f}" '
            f'fullinertia="{fi[0]:.9e} {fi[1]:.9e} {fi[2]:.9e} {fi[3]:.9e} {fi[4]:.9e} {fi[5]:.9e}"/>'
            f'<joint name="j_{name_attr}" type="{j["type"]}" '
            f'axis="{axis[0]:.6f} {axis[1]:.6f} {axis[2]:.6f}" '
            f'range="{range_str}" limited="true" damping="{j["damping"]:.6f}"/>'
            f"{child_xml}</body>"
        )

    grav = "0 0 -9.81" if gravity else "0 0 0"
    roots_xml = "".join(render_body(r, np.zeros(3, dtype=float)) for r in children.get(None, []))
    return f'<mujoco><compiler angle="degree"/><option timestep="0.002" gravity="{grav}"/><worldbody>{roots_xml}</worldbody></mujoco>'


def simulate_motion(
    joints: list[dict[str, Any]],
    meshes: dict[str, tm.Trimesh],
) -> tuple[list[float], dict[str, Any] | None]:
    """Run MuJoCo multi-joint trajectory sweep and emit legacy track + canonical column-major M_delta transforms."""
    if not joints:
        return [], None

    # Use gravity for multi-joint mechanisms (2+ joints or explicit custom pivots); keep zero-gravity for legacy single origin Z-hinge
    use_gravity = len(joints) > 1 or any(
        j["type"] == "slide" or any(abs(v) > 1e-6 for v in j["pivotMm"]) for j in joints
    )
    xml = _build_mjcf(joints, meshes, gravity=use_gravity)
    model = mj.MjModel.from_xml_string(xml)
    data = mj.MjData(model)

    # Map MuJoCo qpos/dof indices cleanly by joint name
    j_indices: list[tuple[dict[str, Any], int, int]] = []
    for j in joints:
        mj_id = mj.mj_name2id(model, mj.mjtObj.mjOBJ_JOINT, f"j_{j['id']}")
        q_adr = int(model.jnt_qposadr[mj_id])
        d_adr = int(model.jnt_dofadr[mj_id])
        init_val = float(j["initial"])
        data.qpos[q_adr] = init_val * 1e-3 if j["type"] == "slide" else math.radians(init_val)
        j_indices.append((j, q_adr, d_adr))
    mj.mj_forward(model, data)

    def sample_frame() -> tuple[list[float], dict[str, list[float]]]:
        q_vals: list[float] = []
        pose: dict[str, float] = {}
        for j, q_adr, _d_adr in j_indices:
            raw_q = float(data.qpos[q_adr])
            val = round(raw_q * 1e3, 4) if j["type"] == "slide" else round(math.degrees(raw_q), 4)
            q_vals.append(val)
            pose[j["id"]] = val
        deltas = gs.compute_fk_deltas(joints, pose)
        mats = {pid: gs.matrix4_to_col_major(mat) for pid, mat in deltas.items()}
        return q_vals, mats

    qpos_frames: list[list[float]] = []
    transforms: dict[str, list[list[float]]] = {pid: [] for j in joints for pid in j["parts"]}

    def record_frame() -> None:
        q_vals, mats = sample_frame()
        qpos_frames.append(q_vals)
        for pid, mat16 in mats.items():
            transforms[pid].append(mat16)

    record_frame()

    # Sweep targets: hi -> lo -> initial (keeps exact 226-sample cadence for single-joint legacy models)
    steps_per_phase = 750 if len(joints) == 1 else 450
    sample_stride = 10
    total_step = 0
    for phase_idx in range(3):
        targets: list[float] = []
        for j, _q_adr, _d_adr in j_indices:
            lo, hi = j["limits"]
            t_val = hi if phase_idx == 0 else (lo if phase_idx == 1 else j["initial"])
            targets.append(t_val * 1e-3 if j["type"] == "slide" else math.radians(t_val))

        for step in range(steps_per_phase):
            total_step += 1
            for (j, q_adr, d_adr), target in zip(j_indices, targets):
                err = target - float(data.qpos[q_adr])
                vel = float(data.qvel[d_adr])
                kp = 4.0 if j["type"] == "slide" else 0.08
                kd = 0.25 if j["type"] == "slide" else 0.004
                force = kp * err - kd * vel
                lim_f = float(j["torque"])
                data.qfrc_applied[d_adr] = max(-lim_f, min(lim_f, force))
            mj.mj_step(model, data)
            if not (np.isfinite(data.qpos).all() and np.isfinite(data.qvel).all()):
                raise RuntimeError(
                    f"MuJoCo simulation diverged at step {total_step} (check joint damping, torque, or inertia)."
                )
            if step % sample_stride == sample_stride - 1:
                record_frame()

    legacy_track: list[float] = (
        [frame[0] for frame in qpos_frames] if joints[0]["type"] == "hinge" else []
    )
    motion_payload = {
        "fps": 50,
        "joints": [j["id"] for j in joints],
        "qpos": qpos_frames,
        "transforms": transforms,
    }
    return legacy_track, motion_payload


def motion(j: dict[str, Any] | None) -> list[float]:
    """Legacy single-joint helper preserved for direct callers."""
    if not j:
        return []
    joints, _ = _normalize_joints(None, j, set(j.get("moving") or []))
    track, _ = simulate_motion(joints, {})
    return track


def _print_rotations(raw: Any, roles: dict[str, str]) -> dict[str, list[float]]:
    """Validate model.py print_rotation: {part_id: [rx, ry, rz]} in degrees, applied about X, then Y, then Z."""
    if raw is None:
        return {}
    if not isinstance(raw, dict):
        raise ValueError("print_rotation must be a dict such as {'lid': [180, 0, 0]}.")
    rotations: dict[str, list[float]] = {}
    for key, angles in raw.items():
        if roles.get(key) != "print":
            printable = sorted(k for k, role in roles.items() if role == "print")
            raise ValueError(f"print_rotation names {key!r}, which is not a printable part. Printable: {printable}.")
        if (
            not isinstance(angles, (list, tuple))
            or len(angles) != 3
            or any(type(a) not in (int, float) or not math.isfinite(a) for a in angles)
        ):
            raise ValueError(f"print_rotation[{key!r}] must be three angles in degrees [rx, ry, rz] (got {angles!r}).")
        if any(angles):
            rotations[key] = list(angles)
    return rotations


def evaluate(m: SimpleNamespace, p: dict[str, Any]) -> tuple[dict[str, Any], dict[str, Any], dict[str, Any]]:
    """Validate parameters, build CadQuery shapes, tessellate meshes, and simulate multi-joint motion."""
    if not isinstance(p, dict) or p.keys() != m.params.keys():
        raise ValueError("Parameter list changed. Start a new revision file.")
    for key, (label, _default, lo, hi, _step) in m.params.items():
        val = p[key]
        if type(val) not in (float, int) or not math.isfinite(val) or not lo <= val <= hi:
            raise ValueError(f"{label} must be within {lo} to {hi} mm (got {val!r}).")

    parts: list[dict[str, Any]] = []
    shapes: dict[str, Any] = {}
    meshes: dict[str, Any] = {}

    for key, name, shape, color, role in m.build(p):
        if not PART_KEY_RE.fullmatch(key):
            raise ValueError(
                f"Invalid part key {key!r}: must start with a lowercase letter and contain only a-z, 0-9, _, -."
            )
        if key in shapes:
            raise ValueError(f"Duplicate part key {key!r} returned by build(p).")
        if role not in ("print", "reference", "buy"):
            raise ValueError(f"Part {key!r} has invalid role {role!r}; expected 'print', 'reference', or 'buy'.")
        if not isinstance(color, str) or not HEX_COLOR_RE.fullmatch(color):
            raise ValueError(f"{name} ({key}) has an invalid hex color: {color!r} (expected '#rrggbb').")
        if not shape.isValid() or not shape.Solids() or shape.Volume() <= 0:
            raise ValueError(f"{name} ({key}) has invalid geometry (no valid positive-volume solid).")

        vertices, faces = shape.tessellate(0.04, 0.12)
        mesh = tm.Trimesh([v.toTuple() for v in vertices], faces)
        if not mesh.is_volume:
            raise ValueError(
                f"{name} ({key}) needs a closed, oriented watertight mesh (avoid OCCT sphere poles or 360-deg spline revolves)."
            )

        shapes[key] = shape
        meshes[key] = mesh
        parts.append(
            dict(
                id=key,
                name=name,
                color=color,
                role=role,
                volume=round(shape.Volume(), 2),
                size=mesh.extents.round(2).tolist(),
                bounds=[mesh.bounds[0].round(3).tolist(), mesh.bounds[1].round(3).tolist()],
                v=mesh.vertices.flatten().tolist(),
                f=mesh.faces.flatten().tolist(),
            )
        )

    rotations = _print_rotations(getattr(m, "print_rotation", None), {part["id"]: part["role"] for part in parts})
    for part in parts:
        if part["id"] in rotations:
            part["printRotation"] = rotations[part["id"]]

    joints, legacy_joint = _normalize_joints(
        getattr(m, "joints", None),
        getattr(m, "joint", None),
        set(shapes.keys()),
    )
    track, motion_payload = simulate_motion(joints, meshes)

    pcb_placement_fn = getattr(m, "pcb_placement", None)
    pcb_placement = None
    if callable(pcb_placement_fn):
        pcb_placement = gs._normalize_placement(pcb_placement_fn(p))

    scene = dict(
        title=m.title,
        params=m.params,
        p=p,
        parts=parts,
        steps=m.steps,
        assembly=getattr(m, "assembly", None),
        printers=list(PRINTER_PROFILES.values()),
        materials=list(gs.MATERIALS.values()),
        joint=legacy_joint,
        joints=joints,
        track=track,
        motion=motion_payload,
        pcbPlacement=pcb_placement,
    )
    return scene, shapes, meshes


def pack_plate(
    parts: list[dict[str, Any]],
    meshes: dict[str, Any],
    bed: tuple[float, float, float] = DEFAULT_BED,
    margin: float = 5.0,
    gap: float = 6.0,
) -> dict[str, list[float]]:
    """Pack printable parts, turned the way they print, onto a build plate in rows, centered on the bed."""
    bed_x, bed_y, bed_z = bed
    x = margin
    y = margin
    row_depth = 0.0
    placed: list[tuple[str, float, float, Any]] = []
    max_x = margin
    max_y = margin

    for part in parts:
        if part["role"] != "print":
            continue
        key = part["id"]
        mesh = gs.print_mesh(part, meshes[key])
        w, l, h = (float(v) for v in mesh.extents)
        if x > margin and x + w > bed_x - margin:
            x = margin
            y += row_depth + gap
            row_depth = 0.0
        if x + w > bed_x - margin or y + l > bed_y - margin or h > bed_z:
            raise ValueError(
                f"Parts exceed the {int(bed_x)} × {int(bed_y)} × {int(bed_z)} mm build plate."
            )
        placed.append((key, x, y, mesh.bounds[0]))
        max_x = max(max_x, x + w)
        max_y = max(max_y, y + l)
        x += w + gap
        row_depth = max(row_depth, l)

    if not placed:
        return {}

    used_w = max_x - margin
    used_l = max_y - margin
    shift_x = max(margin, (bed_x - used_w) / 2.0) - margin
    shift_y = max(margin, (bed_y - used_l) / 2.0) - margin

    offsets: dict[str, list[float]] = {}
    for key, px, py, bmin in placed:
        offsets[key] = [
            round(px + shift_x - float(bmin[0]), 4),
            round(py + shift_y - float(bmin[1]), 4),
            round(-float(bmin[2]), 4),
        ]
    return offsets


def package(
    result: tuple[dict[str, Any], dict[str, Any], dict[str, Any]],
    bed: tuple[float, float, float] = DEFAULT_BED,
) -> bytes:
    """Pack STEP assembly, per-part STLs, 3MF build plate, and build.json into a ZIP."""
    scene, shapes, meshes = result
    plate = tm.Scene()
    offsets = pack_plate(scene["parts"], meshes, bed=bed)

    with tempfile.TemporaryDirectory() as tmp_dir:
        folder = Path(tmp_dir)
        assy = cq.Assembly(name="Model")
        for part in scene["parts"]:
            key = part["id"]
            rgb = tuple(v / 255 for v in bytes.fromhex(part["color"].lstrip("#")))
            assy.add(shapes[key], name=key, color=cq.Color(*rgb))
            if part["role"] != "print":
                continue

            mesh = gs.print_mesh(part, meshes[key]).copy()
            mesh.apply_translation(offsets[key])
            mesh.export(folder / f"{key}.stl")
            plate.add_geometry(mesh, node_name=key, geom_name=key)

        if len(plate.geometry):
            plate.export(file_obj=str(folder / "plate.3mf"))
        assy.export(str(folder / "assembly.step"))
        build_meta = {
            **scene,
            "bed": list(bed),
            "plateOffsets": offsets,
            "parts": [
                {k: v for k, v in part.items() if k not in ("v", "f")}
                for part in scene["parts"]
            ],
        }
        (folder / "build.json").write_text(json.dumps(build_meta, indent=2, allow_nan=False), encoding="utf8")

        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
            for item in sorted(folder.iterdir()):
                zf.write(item, item.name)
        return buf.getvalue()


def _atomic_write_json(path: Path, data: Any) -> None:
    """Atomically write UTF-8 JSON to disk with Windows PermissionError retry backoff."""
    tmp_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf8",
            dir=path.parent,
            prefix=".revisions-",
            suffix=".tmp",
            delete=False,
        ) as tmp:
            tmp_path = Path(tmp.name)
            json.dump(data, tmp, indent=2, allow_nan=False)
            tmp.flush()
        for attempt in range(5):
            try:
                tmp_path.replace(path)
                tmp_path = None
                return
            except PermissionError:
                if attempt == 4:
                    raise
                time.sleep(0.025 * (attempt + 1))
    finally:
        if tmp_path is not None and tmp_path.exists():
            try:
                tmp_path.unlink()
            except OSError:
                pass


def _file_signature(path: Path) -> tuple[int, int]:
    """Return a fast (mtime_ns, size) signature for change detection."""
    if not path.exists():
        return (0, 0)
    st = path.stat()
    return (st.st_mtime_ns, st.st_size)


def load_model(model_path: Path, rig: dict[str, Any] | None = None) -> SimpleNamespace:
    """Execute a local model.py file with optional RIG context and validate required attributes."""
    init_globals = {"RIG": rig} if rig is not None else {}
    ns = SimpleNamespace(**runpy.run_path(str(model_path), init_globals=init_globals))
    for required in ("title", "params", "steps", "build"):
        if not hasattr(ns, required):
            raise ValueError(f"{model_path.name} is missing required attribute '{required}'.")
    return ns


def _default_params(m: SimpleNamespace) -> dict[str, Any]:
    return {k: v[1] for k, v in m.params.items()}


def _merge_new_defaults(
    versions: list[dict[str, Any]], baseline: dict[str, Any], defaults: dict[str, Any]
) -> list[dict[str, Any]]:
    """Let defaults edited in model.py since `baseline` win over the saved version, as a new in-memory version."""
    latest = versions[-1]
    if latest.keys() != defaults.keys():
        return versions
    changed = {k: v for k, v in defaults.items() if k in baseline and baseline[k] != v and latest[k] != v}
    return [*versions, {**latest, **changed}] if changed else versions


def _has_pcb_declared(rig: dict[str, Any]) -> bool:
    pcb = rig.get("pcb") or {}
    return bool(
        pcb.get("entry")
        or pcb.get("boardOutlineMm")
        or pcb.get("mountingHolesMm")
        or pcb.get("keepOutsMm")
        or rig.get("_pcbFactsPresent")
    )


class ModelSession:
    """Thread-safe state holder for a Benchform project, rig.json, pcb-facts, revisions, live reload, and caches."""

    def __init__(self, root: Path, demo: bool = False, eager_eval: bool = True) -> None:
        self.root = root.resolve()
        self.rig_path = self.root / "rig.json"
        self.history_path = self.root / "revisions.json"
        self.baseline_path = self.root / "revisions.defaults.json"
        self.pcb_facts_path = self.root / ".benchform" / "pcb-facts.json"
        self._lock = threading.RLock()
        self._geospec_lock = threading.Lock()
        self._slice_lock = threading.Lock()
        self._reachy_lock = threading.Lock()
        self._reachy = None
        self._lab_lock = threading.Lock()
        self._log = Log(self.root)

        if demo and not (self.root / "model.py").exists() and not (self.root / "cad" / "model.py").exists():
            self.root.mkdir(exist_ok=True, parents=True)
            shutil.copyfile(ASSETS / "model.py", self.root / "model.py")

        self.rig = gs.load_rig(self.root)
        self.model_path = gs.resolve_model_path(self.root, self.rig)
        if not self.model_path.is_file():
            raise FileNotFoundError(
                f"Model file not found: {self.model_path}. Create model.py (or set rig.json cad.entry) or run with --demo."
            )

        self.module = load_model(self.model_path, self.rig)
        self._model_sig = self._current_sig()

        if self.history_path.exists():
            try:
                loaded = json.loads(self.history_path.read_text(encoding="utf8"))
            except json.JSONDecodeError as exc:
                raise ValueError(f"Invalid JSON in {self.history_path.name}: {exc}") from exc
            if not isinstance(loaded, list) or not loaded:
                raise ValueError(f"{self.history_path.name} must contain a non-empty list of parameter snapshots.")
            self.versions: list[dict[str, Any]] = _merge_new_defaults(
                loaded, self._baseline(loaded), _default_params(self.module)
            )
        else:
            self.versions = [_default_params(self.module)]

        self._result: tuple[dict[str, Any], dict[str, Any], dict[str, Any]] | None = (
            evaluate(self.module, self.versions[-1]) if eager_eval else None
        )
        self._bundle_cache: dict[tuple[Any, int, tuple[float, float, float]], bytes] = {}
        self._parts_zip_cache: dict[tuple[Any, int, tuple[float, float, float]], bytes] = {}
        self._geospec_cache: dict[tuple[Any, int, bool | None], dict[str, Any]] = {}
        self._slice_cache: OrderedDict[tuple[Any, ...], dict[str, Any]] = OrderedDict()

    @property
    def result(self) -> tuple[dict[str, Any], dict[str, Any], dict[str, Any]]:
        return self.ensure_result()

    @result.setter
    def result(self, val: tuple[dict[str, Any], dict[str, Any], dict[str, Any]]) -> None:
        with self._lock:
            self._result = val

    def ensure_result(self) -> tuple[dict[str, Any], dict[str, Any], dict[str, Any]]:
        """Lazily evaluate the current revision if constructed with eager_eval=False."""
        with self._lock:
            if self._result is None:
                self._result = evaluate(self.module, self.versions[-1])
            return self._result

    def _invalidate_cache(self) -> None:
        self._bundle_cache.clear()
        self._parts_zip_cache.clear()
        self._geospec_cache.clear()
        self._slice_cache.clear()

    def has_study(self) -> bool:
        motion_file = self.root / "motion.bin"
        return motion_file.is_file() and not motion_file.is_symlink()

    def _current_sig(self) -> tuple[tuple[int, int], tuple[int, int], tuple[int, int], tuple[int, int]]:
        return (
            _file_signature(self.model_path),
            _file_signature(self.rig_path),
            _file_signature(self.history_path),
            _file_signature(self.pcb_facts_path),
        )

    def _combined_mtime(self) -> int:
        return max(sig[0] for sig in self._model_sig)

    def _baseline(self, versions: list[dict[str, Any]]) -> dict[str, Any]:
        """Return the model.py defaults the saved versions were based on.

        Older histories have no baseline file. Their first version holds the original defaults.
        """
        try:
            data = json.loads(self.baseline_path.read_text(encoding="utf8"))
            if isinstance(data, dict):
                return data
        except (json.JSONDecodeError, OSError):
            pass
        return versions[0]

    def saved_edits(self) -> dict[str, dict[str, Any]]:
        """Return dimensions where the saved version differs from the default in model.py."""
        with self._lock:
            latest = self.versions[-1]
            return {
                k: {"inUse": latest[k], "modelDefault": v}
                for k, v in _default_params(self.module).items()
                if k in latest and latest[k] != v
            }

    def model_changed(self) -> bool:
        try:
            return self._current_sig() != self._model_sig
        except OSError:
            return False

    def effective_rig(self, scene: dict[str, Any] | None = None) -> dict[str, Any]:
        """Return rig overlaid with dynamic model.py pcb_placement(p) if provided."""
        placement = (scene or {}).get("pcbPlacement")
        if placement is None:
            return self.rig
        return gs.apply_pcb_facts_overlay(self.rig, self.root, placement_override=placement)

    def has_reachy(self):
        config = self.root / "reachy.json"
        return self.has_study() and config.is_file() and not config.is_symlink()

    def reachy_step(self, req):
        if not self.has_reachy() or not isinstance(req, dict):
            raise ValueError("Live assembly unavailable")
        from reachy_live import Reachy
        with self._reachy_lock:
            if self._reachy is None:
                self._reachy = Reachy(self.root)
            return self._reachy.step(req)

    def try_trajectory(self, req: dict[str, Any]) -> dict[str, Any]:
        import try_scene
        with self._lock:
            if not isinstance(req, dict) or req.get("revision") != len(self.versions) or self.model_changed():
                raise ValueError("The design changed. Reload before running Try it.")
            scene, _, meshes = self.ensure_result()
            joints = [] if req.get("free") is True else (scene.get("joints") or [])
            if getattr(self, "_try_scene", None) is not scene or self._try_jointed != bool(joints):
                if joints:
                    gravity = len(joints) > 1 or any(
                        j["type"] == "slide" or any(abs(v) > 1e-6 for v in j["pivotMm"]) for j in joints
                    )
                    compiled = mj.MjModel.from_xml_string(_build_mjcf(joints, meshes, gravity=gravity))
                else:
                    compiled = try_scene.free_model(meshes)
                self._try_scene, self._try_compiled = scene, compiled
                self._try_jointed = bool(joints)
            compiled = self._try_compiled
        if joints:
            return try_scene.drive(compiled, joints, req)
        return try_scene.release(compiled, req)

    def status_payload(self) -> dict[str, Any]:
        with self._lock:
            joint_count = len(self._result[0].get("joints") or []) if self._result is not None else 0
            return {
                "revision": len(self.versions),
                "modelMtime": self._combined_mtime(),
                "modelChanged": self.model_changed(),
                "hasStudy": self.has_study(),
                "hasRig": bool(self.rig.get("_hasRigFile")),
                "hasPcb": _has_pcb_declared(self.rig),
                "pcbFactsPresent": bool(self.rig.get("_pcbFactsPresent")),
                "pcbFactsStale": bool(self.rig.get("_pcbFactsStale")),
                "jointCount": joint_count,
                "sliceCacheEntries": len(self._slice_cache),
                "lab": self.lab_brief(),
            }

    def lab_status(self) -> Status:
        with self._lab_lock:
            return Status(self.root, list(self._log.refresh()))

    def lab_brief(self) -> dict[str, Any] | None:
        """Say whether the project has a goal, and whether something about it waits for the user."""
        if not (self.root / "goal.json").is_file() and not self._log.path.is_file():
            return None
        status = self.lab_status()
        return {"needsUser": status.needs_user() is not None, "working": status.approved and bool(status.open_studies())}

    def lab_payload(self) -> dict[str, Any]:
        """Everything the Lab panel shows."""
        status = self.lab_status()
        state = read_json(self.root / lab.STATE) or {}
        rows: list[tuple[str, str]] = []
        problem = status.goal_error
        if status.goal is not None:
            with self._lock:
                scene = self.ensure_result()[0]
                roles = {part["id"]: part["role"] for part in scene["parts"]}
                try:
                    wanted = loads.read_loads(self.effective_rig(scene), roles)
                    read_goal(self.root, self.module.params, [load["name"] for load in wanted])
                    rows = status.goal_rows(self.module.params, self.versions[-1], wanted)
                except ValueError as exc:
                    problem = str(exc)
        best = status.kept[-1] if status.kept else None
        return {
            "title": status.goal["title"] if status.goal else "No goal yet",
            "problem": problem or state.get("problem"),
            "canApprove": problem is None and not self.model_changed(),
            "goal": rows,
            "approval": status.approval,
            "approved": status.approved,
            "slicerNote": bool(status.start and status.start["slicer"] != status.start["slicerFound"]),
            "report": status.report()[:-1],
            "needsUser": status.needs_user(),
            "designs": len(status.designs),
            "budget": status.goal["budget"]["designs"] if status.goal else 0,
            "running": len(state.get("designs") or []) if lab.is_running(self.root) else 0,
            "studies": [
                {
                    "id": study.id,
                    "reason": study.record["reason"],
                    "prediction": study.record["prediction"],
                    "designs": len(study.designs),
                    "kept": sum(design["result"] == "kept" for design in study.designs),
                    "ended": study.ended,
                }
                for study in reversed(status.studies.values())
            ][:8],
            "winner": best and {
                "id": best["id"],
                "model": best.get("model"),
                "used": status.used == best["id"],
                "confirmed": best["id"] in status.rechecked,
            },
        }

    def lab_action(self, req: dict[str, Any]) -> dict[str, Any]:
        """Do what the user clicked in the Lab panel: approve the goal, stop the lab, or use a design."""
        action = req.get("action")
        if action == "approve":
            shown = self.lab_payload()
            if not shown["canApprove"]:
                raise ValueError(shown["problem"] or "The design changed on disk. Reload it first.")
            if not shown["approval"] or req.get("approval") != shown["approval"]:
                raise ValueError("The goal changed while you looked at it. Check it again.")
            set_approval(self.root, shown["approval"])
            self._log.add({"type": "approved", "goal": self.lab_status().goal})
            lab.launch(self.root)
        elif action == "stop":
            set_approval(self.root, None)
            self._log.add({"type": "stop", "study": None, "reason": "stopped by the user"})
        elif action == "use":
            return self._use_design(str(req.get("design")), req.get("revision"))
        else:
            raise ValueError("Unknown action.")
        return self.lab_payload()

    def _use_design(self, name: str, revision: Any) -> dict[str, Any]:
        """Make a design from the lab the project's own, as a new version. A new shape replaces the model file."""
        status = self.lab_status()
        design = next((d for d in status.kept if d["id"] == name), None)
        if design is None:
            raise ValueError(f"{name} does not count any more. Measure it again.")
        if revision != len(self.versions) or self.model_changed():
            raise ValueError("The design changed. Reload it first.")
        if design.get("model"):
            source = self.root / design["model"]
            if shape_hash(self.root, design["model"]) != design["shape"]:
                raise ValueError(f"{design['model']} changed since {name} was measured. Measure it again.")
            backup = self.model_path.with_name(f"{self.model_path.stem}-before-{name}.py")
            if not backup.exists():
                shutil.copyfile(self.model_path, backup)
            shutil.copyfile(source, self.model_path)
            self.reload_model()
        payload = self.save_params(design["params"], len(self.versions))
        self._log.add({"type": "used", "design": name, "rules": design["rules"]})
        return payload

    def scene_payload(self, *, reloaded: bool = False, schema_reset: bool = False) -> dict[str, Any]:
        with self._lock:
            res = self.ensure_result()
            eff_rig = self.effective_rig(res[0])
            pcb_info = eff_rig.get("pcb") or {}
            print_settings, profile = gs.print_settings(eff_rig)
            printers = res[0]["printers"]
            if profile["id"] not in PRINTER_PROFILES:
                printers = [profile, *printers]
            payload = dict(
                {**res[0], "printers": printers},
                print=print_settings,
                versions=self.versions,
                hasStudy=self.has_study(),
                hasReachy=self.has_reachy(),
                hasRig=bool(eff_rig.get("_hasRigFile")),
                hasPcb=_has_pcb_declared(eff_rig),
                project=str(self.root),
                pcbFactsPresent=bool(eff_rig.get("_pcbFactsPresent")),
                pcbFactsStale=bool(eff_rig.get("_pcbFactsStale")),
                pcbFactsWarning=eff_rig.get("_pcbFactsWarning"),
                pcb={
                    "entry": pcb_info.get("entry"),
                    "referencePartId": pcb_info.get("referencePartId", "pcb_board"),
                    "placement": pcb_info.get("placement"),
                    "boardOutlineMm": pcb_info.get("boardOutlineMm"),
                    "thicknessMm": pcb_info.get("thicknessMm", 1.6),
                    "mountingHolesMm": pcb_info.get("mountingHolesMm") or [],
                    "keepOutsMm": pcb_info.get("keepOutsMm") or [],
                    "components": pcb_info.get("components") or [],
                    "bom": pcb_info.get("bom") or [],
                    "svgFile": pcb_info.get("svgFile"),
                    "glbFile": pcb_info.get("glbFile"),
                    "ercErrors": pcb_info.get("ercErrors") or [],
                    "drcErrors": pcb_info.get("drcErrors") or [],
                },
                modelMtime=self._combined_mtime(),
                modelChanged=self.model_changed(),
            )
            if reloaded:
                payload["reloaded"] = True
            if schema_reset:
                payload["schemaReset"] = True
            return payload

    def geospec_payload(self, *, check_swept: bool | None = None) -> dict[str, Any]:
        """Return the GeoSpec report for the current revision without holding _lock during OCCT checks."""
        with self._geospec_lock:
            with self._lock:
                key = (self._model_sig, len(self.versions), check_swept)
                cached = self._geospec_cache.get(key)
                if cached is not None:
                    return cached
                scene, shapes, meshes = self.ensure_result()
                rig = self.effective_rig(scene)
                mtime = self._combined_mtime()
            report = gs.run_geospec(scene, shapes, meshes, rig=rig, check_swept=check_swept)
            report["revision"] = key[1]
            report["modelMtime"] = mtime
            with self._lock:
                if (self._model_sig, len(self.versions)) == (key[0], key[1]):
                    self._geospec_cache[key] = report
            return report

    def slice_payload(
        self,
        *,
        printer: str | None = None,
        material: str | None = None,
        layer_height_mm: float | None = None,
        infill_pct: int | None = None,
        run_orca: bool = False,
    ) -> dict[str, Any]:
        """Return cached plate slicing telemetry (<15ms analytical by default) without holding _lock."""
        with self._slice_lock if run_orca else nullcontext():  # one OrcaSlicer at a time; estimates never wait for it
            with self._lock:
                sig = self._model_sig
                rev = len(self.versions)
                cache_key = (sig, rev, printer, material, layer_height_mm, infill_pct, bool(run_orca))
                cached = self._slice_cache.get(cache_key)
                if cached is not None:
                    self._slice_cache.move_to_end(cache_key)
                    return cached
                scene, shapes, meshes = self.ensure_result()
                rig = self.effective_rig(scene)
                mtime = self._combined_mtime()
            report = gs.slice_plate_analysis(
                scene,
                shapes,
                meshes,
                pack_plate,
                rig=rig,
                printer=printer,
                material=material,
                layer_height_mm=layer_height_mm,
                infill_pct=infill_pct,
                include_printability=False,
                run_orca=run_orca,
            )
            report["revision"] = rev
            report["modelMtime"] = mtime
            with self._lock:
                if (self._model_sig, len(self.versions)) == (sig, rev):
                    self._slice_cache[cache_key] = report
                    self._slice_cache.move_to_end(cache_key)
                    while len(self._slice_cache) > SLICE_CACHE_MAX:
                        self._slice_cache.popitem(last=False)
            return report

    def save_params(self, params: dict[str, Any], expected_revision: int) -> dict[str, Any]:
        with self._lock:
            if expected_revision != len(self.versions):
                raise ValueError("Reload to get the latest revision.")
            candidate = evaluate(self.module, params)
            if params != self.versions[-1]:
                next_versions = self.versions + [params]
                # Baseline first: a history newer than its baseline would undo this edit on the next load.
                _atomic_write_json(self.baseline_path, _default_params(self.module))
                _atomic_write_json(self.history_path, next_versions)
                self.versions = next_versions
                self._model_sig = self._current_sig()
            self._result = candidate
            self._invalidate_cache()
            return self.scene_payload()

    def reload_model(self) -> dict[str, Any]:
        """Re-execute rig.json + pcb-facts.json + model.py atomically; rolls back cleanly on errors."""
        with self._lock:
            new_rig = gs.load_rig(self.root)
            new_model_path = gs.resolve_model_path(self.root, new_rig)
            new_module = load_model(new_model_path, new_rig)
            defaults = _default_params(new_module)

            schema_reset = False
            next_versions = self.versions
            if self.history_path.exists():
                try:
                    loaded = json.loads(self.history_path.read_text(encoding="utf8"))
                    if isinstance(loaded, list) and loaded:
                        next_versions = _merge_new_defaults(loaded, self._baseline(loaded), defaults)
                except (json.JSONDecodeError, OSError):
                    pass
            elif next_versions[-1].keys() == defaults.keys():
                next_versions = [defaults]  # nothing saved, so model.py decides

            if next_versions[-1].keys() == new_module.params.keys():
                try:
                    candidate = evaluate(new_module, next_versions[-1])
                except ValueError:
                    candidate = evaluate(new_module, defaults)
                    next_versions = [defaults]
                    schema_reset = True
            else:
                candidate = evaluate(new_module, defaults)
                next_versions = [defaults]
                schema_reset = True

            if schema_reset and self.history_path.exists():
                backup = self.root / "revisions.bak.json"
                shutil.copyfile(self.history_path, backup)
                _atomic_write_json(self.baseline_path, defaults)
                _atomic_write_json(self.history_path, next_versions)

            self.rig = new_rig
            self.model_path = new_model_path
            self.module = new_module
            self.versions = next_versions
            self._model_sig = self._current_sig()
            self._result = candidate
            self._invalidate_cache()
            return self.scene_payload(reloaded=True, schema_reset=schema_reset)

    def get_bundle(self, bed: tuple[float, float, float] = DEFAULT_BED) -> bytes:
        with self._lock:
            res = self.ensure_result()
            cache_key = (self._model_sig, len(self.versions), bed)
            cached = self._bundle_cache.get(cache_key)
            if cached is not None:
                return cached
            bundle = package(res, bed=bed)
            self._bundle_cache[cache_key] = bundle
            return bundle

    def get_export(self, route: str, bed: tuple[float, float, float] = DEFAULT_BED) -> tuple[bytes, str]:
        bundle_bytes = self.get_bundle(bed=bed)
        if route == "download.zip":
            return bundle_bytes, "application/zip"

        if route == "parts.zip":
            with self._lock:
                cache_key = (self._model_sig, len(self.versions), bed)
                cached = self._parts_zip_cache.get(cache_key)
                if cached is not None:
                    return cached, "application/zip"
                with zipfile.ZipFile(io.BytesIO(bundle_bytes)) as bundle:
                    stl_names = [item for item in bundle.namelist() if item.endswith(".stl")]
                    if not stl_names:
                        raise ValueError("This assembly has no printable STL parts.")
                    buf = io.BytesIO()
                    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as out:
                        for item in stl_names:
                            out.writestr(item, bundle.read(item))
                    payload = buf.getvalue()
                    self._parts_zip_cache[cache_key] = payload
                    return payload, "application/zip"

        with zipfile.ZipFile(io.BytesIO(bundle_bytes)) as bundle:
            if route not in bundle.namelist():
                raise ValueError(f"{route} is not available for this assembly.")
            return bundle.read(route), "application/octet-stream"


class StudioHTTPServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def _resolve_safe_pcb_asset(project_root: Path, raw_name: str) -> tuple[Path | None, str | None, int]:
    """Resolve GET /pcb/<flatname> strictly inside .benchform/pcb/ with symlink/traversal/size checks."""
    decoded = urllib.parse.unquote(raw_name)
    if (
        not decoded
        or "/" in decoded
        or "\\" in decoded
        or ".." in decoded
        or not FLAT_PCB_FILE_RE.fullmatch(decoded)
    ):
        return None, None, 404
    ext = Path(decoded).suffix.lower()
    mime = ALLOWED_PCB_MIMES.get(ext)
    if not mime:
        return None, None, 404

    pcb_dir = (project_root / ".benchform" / "pcb").resolve()
    if not pcb_dir.is_dir():
        return None, None, 404
    candidate = pcb_dir / decoded
    if candidate.is_symlink():
        return None, None, 404
    resolved = candidate.resolve()
    try:
        resolved.relative_to(pcb_dir)
    except ValueError:
        return None, None, 404
    if not resolved.is_file():
        return None, None, 404
    if resolved.stat().st_size > MAX_PCB_FILE_BYTES:
        return None, None, 413
    return resolved, mime, 200


def make_handler(session: ModelSession, prefix: str, host_ref: list[str]) -> type[BaseHTTPRequestHandler]:
    """Build a scoped HTTP request handler bound to a loopback session and token prefix."""

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args: Any) -> None:
            pass

        def send_payload(
            self,
            data: bytes,
            mime: str = "application/json",
            status: int = 200,
            compressible: bool = False,
            extra_headers: dict[str, str] | None = None,
        ) -> None:
            encoding = None
            if (
                compressible
                and len(data) >= GZIP_MIN_BYTES
                and "gzip" in (self.headers.get("Accept-Encoding") or "").lower()
            ):
                data = gzip.compress(data, compresslevel=6)
                encoding = "gzip"

            try:
                self.send_response(status)
                self.send_header("Content-Type", mime)
                self.send_header("Cache-Control", "no-store")
                self.send_header("X-Frame-Options", "DENY")
                self.send_header("X-Content-Type-Options", "nosniff")
                for hk, hv in (extra_headers or {}).items():
                    self.send_header(hk, hv)
                if encoding:
                    self.send_header("Content-Encoding", encoding)
                    self.send_header("Vary", "Accept-Encoding")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                pass

        def _send_json(self, obj: Any, status: int = 200) -> None:
            raw = json.dumps(obj, allow_nan=False).encode("utf8")
            self.send_payload(raw, "application/json", status=status, compressible=True)

        def _read_json_body(self) -> dict[str, Any]:
            raw_len = self.headers.get("Content-Length")
            try:
                length = int(raw_len) if raw_len is not None else -1
            except ValueError:
                raise PermissionError("invalid_length")
            if not 0 < length < MAX_POST_BYTES:
                raise OverflowError("payload_too_large")
            return json.loads(self.rfile.read(length))

        def dispatch(self, is_post: bool) -> None:
            host = host_ref[0]
            if self.headers.get("Host") != host or not self.path.startswith(prefix):
                return self.send_error(404)
            path_part, _, query_str = self.path[len(prefix) :].partition("?")
            route = path_part
            query = urllib.parse.parse_qs(query_str)

            try:
                if is_post:
                    if self.headers.get("Origin") != f"http://{host}":
                        return self.send_error(403)
                    if route == "reload":
                        payload = session.reload_model()
                        return self._send_json(payload)
                    if route not in ("save", "try", "reachy", "lab"):
                        return self.send_error(403)
                    ctype = (self.headers.get("Content-Type") or "").split(";", 1)[0].strip().lower()
                    if ctype != "application/json":
                        return self.send_error(403)
                    try:
                        req = self._read_json_body()
                    except PermissionError:
                        return self.send_error(411)
                    except OverflowError:
                        return self.send_error(413)
                    if route == "reachy":
                        return self._send_json(session.reachy_step(req))
                    if route == "try":
                        return self._send_json(session.try_trajectory(req))
                    if route == "lab" and isinstance(req, dict):
                        return self._send_json(session.lab_action(req))
                    if not isinstance(req, dict) or "p" not in req or "revision" not in req:
                        raise ValueError("Request must include 'p' and 'revision'.")
                    payload = session.save_params(req["p"], req["revision"])
                    return self._send_json(payload)

                if route == "status":
                    return self._send_json(session.status_payload())
                if route == "scene":
                    return self._send_json(session.scene_payload())
                if route == "lab":
                    return self._send_json(session.lab_payload())
                if route == "geospec":
                    swept_q = (query.get("swept") or [""])[0].strip().lower()
                    check_swept = None if not swept_q else (swept_q not in ("0", "false", "no"))
                    return self._send_json(session.geospec_payload(check_swept=check_swept))
                if route == "slice":
                    printer_q = (query.get("printer") or [None])[0]
                    material_q = (query.get("material") or [None])[0]
                    layer_q = (query.get("layer_height_mm") or query.get("layer_height") or query.get("layer") or [None])[0]
                    infill_q = (query.get("infill_pct") or query.get("infill") or [None])[0]
                    orca_q = (query.get("orca") or ["0"])[0].strip().lower()
                    run_orca = orca_q in ("1", "true", "yes")
                    payload = session.slice_payload(
                        printer=printer_q,
                        material=material_q,
                        layer_height_mm=float(layer_q) if layer_q is not None else None,
                        infill_pct=int(infill_q) if infill_q is not None else None,
                        run_orca=run_orca,
                    )
                    return self._send_json(payload)
                if route.startswith("pcb/"):
                    asset_name = route[len("pcb/") :]
                    target, mime, status_code = _resolve_safe_pcb_asset(session.root, asset_name)
                    if status_code != 200 or target is None or mime is None:
                        return self.send_error(status_code)
                    extra = (
                        {"Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox"}
                        if target.suffix.lower() == ".svg"
                        else None
                    )
                    return self.send_payload(
                        target.read_bytes(),
                        mime,
                        compressible=(target.suffix.lower() in (".svg", ".json", ".gltf")),
                        extra_headers=extra,
                    )
                if route == "motion.bin":
                    motion_file = session.root / "motion.bin"
                    if motion_file.is_file() and not motion_file.is_symlink():
                        return self.send_payload(motion_file.read_bytes(), "application/octet-stream")
                    return self.send_error(404)
                if route in ("download.zip", "plate.3mf", "assembly.step", "parts.zip"):
                    printer_id = (query.get("printer") or [None])[0]
                    _profile, bed = gs.resolve_bed_dims(session.rig, printer=printer_id)
                    data, mime = session.get_export(route, bed=bed)
                    return self.send_payload(data, mime)
                if route in ("", "studio.js"):
                    target = ASSETS / (route or "index.html")
                    mime = "text/javascript; charset=utf-8" if route else "text/html; charset=utf-8"
                    return self.send_payload(target.read_bytes(), mime, compressible=True)
                return self.send_error(404)
            except Exception as exc:
                self._send_json({"error": str(exc)}, status=400)

        def do_GET(self) -> None:
            self.dispatch(False)

        def do_POST(self) -> None:
            self.dispatch(True)

    return Handler


def main() -> None:
    parser = argparse.ArgumentParser(description="Benchform local 3D CAD studio server")
    parser.add_argument("project", type=Path, help="Project directory containing model.py or rig.json")
    parser.add_argument("--workshop", action="store_true", help="Open directly in Try it workshop mode")
    parser.add_argument("--demo", action="store_true", help="Create demo model.py if missing")
    parser.add_argument("--export", type=Path, help="Write build ZIP to this new file path and exit")
    parser.add_argument("--geospec", action="store_true", help="Print JSON GeoSpec verification report and exit")
    parser.add_argument("--verify-pcb", action="store_true", help="Compile project PCB via optional tscircuit worker and exit")
    parser.add_argument("--printer", type=str, default=None, help="Override printer profile for --geospec or --export")
    parser.add_argument("--no-browser", action="store_true", help="Do not automatically launch a browser")
    parser.add_argument("--port", type=int, default=0, help="Loopback TCP port (default: ephemeral)")
    args = parser.parse_args()

    if args.verify_pcb:
        rig = gs.load_rig(args.project)
        report = pcb_bridge.verify_pcb_project(args.project, rig=rig)
        print(json.dumps(report, indent=2, allow_nan=False))
        raise SystemExit(0 if report.get("passed") else 1)

    session = ModelSession(args.project, demo=args.demo)
    if args.geospec:
        report = session.geospec_payload()
        if args.printer:
            scene, shapes, meshes = session.ensure_result()
            _profile, bed = gs.resolve_bed_dims(session.rig, printer=args.printer)
            report = gs.run_geospec(scene, shapes, meshes, rig=session.effective_rig(scene), bed=bed)
        print(json.dumps(report, indent=2, allow_nan=False))
        raise SystemExit(0 if report.get("passed") else 1)
    if args.export:
        _profile, bed = gs.resolve_bed_dims(session.rig, printer=args.printer)
        payload = session.get_bundle(bed=bed)
        with args.export.open("xb") as fh:
            fh.write(payload)
        return

    prefix = f"/{secrets.token_urlsafe(20)}/"
    host_ref = [""]
    handler_cls = make_handler(session, prefix, host_ref)

    with StudioHTTPServer(("127.0.0.1", args.port), handler_cls) as server:
        host_ref[0] = f"127.0.0.1:{server.server_port}"
        url = f"http://{host_ref[0]}{prefix}"
        print(url, flush=True)
        threading.Thread(target=lab.resume, args=(session.root,), daemon=True).start()
        if not args.no_browser:
            webbrowser.open(url + ("#workshop" if args.workshop else ""))
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
