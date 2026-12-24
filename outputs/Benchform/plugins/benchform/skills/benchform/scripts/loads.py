"""Strength check, CAD side: finds where each load in rig.json holds and pushes a part. strength.py does the maths."""

from __future__ import annotations

import math
import re
import tempfile
from collections.abc import Callable
from pathlib import Path
from typing import Any

import cadquery as cq
import geospec as gs
import numpy as np
from OCP.BRepAlgoAPI import BRepAlgoAPI_BuilderAlgo, BRepAlgoAPI_Common
from OCP.BRepTools import BRepTools
from OCP.TopAbs import TopAbs_FACE
from OCP.TopExp import TopExp
from OCP.TopTools import TopTools_IndexedMapOfShape, TopTools_ListOfShape

REACH_MM = 0.5  # a part rests on another one when the gap between them is smaller than this
FLAT_MM = 0.02
MIN_AREA_MM2 = 0.5
FACING = 0.5  # cosine: a surface counts as facing a direction when it is turned at most 60 degrees away
DEFAULT_SAFETY = 2.0
NAME_RE = re.compile(r"[a-zA-Z][a-zA-Z0-9_-]*")
SIDES = {f"{sign}{axis}": np.eye(3)[i] * (1 if sign == "+" else -1) for i, axis in enumerate("XYZ") for sign in "+-"}
LOAD_KEYS = {"name", "part", "newtons", "direction", "hold", "push", "maxBendMm", "minSafety"}
AREA_KEYS = {"side", "at", "radius", "box"}
EXAMPLE = (
    '{"name": "lid_push", "part": "top_lid", "newtons": 30, "hold": "bottom_shell", '
    '"push": {"side": "+Z", "at": [0, 0], "radius": 8}, "maxBendMm": 0.5, "minSafety": 2}'
)
NOTE = (
    "Use these numbers to compare designs, not to certify one. The check treats the part as solid plastic, the other "
    "parts as rigid, and leaves out ageing, heat and creep. Thick areas with little infill are weaker than this."
)


def _direction(value: Any) -> np.ndarray:
    """Read '+Z' or [x, y, z] as a unit vector."""
    if isinstance(value, str) and value.upper() in SIDES:
        return SIDES[value.upper()]
    vector = _numbers(value, 3) if isinstance(value, (list, tuple)) else None
    if vector is None or not any(vector):
        raise ValueError(f"{value!r} is not a direction. Use one of {', '.join(SIDES)} or [x, y, z].")
    return np.asarray(vector) / float(np.linalg.norm(vector))


def _numbers(value: Any, count: int) -> list[float]:
    if not isinstance(value, (list, tuple)) or len(value) != count:
        raise ValueError(f"{value!r} must be a list of {count} numbers.")
    return [_number(v) for v in value]


def _number(value: Any, above: float = -math.inf) -> float:
    if type(value) not in (int, float) or not math.isfinite(value) or value <= above:
        raise ValueError(f"{value!r} must be a number" + (f" above {above:g}." if above > -math.inf else "."))
    return float(value)


def _read_area(raw: Any) -> dict[str, Any]:
    """Check one area: a side, a disc on a side, or whatever lies in a box."""
    if not isinstance(raw, dict) or not raw or raw.keys() - AREA_KEYS:
        raise ValueError(f"{raw!r} is not an area. Use side, side with at and radius, or box.")
    area: dict[str, Any] = {}
    if "side" in raw:
        if str(raw["side"]).upper() not in SIDES:
            raise ValueError(f"side {raw['side']!r} must be one of {', '.join(SIDES)}.")
        area["side"] = str(raw["side"]).upper()
    if "box" in raw:
        low, high = (_numbers(corner, 3) for corner in _pair(raw["box"]))
        if not all(a < b for a, b in zip(low, high)):
            raise ValueError("box must be [[minX, minY, minZ], [maxX, maxY, maxZ]] with each max above its min.")
        area["box"] = [low, high]
    if ("at" in raw) != ("radius" in raw) or ("at" in raw and ("box" in raw or "side" not in raw)):
        raise ValueError("at and radius belong together and need a side.")
    if "at" in raw:
        area.update(at=_numbers(raw["at"], 2), radius=_number(raw["radius"], above=0))
    return area


def _pair(value: Any) -> list[Any]:
    if not isinstance(value, (list, tuple)) or len(value) != 2:
        raise ValueError("box must be [[minX, minY, minZ], [maxX, maxY, maxZ]].")
    return list(value)


