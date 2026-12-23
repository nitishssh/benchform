# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = [
#   "mcp>=1.6.0",
#   "cadquery==2.6.1",
#   "trimesh==4.9.0",
#   "mujoco==3.3.7",
#   "networkx==3.5",
#   "lxml==6.0.2",
#   "playwright>=1.49.0",
# ]
# ///
"""Benchform Model Context Protocol (MCP) server for closed-loop hardware design & verification."""

from __future__ import annotations

import base64
import json
import secrets
import sys
import threading
from pathlib import Path
from typing import Any

try:
    from mcp.server.mcpserver import MCPServer
except ImportError:
    from mcp.server.fastmcp import FastMCP as MCPServer
from mcp import types

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import geospec as gs
import studio

mcp = MCPServer(
    "benchform",
    instructions=(
        "Benchform hardware CAD & manufacturing verification server. "
        "Use build_cad to compile parametric CadQuery models and run B-Rep GeoSpec checks, "
        "check_geospec for interference/clearance/PCB keep-out verification, "
        "slice_plate for 3D-print bed packing and OrcaSlicer/analytical telemetry, "
        "capture_views to inspect rendered multi-angle PNG screenshots paired with numeric geometry telemetry, "
        "and get_rig to read a project's rig.json manifest."
    ),
)


def _eval_project(project: str, params: dict[str, Any] | None = None) -> tuple[studio.ModelSession, tuple[Any, Any, Any]]:
    session = studio.ModelSession(Path(project))
    if params is not None:
        merged = dict(session.versions[-1])
        merged.update(params)
        result = studio.evaluate(session.module, merged)
        return session, result
    return session, session.result


def _compact_parts(scene: dict[str, Any]) -> list[dict[str, Any]]:
    return [
        {k: v for k, v in part.items() if k not in ("v", "f")}
        for part in scene["parts"]
    ]


@mcp.tool()
def get_rig(project: str) -> str:
    """Read a Benchform project's rig.json manifest (merged with defaults) and resolved CAD entry."""
    root = Path(project).resolve()
    rig = gs.load_rig(root)
    model_path = gs.resolve_model_path(root, rig)
    payload = {
        "project": str(root),
        "modelPath": str(model_path),
        "modelExists": model_path.is_file(),
        "rig": {k: v for k, v in rig.items() if not k.startswith("_")},
        "hasRigFile": bool(rig.get("_hasRigFile")),
        "availablePrinters": list(gs.PRINTER_PROFILES.values()),
        "availableMaterials": list(gs.MATERIALS.values()),
    }
    return json.dumps(payload, indent=2)


@mcp.tool()
def build_cad(
    project: str,
    params: dict[str, float] | None = None,
    run_geospec: bool = True,
    export_zip: str | None = None,
    printer: str | None = None,
) -> str:
    """Compile a project's CadQuery model, run optional B-Rep GeoSpec checks, and optionally export a build ZIP."""
    session, result = _eval_project(project, params=params)
    scene, shapes, meshes = result

    printer_id = printer or (session.rig.get("print") or {}).get("printer") or "bambu_a1"
    if printer_id not in gs.PRINTER_PROFILES:
        raise ValueError(f"Unknown printer profile: {printer_id!r}")
    bed = tuple(float(v) for v in gs.PRINTER_PROFILES[printer_id]["bed"])

    geospec_report = gs.run_geospec(scene, shapes, meshes, rig=session.rig, bed=bed) if run_geospec else None

    exported_path = None
    if export_zip:
        out_path = Path(export_zip).resolve()
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_bytes(studio.package(result, bed=bed))
        exported_path = str(out_path)

    track = scene.get("track") or []
    payload = {
        "passed": True if geospec_report is None else bool(geospec_report["passed"]),
        "project": str(session.root),
        "modelPath": str(session.model_path),
        "title": scene["title"],
        "params": scene["p"],
        "parts": _compact_parts(scene),
        "joint": scene.get("joint"),
        "trackSummary": (
            {"samples": len(track), "minDeg": min(track), "maxDeg": max(track), "finalDeg": track[-1]}
            if track
            else None
        ),
        "geospec": geospec_report,
        "exportedZip": exported_path,
    }
    return json.dumps(payload, indent=2)


@mcp.tool()
def check_geospec(
    project: str,
    params: dict[str, float] | None = None,
    printer: str | None = None,
) -> str:
    """Run deterministic B-Rep interference, pairwise clearance, wall thickness, PCB keep-out, overhang, and bounds checks."""
    session, result = _eval_project(project, params=params)
    scene, shapes, meshes = result
    printer_id = printer or (session.rig.get("print") or {}).get("printer") or "bambu_a1"
    if printer_id not in gs.PRINTER_PROFILES:
        raise ValueError(f"Unknown printer profile: {printer_id!r}")
    bed = tuple(float(v) for v in gs.PRINTER_PROFILES[printer_id]["bed"])
    report = gs.run_geospec(scene, shapes, meshes, rig=session.rig, bed=bed)
    return json.dumps(report, indent=2)


