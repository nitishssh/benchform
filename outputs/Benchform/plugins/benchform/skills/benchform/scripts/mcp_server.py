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
import shutil
import subprocess
import sys
import threading
from collections import deque
from concurrent.futures import Future
from concurrent.futures import TimeoutError as FutureTimeout
from pathlib import Path
from typing import Any

WORKER = Path(__file__).resolve().parent / "mcp_worker.py"
# Shorter than the 60 s after which Codex gives up on a tool call.
START_WAIT_SEC = 45.0
STARTING = (
    "Benchform is still getting its CAD packages ready. The first start downloads about 1 GB, so this can take a "
    "few minutes. Nothing is wrong with the project and nothing was checked yet. Call this tool again: each call "
    "waits up to 45 seconds. Do not report a result until a call succeeds."
)


class Worker:
    """Owns the CAD process. Starts it on demand and matches replies to calls."""

    def __init__(self, command: list[str]) -> None:
        self._command = command
        self._lock = threading.Lock()
        self._ids = itertools.count(1)
        self._process: subprocess.Popen[bytes] | None = None
        self._ready: Future[None] = Future()
        self._calls: dict[int, Future[Any]] = {}

    def start(self) -> Future[None]:
        """Start the process unless it is running, and return a future that resolves when it can take calls."""
        with self._lock:
            if self._process is not None:
                return self._ready
            env = {k: v for k, v in os.environ.items() if k != "VIRTUAL_ENV"}
            self._ready = Future()
            self._process = subprocess.Popen(
                self._command,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                env=env,
                creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
            )
            log: deque[str] = deque(maxlen=12)
            errors = threading.Thread(target=self._read_errors, args=(self._process, log), daemon=True)
            errors.start()
            threading.Thread(target=self._read, args=(self._process, self._ready, log, errors), daemon=True).start()
            return self._ready

    @staticmethod
    def _read_errors(process: subprocess.Popen[bytes], log: deque[str]) -> None:
        for raw in process.stderr:
            line = raw.decode("utf8", "replace").rstrip()
            log.append(line)
            print(line, file=sys.stderr, flush=True)

    def _read(
        self, process: subprocess.Popen[bytes], ready: Future[None], log: deque[str], errors: threading.Thread
    ) -> None:
        for raw in process.stdout:
            reply = json.loads(raw)
            if reply.get("ready"):
                ready.set_result(None)
                continue
            with self._lock:
                call = self._calls.pop(reply["id"], None)
            if call is None:
                continue
            if "error" in reply:
                call.set_exception(RuntimeError(reply["error"]))
            else:
                call.set_result(reply["result"])
        process.wait()
        errors.join(timeout=2)
        failure = RuntimeError("The Benchform CAD process stopped. The next call restarts it.\n" + "\n".join(log))
        with self._lock:
            self._process = None  # the next call starts a new one
            calls, self._calls = list(self._calls.values()), {}
        for future in [ready, *calls]:
            if not future.done():
                future.set_exception(failure)

    def call(self, tool: str, args: dict[str, Any]) -> Any:
        ready = self.start()
        try:
            ready.result(timeout=START_WAIT_SEC)
        except FutureTimeout:
            raise RuntimeError(STARTING) from None
        result: Future[Any] = Future()
        with self._lock:
            process = self._process
            if process is None or self._ready is not ready:
                raise RuntimeError("The Benchform CAD process stopped. Call the tool again to restart it.")
            call_id = next(self._ids)
            self._calls[call_id] = result
            line = json.dumps({"id": call_id, "tool": tool, "args": args}) + "\n"
            try:
                process.stdin.write(line.encode("utf8"))
                process.stdin.flush()
            except OSError:
                pass  # the reader sees the same exit and fails this call with the process log
        return result.result()


def _worker_command() -> list[str]:
    uv = os.environ.get("UV") or shutil.which("uv") or "uv"
    return [uv, "run", "--python", "3.12", str(WORKER)]


