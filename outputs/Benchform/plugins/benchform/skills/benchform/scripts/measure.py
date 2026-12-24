"""Measures one design for the lab: the cheapest checks first, and the slower ones only if the design can still win."""

from __future__ import annotations

from collections.abc import Callable
from pathlib import Path
from typing import Any

import geospec as gs
import loads
import studio
from goal import SLICED, broken_limits, is_better


def open_design(project: Path, model: str | None = None) -> studio.ModelSession:
    """Load a project as it is on disk now, or with the shape from another model file in the project."""
    session = studio.ModelSession(project, eager_eval=False)
    if model:
        session.module = studio.load_model(session.root / model, session.rig)
    return session


def describe(project: Path, model: str | None = None) -> dict[str, Any]:
    """Return what the lab has to know about a model before it can plan designs."""
    session = open_design(project, model)
    params = {key: list(spec) for key, spec in session.module.params.items()}
    saved = session.versions[-1]  # the sizes in use, which may come from the studio
    sizes = {key: saved.get(key, spec[1]) for key, spec in params.items()}
    scene = studio.evaluate(session.module, sizes)[0]
    roles = {part["id"]: part["role"] for part in scene["parts"]}
    return {
        "params": params,
        "sizes": sizes,
        "parts": roles,
        "loads": [load["name"] for load in loads.read_loads(session.effective_rig(scene), roles)],
        "slicer": "orca" if gs.find_orcaslicer_cli() is not None else "estimate",
    }


def _failed_checks(report: dict[str, Any]) -> list[str]:
    """Put what GeoSpec found into a few words each."""
    found = [f"{i['partA']} and {i['partB']} overlap" for i in report["interferences"]]
    found += [f"{i['partA']} hits {i['partB']} when {i['joint']} moves" for i in report["sweptInterferences"]]
    found += [
        f"the gap between {c['partA']} and {c['partB']} is {c['distanceMm']:.3g} mm, the minimum is {report['minClearanceMm']:g} mm"
        for c in report["clearances"]
        if c["status"] == "tight"
    ]
    found += [f"{v['part']} enters the keep-out {z['zone']}" for z in report["keepOutChecks"] for v in z["violations"]]
    found += [
        f"a wall of {p['id']} is {p['thinnestWallMm']:.3g} mm, the minimum is {report['minWallMm']:g} mm"
        for p in report["printability"]
        if p["thinnestWallMm"] is not None
    ]
    if not report["summary"]["boundsOk"]:
        found.append(f"it is {report['boundsMm']} mm large, the limit is {report['maxBoundsMm']} mm")
    return found + [f"{e['check']} could not be checked: {e['message']}" for e in report["errors"]]


def _margins(goal: dict[str, Any], values: dict[str, float], limits: dict[str, dict[str, float]]) -> dict[str, float]:
    """Say how far each value is from its nearest limit, in percent of the limit. Below zero means over it."""
    margins = {}
    for measure, value in values.items():
        room = [
            100.0 * ((bound - value) if side == "max" else (value - bound)) / abs(bound)
            for source in (limits, goal["limits"])
            for side, bound in source.get(measure, {}).items()
            if bound
        ]
        if room:
            margins[measure] = round(min(room), 1)
    return margins


