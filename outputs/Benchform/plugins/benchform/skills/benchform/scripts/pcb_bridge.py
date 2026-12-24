"""Optional isolated Node/tscircuit PCB verification bridge for Benchform.

Keeps Benchform's core plugin strictly Python/uv-only (~250 KB) while allowing
projects with /pcb/*.tsx boards to compile into the ECAD-agnostic
.benchform/pcb-facts.json contract + Gerbers + SVG + GLB.
"""

from __future__ import annotations

import json
import os
import re
import shutil
import signal
import subprocess
import tempfile
import time
from pathlib import Path
from typing import Any

SCRIPTS_DIR = Path(__file__).resolve().parent
DEFAULT_WORKER = SCRIPTS_DIR / "pcb_worker.mjs"
USER_PCB_RUNTIME = Path.home() / ".benchform" / "pcb-runtime"
MAX_WORKER_STDOUT_BYTES = 16 * 1024 * 1024
MIN_NODE_MAJOR = 20

PCB_RUNTIME_PACKAGES: tuple[str, ...] = (
    "@tscircuit/core@0.0.2559",
    "circuit-json-to-gerber@0.0.132",
    "circuit-json-to-gltf@0.0.169",
    "circuit-to-svg@0.0.481",
    "esbuild@0.25.10",
)


def install_command_hint() -> str:
    pkgs = " ".join(PCB_RUNTIME_PACKAGES)
    return f"npm install --prefix ~/.benchform/pcb-runtime {pkgs}"


def find_node_executable() -> tuple[Path | None, int | None, str | None]:
    """Locate Node >= 20 via BENCHFORM_NODE or PATH, returning (path, major, raw_version)."""
    override = (os.environ.get("BENCHFORM_NODE") or "").strip()
    if override:
        candidate = Path(override)
        if not candidate.is_file():
            return None, None, f"BENCHFORM_NODE points to missing file: {override}"
        node_path = candidate
    else:
        found = shutil.which("node")
        if not found:
            return None, None, None
        node_path = Path(found)

    try:
        proc = subprocess.run(
            [str(node_path), "-v"],
            capture_output=True,
            text=True,
            timeout=5,
            check=False,
        )
        ver = (proc.stdout or proc.stderr or "").strip()
        m = re.match(r"^v?(\d+)\.", ver)
        major = int(m.group(1)) if m else None
        return node_path, major, ver
    except OSError as exc:
        return node_path, None, str(exc)


def resolve_worker_script() -> Path:
    override = (os.environ.get("BENCHFORM_PCB_WORKER") or "").strip()
    return Path(override).resolve() if override else DEFAULT_WORKER


def _descendants(pid: int) -> list[int]:
    """Every process that this one started, directly or not, from the POSIX ps command."""
    children: dict[int, list[int]] = {}
    try:
        listing = subprocess.run(["ps", "-A", "-o", "pid=,ppid="], capture_output=True, text=True, timeout=5, check=False)
        for row in listing.stdout.splitlines():
            child, parent = map(int, row.split())
            children.setdefault(parent, []).append(child)
    except (OSError, ValueError, subprocess.TimeoutExpired):
        return []
    found, todo = [], [pid]
    while todo:
        started = children.get(todo.pop(), [])
        found.extend(started)
        todo.extend(started)
    return found


def kill_process_tree(proc: subprocess.Popen[Any]) -> None:
    """Terminate a process and everything it started, on Windows and POSIX. It must lead its own POSIX session."""
    if proc.poll() is not None:
        return
    if os.name == "nt":
        try:
            subprocess.run(
                ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
                capture_output=True,
                timeout=10,
                check=False,
            )
        except (OSError, subprocess.TimeoutExpired):
            pass
    else:
        started = _descendants(proc.pid)  # some lead a session of their own, so ending the group is not enough
        try:
            os.killpg(proc.pid, signal.SIGKILL)
        except OSError:
            pass
        for pid in started:
            try:
                os.kill(pid, signal.SIGKILL)
            except OSError:
                pass
    try:
        proc.kill()
    except OSError:
        pass
    try:
        proc.wait(timeout=5)
    except subprocess.TimeoutExpired:
        pass