def read_loads(rig: dict[str, Any], roles: dict[str, str]) -> list[dict[str, Any]]:
    """Check the loads in rig.json against the parts and fill in the defaults."""
    raw_loads = rig.get("loads") or []
    if not isinstance(raw_loads, list):
        raise ValueError(f"rig.json loads must be a list, for example [{EXAMPLE}].")
    loads: list[dict[str, Any]] = []
    for index, raw in enumerate(raw_loads):
        label = f"rig.json loads[{index}]"
        try:
            if not isinstance(raw, dict):
                raise ValueError(f"Each load looks like {EXAMPLE}.")
            if raw.get("name"):
                label = f"rig.json load {raw['name']!r}"
            if raw.keys() - LOAD_KEYS:
                raise ValueError(f"Unknown {sorted(raw.keys() - LOAD_KEYS)}. Known: {sorted(LOAD_KEYS)}.")
            missing = [key for key in ("name", "part", "newtons", "hold", "push") if key not in raw]
            if missing:
                raise ValueError(f"It needs {', '.join(missing)}. A complete load looks like {EXAMPLE}.")
            if not isinstance(raw["name"], str) or not NAME_RE.fullmatch(raw["name"]):
                raise ValueError("Its name must start with a letter and use only letters, digits, _ and -.")
            if raw["name"] in {load["name"] for load in loads}:
                raise ValueError("Two loads have this name.")
            if roles.get(raw["part"]) != "print":
                printed = ", ".join(key for key, role in roles.items() if role == "print")
                raise ValueError(f"part {raw['part']!r} is not a printed part. Printed parts: {printed}.")
            push = _read_area(raw["push"])
            if "direction" in raw:
                direction = _direction(raw["direction"])
            elif "side" in push:
                direction = -SIDES[push["side"]]
            else:
                raise ValueError("It needs a direction, because its push area names no side.")
            holds = []
            for hold in raw["hold"] if isinstance(raw["hold"], list) else [raw["hold"]]:
                if isinstance(hold, str):
                    if hold not in roles or hold == raw["part"]:
                        others = ", ".join(key for key in roles if key != raw["part"])
                        raise ValueError(f"hold {hold!r} is not another part. Other parts: {others}.")
                    holds.append(hold)
                else:
                    holds.append(_read_area(hold))
            if not holds:
                raise ValueError("hold must name another part or an area.")
            loads.append(
                {
                    "name": raw["name"],
                    "part": raw["part"],
                    "newtons": _number(raw["newtons"], above=0),
                    "direction": direction,
                    "hold": holds,
                    "push": push,
                    "maxBendMm": None if raw.get("maxBendMm") is None else _number(raw["maxBendMm"], above=0),
                    "minSafety": _number(raw.get("minSafety", DEFAULT_SAFETY), above=0),
                }
            )
        except ValueError as exc:
            raise ValueError(f"{label}: {exc}") from None
    return loads


def _pieces(faces: list[cq.Face], solid: cq.Shape, facing: np.ndarray | None) -> list[cq.Face]:
    """Return the parts of the faces that lie inside a solid and face a direction."""
    if not faces:
        return []
    common = BRepAlgoAPI_Common(cq.Compound.makeCompound(faces).wrapped, solid.wrapped)
    found = [f for f in cq.Shape.cast(common.Shape()).Faces() if f.Area() > 1e-3]
    return [f for f in found if facing is None or np.dot(f.normalAt().toTuple(), facing) > FACING]


def _block(low: np.ndarray, high: np.ndarray) -> cq.Solid:
    return cq.Solid.makeBox(*(high - low).tolist(), cq.Vector(*low.tolist()))


