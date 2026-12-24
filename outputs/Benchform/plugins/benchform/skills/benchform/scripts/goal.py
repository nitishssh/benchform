"""What a design must reach: the goal in goal.json, how results compare with it, and what counts as a real difference."""

from __future__ import annotations

import json
import math
from pathlib import Path
from typing import Any

# key: (what it is, unit, relative noise, absolute noise). Differences within the noise count as a tie.
# Bending differed by up to 2% and safety by up to 5% when only the mesh changed.
MEASURES: dict[str, tuple[str, str, float, float]] = {
    "filamentG": ("filament", "g", 0.005, 0.02),
    "printMinutes": ("print time", "min", 0.01, 1.0),
    "volumeCm3": ("plastic volume", "cm³", 0.0, 0.005),
    "widthMm": ("width", "mm", 0.0, 0.01),
    "depthMm": ("depth", "mm", 0.0, 0.01),
    "heightMm": ("height", "mm", 0.0, 0.01),
    "overhangPct": ("overhang", "%", 0.0, 0.1),
    "gapMm": ("smallest gap", "mm", 0.0, 0.002),
    "wallMm": ("thinnest wall", "mm", 0.0, 0.005),
}
LOAD_MEASURES: dict[str, tuple[str, str, float, float]] = {
    "bendMm": ("bend", "mm", 0.02, 0.0),
    "safety": ("safety", "", 0.05, 0.0),
}
SLICED = ("filamentG", "printMinutes")
GOAL_KEYS = {"title", "improve", "limits", "change", "newShapes", "budget"}
BUDGET = {"designs": 300, "hours": 12.0}
EXAMPLE = """{
  "title": "Lighter enclosure",
  "improve": {"measure": "filamentG", "want": "lower", "target": 14.5},
  "limits": {"printMinutes": {"max": 60}},
  "change": {"wall": [1.6, 3.2], "clearance": [0.4, 1.5]},
  "newShapes": false,
  "budget": {"designs": 300, "hours": 12}
}"""


class GoalError(ValueError):
    """goal.json is missing or cannot be used. The message says how to fix it."""


def _number(value: Any, what: str, above: float = -math.inf) -> float:
    if type(value) not in (int, float) or not math.isfinite(value) or value <= above:
        raise GoalError(f"goal.json {what} must be a number" + (f" above {above:g}" if above > -math.inf else "") + ".")
    return float(value)


def describe(measure: str) -> tuple[str, str, float, float]:
    """Return what a measure is, its unit and its noise. Loads add their own: lid_push.bendMm, lid_push.safety."""
    load, dot, kind = measure.rpartition(".")
    if dot and kind in LOAD_MEASURES:
        name, unit, relative, absolute = LOAD_MEASURES[kind]
        return f"{load} {name}", unit, relative, absolute
    return MEASURES[measure]


def show(measure: str, value: float | None) -> str:
    """Write a value for people, with its unit."""
    if value is None:
        return "unknown"
    unit = describe(measure)[1]
    return f"{value:.4g}" + (unit if unit == "%" else f" {unit}" if unit else "")


def noise(measure: str, value: float) -> float:
    _name, _unit, relative, absolute = describe(measure)
    return max(relative * abs(value), absolute)


def _measure(value: Any, what: str, loads: list[str] | None) -> str:
    known = [*MEASURES, *(f"{load}.{kind}" for load in loads or [] for kind in LOAD_MEASURES)]
    if value in known:
        return value
    if loads is None and isinstance(value, str) and value.rpartition(".")[2] in LOAD_MEASURES:
        return value  # the loads are not known here
    raise GoalError(f"goal.json {what} {value!r} is not something Benchform measures. Known: {', '.join(known)}.")


