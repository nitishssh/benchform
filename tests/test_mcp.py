# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["mcp>=1.6.0","cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2"]
# ///
"""End-to-end stdio MCP client tests for Benchform's MCP server (build_cad, check_geospec, slice_plate, capture_views, get_rig)."""

from __future__ import annotations

import asyncio
import inspect
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from unittest import mock

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = (
    ROOT
    / "outputs"
    / "Benchform"
    / "plugins"
    / "benchform"
    / "skills"
    / "benchform"
    / "scripts"
)
MCP_SCRIPT = SCRIPTS_DIR / "mcp_server.py"
ESP32_PROJECT = ROOT / "outputs" / "ESP32-Enclosure"

TIGHT_MODEL = """
import cadquery as cq
title, steps = "Tight", ["Print."]
params = {"gap": ("Gap", 0.05, 0.01, 1, 0.01)}
def build(p):
    a = cq.Workplane("XY").box(10, 10, 10)
    b = a.translate((10 + p["gap"], 0, 0))
    return [("a", "A", a.val(), "#aabbcc", "print"), ("b", "B", b.val(), "#aabbcc", "print")]
"""


def _first_text(result) -> str:
    for block in result.content:
        if getattr(block, "type", None) == "text":
            return block.text
    raise AssertionError(f"No text content block in tool result: {result}")