def verify_pcb_project(
    project_dir: Path,
    *,
    entry: str | None = None,
    generate_gerbers: bool = True,
    generate_glb: bool = True,
    timeout_sec: int = 60,
    rig: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Compile a project's tscircuit TSX entry via isolated Node worker and write .benchform/pcb-facts.json."""
    started = time.perf_counter()
    root = project_dir.resolve()
    if not root.is_dir():
        return {
            "passed": False,
            "errorCode": "PROJECT_NOT_FOUND",
            "message": f"Project directory not found: {root}",
            "fix": "Pass an existing Benchform project directory path.",
            "durationMs": round((time.perf_counter() - started) * 1000, 1),
        }

    pcb_entry = entry or ((rig or {}).get("pcb") or {}).get("entry")
    if not pcb_entry:
        # Auto-discover standard pcb/carrier.tsx or pcb/index.tsx if present
        for candidate in ("pcb/carrier.tsx", "pcb/index.tsx", "pcb/board.tsx"):
            if (root / candidate).is_file():
                pcb_entry = candidate
                break
    if not pcb_entry:
        return {
            "passed": False,
            "errorCode": "NO_PCB_ENTRY",
            "message": "No PCB entry declared in rig.json (pcb.entry) and no pcb/carrier.tsx found.",
            "fix": 'Add `"pcb": {"entry": "pcb/carrier.tsx"}` to rig.json or pass `entry="pcb/carrier.tsx"`.',
            "durationMs": round((time.perf_counter() - started) * 1000, 1),
        }

    resolved_entry = (root / pcb_entry).resolve()
    try:
        resolved_entry.relative_to(root)
    except ValueError:
        return {
            "passed": False,
            "errorCode": "PATH_OUTSIDE_PROJECT",
            "message": f"PCB entry {pcb_entry!r} must stay inside project directory {root}.",
            "fix": "Use a project-relative path such as 'pcb/carrier.tsx'.",
            "durationMs": round((time.perf_counter() - started) * 1000, 1),
        }
    if not resolved_entry.is_file():
        return {
            "passed": False,
            "errorCode": "PCB_ENTRY_NOT_FOUND",
            "message": f"PCB entry file does not exist: {resolved_entry}",
            "fix": f"Create {pcb_entry} or update rig.json pcb.entry.",
            "durationMs": round((time.perf_counter() - started) * 1000, 1),
        }

    node_path, node_major, node_ver = find_node_executable()
    if node_path is None:
        return {
            "passed": False,
            "errorCode": "NODE_NOT_FOUND",
            "message": "Node.js >= 20 is required to run the optional tscircuit PCB compiler.",
            "cause": node_ver or "No 'node' binary found on PATH or BENCHFORM_NODE.",
            "fix": "Install Node.js LTS (winget install OpenJS.NodeJS.LTS / brew install node@22) or set BENCHFORM_NODE=<path-to-node>.",
            "durationMs": round((time.perf_counter() - started) * 1000, 1),
        }
    if node_major is None or node_major < MIN_NODE_MAJOR:
        return {
            "passed": False,
            "errorCode": "NODE_VERSION_TOO_OLD",
            "message": f"Found Node.js {node_ver or 'unknown'} at {node_path}, but Benchform PCB verification requires Node.js >= {MIN_NODE_MAJOR}.",
            "cause": "Older Node versions lack required ESM/runtime APIs for @tscircuit/core.",
            "fix": "Upgrade Node.js to >= 20 LTS or set BENCHFORM_NODE=<path-to-node20+>.",
            "durationMs": round((time.perf_counter() - started) * 1000, 1),
        }

    worker = resolve_worker_script()
    if not worker.is_file():
        return {
            "passed": False,
            "errorCode": "WORKER_NOT_FOUND",
            "message": f"PCB worker script not found at {worker}.",
            "fix": "Reinstall Benchform plugin or set BENCHFORM_PCB_WORKER to a valid pcb_worker.mjs.",
            "durationMs": round((time.perf_counter() - started) * 1000, 1),
        }

    cmd = [str(node_path), str(worker), "--project", str(root), "--entry", str(pcb_entry)]
    if not generate_gerbers:
        cmd.append("--no-gerbers")
    if not generate_glb:
        cmd.append("--no-glb")

    popen_kwargs: dict[str, Any] = {"cwd": str(root)}
    if os.name == "nt":
        popen_kwargs["creationflags"] = subprocess.CREATE_NEW_PROCESS_GROUP
    else:
        popen_kwargs["start_new_session"] = True

    timeout_s = max(1, int(timeout_sec))
    with tempfile.TemporaryFile() as out_fh, tempfile.TemporaryFile() as err_fh:
        proc = subprocess.Popen(cmd, stdout=out_fh, stderr=err_fh, **popen_kwargs)
        try:
            proc.wait(timeout=timeout_s)
        except subprocess.TimeoutExpired:
            kill_process_tree(proc)
            err_fh.seek(0)
            stderr_tail = err_fh.read(2048).decode("utf8", errors="replace").strip()
            return {
                "passed": False,
                "errorCode": "PCB_TIMEOUT",
                "message": f"PCB compilation exceeded {timeout_s}s timeout and was terminated.",
                "cause": "Autorouting or remote footprint fetch stalled.",
                "fix": "Simplify traces, use local parametric footprints, set BENCHFORM_OFFLINE=1, or increase timeout_sec.",
                "timeoutSec": timeout_s,
                "stderr": stderr_tail,
                "durationMs": round((time.perf_counter() - started) * 1000, 1),
            }

        out_fh.seek(0, os.SEEK_END)
        out_size = out_fh.tell()
        out_fh.seek(0)
        if out_size > MAX_WORKER_STDOUT_BYTES:
            return {
                "passed": False,
                "errorCode": "WORKER_STDOUT_TOO_LARGE",
                "message": f"PCB worker stdout exceeded {MAX_WORKER_STDOUT_BYTES // (1024 * 1024)} MB limit ({out_size} bytes).",
                "fix": "Ensure pcb_worker.mjs writes large assets to .benchform/pcb/ instead of stdout.",
                "durationMs": round((time.perf_counter() - started) * 1000, 1),
            }
        raw_out = out_fh.read().decode("utf8", errors="replace").strip()
        err_fh.seek(0)
        raw_err = err_fh.read(4096).decode("utf8", errors="replace").strip()

    # Parse last JSON line emitted by worker (tolerates any stray library console noise)
    parsed: dict[str, Any] | None = None
    for line in reversed(raw_out.splitlines()):
        line = line.strip()
        if line.startswith("{") and line.endswith("}"):
            try:
                candidate = json.loads(line)
                if isinstance(candidate, dict):
                    parsed = candidate
                    break
            except json.JSONDecodeError:
                pass

    if parsed is None:
        return {
            "passed": False,
            "errorCode": "WORKER_BAD_JSON",
            "message": f"PCB worker exited with code {proc.returncode} and did not emit valid JSON.",
            "stdout": raw_out[-1024:],
            "stderr": raw_err[-2048:],
            "fix": "Inspect stderr for module or syntax errors.",
            "durationMs": round((time.perf_counter() - started) * 1000, 1),
        }

    if parsed.get("errorCode") == "TSCIRCUIT_NOT_INSTALLED":
        parsed["fix"] = f"{install_command_hint()} (or set BENCHFORM_PCB_NODE_MODULES=<path-to-node_modules>)"
    elif parsed.get("errorCode") in ("TSX_SYNTAX_ERROR", "TSX_COMPILE_ERROR", "EMPTY_BOARD", "NO_DEFAULT_EXPORT"):
        parsed.setdefault("fix", f"Fix the TSX error in {pcb_entry} and re-run verify_pcb.")

    parsed["project"] = str(root)
    parsed["durationMs"] = round((time.perf_counter() - started) * 1000, 1)
    if raw_err and not parsed.get("passed"):
        parsed["stderr"] = raw_err[-2048:]
    return parsed
