# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = []
# ///
"""Benchform MCP server: a small front end that connects at once and runs the CAD tools in mcp_worker.py.

The CAD packages are about 1 GB. Agents stop waiting for a server after about 30 seconds, so the first
download happens in the worker while this process already lists its tools. It speaks the few MCP messages it
needs with the standard library only, because even the MCP package can take 20 seconds to download.
"""

from __future__ import annotations

import itertools
import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
from collections import deque
from concurrent.futures import Future
from concurrent.futures import TimeoutError as FutureTimeout
from pathlib import Path
from typing import Any

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

from pcb_bridge import kill_process_tree

WORKER = SCRIPTS_DIR / "mcp_worker.py"
# Shorter than the 60 s after which some clients give up on a tool call.
START_WAIT_SEC = 45.0
STARTING = (
    "Benchform is still getting its CAD packages ready. The first start downloads about 1 GB, so this can take a "
    "few minutes. Nothing is wrong with the project and nothing was checked yet. Call this tool again: each call "
    "waits up to 45 seconds. Do not report a result until a call succeeds."
)
# How long one call may run. Checking the largest sample project takes about 15 s. Codex has a limit of its own, set
# in .codex-plugin/mcp.json. It is longer, so that the agent hears from us which line was stuck.
TIME_LIMIT_SEC = 300
CRASHED = "The {name} crashed.{where} The next call restarts it."
TOO_LONG = (
    "Stopped after {limit} seconds without a result, so nothing was checked.{where} The next call works as usual. "
    "Try other dimensions or simpler geometry, or pass a larger timeout_sec if this design needs more time."
)


class NotReady(RuntimeError):
    """The first start is still downloading its packages."""


class ProcessStopped(RuntimeError):
    """The CAD process ended while a call was waiting for it."""


class TimedOut(RuntimeError):
    """The call ran into its time limit."""


def _where(log: list[str], project: Any) -> str:
    """Name the line of the design, or of Benchform's checks, in the traceback that a worker process left in its log."""
    threads = [i for i, line in enumerate(log) if line.endswith("(most recent call first):")]
    # The traceback escapes every character outside ASCII, such as the é in a folder name
    folders = {
        Path(str(folder).encode("ascii", "backslashreplace").decode())
        for folder in (SCRIPTS_DIR, Path(str(project)).resolve())
    }
    for line in log[threads[-1] :] if threads else []:  # the main thread comes last
        frame = re.match(r'\s*File "(.+)", line (\d+) in (.+)', line)
        # This file only runs there to wait for the strength process
        if frame and folders & set(Path(frame[1]).parents) and Path(frame[1]).name != Path(__file__).name:
            return f" It was running {Path(frame[1]).name} line {frame[2]}, in {frame[3]}."
    return ""