def _surface(part: cq.Shape, area: dict[str, Any]) -> list[cq.Face]:
    """Cut an area out of a part's surface."""
    faces = part.Faces()
    side = SIDES[area["side"]] if "side" in area else None
    if "box" in area:
        return _pieces(faces, _block(*(np.asarray(corner) for corner in area["box"])), side)
    axis, sign = int(np.abs(side).argmax()), float(side.sum())
    box = part.BoundingBox()
    low, high = np.array([box.xmin, box.ymin, box.zmin]) - 1.0, np.array([box.xmax, box.ymax, box.zmax]) + 1.0
    if "at" not in area:
        edge = (high if sign > 0 else low)[axis] - sign
        flat = [
            f for f in faces
            if f.geomType() == "PLANE"
            and np.dot(f.normalAt().toTuple(), side) > 0.999
            and abs(f.Center().toTuple()[axis] - edge) < FLAT_MM
        ]
        if flat:
            return flat
        (low if sign > 0 else high)[axis] = edge - sign  # the outermost millimetre of a rounded side
        return _pieces(faces, _block(low, high), side)

    # The disc lands on the outermost surface below it, like a fingertip, even where that has slots or is curved.
    center = np.insert(np.asarray(area["at"]), axis, low[axis])
    up = np.eye(3)[axis]

    def rod(start: float, length: float) -> cq.Solid:
        base = center + up * (start - low[axis])
        return cq.Solid.makeCylinder(area["radius"], length, cq.Vector(*base.tolist()), cq.Vector(*up.tolist()))

    under = cq.Shape.cast(BRepAlgoAPI_Common(part.wrapped, rod(low[axis], high[axis] - low[axis]).wrapped).Shape())
    if not under.Solids():
        return []
    reached = under.BoundingBox()
    depth = max(1.0, area["radius"])
    if sign > 0:
        slab = rod((reached.xmax, reached.ymax, reached.zmax)[axis] - depth, depth + 1.0)
    else:
        slab = rod((reached.xmin, reached.ymin, reached.zmin)[axis] - 1.0, depth + 1.0)
    return [f for f in _pieces(faces, slab, side) if not _covered(part, f, side)]


def _covered(part: cq.Shape, face: cq.Face, side: np.ndarray) -> bool:
    """Tell whether another surface of the part lies above this one."""
    line = gs.gp_Lin(gs.gp_Pnt(*face.Center().toTuple()), gs.gp_Dir(*side.tolist()))

    def outermost(shape: cq.Shape) -> float:
        caster = gs.IntCurvesFace_ShapeIntersector()
        caster.Load(shape.wrapped, 1e-6)
        caster.Perform(line, -1e6, 1e6)
        return max((caster.WParameter(i) for i in range(1, caster.NbPnt() + 1)), default=math.nan)

    return outermost(part) > outermost(face) + 0.05  # false when the middle of the face is a hole


def _resting(part: cq.Shape, other: cq.Shape, direction: np.ndarray) -> list[cq.Face]:
    """Find where a push presses the part onto another one: where its surface enters that part after a small move."""
    step = cq.Vector(*(direction * REACH_MM).tolist())
    moved = [f.translate(step) for f in part.Faces()]
    return [f.translate(step * -1.0) for f in _pieces(moved, other, direction)]


def _join(part: cq.Shape, areas: list[list[cq.Face]]) -> tuple[cq.Shape, list[list[int]]]:
    """Cut areas exactly into the surface of a part. Returns the new part and the face numbers of each area."""
    builder, shapes = BRepAlgoAPI_BuilderAlgo(), TopTools_ListOfShape()
    # Solids that touch are only joined when each one is an argument of its own
    for shape in [*part.Solids(), *(face for area in areas for face in area)]:
        shapes.Append(shape.wrapped)
    builder.SetArguments(shapes)
    builder.Build()
    solids = cq.Shape.cast(builder.Shape()).Solids()
    joined = solids[0] if len(solids) == 1 else cq.Compound.makeCompound(solids)
    numbers = TopTools_IndexedMapOfShape()
    TopExp.MapShapes_s(joined.wrapped, TopAbs_FACE, numbers)
    found = []
    for area in areas:
        images = [list(builder.Modified(face.wrapped)) or [face.wrapped] for face in area]
        found.append(sorted({numbers.FindIndex(image) for group in images for image in group} - {0}))
    return joined, found


def _loose_piece(joined: cq.Shape, hold: list[int], push: list[int]) -> bool:
    """Tell whether a pushed solid is connected to none of the areas where the part is held."""
    numbers = TopTools_IndexedMapOfShape()
    TopExp.MapShapes_s(joined.wrapped, TopAbs_FACE, numbers)
    groups: list[set[int]] = []
    for solid in joined.Solids():
        group = {numbers.FindIndex(face.wrapped) for face in solid.Faces()}
        for other in [g for g in groups if g & group]:
            groups.remove(other)
            group |= other
        groups.append(group)
    return any(group & set(push) and not group & set(hold) for group in groups)


