# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["mcp>=1.6.0","cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2"]
# ///
"""End-to-end stdio MCP client tests for Benchform's MCP server (build_cad, check_geospec, slice_plate, capture_views, get_rig)."""

from __future__ import annotations

import asyncio
import json
import os
import re
import shutil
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
                assert build_data["passed"] is True, build_data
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
                print("CAPTURE_VIEWS OK:", [v["view"] for v in cap_meta["views"]])

    print("MCP ALL PASS")


def run_cache_and_lazy_eval_unit_tests() -> None:
    """In-process check: bounded LRU (max=4), zero double-eval on cold params, and mtime invalidation."""
    sys.path.insert(0, str(SCRIPTS_DIR))
    import mcp_server
    import studio

    with mcp_server._SESSION_CACHE_LOCK:
        mcp_server._SESSION_CACHE.clear()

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
            res = json.loads(mcp_server.build_cad(str(projects[0]), params={"gap": 0.4}, run_geospec=False))
            assert res["passed"] is True
            assert spy.call_count == 1, f"Expected 1 evaluate() call on cold params, got {spy.call_count}"

        # 2. Subsequent default-params call lazily evaluates defaults cleanly
        res2 = json.loads(mcp_server.build_cad(str(projects[0]), run_geospec=False))
        assert res2["passed"] is True

        # 3. Loading 5 distinct projects evicts the oldest so cache never exceeds SESSION_CACHE_MAX (4)
        for pdir in projects[1:]:
            mcp_server.build_cad(str(pdir), params={"gap": 0.4}, run_geospec=False)
        with mcp_server._SESSION_CACHE_LOCK:
            assert len(mcp_server._SESSION_CACHE) <= mcp_server.SESSION_CACHE_MAX
            assert projects[0].resolve() not in mcp_server._SESSION_CACHE

        # 4. Writing .benchform/pcb-facts.json invalidates the cached session mtime signature
        target = projects[-1]
        key = target.resolve()
        with mcp_server._SESSION_CACHE_LOCK:
            old_sig = mcp_server._SESSION_CACHE[key]._model_sig
        bf = target / ".benchform"
        bf.mkdir(exist_ok=True)
        (bf / "pcb-facts.json").write_text(json.dumps({"schemaVersion": "1.0"}), encoding="utf8")
        reloaded = mcp_server._get_session(str(target))
        assert reloaded._model_sig != old_sig, "Session cache signature did not invalidate on pcb-facts.json change"
    print("MCP CACHE + ZERO DOUBLE-EVAL OK")


if __name__ == "__main__":
    os.environ.setdefault("BENCHFORM_OFFLINE", "1")
    run_cache_and_lazy_eval_unit_tests()
    asyncio.run(run_tests())