def measure(
    session: studio.ModelSession,
    params: dict[str, float],
    goal: dict[str, Any],
    solve: Callable[..., dict[str, Any]],
    parts: dict[str, str] | None = None,
    best: float | None = None,
    slicer: str | None = None,
    full: bool = False,
) -> dict[str, Any]:
    """Measure one design and return its values, the margin to each limit, and the problems that rule it out.

    best is the value to beat. A design that has a problem or cannot win any more skips the slower steps, unless full
    is set. parts are the roles that the approved design gives its parts. slicer is what the starting design was
    sliced with, so that all designs are compared by the same numbers. Without it this design decides.
    """
    objective = goal["improve"]["measure"]
    values: dict[str, float] = {}
    limits: dict[str, dict[str, float]] = {}
    problems: list[str] = []
    skipped: list[str] = []
    sliced = objective in SLICED or bool(goal["limits"].keys() & set(SLICED))

    def is_out() -> bool:
        value = values.get(objective)
        beaten = best is not None and value is not None and not is_better(goal, value, best)
        return not full and bool(problems or beaten or broken_limits(goal, values))

    def reply() -> dict[str, Any]:
        rounded = {key: float(f"{value:.5g}") for key, value in values.items()}
        return {
            "values": rounded,
            "margins": _margins(goal, rounded, limits),
            "problems": problems + broken_limits(goal, rounded),
            "skipped": skipped,
            "slicer": slicer or "estimate",
        }

    try:
        scene, shapes, meshes = studio.evaluate(session.module, params)
    except Exception as exc:  # the design itself raised it, for example a size that does not work out
        problems.append(f"the model gives no design: {str(exc).strip() or type(exc).__name__}")
        return reply()
    roles = {part["id"]: part["role"] for part in scene["parts"]}
    for key, role in (parts or roles).items():
        if roles.get(key) != role:
            now = f"is now {roles[key]!r}" if key in roles else "is gone"
            problems.append(f"part {key} {now}, but the approved design has it as {role!r}")
    if problems:
        return reply()

    # Each step below takes longer than the one before it
    rig = session.effective_rig(scene)
    report = gs.run_geospec(scene, shapes, meshes, rig=rig)
    problems += _failed_checks(report)
    printed = [part for part in scene["parts"] if part["role"] == "print"]
    values.update(zip(("widthMm", "depthMm", "heightMm"), report["boundsMm"]))
    limits.update(zip(("widthMm", "depthMm", "heightMm"), ({"max": bound} for bound in report["maxBoundsMm"])))
    values["volumeCm3"] = sum(part["volume"] for part in printed) / 1000.0
    values["overhangPct"] = max((item["overhangPct"] for item in report["printability"]), default=0.0)
    for key, name, bound in (
        ("gapMm", "smallestGapMm", report["minClearanceMm"]),
        ("wallMm", "thinnestWallMm", report["minWallMm"]),
    ):
        limits[key] = {"min": bound}
        if report["summary"][name] is not None:
            values[key] = report["summary"][name]

    def slice_plate(real: bool) -> dict[str, Any]:
        return gs.slice_plate_analysis(
            scene, shapes, meshes, studio.pack_plate, rig=rig, include_printability=False, run_orca=real
        )

    estimate = slice_plate(real=False)
    if not estimate["passed"]:
        problems.append(estimate.get("fitError") or estimate.get("error") or "it does not fit on the print bed")
    # OrcaSlicer decides wherever the goal is about filament or print time. The rough estimate was up to 28% off when
    # designs were compared by it, so it is only used if OrcaSlicer is missing or cannot slice the starting design.
    use_orca = sliced and slicer != "estimate"
    if not use_orca:
        values.update(filamentG=estimate["estimatedFilamentG"], printMinutes=estimate["estimatedPrintMinutes"])
    if is_out():
        skipped += ["strength"] * bool(rig.get("loads")) + ["slicer"] * use_orca
        return reply()

    if rig.get("loads"):
        for load in loads.check_loads(scene, shapes, rig, solve)["loads"]:
            if "bendMm" in load:
                values[f"{load['name']}.bendMm"] = load["bendMm"]
                values[f"{load['name']}.safety"] = load["safety"]
                limits[f"{load['name']}.safety"] = {"min": load["minSafety"]}
                if load["maxBendMm"] is not None:
                    limits[f"{load['name']}.bendMm"] = {"max": load["maxBendMm"]}
            if load["problem"]:
                problems.append(load["problem"])
        if is_out():
            skipped += ["slicer"] * use_orca
            return reply()

    if use_orca:
        real = slice_plate(real=True)
        if real["slicerBackend"] == "orcaslicer-cli":
            slicer, estimate = "orca", real
        elif slicer == "orca":
            problems.append(real["orcaError"] or "OrcaSlicer did not slice it")
            return reply()
        values.update(filamentG=estimate["estimatedFilamentG"], printMinutes=estimate["estimatedPrintMinutes"])
    return reply()