async def run_tests() -> None:
    params = StdioServerParameters(
        command="uv",
        args=["run", "--python", "3.12", str(MCP_SCRIPT)],
        cwd=str(ROOT),
        env={**os.environ, "BENCHFORM_OFFLINE": "1"},
    )
    async with stdio_client(params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()

            # 1. Verify expected MCP tool catalog (including v0.8.0 verify_pcb)
            tools_resp = await session.list_tools()
            tool_names = {t.name for t in tools_resp.tools}
            expected = {"get_rig", "build_cad", "check_geospec", "slice_plate", "capture_views", "verify_pcb"}
            assert expected <= tool_names, f"Missing tools: {expected - tool_names}"
            # Validate the agent-facing examples against the server's live input schemas.
            skill = (SCRIPTS_DIR.parent / "SKILL.md").read_text(encoding="utf8")
            examples = dict(re.findall(r"^\d+\. `(\w+)\(([^)]*)\)`", skill, re.MULTILINE))
            assert set(examples) == expected, examples
            for tool in tools_resp.tools:
                if tool.name in examples:
                    documented = {key.strip() for key in examples[tool.name].split(",")}
                    actual = set(tool.model_dump(by_alias=True)["inputSchema"]["properties"])
                    assert documented == actual, (tool.name, documented ^ actual)
            print("TOOLS OK:", sorted(tool_names))

            # 1b. verify_pcb on an isolated temp copy of ESP32-Enclosure (offline)
            with tempfile.TemporaryDirectory() as pcb_td:
                esp_copy = Path(pcb_td) / "esp32_mcp"
                shutil.copytree(
                    ESP32_PROJECT,
                    esp_copy,
                    ignore=shutil.ignore_patterns(".benchform", "__pycache__", "revisions.json"),
                )
                pcb_res = await session.call_tool("verify_pcb", {"project": str(esp_copy)})
                pcb_data = json.loads(_first_text(pcb_res))
                assert pcb_data["passed"] is True, pcb_data
                assert pcb_data.get("ercErrors") == []
                assert pcb_data.get("drcErrors") == []
                assert pcb_data.get("gerberFileCount", 0) > 0
                assert (esp_copy / ".benchform" / "pcb-facts.json").is_file()
                print("VERIFY_PCB MCP OK:", pcb_data.get("gerberFileCount"), "gerbers")

            # 2. get_rig on ESP32-Enclosure
            rig_res = await session.call_tool("get_rig", {"project": str(ESP32_PROJECT)})
            rig_data = json.loads(_first_text(rig_res))
            assert rig_data["hasRigFile"] is True
            assert rig_data["modelExists"] is True
            assert rig_data["rig"]["pcb"]["boardOutlineMm"] == [52.0, 28.0]
            print("GET_RIG OK")

            # 3. build_cad + exact B-Rep GeoSpec clearance check + ZIP export
            with tempfile.TemporaryDirectory() as td:
                out_zip = Path(td) / "esp32-build.zip"
                build_res = await session.call_tool(
                    "build_cad",
                    {
                        "project": str(ESP32_PROJECT),
                        "run_geospec": True,
                        "export_zip": str(out_zip),
                    },
                )
                build_data = json.loads(_first_text(build_res))
                assert build_data["passed"] is True and build_data["checksRun"] is True, build_data
                assert build_data["geospec"]["summary"]["interferenceCount"] == 0
                assert build_data["geospec"]["summary"]["keepOutViolations"] == 0
                # Exact BRepExtrema clearance between bottom_shell and pcb_board should be ~0.25 mm (> 0)
                clearances = {
                    tuple(sorted((c["partA"], c["partB"]))): c["distanceMm"]
                    for c in build_data["geospec"]["clearances"]
                }
                assert clearances[("bottom_shell", "pcb_board")] >= 0.24, clearances
                assert clearances[("bottom_shell", "top_lid")] >= 0.24, clearances
                assert out_zip.is_file() and out_zip.stat().st_size > 10_000
                print("BUILD_CAD + EXACT CLEARANCES OK:", clearances)

                # 4. check_geospec catches forced USB-C keep-out violation when usb_width is too narrow
                bad_res = await session.call_tool(
                    "check_geospec",
                    {
                        "project": str(ESP32_PROJECT),
                        "params": {"usb_width": 10.5, "usb_height": 5.0},
                    },
                )
                bad_data = json.loads(_first_text(bad_res))
                assert bad_data["passed"] is False, "Expected keep-out violation to fail GeoSpec"
                assert bad_data["summary"]["keepOutViolations"] > 0
                print("GEOSPEC VIOLATION DETECTION OK:", bad_data["keepOutChecks"][0]["violations"])

                # 4b. A gap below the limit fails through MCP, with the reason in the summary
                tight_dir = Path(td) / "tight"
                tight_dir.mkdir()
                (tight_dir / "model.py").write_text(TIGHT_MODEL, encoding="utf8")
                tight_res = await session.call_tool("build_cad", {"project": str(tight_dir)})
                tight_data = json.loads(_first_text(tight_res))
                assert tight_data["passed"] is False, tight_data
                assert tight_data["geospec"]["summary"]["clearanceViolations"] == 1
                print("TIGHT GAP FAILS OK")

                # 5. slice_plate with custom printer profile + 3MF export
                out_3mf = Path(td) / "esp32-mini.3mf"
                slice_res = await session.call_tool(
                    "slice_plate",
                    {
                        "project": str(ESP32_PROJECT),
                        "printer": "bambu_a1_mini",
                        "material": "petg",
                        "layer_height_mm": 0.16,
                        "infill_pct": 25,
                        "output_3mf": str(out_3mf),
                    },
                )
                slice_data = json.loads(_first_text(slice_res))
                assert slice_data["passed"] is True
                assert slice_data["printer"]["id"] == "bambu_a1_mini"
                assert slice_data["estimatedFilamentG"] > 5.0
                assert slice_data["layers"] > 50
                assert out_3mf.is_file() and out_3mf.stat().st_size > 5_000
                print(
                    "SLICE_PLATE OK:",
                    slice_data["slicerBackend"],
                    f"{slice_data['estimatedFilamentG']}g",
                    f"{slice_data['estimatedPrintMinutes']}min",
                )

                # 6. capture_views renders real multi-angle PNGs + returns inline ImageContent blocks
                views_dir = Path(td) / "views"
                cap_res = await session.call_tool(
                    "capture_views",
                    {
                        "project": str(ESP32_PROJECT),
                        "views": ["iso", "bed"],
                        "width": 640,
                        "height": 420,
                        "output_dir": str(views_dir),
                        "include_images": True,
                    },
                )
                cap_meta = json.loads(_first_text(cap_res))
                image_blocks = [b for b in cap_res.content if getattr(b, "type", None) == "image"]
                assert len(cap_meta["views"]) == 2
                assert len(image_blocks) == 2
                assert all(Path(v["path"]).is_file() and v["bytes"] > 5_000 for v in cap_meta["views"])

                # Regression: ISSUE-012 — a view shot after "exploded" caught the parts still moving back together
                # Found by /qa on 2026-12-24
                # Report: .gstack/qa-reports/qa-report-benchform-2026-12-24.md
                order_res = await session.call_tool(
                    "capture_views",
                    {
                        "project": str(ESP32_PROJECT),
                        "views": ["exploded", "iso", "section", "iso"],
                        "width": 960,
                        "height": 640,
                        "output_dir": str(views_dir),
                    },
                )
                exploded, after_exploded, _section, after_section = [
                    b.data for b in order_res.content if getattr(b, "type", None) == "image"
                ]
                assert after_exploded == after_section, "a view must not depend on the views before it"
                assert exploded != after_exploded
                print("CAPTURE_VIEWS OK:", [v["view"] for v in cap_meta["views"]])

    print("MCP ALL PASS")


def run_cache_and_lazy_eval_unit_tests() -> None:
    """In-process check: bounded LRU (max=4), zero double-eval on cold params, and mtime invalidation."""
    sys.path.insert(0, str(SCRIPTS_DIR))
    import mcp_worker
    import studio

    with mcp_worker._SESSION_CACHE_LOCK:
        mcp_worker._SESSION_CACHE.clear()

    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        projects: list[Path] = []
        for idx in range(5):
            pdir = root / f"proj_{idx}"
            pdir.mkdir()
            (pdir / "model.py").write_text(TIGHT_MODEL, encoding="utf8")
            projects.append(pdir)

        # 1. Cold build_cad with params override must invoke studio.evaluate exactly ONCE (no eager double-eval)
        with mock.patch.object(studio, "evaluate", wraps=studio.evaluate) as spy:
            res = json.loads(mcp_worker.build_cad(str(projects[0]), params={"gap": 0.4}, run_geospec=False))
            assert res["passed"] is None and res["checksRun"] is False, "skipped checks are not a pass"
            assert spy.call_count == 1, f"Expected 1 evaluate() call on cold params, got {spy.call_count}"

        # 2. Subsequent default-params call lazily evaluates defaults cleanly
        res2 = json.loads(mcp_worker.build_cad(str(projects[0]), run_geospec=False))
        assert res2["passed"] is None

        # 3. Loading 5 distinct projects evicts the oldest so cache never exceeds SESSION_CACHE_MAX (4)
        for pdir in projects[1:]:
            mcp_worker.build_cad(str(pdir), params={"gap": 0.4}, run_geospec=False)
        with mcp_worker._SESSION_CACHE_LOCK:
            assert len(mcp_worker._SESSION_CACHE) <= mcp_worker.SESSION_CACHE_MAX
            assert projects[0].resolve() not in mcp_worker._SESSION_CACHE

        # 4. Writing .benchform/pcb-facts.json invalidates the cached session mtime signature
        target = projects[-1]
        key = target.resolve()
        with mcp_worker._SESSION_CACHE_LOCK:
            old_sig = mcp_worker._SESSION_CACHE[key]._model_sig
        bf = target / ".benchform"
        bf.mkdir(exist_ok=True)
        (bf / "pcb-facts.json").write_text(json.dumps({"schemaVersion": "1.0"}), encoding="utf8")
        reloaded = mcp_worker._get_session(str(target))
        assert reloaded._model_sig != old_sig, "Session cache signature did not invalidate on pcb-facts.json change"
    print("MCP CACHE + ZERO DOUBLE-EVAL OK")


FAKE_WORKER = """
import json, os, sys, time
time.sleep(float(sys.argv[1]))
print(json.dumps({"ready": True}), flush=True)
for line in sys.stdin:
    call = json.loads(line)
    if call["tool"] == "crash":
        print("out of memory", file=sys.stderr, flush=True)
        os._exit(3)
    print(json.dumps({"id": call["id"], "result": os.getpid()}), flush=True)
"""


def _error(call) -> str:
    try:
        call()
    except RuntimeError as exc:
        return str(exc)
    raise AssertionError("Expected the call to fail")


def run_worker_unit_tests() -> None:
    """The front end explains a slow first start, reports a crash with its log, and then recovers."""
    sys.path.insert(0, str(SCRIPTS_DIR))
    import mcp_server

    with mock.patch.object(mcp_server, "START_WAIT_SEC", 0.3):
        slow = mcp_server.Worker([sys.executable, "-c", FAKE_WORKER, "1.5"])
        message = _error(lambda: slow.call("ok", {}))
        assert "Call this tool again" in message and "nothing was checked" in message, message
        slow.start().result(timeout=20)
        first = slow.call("ok", {})
        assert first == slow.call("ok", {}), "a second call must reuse the process"

    message = _error(lambda: slow.call("crash", {}))
    assert "out of memory" in message, message
    slow.start().result(timeout=20)
    assert slow.call("ok", {}) != first
    slow._process.kill()

    broken = mcp_server.Worker([sys.executable, "-c", "import sys; sys.exit('no network')"])
    message = _error(lambda: broken.call("ok", {}))
    assert "no network" in message, message
    print("WORKER START, CRASH AND RESTART OK")


def run_protocol_unit_tests() -> None:
    """The hand-written protocol layer, and its tool table against the worker's real functions."""
    import mcp_server
    import mcp_worker

    assert set(mcp_server.TOOLS) == set(mcp_worker.TOOLS)
    for name, fn in mcp_worker.TOOLS.items():
        real = inspect.signature(fn).parameters
        assert set(real) == set(mcp_server.TOOLS[name][1]), name
        assert [k for k, v in real.items() if v.default is inspect.Parameter.empty] == ["project"], name

    out = io.BytesIO()
    server = mcp_server.Server(mock.Mock(), out)

    def ask(message) -> dict | None:
        out.seek(0)
        out.truncate()
        server.handle(message if isinstance(message, bytes) else json.dumps(message).encode())
        return json.loads(out.getvalue()) if out.getvalue() else None

    def init(version: str) -> str:
        params = {"protocolVersion": version}
        return ask({"jsonrpc": "2.0", "id": 0, "method": "initialize", "params": params})["result"]["protocolVersion"]

    assert init("2025-06-18") == "2025-06-18"
    assert init("2099-01-01") == mcp_server.PROTOCOLS[0]
    assert ask({"jsonrpc": "2.0", "id": "a", "method": "ping"}) == {"jsonrpc": "2.0", "id": "a", "result": {}}
    assert ask({"jsonrpc": "2.0", "method": "notifications/initialized"}) is None
    assert ask({"jsonrpc": "2.0", "id": 1, "method": "server/discover"})["error"]["code"] == -32601
    assert ask({"jsonrpc": "2.0", "id": 2, "method": "tools/call", "params": {"name": "x"}})["error"]["code"] == -32602
    assert ask(b"{nope")["error"]["code"] == -32700
    assert ask(b"[]")["error"]["code"] == -32600
    print("PROTOCOL OK")


def run_plugin_config_tests() -> None:
    """Start the server the way each agent does. Only Claude Code fills in ${CLAUDE_PLUGIN_ROOT}."""
    plugin = SCRIPTS_DIR.parents[2]
    codex_manifest = json.loads((plugin / ".codex-plugin" / "plugin.json").read_text(encoding="utf8"))
    for config, root in [(plugin / ".mcp.json", str(plugin)), (plugin / codex_manifest["mcpServers"], None)]:
        server = json.loads(config.read_text(encoding="utf8"))["mcpServers"]["benchform"]
        args = [a.replace("${CLAUDE_PLUGIN_ROOT}", root) if root else a for a in server["args"]]
        cwd = plugin / server["cwd"] if "cwd" in server else None
        ping = b'{"jsonrpc": "2.0", "id": 1, "method": "ping"}\n'
        done = subprocess.run([server["command"], *args], cwd=cwd, input=ping, capture_output=True, timeout=60)
        assert done.stdout and json.loads(done.stdout)["result"] == {}, (config, done.stderr.decode())
    print("PLUGIN CONFIGS OK")


def run_worker_process_tests() -> None:
    """The real worker survives print() in model.py and exits when the server that owns it is gone."""
    command = ["uv", "run", "--python", "3.12", str(SCRIPTS_DIR / "mcp_worker.py")]
    with tempfile.TemporaryDirectory() as td:
        (Path(td) / "model.py").write_text('print("noise")\n' + TIGHT_MODEL, encoding="utf8")
        proc = subprocess.Popen(command, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        assert json.loads(proc.stdout.readline()) == {"ready": True}
        call = {"id": 7, "tool": "check_geospec", "args": {"project": td}}
        proc.stdin.write((json.dumps(call) + "\n").encode())
        proc.stdin.flush()
        reply = json.loads(proc.stdout.readline())
        report = json.loads(reply["result"])
        assert reply["id"] == 7 and report["passed"] is False
        assert report["params"] == {"gap": 0.05} and report["savedEdits"] == {} and report["schemaReset"] is False
        proc.stdin.close()
        assert proc.wait(timeout=20) == 0
    print("WORKER PRINT AND EXIT OK")


if __name__ == "__main__":
    os.environ.setdefault("BENCHFORM_OFFLINE", "1")
    run_worker_unit_tests()
    run_protocol_unit_tests()
    run_plugin_config_tests()
    run_worker_process_tests()
    run_cache_and_lazy_eval_unit_tests()
    asyncio.run(run_tests())
