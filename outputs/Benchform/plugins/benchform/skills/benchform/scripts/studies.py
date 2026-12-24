"""The lab tools for agents: queue a study, read how it goes, stop it. They answer from the log, without any CAD."""

from __future__ import annotations

import json
import math
import threading
import time
from collections import Counter
from collections.abc import Callable
from pathlib import Path
from typing import Any

import lab
from experiments import Log, Status, Study, read_json, shape_hash
from goal import EXAMPLE, describe, read_goal, show

APPROVE = "The user has to approve the goal in the studio, under Lab. Never approve it for them."


def _open(project: str) -> tuple[Path, Log, Status]:
    root = Path(project).resolve()
    if not root.is_dir():
        raise ValueError(f"There is no folder {root}.")
    log = Log(root)
    return root, log, Status(root, log.refresh())


def _number(value: Any, key: str) -> float:
    if type(value) not in (int, float) or not math.isfinite(value):
        raise ValueError(f"{key} must be a number, not {value!r}.")
    return float(value)


def start_study(
    worker: Any,
    cancelled: threading.Event,
    project: str,
    reason: str = "",
    prediction: str = "",
    variants: list[dict[str, float]] | None = None,
    sweep: dict[str, list[float]] | None = None,
    search: int | None = None,
    model: str | None = None,
    timeout_sec: int | None = None,
) -> str:
    """Check a study, add it to the log and make sure that the lab runs."""
    root, log, status = _open(project)
    if status.goal is None:
        raise ValueError(status.goal_error)
    if not (isinstance(reason, str) and reason.strip() and isinstance(prediction, str) and prediction.strip()):
        raise ValueError("Give a reason for the study and a prediction of what it will show, so that both can be compared.")
    if sum(kind is not None for kind in (variants, sweep, search)) != 1:
        raise ValueError(
            'Give exactly one of variants, like [{"wall": 2.0}], sweep, like {"wall": [2.0, 2.4]}, or search, like 100.'
        )
    over = status.finished()
    if over and status.approved:
        raise ValueError(f"Nothing left to do: {over}. The user can change goal.json and approve it again.")

    main = worker.call("describe_model", {"project": str(root)}, cancelled=cancelled)
    goal = read_goal(root, main["params"], main["loads"])
    info, shape = main, None
    if model is not None:
        if not goal["newShapes"]:
            raise ValueError("The goal does not allow new shapes. The user can set newShapes in goal.json to true.")
        file = (root / model).resolve()
        if not file.is_file() or root not in file.parents or file.suffix != ".py":
            raise ValueError(f"{model} is not a Python file in the project.")
        model = file.relative_to(root).as_posix()
        info, shape = worker.call("describe_model", {"project": str(root), "model": model}, cancelled=cancelled), shape_hash(root, model)

    # Sizes that a study does not name stay as in the best design so far
    base = {**info["sizes"]}
    before = status.best["params"] if status.best else {}
    base |= {key: value for key, value in before.items() if key in base}
    ranges = {}
    for key, (_label, _default, low, high, step) in info["params"].items():
        if key in main["params"]:
            if key not in goal["change"]:
                continue
            low, high = max(low, goal["change"][key][0]), min(high, goal["change"][key][1])
        ranges[key] = [low, high, step, info["params"][key][2]]

    def checked(key: str, value: Any) -> float:
        value = _number(value, key)
        if key not in base:
            raise ValueError(f"{key} is not a dimension of this model. It has: {', '.join(base)}.")
        if key not in ranges:
            if value == base[key]:
                return value
            raise ValueError(f"The goal does not allow changing {key}. It allows: {', '.join(ranges) or 'nothing'}.")
        if not ranges[key][0] <= value <= ranges[key][1]:
            raise ValueError(f"{key} {value:g} is outside what the goal allows, {ranges[key][0]:g} to {ranges[key][1]:g}.")
        return value

    left = goal["budget"]["designs"] - len(status.designs)
    if variants is not None:
        if not isinstance(variants, list) or not variants or not all(isinstance(v, dict) for v in variants):
            raise ValueError('variants must be a list of dimensions, like [{"wall": 2.0}, {"wall": 2.4}].')
        plan: dict[str, Any] = {"variants": [{k: checked(k, x) for k, x in v.items()} for v in variants]}
        count = len(variants)
    elif sweep is not None:
        if not isinstance(sweep, dict) or not sweep or not all(isinstance(v, list) and v for v in sweep.values()):
            raise ValueError('sweep must give each dimension a list of values, like {"wall": [2.0, 2.4]}.')
        plan = {"sweep": {k: [checked(k, x) for x in values] for k, values in sweep.items()}}
        count = math.prod(len(values) for values in sweep.values())
    else:
        if type(search) is not int or search < 1:
            raise ValueError("search must be the largest number of designs to try, like 100.")
        if not ranges:
            raise ValueError("The goal does not allow changing any dimension of this model.")
        plan, count = {"search": min(search, left), "ranges": ranges}, min(search, left)
    if count > left:
        raise ValueError(f"The study has {count} designs, but only {left} are left in the budget. Make it coarser.")
    record = {"type": "study", "reason": reason.strip(), "prediction": prediction.strip(), **plan, "base": base}
    if model:
        labels = {key: spec[0] for key, spec in info["params"].items()}
        record |= {"model": model, "shape": shape, "labels": labels}
    if timeout_sec is not None:
        record["timeoutSec"] = max(1, int(_number(timeout_sec, "timeout_sec")))
    record = log.add(record)
    lab.launch(root)
    reply = {"study": record["id"], "designs": count, "approved": status.approved}
    if status.approved:
        reply["next"] = "It runs in the background, also after this chat ends. get_study shows how it goes."
    else:
        reply["next"] = f"Only the starting design is measured now. {APPROVE} Then the study starts by itself."
    return json.dumps(reply, indent=2)