def _prepare(load: dict[str, Any], shapes: dict[str, cq.Shape]) -> tuple[cq.Shape, list[int], list[int], float, float]:
    """Return the part with the load's areas cut into it, their face numbers and their sizes in mm²."""
    part = shapes[load["part"]]
    push = _surface(part, load["push"])
    if sum(f.Area() for f in push) < MIN_AREA_MM2:
        raise ValueError(f"The push misses {load['part']}.")
    hold: list[cq.Face] = []
    for where in load["hold"]:
        if isinstance(where, str):
            found = _resting(part, shapes[where], load["direction"])
            problem = f"The push does not press {load['part']} onto {where}. They must be less than {REACH_MM} mm apart."
        else:
            found = _surface(part, where)
            problem = f"The area that holds {load['part']} misses it."
        if sum(f.Area() for f in found) < MIN_AREA_MM2:
            raise ValueError(problem)
        hold += found
    joined, (held, pushed) = _join(part, [hold, push])
    if not held or not pushed or set(held) & set(pushed):
        raise ValueError("The areas where the part is held and pushed overlap, or could not be cut into its surface.")
    if _loose_piece(joined, held, pushed):
        raise ValueError(f"The pushed piece of {load['part']} is not connected to where the part is held.")
    return joined, held, pushed, sum(f.Area() for f in hold), sum(f.Area() for f in push)


def _problem(result: dict[str, Any]) -> str | None:
    """Say which limit a load breaks, if any."""
    if result["maxBendMm"] is not None and result["bendMm"] > result["maxBendMm"]:
        return f"{result['name']} bends {result['part']} by {result['bendMm']:g} mm, the limit is {result['maxBendMm']:g} mm"
    if result["safety"] < result["minSafety"]:
        return (
            f"{result['name']} leaves {result['part']} a safety of {result['safety']:g}, the limit is "
            f"{result['minSafety']:g}. It breaks first {result['breaks']} near {result['weakestAt']}"
        )
    return None


def check_loads(
    scene: dict[str, Any], shapes: dict[str, cq.Shape], rig: dict[str, Any], solve: Callable[..., dict[str, Any]]
) -> dict[str, Any]:
    """Work out every load in rig.json for one design. solve is the function of that name in strength.py."""
    parts = {part["id"]: part for part in scene["parts"]}
    loads = read_loads(rig, {key: part["role"] for key, part in parts.items()})
    if not loads:
        raise ValueError(f"rig.json has no loads yet. Say what each part must carry, for example \"loads\": [{EXAMPLE}].")
    settings, _profile = gs.print_settings(rig)
    material = gs.MATERIALS[settings["material"]]
    results = []
    for load in loads:
        result = {key: load[key] for key in ("name", "part", "newtons", "maxBendMm", "minSafety")}
        results.append(result)
        try:
            joined, hold, push, held, pushed = _prepare(load, shapes)
            turned = gs._euler_xyz_matrix(parts[load["part"]].get("printRotation") or [0, 0, 0])
            with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
                brep = str(Path(folder) / "part.brep")
                BRepTools.Write_s(joined.wrapped, brep)
                numbers = solve(
                    brep=brep,
                    hold=hold,
                    push=push,
                    force=(load["direction"] * load["newtons"]).tolist(),
                    stiffness=material["stiffness"],
                    layer=turned[2].tolist(),  # the bed's up direction, as seen by the unturned part
                )
        except (RuntimeError, ValueError) as exc:
            result.update(passed=False, problem=f"{load['name']}: {exc}")
            continue
        plastic = material["strength"] / max(numbers["stressMpa"], 1e-9)
        layers = material["layerStrength"] / max(numbers["layerStressMpa"], 1e-9)
        result.update(
            bendMm=float(f"{numbers['bendMm']:.4g}"),
            safety=float(f"{min(plastic, layers, 999.0):.3g}"),
            breaks="between two layers" if layers < plastic else "in the plastic",
            weakestAt=numbers["layerStressAt"] if layers < plastic else numbers["stressAt"],
            stressMpa=round(numbers["stressMpa"], 2),
            layerStressMpa=round(numbers["layerStressMpa"], 2),
            heldMm2=round(held, 1),
            pushedMm2=round(pushed, 1),
        )
        if result["bendMm"] > 0.1 * max(parts[load["part"]]["size"]):
            result["warning"] = "It bends by more than a tenth of its size, so these numbers are only a rough guide."
        result["problem"] = _problem(result)
        result["passed"] = result["problem"] is None
    return {
        "passed": all(result["passed"] for result in results),
        "material": material,
        "loads": results,
        "note": NOTE,
    }
