# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = []
# ///
"""The lab: a background process, one per project, that measures the designs of the queued studies.

It belongs to nobody, so it goes on when the agent's chat or the studio ends. All it knows is in goal.json and
experiments.jsonl, so after a crash or a restart it goes on where the log ends.
"""

from __future__ import annotations

import ctypes
import itertools
import math
import os
import re
import signal
import subprocess
import sys
import threading
import time
from collections.abc import Iterator
from concurrent.futures import FIRST_COMPLETED, Future, ThreadPoolExecutor, wait
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import search
from experiments import (
    FOLDER,
    MAX_FAILED,
    MAX_IDLE,
    FileLock,
    Log,
    Status,
    Study,
    approved_projects,
    design_key,
    read_json,
    shape_hash,
    write_json,
)
from goal import SLICED, GoalError, gain, noise, read_goal
from mcp_server import ProcessStopped, TimedOut, Worker, script_command

STATE = FOLDER / "running.json"
LOCK = FOLDER / "lab.lock"
FIRST_LIMIT_SEC = 1800  # for the starting design, whose time sets the limit of the others
MIN_LIMIT_SEC = 60
MAX_WORKERS = 4
MEMORY_PER_WORKER = 3 * 1024**3
DESIGNS_PER_WORKER = 200  # then a new process takes over, in case the CAD kernel kept memory


def is_running(project: Path) -> bool:
    lock = FileLock(project / LOCK)
    if lock.acquire():
        lock.release()
        return False
    return True


def launch(project: Path) -> None:
    """Start the lab unless it runs. The process started here only starts the real one, and then it is gone.

    So the lab has no parent, and whatever ends the agent, the studio and all their children does not end it.
    """
    if is_running(project):
        return
    subprocess.run(
        [sys.executable, str(SCRIPTS_DIR / "lab.py"), "--detach", str(project)],
        stdin=subprocess.DEVNULL,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        timeout=60,
        check=True,
    )


def resume(project: Path) -> None:
    """Go on with approved studies that a restart of the computer interrupted."""
    try:
        status = Status(project, Log(project).refresh())
        if status.approved and (status.open_studies() or status.unconfirmed):
            launch(project)
    except Exception as exc:
        print(f"Could not resume the lab in {project}: {exc}", file=sys.stderr)


def resume_all() -> None:
    for name in approved_projects():
        resume(Path(name))


def _detach(project: Path) -> None:
    command = [sys.executable, str(SCRIPTS_DIR / "lab.py"), str(project)]
    folder = project / FOLDER
    folder.mkdir(parents=True, exist_ok=True)
    text = folder / "lab.log"
    mode = "ab" if text.is_file() and text.stat().st_size < 1_000_000 else "wb"
    with open(text, mode) as out:
        options: dict[str, Any] = {"stdin": subprocess.DEVNULL, "stdout": out, "stderr": out, "cwd": folder}
        if os.name != "nt":
            subprocess.Popen(command, start_new_session=True, **options)
            return
        flags = (
            subprocess.CREATE_NO_WINDOW | subprocess.CREATE_NEW_PROCESS_GROUP | subprocess.BELOW_NORMAL_PRIORITY_CLASS
        )
        try:
            subprocess.Popen(command, creationflags=flags | subprocess.CREATE_BREAKAWAY_FROM_JOB, **options)
        except OSError:  # not every job lets its processes leave
            subprocess.Popen(command, creationflags=flags, **options)


def _memory() -> int:
    try:
        if os.name != "nt":
            return os.sysconf("SC_PAGE_SIZE") * os.sysconf("SC_PHYS_PAGES")
        kilobytes = ctypes.c_ulonglong()
        ctypes.windll.kernel32.GetPhysicallyInstalledSystemMemory(ctypes.byref(kilobytes))
        return kilobytes.value * 1024 or 8 * 1024**3
    except (OSError, ValueError, AttributeError):
        return 8 * 1024**3