def stop_study(worker: Any, cancelled: threading.Event, project: str, study: str | None = None) -> str:
    """End one study, or all of them, with the designs that are being measured."""
    _root, log, status = _open(project)
    if study is not None and study not in status.studies:
        raise ValueError(f"There is no study {study}. Known: {', '.join(status.studies) or 'none'}.")
    ending = [s.id for s in status.open_studies() if study in (None, s.id)]
    if ending:
        log.add({"type": "stop", "study": study, "reason": "stopped by the agent"})
    return json.dumps({"stopped": ending, "stillQueued": [s.id for s in status.open_studies() if s.id not in ending]})


def get_study(
    worker: Any,
    cancelled: threading.Event,
    project: str,
    study: str | None = None,
    design: str | None = None,
    wait_sec: int = 0,
) -> str:
    """Tell how the lab is doing in a few lines, or give one design in full."""
    root, log, status = _open(project)
    if design is not None:
        found = [r for r in log.records if r.get("id") == design]
        if not found:
            raise ValueError(f"There is no design {design}.")
        return json.dumps(found[0], indent=2, ensure_ascii=False)
    if study is not None and study not in status.studies:
        raise ValueError(f"There is no study {study}. Known: {', '.join(status.studies) or 'none'}.")
    lab.resume(root)  # it may have ended with the computer

    def waits() -> bool:
        if study and status.studies[study].ended is None:
            return True
        return status.unconfirmed or (study is None and bool(status.open_studies()))

    until = time.monotonic() + min(int(wait_sec), 3600)
    while status.approved and waits() and time.monotonic() < until and not cancelled.wait(1.0):
        status = Status(root, log.refresh())
        if not lab.is_running(root):
            status = Status(root, log.refresh())
            break
    return summary(status, study)