def read_goal(
    project: Path, params: dict[str, Any] | None = None, loads: list[str] | None = None
) -> dict[str, Any]:
    """Read goal.json and fill in the defaults. With the model's params and loads it also checks the names and ranges."""
    path = project / "goal.json"
    try:
        raw = json.loads(path.read_text(encoding="utf8"))
    except FileNotFoundError:
        raise GoalError(f"There is no goal.json in {project} yet. Draft one, for example:\n{EXAMPLE}") from None
    except (OSError, ValueError) as exc:
        raise GoalError(f"goal.json could not be read: {exc}") from None
    if not isinstance(raw, dict) or raw.keys() - GOAL_KEYS:
        unknown = f" Unknown: {sorted(raw.keys() - GOAL_KEYS)}." if isinstance(raw, dict) else ""
        raise GoalError(f"goal.json must be an object with {', '.join(sorted(GOAL_KEYS))}.{unknown} Example:\n{EXAMPLE}")

    improve = raw.get("improve")
    if not isinstance(improve, dict) or improve.get("want") not in ("lower", "higher"):
        raise GoalError('goal.json improve must look like {"measure": "filamentG", "want": "lower"}.')
    goal: dict[str, Any] = {
        "title": str(raw.get("title") or "Untitled goal"),
        "improve": {
            "measure": _measure(improve.get("measure"), "improve.measure", loads),
            "want": improve["want"],
            "target": None if improve.get("target") is None else _number(improve["target"], "improve.target"),
        },
        "limits": {},
        "change": {},
        "newShapes": raw.get("newShapes", False) is True,
        "budget": dict(BUDGET),
    }
    limits = raw.get("limits") or {}
    if not isinstance(limits, dict):
        raise GoalError('goal.json limits must look like {"printMinutes": {"max": 60}}.')
    for measure, bounds in limits.items():
        _measure(measure, "limit", loads)
        if not isinstance(bounds, dict) or not bounds or bounds.keys() - {"min", "max"}:
            raise GoalError(f'goal.json limit {measure} must look like {{"max": 60}} or {{"min": 1}}.')
        goal["limits"][measure] = {side: _number(value, f"limit {measure}.{side}") for side, value in bounds.items()}

    change = raw.get("change") or {}
    if not isinstance(change, dict) or not (change or goal["newShapes"]):
        raise GoalError('goal.json change must list the dimensions that may change, like {"wall": [1.6, 3.2]}.')
    for key, span in change.items():
        if not isinstance(span, list) or len(span) != 2:
            raise GoalError(f"goal.json change.{key} must be [lowest, highest].")
        low, high = (_number(v, f"change.{key}") for v in span)
        if params is not None:
            if key not in params:
                raise GoalError(f"goal.json change.{key} is not a dimension of this model. It has: {', '.join(params)}.")
            _label, _default, lowest, highest, _step = params[key]
            if not lowest <= low < high <= highest:
                raise GoalError(f"goal.json change.{key} must lie within the model's own range, {lowest} to {highest}.")
        if low >= high:
            raise GoalError(f"goal.json change.{key} must be [lowest, highest].")
        goal["change"][key] = [low, high]

    budget = raw.get("budget") or {}
    if not isinstance(budget, dict) or budget.keys() - BUDGET.keys():
        raise GoalError('goal.json budget must look like {"designs": 300, "hours": 12}.')
    goal["budget"].update({key: _number(value, f"budget.{key}", above=0) for key, value in budget.items()})
    goal["budget"]["designs"] = int(goal["budget"]["designs"])
    return goal


def broken_limits(goal: dict[str, Any], values: dict[str, float]) -> list[str]:
    """Say which of the goal's own limits these values break. Values that are not known yet break none."""
    problems = []
    for measure, bounds in goal["limits"].items():
        value = values.get(measure)
        for side, bound in bounds.items() if value is not None else ():
            if (value > bound) if side == "max" else (value < bound):
                word = "most" if side == "max" else "least"
                problems.append(
                    f"{describe(measure)[0]} is {show(measure, value)}, the goal allows at {word} {show(measure, bound)}"
                )
    return problems


def is_better(goal: dict[str, Any], value: float, other: float, step: float | None = None) -> bool:
    """Tell whether a value of the goal's measure beats another one by more than the noise, or by more than step."""
    if step is None:
        step = noise(goal["improve"]["measure"], other)
    return value < other - step if goal["improve"]["want"] == "lower" else value > other + step


def is_reached(goal: dict[str, Any], value: float) -> bool:
    target = goal["improve"]["target"]
    if target is None:
        return False
    return value <= target if goal["improve"]["want"] == "lower" else value >= target


def gain(goal: dict[str, Any], value: float | None, start: float | None) -> float | None:
    """The score of a design: how many percent better than the starting design it is."""
    if value is None or not start:
        return None
    change = 100.0 * (value - start) / abs(start)
    return round(-change if goal["improve"]["want"] == "lower" else change, 1)