def worker_count() -> int:
    """Leave half of the processor cores, and enough memory, to the person at the computer."""
    asked = os.environ.get("BENCHFORM_LAB_WORKERS", "")
    if asked.isdigit() and int(asked) > 0:
        return int(asked)
    return max(1, min(MAX_WORKERS, (os.cpu_count() or 2) // 2, _memory() // MEMORY_PER_WORKER))


def keep_awake() -> subprocess.Popen[bytes] | None:
    """Stop the computer from falling asleep while this process runs. It may still turn off its screen."""
    try:
        if os.name == "nt":
            ctypes.windll.kernel32.SetThreadExecutionState(0x80000000 | 0x00000001)  # until this thread ends
            return None
        if sys.platform == "darwin":
            command = ["caffeinate", "-s", "-w", str(os.getpid())]  # only while on mains power
        else:
            command = ["systemd-inhibit", "--what=sleep:idle", "--who=Benchform", "--why=The lab is measuring designs"]
            command += ["tail", f"--pid={os.getpid()}", "-f", "/dev/null"]
        quiet = subprocess.DEVNULL
        return subprocess.Popen(command, stdin=quiet, stdout=quiet, stderr=quiet, start_new_session=True)
    except (OSError, AttributeError):
        return None


def planned(record: dict[str, Any]) -> Iterator[dict[str, float]]:
    """List the designs of a study in order. A search has none planned."""
    if "variants" in record:
        yield from ({**record["base"], **variant} for variant in record["variants"])
    elif "sweep" in record:
        keys = list(record["sweep"])
        for values in itertools.product(*record["sweep"].values()):
            yield {**record["base"], **dict(zip(keys, values))}


@dataclass(eq=False)
class Job:
    """One design on its way through a CAD process."""

    kind: str  # start, design or recheck
    params: dict[str, float]
    rules: str
    study: Study | None = None
    key: str = ""
    of: str = ""  # the design that a recheck measures again
    cancelled: threading.Event = field(default_factory=threading.Event)
    since: float = field(default_factory=time.time)
    limit: float = FIRST_LIMIT_SEC


class CannotStart(RuntimeError):
    """The CAD process does not even start, so no design is to blame."""


class Lab:
    def __init__(self, project: Path) -> None:
        self.project = project
        self.log = Log(project)
        self.count = worker_count()
        self.workers = [Worker(script_command(SCRIPTS_DIR / "mcp_worker.py"), "lab's CAD process") for _ in range(self.count)]
        self.free = list(self.workers)
        self.done_by = dict.fromkeys(map(id, self.workers), 0)
        self.pool = ThreadPoolExecutor(self.count)
        self.jobs: dict[Future[dict[str, Any]], Job] = {}
        self.info: dict[str, Any] | None = None  # what the model is like, read under these rules
        self.rules = ""
        self.problem: str | None = None
        self.crashed: set[str] = set()  # designs that get a second try
        self.failed_starts = 0
        self.hours_before = 0.0
        self.began = time.monotonic()
        # A design that was running each time the lab died is not measured a third time
        left = (read_json(project / STATE) or {}).get("designs") or []
        self.deaths = {entry["key"]: entry.get("deaths", 0) + 1 for entry in left if entry.get("key")}

    def status(self) -> Status:
        return Status(self.project, self.log.refresh())

    def hours(self) -> float:
        return round(self.hours_before + (time.monotonic() - self.began) / 3600, 4)

    # Choosing what to measure next

    def _needs_start(self, status: Status) -> bool:
        start = status.start
        if start is None:
            return True
        sliced = status.goal["improve"]["measure"] in SLICED or bool(status.goal["limits"].keys() & set(SLICED))
        other_slicer = sliced and start["slicerFound"] != self.info["slicer"]
        return other_slicer or (not status.designs and start["params"] != self.info["sizes"])

    def has_work(self, status: Status) -> bool:
        if status.goal is None or self.problem:
            return False
        if status.start is None:
            return bool(status.open_studies())
        return status.approved and (bool(status.open_studies()) or status.unconfirmed)

    def _end(self, study: Study, reason: str) -> None:
        self.log.add({"type": "end", "study": study.id, "reason": reason})
        for job in self.jobs.values():
            if job.study and job.study.id == study.id:
                self._cancel(job)

    def _cancel(self, job: Job) -> None:
        job.cancelled.set()
        for worker in self.workers:
            worker.cancel(job.cancelled)

    def _next(self, status: Status) -> Job | None:
        """Pick the next design. Ends studies that are through, so it is called again until nothing changes."""
        running = [job for job in self.jobs.values() if not job.cancelled.is_set()]
        if not self.has_work(status):
            return None
        if self._needs_start(status):
            return None if running else Job("start", self.info["sizes"], status.rules)
        if not status.approved:
            return None
        limit = max(MIN_LIMIT_SEC, 10 * status.start["seconds"])
        over = status.finished()
        taken = {job.key for job in running} | {design_key(status.start["params"])}
        taken |= {design_key(d["params"], d.get("shape")) for d in status.designs}
        for study in status.open_studies():
            record, shape = study.record, study.record.get("shape")
            if over:
                self._end(study, over)
                continue
            if shape and shape != shape_hash(self.project, record["model"]):
                self._end(study, f"{record['model']} was changed after this study was queued")
                continue
            if study.failed >= MAX_FAILED:
                self._end(study, f"{MAX_FAILED} designs in a row timed out or crashed")
                continue
            own = sum(job.study is not None and job.study.id == study.id for job in running)
            params, why = None, ""
            if len(status.designs) + len(running) >= status.goal["budget"]["designs"]:
                if running:
                    return None  # their results come before the budget is spent
            elif "search" in record:
                if study.idle >= MAX_IDLE:
                    why = f"no real gain in {MAX_IDLE} designs in a row"
                elif len(study.designs) >= record["search"]:
                    why = f"all {record['search']} designs of the search were measured"
                elif len(study.designs) + own < record["search"]:
                    params = self._propose(status, study, taken)
                    why = "" if params or own else "every design in the allowed range was measured"
            else:
                params = next((p for p in planned(record) if design_key(p, shape) not in taken), None)
                why = "" if params or own else "all its designs were measured"
            if params:
                return Job("design", params, status.rules, study, design_key(params, shape), limit=record.get("timeoutSec") or limit)
            if why:
                self._end(study, why)
        if not running and not self.status().open_studies() and status.unconfirmed:
            best = status.kept[-1]
            study = status.studies[best["study"]]
            return Job("recheck", best["params"], status.rules, study, of=best["id"], limit=limit)
        return None

    def _propose(self, status: Status, study: Study, taken: set[str]) -> dict[str, float] | None:
        record, goal = study.record, status.goal
        shape = record.get("shape")
        tried = [d for d in status.designs if d.get("shape") == shape]
        if shape is None:
            tried = [status.start, *tried]
        best = next((d["params"] for d in reversed(status.kept) if d.get("shape") == shape), record["base"])
        return search.propose(
            {key: search.grid(*span) for key, span in record["ranges"].items()},
            {**record["base"], **best},
            tried,
            lambda params: design_key(params, shape) in taken,
            goal["improve"]["measure"],
            goal["improve"]["want"] == "lower",
        )

    # Measuring

    def _measure(self, worker: Worker, job: Job, status: Status) -> dict[str, Any]:
        """Run one design in a CAD process. This is on a thread of its own."""
        try:
            worker.start().result(timeout=3600)
        except (ProcessStopped, OSError, TimeoutError) as exc:
            raise CannotStart(str(exc)) from None
        if job.kind == "recheck":  # a new process, so that nothing an earlier design left behind can help it
            worker.close(idle=True)
            worker.start().result(timeout=3600)
        if self.info["loads"]:
            worker.call("prepare_strength", {"project": str(self.project)}, 3600, job.cancelled)
        job.since = time.time()
        best = status.value(status.best)
        args = {
            "project": str(self.project),
            "model": job.study.record.get("model") if job.study else None,
            "params": job.params,
            "goal": status.goal,
            "parts": status.start["parts"] if status.start else None,
            "best": best if job.kind == "design" else None,
            "slicer": None if job.kind == "start" else status.start["slicer"],
            "full": job.kind != "design",
        }
        return worker.call("measure_design", args, math.ceil(job.limit), job.cancelled)

    def _begin(self, job: Job, status: Status) -> None:
        worker = self.free.pop()
        future = self.pool.submit(self._measure, worker, job, status)
        self.jobs[future] = job
        job.worker = worker  # type: ignore[attr-defined]

    def _finish(self, future: Future[dict[str, Any]], job: Job) -> None:
        worker = job.worker  # type: ignore[attr-defined]
        self.free.append(worker)
        self.done_by[id(worker)] += 1
        if self.done_by[id(worker)] >= DESIGNS_PER_WORKER:
            self.done_by[id(worker)] = 0
            worker.close(idle=True)
        error, status = future.exception(), self.status()
        if job.cancelled.is_set() or status.rules != job.rules or not (status.approved or job.kind == "start"):
            return  # nobody asked for this result any more
        if isinstance(error, CannotStart):
            self.failed_starts += 1
            if self.failed_starts >= 3:
                self.problem = f"The CAD process does not start: {error}"
            return
        self.failed_starts = 0
        taken = round(time.time() - job.since, 2)
        result, reason = "crashed", ""
        if isinstance(error, TimedOut):
            if taken > job.limit + 60:
                return  # the computer was asleep: measure it again
            result, reason = "timed out", str(error).partition(", so nothing")[0] + "." + _place(error)
        elif isinstance(error, ProcessStopped):
            if job.key not in self.crashed:
                self.crashed.add(job.key)  # it may have run out of memory because of something else
                return
            reason = "The CAD process crashed twice." + _place(error)
        elif error is not None:
            reason = f"The checks failed: {error}"
        measured = {"values": {}, "margins": {}, "problems": [], "seconds": taken} if error else future.result()
        if job.kind == "start":
            self._finish_start(job, measured, reason)
        elif job.kind == "recheck":
            self._finish_recheck(job, status, measured, reason)
        else:
            if error is None:
                result, reason = status.judge(measured)
            self._record(job, status, result, reason, measured)

    def _record(self, job: Job, status: Status, result: str, reason: str, measured: dict[str, Any]) -> None:
        record, value = job.study.record, status.value(measured)
        self.log.add(
            {
                "type": "design",
                "study": job.study.id,
                "result": result,
                "reason": reason,
                "params": job.params,
                **{key: record[key] for key in ("model", "shape", "labels") if record.get(key)},
                **{key: measured[key] for key in ("values", "margins", "problems")},
                "gainPct": gain(status.goal, value, status.value(status.start)),
                "seconds": measured["seconds"],
                "labHours": self.hours(),
                "rules": job.rules,
            }
        )

    def _finish_start(self, job: Job, measured: dict[str, Any], reason: str) -> None:
        if reason:
            self.problem = f"The starting design could not be measured. {reason}"
            return
        labels = {key: spec[0] for key, spec in self.info["params"].items()}
        self.log.add(
            {
                "type": "start",
                "params": job.params,
                "labels": labels,
                "parts": self.info["parts"],
                "slicerFound": self.info["slicer"],
                **{key: measured[key] for key in ("values", "margins", "problems", "slicer", "seconds")},
                "labHours": self.hours(),
                "rules": job.rules,
            }
        )

    def _finish_recheck(self, job: Job, status: Status, measured: dict[str, Any], reason: str) -> None:
        """A winner has to come out the same in a new process."""
        measure = status.goal["improve"]["measure"]
        first, second = status.value(status.kept[-1]), status.value(measured)
        if not reason and measured["problems"]:
            reason = "; ".join(measured["problems"])
        elif not reason and (second is None or abs(second - first) > 2 * noise(measure, first)):
            reason = f"measured again it has {second}, not {first}"
        self.log.add(
            {
                "type": "recheck",
                "design": job.of,
                "passed": not reason,
                "reason": reason or "measured again with the same result",
                "values": measured["values"],
                "rules": job.rules,
            }
        )

    # The loop

    def _describe(self) -> None:
        """Read what the model is like. Waits as long as the first download takes."""
        try:
            self.workers[0].start().result(timeout=3600)
            args = {"project": str(self.project)}
            self.info = self.workers[0].call("describe_model", args, FIRST_LIMIT_SEC)
            read_goal(self.project, self.info["params"], self.info["loads"])
        except (RuntimeError, OSError, TimeoutError, GoalError) as exc:
            self.problem = f"The model could not be loaded: {exc}"

    def _save_state(self) -> None:
        designs = [
            {
                "key": job.key,
                "study": job.study.id if job.study else None,
                "kind": job.kind,
                "params": job.params,
                "since": round(job.since),
                "deaths": self.deaths.get(job.key, 0),
            }
            for job in self.jobs.values()
            if not job.cancelled.is_set()
        ]
        state = {"workers": self.count, "problem": self.problem, "designs": designs}
        if state != getattr(self, "_saved", None):
            self._saved = state
            write_json(self.project / STATE, state)

    def work(self) -> None:
        """Measure designs until there is nothing left to do."""
        self._save_state()
        while True:
            status = self.status()
            if status.rules != self.rules:
                for job in self.jobs.values():
                    self._cancel(job)
                self.rules, self.info = status.rules, None
                self.hours_before, self.began = status.hours, time.monotonic()
            for job in self.jobs.values():
                stopped = job.study and job.kind == "design" and status.studies[job.study.id].ended is not None
                if stopped or (job.kind != "start" and not status.approved):
                    self._cancel(job)
            if self.info is None and self.has_work(status):
                self._describe()
            while self.free and (job := self._next(status)):
                if self.deaths.get(job.key, 0) >= 2 and job.study:
                    nothing = {"values": {}, "margins": {}, "problems": [], "seconds": 0.0}
                    self._record(job, status, "crashed", "The lab died twice while it measured this design.", nothing)
                else:
                    self._begin(job, status)
                status = self.status()
            self._save_state()
            if not self.jobs:
                if self.has_work(self.status()):
                    continue  # a study was just ended or added
                return
            for future in wait(self.jobs, timeout=1.0, return_when=FIRST_COMPLETED).done:
                self._finish(future, self.jobs.pop(future))

    def close(self) -> None:
        for job in self.jobs.values():
            self._cancel(job)
        for worker in self.workers:
            worker.close(idle=True)
        self.jobs.clear()
        self._save_state()
        self.pool.shutdown(wait=False, cancel_futures=True)


def _place(error: BaseException) -> str:
    found = re.search(r" It was running [^\n]+? line \d+, in [^\n]+?\.(?= |$)", str(error))
    return found[0] if found else ""


def run(project: Path) -> None:
    lock = FileLock(project / LOCK)
    os.environ.setdefault("OMP_NUM_THREADS", "1")  # the lab runs designs side by side, not threads
    os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")
    if os.name != "nt":
        os.nice(10)
    awake = keep_awake()
    try:
        # A study queued while the lab was ending saw the lock and started no new lab, so look once more
        while lock.acquire(wait_sec=5.0):
            lab = Lab(project)
            try:
                lab.work()
            finally:
                lab.close()
                lock.release()
            if not lab.has_work(lab.status()):
                break
    finally:
        if awake is not None:
            awake.terminate()


def main() -> None:
    if sys.argv[1] == "--detach":
        _detach(Path(sys.argv[2]))
        return
    signal.signal(signal.SIGTERM, lambda *_: sys.exit(0))  # the computer shuts down
    run(Path(sys.argv[1]))
    sys.stdout.flush()
    os._exit(0)  # threads that still wait for a killed process must not hold up the end


if __name__ == "__main__":
    main()