class Worker:
    """Owns a worker process: starts it on demand, gives it one call at a time, and ends it when a call must stop.

    The CAD kernel cannot be interrupted, so the only way to stop a call is to end the process. Calls that wait for
    their turn have not reached it yet. They go to the process that the next call starts.
    """

    def __init__(self, command: list[str], name: str = "Benchform CAD process", starting: str = STARTING) -> None:
        self._command = command
        self._name = name
        self._starting = starting  # what to answer while the first start downloads its packages
        self._turn = threading.Lock()  # held by the call that is running
        self._lock = threading.Lock()  # guards everything below
        self._ids = itertools.count(1)
        self._process: subprocess.Popen[bytes] | None = None
        self._ready: Future[None] = Future()
        self._calls: dict[int, Future[Any]] = {}
        self._log: deque[str] = deque()
        self._running: threading.Event | None = None

    def start(self) -> Future[None]:
        """Start the process unless it is running, and return a future that resolves when it can take calls."""
        with self._lock:
            if self._process is not None:
                return self._ready
            env = {k: v for k, v in os.environ.items() if k != "VIRTUAL_ENV"}
            self._ready, self._calls, self._log = Future(), {}, deque(maxlen=200)
            self._process = subprocess.Popen(
                self._command,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                env=env,
                creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
                start_new_session=True,  # lets kill_process_tree end uv and everything below it
            )
            errors = threading.Thread(target=self._read_errors, args=(self._process, self._log), daemon=True)
            errors.start()
            state = (self._process, self._ready, self._calls, self._log, errors)
            threading.Thread(target=self._read, args=state, daemon=True).start()
            return self._ready

    @staticmethod
    def _read_errors(process: subprocess.Popen[bytes], log: deque[str]) -> None:
        for raw in process.stderr:
            line = raw.decode("utf8", "replace").rstrip()
            log.append(line)
            print(line, file=sys.stderr, flush=True)

    def _read(
        self,
        process: subprocess.Popen[bytes],
        ready: Future[None],
        calls: dict[int, Future[Any]],
        log: deque[str],
        errors: threading.Thread,
    ) -> None:
        for raw in process.stdout:
            reply = json.loads(raw)
            if reply.get("ready"):
                ready.set_result(None)
                continue
            with self._lock:
                call = calls.pop(reply["id"], None)
            if call is None:
                continue
            if "error" in reply:
                call.set_exception(RuntimeError(reply["error"]))
            else:
                call.set_result(reply["result"])
        process.wait()
        errors.join(timeout=2)
        last_lines = "\n".join(list(log)[-12:])
        failure = ProcessStopped(f"The {self._name} stopped. The next call restarts it.\n{last_lines}")
        with self._lock:
            if self._process is process:
                self._process = None  # the next call starts a new one
        for future in [ready, *calls.values()]:
            if not future.done():
                future.set_exception(failure)

    def _stop(self) -> None:
        """End the process and everything it started. The caller holds the lock."""
        process, self._process = self._process, None
        if process is not None:
            kill_process_tree(process)

    def cancel(self, cancelled: threading.Event) -> None:
        """Stop the call that was given this event, or drop it if it has not started."""
        cancelled.set()
        with self._lock:
            if self._running is cancelled:
                self._stop()

    def close(self, idle: bool = False) -> None:
        """Leave no stuck process behind. An idle one ends by itself, and a first download may finish."""
        with self._lock:
            if self._running is not None or idle:
                self._stop()

    def _wait_until_ready(self) -> Future[None]:
        ready = self.start()
        try:
            ready.result(timeout=START_WAIT_SEC)
        except FutureTimeout:
            raise NotReady(self._starting) from None
        return ready

    def call(
        self, tool: str, args: dict[str, Any], limit: int = TIME_LIMIT_SEC, cancelled: threading.Event | None = None
    ) -> Any:
        """Run one tool for up to limit seconds, not counting the wait for its turn. See cancel for the event."""
        cancelled = cancelled or threading.Event()
        self._wait_until_ready()  # calls made during the first download wait side by side, not one after another
        with self._turn:
            ready = self._wait_until_ready()  # the call before this one may have ended the process
            result: Future[Any] = Future()
            with self._lock:
                if cancelled.is_set():
                    raise RuntimeError("Cancelled before it started.")
                process, log = self._process, self._log
                if process is None or self._ready is not ready:
                    raise RuntimeError(f"The {self._name} stopped. Call the tool again to restart it.")
                call_id = next(self._ids)
                self._calls[call_id] = result
                self._running = cancelled
                line = json.dumps({"id": call_id, "tool": tool, "args": args, "limit": limit}) + "\n"
                try:
                    process.stdin.write(line.encode("utf8"))
                    process.stdin.flush()
                except OSError:
                    pass  # the reader sees the same exit and fails this call with the process log
            started = time.monotonic()
            try:
                return result.result(timeout=limit + 1)  # by then the process has logged where it is
            except (FutureTimeout, ProcessStopped) as exc:
                where = _where(list(log), args.get("project"))
                if time.monotonic() - started < limit:
                    raise ProcessStopped(CRASHED.format(name=self._name, where=where) if where else str(exc)) from None
                with self._lock:
                    self._stop()
                raise TimedOut(TOO_LONG.format(limit=limit, where=where)) from None
            finally:
                with self._lock:
                    self._running = None


def script_command(script: Path) -> list[str]:
    """Run one of Benchform's scripts with the packages that it lists itself."""
    return [os.environ.get("UV") or shutil.which("uv") or "uv", "run", "--python", "3.12", str(script)]


INSTRUCTIONS = (
    "Benchform electromechanical CAD & manufacturing verification server. "
    "Use verify_pcb to compile /pcb/*.tsx boards via optional tscircuit sidecar into .benchform/pcb-facts.json, "
    "get_rig to read a project's rig.json manifest overlaid with PCB facts, "
    "build_cad to compile parametric CadQuery models and run B-Rep + swept-pose GeoSpec checks, "
    "check_geospec for interference/clearance/thin-wall/swept-joint/PCB keep-out verification, "
    "slice_plate for 3D-print bed packing and OrcaSlicer/analytical telemetry, "
    "check_strength for bending and breaking under the loads in rig.json, "
    "and capture_views to inspect rendered multi-angle PNG screenshots paired with numeric geometry telemetry. "
    "To improve a design over hours, draft goal.json, let the user approve it in the studio, and use start_study, "
    "get_study and stop_study. The lab measures designs in the background, also after the chat ends."
)
PROTOCOLS = ("2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05")