@mcp.tool()
def slice_plate(
    project: str,
    printer: str | None = None,
    material: str | None = None,
    layer_height_mm: float | None = None,
    infill_pct: int | None = None,
    output_3mf: str | None = None,
) -> str:
    """Auto-arrange printable parts on a build plate, run OrcaSlicer CLI if installed, and return print telemetry."""
    session, result = _eval_project(project)
    scene, shapes, meshes = result
    out_3mf = Path(output_3mf) if output_3mf else None
    report = gs.slice_plate_analysis(
        scene,
        shapes,
        meshes,
        studio.pack_plate,
        rig=session.rig,
        printer=printer,
        material=material,
        layer_height_mm=layer_height_mm,
        infill_pct=infill_pct,
        output_3mf=out_3mf,
    )
    return json.dumps(report, indent=2)


def _launch_chromium(pw: Any) -> Any:
    args = ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]
    last_err: Exception | None = None
    for kw in ({"channel": "chrome"}, {"channel": "msedge"}, {}):
        try:
            return pw.chromium.launch(args=args, **kw)
        except Exception as exc:
            last_err = exc
    raise RuntimeError(f"Could not launch Chromium/Chrome/Edge for view capture: {last_err}") from last_err


@mcp.tool()
def capture_views(
    project: str,
    views: list[str] | None = None,
    width: int = 960,
    height: int = 640,
    output_dir: str | None = None,
    include_images: bool = True,
) -> list[types.TextContent | types.ImageContent]:
    """Render multi-angle PNG screenshots (iso, front, right, top, section, exploded, bed) paired with GeoSpec telemetry."""
    from playwright.sync_api import sync_playwright

    requested = views or ["iso", "front", "top", "bed"]
    valid_views = {"iso", "front", "right", "top", "section", "exploded", "bed"}
    unknown = [v for v in requested if v not in valid_views]
    if unknown:
        raise ValueError(f"Unknown views: {unknown}. Valid views: {sorted(valid_views)}")

    session = studio.ModelSession(Path(project))
    geospec_report = session.geospec_payload()
    out_folder = Path(output_dir).resolve() if output_dir else (session.root / ".benchform" / "views")
    out_folder.mkdir(parents=True, exist_ok=True)

    prefix = f"/{secrets.token_urlsafe(16)}/"
    host_ref = [""]
    handler_cls = studio.make_handler(session, prefix, host_ref)
    server = studio.StudioHTTPServer(("127.0.0.1", 0), handler_cls)
    host = f"127.0.0.1:{server.server_port}"
    host_ref[0] = host
    url = f"http://{host}{prefix}"
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()

    saved: list[dict[str, Any]] = []
    image_blocks: list[types.ImageContent] = []
    try:
        with sync_playwright() as pw:
            browser = _launch_chromium(pw)
            page = browser.new_page(viewport={"width": int(width), "height": int(height)})
            page.set_default_timeout(15000)
            page.goto(url)
            page.wait_for_selector("#parts")
            page.wait_for_timeout(450)

            for view in requested:
                # Reset cleanly to Editor before each non-bed view
                if view == "bed":
                    page.locator("nav button").nth(2).click()
                    page.wait_for_selector("#bview-bed")
                    if page.locator("#side").is_visible():
                        page.locator("#steps").click()
                    page.wait_for_timeout(550)
                else:
                    page.locator("nav button").nth(0).click()
                    page.wait_for_selector("#views")
                    if page.locator("#reset").is_visible():
                        page.locator("#reset").click()
                        page.wait_for_timeout(450)
                    if view == "front":
                        page.locator("#views").click()
                        page.locator("[data-face='2']").click()
                        page.locator("#views").click()
                        page.wait_for_timeout(520)
                    elif view == "right":
                        page.locator("#views").click()
                        page.locator("[data-face='3']").click()
                        page.locator("#views").click()
                        page.wait_for_timeout(520)
                    elif view == "top":
                        page.locator("#views").click()
                        page.locator("[data-face='1']").click()
                        page.locator("#views").click()
                        page.wait_for_timeout(520)
                    elif view == "section":
                        page.locator("#section").click()
                        page.wait_for_timeout(350)
                    elif view == "exploded":
                        page.locator("#explode").click()
                        page.wait_for_timeout(550)
                    else:
                        page.wait_for_timeout(250)

                png_path = out_folder / f"{view}.png"
                png_bytes = page.screenshot(path=str(png_path))
                saved.append({"view": view, "path": str(png_path), "bytes": len(png_bytes)})
                if include_images:
                    image_blocks.append(
                        types.ImageContent(
                            type="image",
                            data=base64.b64encode(png_bytes).decode("ascii"),
                            mimeType="image/png",
                        )
                    )
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    summary = {
        "project": str(session.root),
        "title": session.result[0]["title"],
        "views": saved,
        "geospecPassed": geospec_report["passed"],
        "geospecSummary": geospec_report["summary"],
        "geospecErrors": geospec_report["errors"],
        "boundsMm": geospec_report["boundsMm"],
        "interferences": geospec_report["interferences"],
        "keepOutChecks": geospec_report["keepOutChecks"],
    }
    return [types.TextContent(type="text", text=json.dumps(summary, indent=2)), *image_blocks]


if __name__ == "__main__":
    mcp.run()
