"""The lab's memory: the user's approval of goal.json, the log in experiments.jsonl, and what they add up to.

Standard library only: the MCP front end, the studio and the lab read it without loading any CAD.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import time
from collections import Counter
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from typing import Any

from goal import SLICED, GoalError, describe, gain, is_better, is_reached, read_goal, show

if os.name == "nt":
    import msvcrt
else:
    import fcntl

LOG = "experiments.jsonl"
FOLDER = Path(".benchform") / "lab"  # only holds what the lab can make again
CHECKS = 1  # raise it when a change to the checks can change results: earlier ones then no longer count
MAX_IDLE = 50  # a search ends after so many designs in a row without a real gain
MAX_FAILED = 10  # a study ends after so many designs in a row that timed out or crashed


class FileLock:
    """A lock between processes. The system releases it when the process that holds it ends in any way."""

    def __init__(self, path: Path) -> None:
        self._path = path
        self._file: Any = None

    def acquire(self, wait_sec: float = 0.0) -> bool:
        self._path.parent.mkdir(parents=True, exist_ok=True)
        file = open(self._path, "a+b")
        deadline = time.monotonic() + wait_sec
        while True:
            try:
                if os.name == "nt":
                    file.seek(0)
                    msvcrt.locking(file.fileno(), msvcrt.LK_NBLCK, 1)
                else:
                    fcntl.flock(file, fcntl.LOCK_EX | fcntl.LOCK_NB)
                self._file = file
                return True
            except OSError:
                if time.monotonic() >= deadline:
                    file.close()
                    return False
                time.sleep(0.05)

    def release(self) -> None:
        file, self._file = self._file, None
        if file is not None:
            if os.name == "nt":
                file.seek(0)
                msvcrt.locking(file.fileno(), msvcrt.LK_UNLCK, 1)
            file.close()

    def __enter__(self) -> FileLock:
        if not self.acquire(wait_sec=30.0):
            raise RuntimeError(f"Another process holds {self._path}.")
        return self

    def __exit__(self, *_: object) -> None:
        self.release()


def write_json(path: Path, data: Any) -> None:
    """Replace a file in one step, so that readers never see half of it."""
    path.parent.mkdir(parents=True, exist_ok=True)
    part = path.with_name(f"{path.name}.{os.getpid()}.tmp")
    part.write_text(json.dumps(data, indent=1), encoding="utf8")
    for attempt in range(20):
        try:
            part.replace(path)
            return
        except PermissionError:  # Windows: another process is reading it
            time.sleep(0.02 * (attempt + 1))
    part.unlink()
    raise PermissionError(f"{path} is in use.")


def read_json(path: Path) -> Any:
    try:
        return json.loads(path.read_text(encoding="utf8"))
    except (OSError, ValueError):
        return None


class Log:
    """experiments.jsonl: only Benchform adds lines, and nobody changes one."""

    def __init__(self, project: Path) -> None:
        self.path = project / LOG
        self.records: list[dict[str, Any]] = []
        self._read_to = 0
        self._lock = FileLock(project / FOLDER / "log.lock")

    def refresh(self) -> list[dict[str, Any]]:
        """Read the lines that were added since the last time."""
        try:
            with open(self.path, "rb") as file:
                file.seek(self._read_to)
                added = file.read()
        except FileNotFoundError:
            return self.records
        added = added[: added.rfind(b"\n") + 1]
        self._read_to += len(added)
        for line in added.split(b"\n"):
            try:
                record = json.loads(line)
            except ValueError:
                continue  # empty, or cut off when the computer went down
            if isinstance(record, dict) and "type" in record:
                self.records.append(record)
        return self.records

    def add(self, record: dict[str, Any]) -> dict[str, Any]:
        """Append one record. It is on the disk when this returns. Studies and designs get the next free number."""
        with self._lock:
            self.refresh()
            letter = {"study": "S", "start": "D", "design": "D"}.get(record["type"])
            if letter:
                used = [int(r["id"][1:]) for r in self.records if str(r.get("id"))[:1] == letter]
                record = {"type": record["type"], "id": f"{letter}{max(used, default=0) + 1}", **record}
            record = {**record, "time": datetime.now().astimezone().isoformat(timespec="seconds")}
            with open(self.path, "a+b") as file:
                if file.tell():
                    file.seek(-1, os.SEEK_END)
                    if file.read(1) != b"\n":
                        file.write(b"\n")  # keep a line that was cut off apart from this one
                file.write(json.dumps(record, ensure_ascii=False, allow_nan=False).encode("utf8") + b"\n")
                file.flush()
                os.fsync(file.fileno())
            self.refresh()
        return record


def model_path(project: Path, rig: dict[str, Any]) -> Path:
    """Find the main model: cad.entry in rig.json, else model.py, else cad/model.py."""
    declared = (rig.get("cad") or {}).get("entry")
    if declared:
        return (project / declared).resolve()
    both = project / "model.py", project / "cad" / "model.py"
    return next((path for path in both if path.is_file()), both[0])


def _hash(*parts: bytes) -> str:
    return hashlib.sha256(b"\0".join(hashlib.sha256(part).digest() for part in parts)).hexdigest()[:16]


def _read(path: Path) -> bytes:
    return path.read_bytes() if path.is_file() else b""


def shape_hash(project: Path, model: str) -> str:
    return _hash(_read(project / model))


def rules_hash(project: Path, goal: dict[str, Any]) -> str:
    """Name everything that decides whether a design is good. Results only compare while this stays the same."""
    rig = read_json(project / "rig.json")
    facts = read_json(project / ".benchform" / "pcb-facts.json")
    if isinstance(facts, dict):
        facts.pop("generatedAt", None)
    judged_by = [CHECKS, goal["improve"]["measure"], goal["improve"]["want"], goal["limits"], rig, facts]
    model = model_path(project, rig if isinstance(rig, dict) else {})
    return _hash(json.dumps(judged_by, sort_keys=True).encode("utf8"), _read(model))


def _approvals() -> Path:
    # Not in the project, where an agent edits files. Tests use a folder of their own.
    return Path(os.environ.get("BENCHFORM_HOME") or Path.home() / ".benchform") / "approvals.json"


def approved_projects() -> dict[str, str]:
    """Return the goal that the user approved for each project folder."""
    data = read_json(_approvals())
    return data if isinstance(data, dict) else {}


def set_approval(project: Path, approval: str | None) -> None:
    """Remember what the user approved in the studio, or withdraw it with None. Nothing else may call this."""
    with FileLock(_approvals().with_suffix(".lock")):
        approvals = approved_projects()
        approvals.pop(str(project), None)
        write_json(_approvals(), {**approvals, **({str(project): approval} if approval else {})})


def design_key(params: dict[str, Any], shape: str | None = None) -> str:
    return json.dumps([shape, sorted((key, float(value)) for key, value in params.items())])


@dataclass
class Study:
    """One study from the log, and how far it got."""

    record: dict[str, Any]
    designs: list[dict[str, Any]] = field(default_factory=list)
    ended: str | None = None
    idle: int = 0  # designs in a row without a real gain
    failed: int = 0  # designs in a row that timed out or crashed

    @property
    def id(self) -> str:
        return self.record["id"]


class Status:
    """What the log says about the goal as it is now. Results count if they were measured under the same rules."""

    def __init__(self, project: Path, records: list[dict[str, Any]]) -> None:
        self.project = project
        self.goal: dict[str, Any] | None = None
        self.goal_error: str | None = None
        self.rules = self.approval = ""
        try:
            self.goal = read_goal(project)
            self.rules = rules_hash(project, self.goal)
            self.approval = _hash(json.dumps(self.goal, sort_keys=True).encode("utf8"), self.rules.encode())
        except GoalError as exc:
            self.goal_error = str(exc)
        self.approved = bool(self.approval) and approved_projects().get(str(project)) == self.approval
        self.start: dict[str, Any] | None = None
        self.designs: list[dict[str, Any]] = []
        self.kept: list[dict[str, Any]] = []
        self.rechecked: dict[str, dict[str, Any]] = {}
        self.studies: dict[str, Study] = {}
        self.used: str | None = None
        for record in records:
            self._add(record)

    def _add(self, record: dict[str, Any]) -> None:
        kind = record["type"]
        if kind == "study":
            self.studies[record["id"]] = Study(record)
        elif kind in ("end", "stop"):
            for study in self.studies.values():
                if study.ended is None and record.get("study") in (None, study.id):
                    study.ended = record["reason"]
        elif record.get("rules") != self.rules:
            return
        elif kind == "start":
            self.start, self.designs, self.kept, self.rechecked = record, [], [], {}
        elif kind == "design":
            self.designs.append(record)
            study = self.studies.get(record["study"], Study(record))
            study.designs.append(record)
            kept = record["result"] == "kept"
            study.idle = 0 if kept else study.idle + 1
            study.failed = study.failed + 1 if record["result"] in ("timed out", "crashed") else 0
            if kept:
                self.kept.append(record)
        elif kind == "recheck":
            self.rechecked[record["design"]] = record
            if not record["passed"]:
                self.kept = [design for design in self.kept if design["id"] != record["design"]]
        elif kind == "used":
            self.used = record["design"]

    @property
    def best(self) -> dict[str, Any] | None:
        """The best design that passes everything: the last one that was kept, or the start if it passes itself."""
        if self.kept:
            return self.kept[-1]
        return self.start if self.start and not self.start["problems"] and self.value(self.start) is not None else None

    def value(self, design: dict[str, Any] | None) -> float | None:
        """What a design reaches in the measure that the goal is about."""
        return design["values"].get(self.goal["improve"]["measure"]) if design and self.goal else None

    @property
    def hours(self) -> float:
        """How long the lab has worked on this goal."""
        return max((record["labHours"] for record in [self.start, *self.designs] if record), default=0.0)

    def open_studies(self) -> list[Study]:
        return [study for study in self.studies.values() if study.ended is None]

    @property
    def unconfirmed(self) -> bool:
        """Tell whether the best design still has to come out the same in a new process."""
        return bool(self.kept) and self.kept[-1]["id"] not in self.rechecked

    def finished(self) -> str | None:
        """Say why the whole goal needs no more designs, if that is so."""
        if not self.goal or not self.start:
            return None
        if self.best is not None and is_reached(self.goal, self.value(self.best)):
            return f"the goal is met: {show(self.goal['improve']['measure'], self.value(self.best))} with {self.best['id']}"
        budget = self.goal["budget"]
        if len(self.designs) >= budget["designs"]:
            return f"the budget of {budget['designs']} designs is spent"
        if self.hours >= budget["hours"]:
            return f"the budget of {budget['hours']:g} hours is spent"
        return None

    def judge(self, result: dict[str, Any]) -> tuple[str, str]:
        """Compare what was measured with the best design so far."""
        measure, value = self.goal["improve"]["measure"], self.value(result)
        if result["problems"]:
            return "rejected", "; ".join(result["problems"])
        if value is None:
            return "rejected", f"{describe(measure)[0]} could not be measured"
        if self.best is None:
            return "kept", f"the first design that passes all checks, {show(measure, value)}"
        best = self.value(self.best)
        if is_better(self.goal, value, best):
            return "kept", f"{show(measure, value)} instead of {show(measure, best)}, and all checks pass"
        return "rejected", f"no real gain: {show(measure, value)}, and {self.best['id']} has {show(measure, best)}"

    # What people and agents read

    def changes(self, design: dict[str, Any]) -> list[str]:
        """Say how a design differs from the starting design."""
        before, labels = self.start["params"], {**self.start["labels"], **(design.get("labels") or {})}
        found = [f"new shape from {design['model']}"] if design.get("model") else []
        for key, value in design["params"].items():
            if key not in before:
                found.append(f"{labels.get(key, key)} {value:g}")
            elif value != before[key]:
                found.append(f"{labels.get(key, key)} {before[key]:g} → {value:g}")
        return found

    def report(self) -> list[tuple[str, str]]:
        """The short report for the user: a few headed lines."""
        if self.goal is None:
            return [("No goal yet", self.goal_error)]
        measure = self.goal["improve"]["measure"]
        name = describe(measure)[0]
        best, start = self.best, self.start
        lines: list[tuple[str, str]] = []
        if start is None:
            lines.append((self.goal["title"], "The starting design has not been measured yet."))
        elif not self.kept:
            now = show(measure, self.value(start))
            text = f"The starting design does not pass: {'; '.join(start['problems'])}." if start["problems"] else ""
            nothing = f"no better design yet than the start, {name} {now}" if best else "no design passes all checks yet"
            lines.append((f"{self.goal['title']}: {nothing}", text))
        else:
            step = f"{show(measure, self.value(start))} → {show(measure, self.value(best))}"
            percent = gain(self.goal, self.value(best), self.value(start))
            sign = "−" if (percent > 0) == (self.goal["improve"]["want"] == "lower") else "+"
            others = []
            for key, value in best["values"].items():
                first = start["values"].get(key)
                if key.endswith(".bendMm") and key != measure and first:
                    change = round(100 * (value - first) / first)
                    others.append(f"{describe(key)[0]} {abs(change)}% {'more' if change > 0 else 'less'}" if change else "")
            text = ", ".join(["All checks pass", *filter(None, others)])
            lines.append((f"{self.goal['title']}: {step} ({sign}{abs(percent):g}%)", f"{text}. Design {best['id']}."))
            lines.append(("Changed", ", ".join(self.changes(best)) + "."))
        if self.designs:
            count = Counter(design["result"] for design in self.designs)
            kinds = ", ".join(f"{count[k]} {k}" for k in ("kept", "rejected", "timed out", "crashed") if count[k])
            studies = len({design["study"] for design in self.designs})
            many = f"{len(self.designs)} design{'s' * (len(self.designs) != 1)}"
            lines.append(("Tried", f"{many} in {studies} stud{'y' if studies == 1 else 'ies'}: {kinds}."))
        tempting = self.tempting()
        if tempting:
            reason = tempting["problems"][0]
            shown = measure if self.value(tempting) is not None else "volumeCm3"
            lines.append(("Rejected", f"{tempting['id']} with {show(shown, tempting['values'][shown])}: {reason}."))
        lines.append(("Needs you", self.needs_user() or "Nothing right now."))
        return lines

    def goal_rows(self, params: dict[str, Any], sizes: dict[str, Any], loads: list[dict[str, Any]]) -> list[tuple[str, str]]:
        """The goal in plain words, with the values of the starting design, for the user to approve."""
        improve, limits, budget = self.goal["improve"], self.goal["limits"], self.goal["budget"]
        now = self.start["values"] if self.start else {}

        def today(measure: str) -> str:
            return f" (now {show(measure, now[measure])})" if measure in now else ""

        aim = f"{improve['want'].capitalize()} {describe(improve['measure'])[0]}{today(improve['measure'])}"
        if improve["target"] is not None:
            aim += f", down to {show(improve['measure'], improve['target'])}" if improve["want"] == "lower" else (
                f", up to {show(improve['measure'], improve['target'])}"
            )
        rows = [("Improve", aim)]
        for measure, bounds in limits.items():
            words = [f"at {'most' if side == 'max' else 'least'} {show(measure, bound)}" for side, bound in bounds.items()]
            rows.append(("Limit", f"{describe(measure)[0]} {' and '.join(words)}{today(measure)}"))
        for load in loads:
            name = load["name"]
            bend = f"{name}.bendMm"
            most = f", bends at most {show(bend, load['maxBendMm'])}{today(bend)}" if load["maxBendMm"] is not None else ""
            safe = f", safety at least {load['minSafety']:g}{today(f'{name}.safety')}"
            rows.append(("Load", f"{name}: {load['newtons']:g} N on {load['part']}{most}{safe}"))
        for key, (low, high) in self.goal["change"].items():
            rows.append(("May change", f"{params[key][0]}: {low:g} to {high:g} (now {sizes[key]:g})"))
        if self.goal["newShapes"]:
            rows.append(("May change", "The shape itself, in model files of its own"))
        rows.append(("Budget", f"{budget['designs']} designs, {budget['hours']:g} hours"))
        return rows

    def tempting(self) -> dict[str, Any] | None:
        """The rejected design that looks best in the goal's measure, if it looks better than the best one."""
        measure, want = self.goal["improve"]["measure"], 1 if self.goal["improve"]["want"] == "lower" else -1
        out = [d for d in self.designs if d["result"] == "rejected" and d["problems"]]
        if measure in SLICED and all(self.value(d) is None for d in out):
            measure = "volumeCm3"  # they were rejected before OrcaSlicer sliced them
        found = min((d for d in out if measure in d["values"]), key=lambda d: want * d["values"][measure], default=None)
        if found is None or not self.best:
            return found
        return found if is_better(self.goal, found["values"][measure], self.best["values"][measure]) else None

    def needs_user(self) -> str | None:
        """Say what waits for the user, if anything does."""
        if self.goal is None:
            return None
        if not self.approved:
            again = " The goal, rig.json or the design changed since the last approval." if self.start and self.designs else ""
            return f"Check the goal and approve it in the studio, under Lab.{again}"
        if self.kept and not self.unconfirmed and not self.open_studies() and self.used != self.kept[-1]["id"]:
            return f"Decide whether {self.kept[-1]['id']} replaces your design. The studio shows it under Lab."
        return None

    def reasons(self) -> list[str]:
        """Group the reasons for rejected designs, most frequent first. Numbers differ, so they are left out."""
        found = Counter(
            re.sub(r"-?\d+(\.\d+)?(e-?\d+)?", "…", problem)
            for design in self.designs
            for problem in design["problems"] or [design["reason"].partition(":")[0]]
            if design["result"] != "kept"
        )
        return [f"{count} × {reason}" for reason, count in found.most_common(6)]