STRING, BOOLEAN = {"type": "string"}, {"type": "boolean"}
INTEGER, NUMBER = {"type": "integer"}, {"type": "number"}
PROJECT = {"project": {**STRING, "description": "Absolute path of the project folder that contains model.py or rig.json."}}
PARAMS = {
    "params": {
        "type": "object",
        "additionalProperties": NUMBER,
        "description": "Dimensions to try for this call only. Files are not changed.",
    }
}
PRINTER = {"printer": {**STRING, "description": "Printer profile id, for example bambu_a1. See get_rig."}}
SWEPT = {"check_swept": {**BOOLEAN, "description": "Also check joints through their range. Default: on."}}
TIMEOUT = {
    "timeout_sec": {
        **INTEGER,
        "description": f"Stop this call after so many seconds. Default: {TIME_LIMIT_SEC}. The next call still works.",
    }
}

# mcp_worker.py has the matching functions and defaults, and studies.py those of the lab tools. This process
# applies timeout_sec itself, except for verify_pcb, which passes it to the PCB compiler.
TOOLS: dict[str, tuple[str, dict[str, Any]]] = {
    "verify_pcb": (
        "Compile a project's tscircuit TSX PCB via optional Node sidecar into .benchform/pcb-facts.json, Gerbers, "
        "SVG, and 3D GLB.",
        {
            **PROJECT,
            "entry": STRING,
            "generate_gerbers": BOOLEAN,
            "generate_glb": BOOLEAN,
            "timeout_sec": INTEGER,
        },
    ),
    "get_rig": (
        "Read a Benchform project's rig.json manifest (overlaid with .benchform/pcb-facts.json) and resolved CAD entry.",
        PROJECT,
    ),
    "build_cad": (
        "Compile a project's CadQuery model, run optional B-Rep + swept-pose GeoSpec checks, and optionally export a "
        "build ZIP.",
        {**PROJECT, **PARAMS, "run_geospec": BOOLEAN, "export_zip": STRING, **PRINTER, **SWEPT, **TIMEOUT},
    ),
    "check_geospec": (
        "Run deterministic B-Rep interference, pairwise clearance, thin-wall, swept-pose, PCB keep-out, overhang, and "
        "bounds checks.",
        {**PROJECT, **PARAMS, **PRINTER, **SWEPT, **TIMEOUT},
    ),
    "slice_plate": (
        "Auto-arrange printable parts on a build plate, optionally run OrcaSlicer CLI, and return print telemetry.",
        {
            **PROJECT,
            **PARAMS,
            **PRINTER,
            "material": STRING,
            "layer_height_mm": NUMBER,
            "infill_pct": INTEGER,
            "output_3mf": STRING,
            "use_orca": BOOLEAN,
            **TIMEOUT,
        },
    ),
    "check_strength": (
        "Work out how far printed parts bend and how close they are to breaking under the loads in rig.json. Compares "
        "designs, does not certify them.",
        {**PROJECT, **PARAMS, **TIMEOUT},
    ),
    "capture_views": (
        "Render multi-angle PNG screenshots (iso, front, right, top, section, exploded, bed) paired with GeoSpec "
        "telemetry.",
        {
            **PROJECT,
            **PARAMS,
            "views": {"type": "array", "items": STRING},
            "width": INTEGER,
            "height": INTEGER,
            "output_dir": STRING,
            "include_images": BOOLEAN,
            **TIMEOUT,
        },
    ),
    "start_study": (
        "Queue designs for the background lab and return at once. Give a reason, a prediction, and one of variants, "
        "sweep or search. Needs goal.json, which the user approves in the studio.",
        {
            **PROJECT,
            "reason": {**STRING, "description": "Why this study is worth its time."},
            "prediction": {**STRING, "description": "What you expect it to show, with numbers."},
            "variants": {
                "type": "array",
                "items": {"type": "object", "additionalProperties": NUMBER},
                "description": 'Designs to measure, like [{"wall": 2.0}]. Other sizes stay as in the best design.',
            },
            "sweep": {
                "type": "object",
                "additionalProperties": {"type": "array", "items": NUMBER},
                "description": 'Every combination of these values, like {"wall": [2.0, 2.4], "gap": [0.4, 0.6]}.',
            },
            "search": {**INTEGER, "description": "Let Benchform choose the designs, up to this many."},
            "model": {**STRING, "description": "A new shape: a model file in the project other than the main one."},
            "timeout_sec": {**INTEGER, "description": "Limit for one design. Default: 10 times the starting design."},
        },
    ),
    "get_study": (
        "Tell how the lab is doing: the goal, the best design, what was tried and why it was rejected, and what the "
        "user has to decide. Enough for a new chat to go on.",
        {
            **PROJECT,
            "study": {**STRING, "description": "Show the designs of one study, like S3."},
            "design": {**STRING, "description": "Show one design in full, like D57."},
            "wait_sec": {**INTEGER, "description": "Wait up to so many seconds for the studies to end. Default: 0."},
        },
    ),
    "stop_study": (
        "End a study, or every study, including a stuck design. Finished results stay.",
        {**PROJECT, "study": {**STRING, "description": "The study to end, like S3. Default: all."}},
    ),
}
LAB_TOOLS = ("start_study", "get_study", "stop_study")  # answered here, so they never wait for a CAD check
REQUIRED = {"start_study": ["project", "reason", "prediction"]}