INSTRUCTIONS = (
    "Benchform electromechanical CAD & manufacturing verification server. "
    "Use verify_pcb to compile /pcb/*.tsx boards via optional tscircuit sidecar into .benchform/pcb-facts.json, "
    "get_rig to read a project's rig.json manifest overlaid with PCB facts, "
    "build_cad to compile parametric CadQuery models and run B-Rep + swept-pose GeoSpec checks, "
    "check_geospec for interference/clearance/thin-wall/swept-joint/PCB keep-out verification, "
    "slice_plate for 3D-print bed packing and OrcaSlicer/analytical telemetry, "
    "and capture_views to inspect rendered multi-angle PNG screenshots paired with numeric geometry telemetry."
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

# Every argument except project is optional. mcp_worker.py has the matching functions and defaults.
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
        {**PROJECT, **PARAMS, "run_geospec": BOOLEAN, "export_zip": STRING, **PRINTER, **SWEPT},
    ),
    "check_geospec": (
        "Run deterministic B-Rep interference, pairwise clearance, thin-wall, swept-pose, PCB keep-out, overhang, and "
        "bounds checks.",
        {**PROJECT, **PARAMS, **PRINTER, **SWEPT},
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
        },
    ),
    "capture_views": (
        "Render multi-angle PNG screenshots (iso, front, right, top, section, exploded, bed) paired with GeoSpec "
        "telemetry.",
        {
            **PROJECT,
            "views": {"type": "array", "items": STRING},
            "width": INTEGER,
            "height": INTEGER,
            "output_dir": STRING,
            "include_images": BOOLEAN,
        },
    ),
}


def tool_list() -> list[dict[str, Any]]:
    return [
        {
            "name": name,
            "description": description,
            "inputSchema": {"type": "object", "properties": properties, "required": ["project"]},
        }
        for name, (description, properties) in TOOLS.items()
    ]


class Server:
    """Answers MCP requests, one JSON-RPC message per line. Tool calls run on their own threads."""

    def __init__(self, worker: Worker, out: Any) -> None:
        self._worker = worker
        self._out = out
        self._lock = threading.Lock()

    def _send(self, message_id: Any, **body: Any) -> None:
        line = json.dumps({"jsonrpc": "2.0", "id": message_id, **body}) + "\n"
        with self._lock:
            self._out.write(line.encode("utf8"))
            self._out.flush()

    def _call(self, message_id: Any, name: str, args: dict[str, Any]) -> None:
        try:
            result = self._worker.call(name, {k: v for k, v in args.items() if v is not None})
            blocks = [
                {"type": "text", "text": b} if isinstance(b, str) else {"type": "image", **b}
                for b in (result if isinstance(result, list) else [result])
            ]
            self._send(message_id, result={"content": blocks, "isError": False})
        except Exception as exc:
            text = f"Error executing tool {name}: {exc}"
            self._send(message_id, result={"content": [{"type": "text", "text": text}], "isError": True})

    def handle(self, line: bytes) -> None:
        try:
            message = json.loads(line)
        except ValueError:
            self._send(None, error={"code": -32700, "message": "Parse error"})
            return
        if not isinstance(message, dict):
            self._send(None, error={"code": -32600, "message": "Invalid request"})
            return
        if "id" not in message or "method" not in message:
            return  # a notification or a reply; none of them need an answer
        message_id, method, params = message["id"], message["method"], message.get("params") or {}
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
            threading.Thread(target=self._call, args=(message_id, name, args), daemon=True).start()
        else:
            self._send(message_id, error={"code": -32601, "message": f"Method not found: {method}"})


def main() -> None:
    worker = Worker(_worker_command())
    try:
        worker.start()  # begin the download now, before the first tool call
    except OSError as exc:
        print(f"Could not start the Benchform CAD process: {exc}", file=sys.stderr)
    server = Server(worker, sys.stdout.buffer)
    for line in sys.stdin.buffer:
        if line.strip():
            server.handle(line)


if __name__ == "__main__":
    main()