def _shown(status: Status, study: Study) -> str:
    """One line on a study: what it was for and what came of it."""
    record, measure = study.record, status.goal["improve"]["measure"]
    if "search" in record:
        what = f"search, up to {record['search']} designs"
    elif "sweep" in record:
        what = "sweep of " + ", ".join(record["sweep"])
    else:
        what = f"{len(record['variants'])} variants"
    if record.get("model"):
        what += f" of {record['model']}"
    passing = [d for d in study.designs if d["result"] == "kept"]
    results = Counter(d["result"] for d in study.designs)
    came = ", ".join(f"{n} {kind}" for kind, n in results.items()) or "no design measured"
    if passing:
        came += f", best {passing[-1]['id']} with {show(measure, status.value(passing[-1]))}"
    state = f"Ended: {study.ended}" if study.ended else "Queued or running"
    why, expected = (record[key].rstrip(".") for key in ("reason", "prediction"))
    return f"{study.id} ({what}). Reason: {why}. Prediction: {expected}. Result: {came}. {state}."


def summary(status: Status, study: str | None = None) -> str:
    """All that a new chat needs to go on, in a few lines."""
    if status.goal is None:
        return f"{status.goal_error}\n\nExample:\n{EXAMPLE}" if EXAMPLE not in status.goal_error else status.goal_error
    goal, root = status.goal, status.project
    state = read_json(root / lab.STATE) or {}
    running = lab.is_running(root)
    if study:
        chosen = status.studies[study]
        rows = [
            f"{d['id']} {d['result']}: "
            + ", ".join(f"{k} {v:g}" for k, v in d["params"].items() if v != status.start["params"].get(k))
            + f" | {d['reason']}"
            for d in chosen.designs[-15:]
        ]
        more = [f"(the last 15 of {len(chosen.designs)} designs)"] if len(chosen.designs) > 15 else []
        return "\n".join([_shown(status, chosen), *more, *rows])
    improve = goal["improve"]
    target = f", target {show(improve['measure'], improve['target'])}" if improve["target"] is not None else ""
    limits = "; ".join(
        f"{describe(m)[0]} {' and '.join(f'{side} {show(m, v)}' for side, v in bounds.items())}"
        for m, bounds in goal["limits"].items()
    )
    change = ", ".join(f"{key} {low:g} to {high:g}" for key, (low, high) in goal["change"].items())
    budget = goal["budget"]
    lines = [f"{head}: {text}" if text else head for head, text in status.report()[:-1]]
    lines.append(
        f"Goal: {improve['want']} {describe(improve['measure'])[0]}{target}. Limits: {limits or 'those in rig.json'}. "
        f"May change: {change or 'no size'}{', and new shapes in files of their own' if goal['newShapes'] else ''}."
    )
    lines.append(
        f"Budget: {len(status.designs)} of {budget['designs']} designs and "
        f"{status.hours:.1f} of {budget['hours']:g} hours used."
    )
    if status.kept:
        margins = sorted(status.kept[-1]["margins"].items(), key=lambda item: item[1])[:3]
        lines.append("Closest limits: " + ", ".join(f"{describe(k)[0]} {v:g}% inside" for k, v in margins) + ".")
        again = status.rechecked.get(status.kept[-1]["id"])
        if again:
            lines.append(f"{status.kept[-1]['id']} was {again['reason']}.")
    if status.designs:
        lines.append("Why designs were rejected: " + "; ".join(status.reasons()) + ".")
    lines += [_shown(status, s) for s in list(status.studies.values())[-4:]]
    if state.get("problem"):
        lines.append(f"Problem: {state['problem']}")
    if status.open_studies() and status.approved and not state.get("problem"):
        lines.append(f"The lab is {'running' if running else 'starting'}, {len(state.get('designs') or [])} designs at once.")
    needs = status.needs_user()
    if needs:
        lines.append(f"Needs the user: {needs}")
    if (root / "notes.md").is_file():
        lines.append("Read notes.md too: it has what earlier chats learned.")
    return "\n".join(lines)


TOOLS: dict[str, Callable[..., str]] = {"start_study": start_study, "get_study": get_study, "stop_study": stop_study}
