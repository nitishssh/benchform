# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["mcp>=1.6.0"]
# ///
"""End-to-end stdio MCP client tests for Benchform's MCP server (build_cad, check_geospec, slice_plate, capture_views, get_rig)."""

from __future__ import annotations

import asyncio
import json
import tempfile
from pathlib import Path

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

ROOT = Path(__file__).resolve().parent.parent
MCP_SCRIPT = (
    ROOT
    / "outputs"
    / "Benchform"
    / "plugins"
    / "benchform"
    / "skills"
    / "benchform"
    / "scripts"
    / "mcp_server.py"
)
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
    )
    async with stdio_client(params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()

            # 1. Verify expected MCP tool catalog
            tools_resp = await session.list_tools()
            tool_names = {t.name for t in tools_resp.tools}
            expected = {"get_rig", "build_cad", "check_geospec", "slice_plate", "capture_views"}
            assert expected <= tool_names, f"Missing tools: {expected - tool_names}"
            print("TOOLS OK:", sorted(tool_names))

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


if __name__ == "__main__":
    asyncio.run(run_tests())