def tool_list() -> list[dict[str, Any]]:
    return [
        {
            "name": name,
            "description": description,
            "inputSchema": {"type": "object", "properties": properties, "required": REQUIRED.get(name, ["project"])},
        }
        for name, (description, properties) in TOOLS.items()
    ]


class Server:
    """Answers MCP requests, one JSON-RPC message per line. Tool calls run on their own threads."""

    def __init__(self, worker: Worker, out: Any) -> None:
        self._worker = worker
        self._out = out
        self._lock = threading.Lock()
        self._cancels: dict[str, threading.Event] = {}  # one for each tool call that has no reply yet

    def _send(self, message_id: Any, **body: Any) -> None:
        line = json.dumps({"jsonrpc": "2.0", "id": message_id, **body}) + "\n"
        with self._lock:
            self._out.write(line.encode("utf8"))
            self._out.flush()

    def _call(self, message_id: Any, name: str, args: dict[str, Any], cancelled: threading.Event) -> None:
        try:
            args = {k: v for k, v in args.items() if v is not None}
            if name in LAB_TOOLS:
                import studies  # it needs this file, so it cannot be imported above

                result = studies.TOOLS[name](self._worker, cancelled, **args)
            elif name == "verify_pcb":
                limit = max(TIME_LIMIT_SEC, int(args.get("timeout_sec", 0)) + 30)
                result = self._worker.call(name, args, limit, cancelled)
            else:
                limit = max(1, int(args.pop("timeout_sec", TIME_LIMIT_SEC)))
                result = self._worker.call(name, args, limit, cancelled)
            blocks = [
                {"type": "text", "text": b} if isinstance(b, str) else {"type": "image", **b}
                for b in (result if isinstance(result, list) else [result])
            ]
            reply = {"content": blocks, "isError": False}
        except Exception as exc:
            reply = {"content": [{"type": "text", "text": f"Error executing tool {name}: {exc}"}], "isError": True}
        self._cancels.pop(json.dumps(message_id), None)
        if not cancelled.is_set():  # nobody waits for the reply to a cancelled call
            self._send(message_id, result=reply)

    def handle(self, line: bytes) -> None:
        try:
            message = json.loads(line)
        except ValueError:
            self._send(None, error={"code": -32700, "message": "Parse error"})
            return
        if not isinstance(message, dict):
            self._send(None, error={"code": -32600, "message": "Invalid request"})
            return
        method, params = message.get("method"), message.get("params")
        params = params if isinstance(params, dict) else {}
        if method == "notifications/cancelled":
            cancelled = self._cancels.get(json.dumps(params.get("requestId")))
            if cancelled is not None:
                self._worker.cancel(cancelled)
        if "id" not in message or method is None:
            return  # a notification or a reply; none of them need an answer
        message_id = message["id"]
        if method == "initialize":
            asked = params.get("protocolVersion")
            self._send(
                message_id,
                result={
                    "protocolVersion": asked if asked in PROTOCOLS else PROTOCOLS[0],
                    "capabilities": {"tools": {}},
                    "serverInfo": {"name": "benchform", "version": "1"},
                    "instructions": INSTRUCTIONS,
                },
            )
        elif method == "ping":
            self._send(message_id, result={})
        elif method == "tools/list":
            self._send(message_id, result={"tools": tool_list()})
        elif method == "tools/call":
            name, args = params.get("name"), params.get("arguments") or {}
            if name not in TOOLS or not isinstance(args, dict):
                self._send(message_id, error={"code": -32602, "message": f"Unknown tool or bad arguments: {name}"})
                return
            cancelled = self._cancels[json.dumps(message_id)] = threading.Event()
            threading.Thread(target=self._call, args=(message_id, name, args, cancelled), daemon=True).start()
        else:
            self._send(message_id, error={"code": -32601, "message": f"Method not found: {method}"})


def _resume_labs() -> None:
    from lab import resume_all

    resume_all()


def main() -> None:
    worker = Worker(script_command(WORKER))
    try:
        worker.start()  # begin the download now, before the first tool call
    except OSError as exc:
        print(f"Could not start the Benchform CAD process: {exc}", file=sys.stderr)
    server = Server(worker, sys.stdout.buffer)
    threading.Thread(target=_resume_labs, daemon=True).start()
    try:
        for line in sys.stdin.buffer:
            if line.strip():
                server.handle(line)
    finally:
        worker.close()


if __name__ == "__main__":
    main()
