# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = [
#   "cadquery==2.6.1",
#   "trimesh==4.9.0",
#   "mujoco==3.3.7",
#   "networkx==3.5",
#   "lxml==6.0.2",
#   "python-fcl==0.7.0.11",
#   "playwright>=1.49.0",
# ]
# ///
"""CAD worker behind mcp_server.py: runs the Benchform tools, one JSON request per line on stdin."""

from __future__ import annotations

import base64
import json
import secrets
import sys
import threading
import time
from collections import OrderedDict
from pathlib import Path
from typing import Any, Callable

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import geospec as gs
import loads
import measure
import pcb_bridge
import studio
from mcp_server import Worker, script_command
from worker_loop import serve

SESSION_CACHE_MAX = 4
_SESSION_CACHE: OrderedDict[Path, studio.ModelSession] = OrderedDict()
_SESSION_CACHE_LOCK = threading.Lock()

TOOLS: dict[str, Callable[..., Any]] = {}
STRENGTH = Worker(
    script_command(SCRIPTS_DIR / "strength.py"),
    name="strength process",
    starting=(
        "The strength check is still getting its packages ready. The first start downloads about 90 MB. Nothing was "
        "checked yet. Call this tool again: each call waits up to 45 seconds."
    ),
)


def tool(fn: Callable[..., Any]) -> Callable[..., Any]:
    """Register a function that mcp_server.py can call by name. Its signature is declared there."""
    TOOLS[fn.__name__] = fn
    return fn


def _get_session(project: str, *, eager_eval: bool = True) -> studio.ModelSession:
    """Fetch a bounded LRU-cached ModelSession, auto-reloading when watched files change on disk."""
    root = Path(project).resolve()
    with _SESSION_CACHE_LOCK:
        session = _SESSION_CACHE.get(root)
        if session is not None:
            _SESSION_CACHE.move_to_end(root)
            if session.model_changed():
                session.reload_model()
            elif eager_eval:
                session.ensure_result()
            return session

        session = studio.ModelSession(root, eager_eval=eager_eval)
        _SESSION_CACHE[root] = session
        _SESSION_CACHE.move_to_end(root)
        while len(_SESSION_CACHE) > SESSION_CACHE_MAX:
            _evicted_key, evicted = _SESSION_CACHE.popitem(last=False)
            del evicted
        return session


def _eval_project(
    project: str,
    params: dict[str, Any] | None = None,
) -> tuple[studio.ModelSession, tuple[dict[str, Any], dict[str, Any], dict[str, Any]]]:
    """Evaluate a project without double-evaluating default params when custom params are supplied."""
    if params is not None:
        session = _get_session(project, eager_eval=False)
        with session._lock:
            merged = dict(session.versions[-1])
            merged.update(params)
            result = studio.evaluate(session.module, merged)
        return session, result
    session = _get_session(project, eager_eval=True)
    return session, session.ensure_result()


def _params_report(session: studio.ModelSession, scene: dict[str, Any]) -> dict[str, Any]:
    """Say which dimensions a result used, and which of them come from a studio edit instead of model.py."""
    return {"params": scene["p"], "savedEdits": session.saved_edits()}


def _compact_parts(scene: dict[str, Any]) -> list[dict[str, Any]]:
    return [
        {k: v for k, v in part.items() if k not in ("v", "f")}
        for part in scene["parts"]
    ]


def _motion_summary(scene: dict[str, Any]) -> dict[str, Any] | None:
    motion = scene.get("motion")
    if not motion or not motion.get("qpos"):
        return None
    joint_ids = motion.get("joints") or []
    qpos = motion["qpos"]
    per_joint: dict[str, dict[str, float]] = {}
    for idx, jid in enumerate(joint_ids):
        col = [frame[idx] for frame in qpos if idx < len(frame)]
        if col:
            per_joint[jid] = {"min": min(col), "max": max(col), "final": col[-1]}
    return {"samples": len(qpos), "fps": motion.get("fps", 50), "joints": per_joint}


@tool
def verify_pcb(
    project: str,
    entry: str | None = None,
    generate_gerbers: bool = True,
    generate_glb: bool = True,
    timeout_sec: int = 60,
) -> str:
    """Compile a project's tscircuit TSX PCB via optional Node sidecar into .benchform/pcb-facts.json, Gerbers, SVG, and 3D GLB."""
    root = Path(project).resolve()
    rig = gs.load_rig(root)
    report = pcb_bridge.verify_pcb_project(
        root,
        entry=entry,
        generate_gerbers=generate_gerbers,
        generate_glb=generate_glb,
        timeout_sec=timeout_sec,
        rig=rig,
    )
    return json.dumps(report, indent=2, allow_nan=False)


@tool
def get_rig(project: str) -> str:
    """Read a Benchform project's rig.json manifest (overlaid with .benchform/pcb-facts.json) and resolved CAD entry."""
    started = time.perf_counter()
    root = Path(project).resolve()
    rig = gs.load_rig(root)
    model_path = gs.resolve_model_path(root, rig)
    payload = {
        "project": str(root),
        "modelPath": str(model_path),
        "modelExists": model_path.is_file(),
        "rig": {k: v for k, v in rig.items() if not k.startswith("_")},
        "hasRigFile": bool(rig.get("_hasRigFile")),
        "pcbFactsPresent": bool(rig.get("_pcbFactsPresent")),
        "pcbFactsStale": bool(rig.get("_pcbFactsStale")),
        "pcbFactsWarning": rig.get("_pcbFactsWarning"),
        "pcbPlacementWarning": rig.get("_pcbPlacementWarning"),
        "pcbFactsError": rig.get("_pcbFactsError"),
        "availablePrinters": list(gs.PRINTER_PROFILES.values()),
        "availableMaterials": list(gs.MATERIALS.values()),
        "durationMs": round((time.perf_counter() - started) * 1000, 1),
    }
    return json.dumps(payload, indent=2, allow_nan=False)


@tool
def build_cad(
    project: str,
    params: dict[str, float] | None = None,
    run_geospec: bool = True,
    export_zip: str | None = None,
    printer: str | None = None,
    check_swept: bool | None = None,
) -> str:
    """Compile a project's CadQuery model, run optional B-Rep + swept-pose GeoSpec checks, and optionally export a build ZIP."""
    started = time.perf_counter()
    session, result = _eval_project(project, params=params)
    scene, shapes, meshes = result
    eff_rig = session.effective_rig(scene)

    _profile, bed = gs.resolve_bed_dims(eff_rig, printer=printer)
    geospec_report = (
        gs.run_geospec(scene, shapes, meshes, rig=eff_rig, bed=bed, check_swept=check_swept)
        if run_geospec
        else None  # nothing was checked, so "passed" stays null
    )

    exported_path = None
    if export_zip:
        out_path = Path(export_zip).resolve()
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_bytes(studio.package(result, bed=bed))
        exported_path = str(out_path)

    track = scene.get("track") or []
    payload = {
        "passed": None if geospec_report is None else bool(geospec_report["passed"]),
        "checksRun": geospec_report is not None,
        "project": str(session.root),
        "modelPath": str(session.model_path),
        "title": scene["title"],
        **_params_report(session, scene),
        "parts": _compact_parts(scene),
        "joint": scene.get("joint"),
        "joints": scene.get("joints") or [],
        "trackSummary": (
            {"samples": len(track), "minDeg": min(track), "maxDeg": max(track), "finalDeg": track[-1]}
            if track
            else None
        ),
        "motionSummary": _motion_summary(scene),
        "pcbFactsPresent": bool(eff_rig.get("_pcbFactsPresent")),
        "pcbFactsStale": bool(eff_rig.get("_pcbFactsStale")),
        "pcbFactsWarning": eff_rig.get("_pcbFactsWarning"),
        "geospec": geospec_report,
        "exportedZip": exported_path,
        "durationMs": round((time.perf_counter() - started) * 1000, 1),
    }
    return json.dumps(payload, indent=2, allow_nan=False)


@tool
def check_geospec(
    project: str,
    params: dict[str, float] | None = None,
    printer: str | None = None,
    check_swept: bool | None = None,
) -> str:
    """Run deterministic B-Rep interference, pairwise clearance, thin-wall, swept-pose, PCB keep-out, overhang, and bounds checks."""
    started = time.perf_counter()
    session, result = _eval_project(project, params=params)
    scene, shapes, meshes = result
    eff_rig = session.effective_rig(scene)
    _profile, bed = gs.resolve_bed_dims(eff_rig, printer=printer)
    report = gs.run_geospec(scene, shapes, meshes, rig=eff_rig, bed=bed, check_swept=check_swept)
    report.update(_params_report(session, scene))
    report["durationMs"] = round((time.perf_counter() - started) * 1000, 1)
    return json.dumps(report, indent=2, allow_nan=False)


@tool
def slice_plate(
    project: str,
    params: dict[str, float] | None = None,
    printer: str | None = None,
    material: str | None = None,
    layer_height_mm: float | None = None,
    infill_pct: int | None = None,
    output_3mf: str | None = None,
    use_orca: bool = True,
) -> str:
    """Auto-arrange printable parts on a build plate, optionally run OrcaSlicer CLI, and return print telemetry."""
    started = time.perf_counter()
    session, result = _eval_project(project, params=params)
    scene, shapes, meshes = result
    eff_rig = session.effective_rig(scene)
    out_3mf = Path(output_3mf) if output_3mf else None
    report = gs.slice_plate_analysis(
        scene,
        shapes,
        meshes,
        studio.pack_plate,
        rig=eff_rig,
        printer=printer,
        material=material,
        layer_height_mm=layer_height_mm,
        infill_pct=infill_pct,
        output_3mf=out_3mf,
        run_orca=use_orca,
    )
    report.update(_params_report(session, scene))
    report["durationMs"] = round((time.perf_counter() - started) * 1000, 1)
    return json.dumps(report, indent=2, allow_nan=False)


def _solve(**job: Any) -> dict[str, Any]:
    return STRENGTH.call("solve", job, limit=3600)  # the call that needs the answer has a shorter limit of its own


@tool
def check_strength(project: str, params: dict[str, float] | None = None) -> str:
    """Work out how far printed parts bend and how close they are to breaking under the loads in rig.json."""
    started = time.perf_counter()
    session, (scene, shapes, _meshes) = _eval_project(project, params=params)
    report = loads.check_loads(scene, shapes, session.effective_rig(scene), _solve)
    report.update(_params_report(session, scene))
    report["durationMs"] = round((time.perf_counter() - started) * 1000, 1)
    return json.dumps(report, indent=2, allow_nan=False)


def describe_model(project: str, model: str | None = None) -> dict[str, Any]:
    """For the lab: the dimensions, parts and loads of a model."""
    return measure.describe(Path(project), model)


def prepare_strength(project: str) -> None:
    """For the lab: wait for the strength process, whose first start downloads its packages."""
    STRENGTH.start().result()


def measure_design(project: str, model: str | None, params: dict[str, float], **goal: Any) -> dict[str, Any]:
    """For the lab: run one design through its checks."""
    started = time.perf_counter()
    result = measure.measure(measure.open_design(Path(project), model), params, solve=_solve, **goal)
    return {**result, "seconds": round(time.perf_counter() - started, 2)}


def _launch_chromium(pw: Any) -> Any:
    args = ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]
    last_err: Exception | None = None
    for kw in ({"channel": "chrome"}, {"channel": "msedge"}, {}):
        try:
            return pw.chromium.launch(args=args, **kw)
        except Exception as exc:
            last_err = exc
    raise RuntimeError(
        f"Could not launch Chromium/Chrome/Edge for view capture: {last_err}. "
        "Fix: run 'uv run --python 3.12 --with playwright playwright install chromium' or install Chrome/Edge."
    ) from last_err


@tool
def capture_views(
    project: str,
    params: dict[str, float] | None = None,
    views: list[str] | None = None,
    width: int = 960,
    height: int = 640,
    output_dir: str | None = None,
    include_images: bool = True,
) -> list[str | dict[str, str]]:
    """Render multi-angle PNG screenshots (iso, front, right, top, section, exploded, bed) paired with GeoSpec telemetry."""
    from playwright.sync_api import sync_playwright

    started = time.perf_counter()
    requested = views or ["iso", "front", "top", "bed"]
    valid_views = {"iso", "front", "right", "top", "section", "exploded", "bed"}
    unknown = [v for v in requested if v not in valid_views]
    if unknown:
        raise ValueError(f"Unknown views: {unknown}. Valid views: {sorted(valid_views)}")

    if params:
        # The studio page draws the newest version. This session has the variant as one more, and it is never saved.
        session = studio.ModelSession(Path(project), eager_eval=False)
        saved_edits = session.saved_edits()
        session.versions.append({**session.versions[-1], **params})
    else:
        session = _get_session(project)
        saved_edits = session.saved_edits()
    scene = session.ensure_result()[0]
    geospec_report = session.geospec_payload()
    views_folder = session.root / ".benchform" / "views"
    out_folder = Path(output_dir).resolve() if output_dir else views_folder / "variant" if params else views_folder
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
    image_blocks: list[dict[str, str]] = []
    try:
        with sync_playwright() as pw:
            browser = _launch_chromium(pw)
            page = browser.new_page(viewport={"width": int(width), "height": int(height)})
            page.set_default_timeout(15000)
            page.goto(url)
            page.wait_for_selector("#parts")
            page.wait_for_timeout(450)

            for view in requested:
                if view == "bed":
                    page.locator("nav button").nth(2).click()
                    page.wait_for_selector("#bview-bed")
                    # The final numbers can take OrcaSlicer a while. The time limit of the call covers this wait.
                    page.wait_for_selector("body:not([data-slicing])", timeout=0)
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
                        {"mimeType": "image/png", "data": base64.b64encode(png_bytes).decode("ascii")}
                    )
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    summary = {
        "project": str(session.root),
        "title": scene["title"],
        "params": scene["p"],
        "savedEdits": saved_edits,
        "views": saved,
        "geospecPassed": geospec_report["passed"],
        "geospecSummary": geospec_report["summary"],
        "geospecErrors": geospec_report["errors"],
        "boundsMm": geospec_report["boundsMm"],
        "interferences": geospec_report["interferences"],
        "sweptInterferences": geospec_report.get("sweptInterferences") or [],
        "keepOutChecks": geospec_report["keepOutChecks"],
        "durationMs": round((time.perf_counter() - started) * 1000, 1),
    }
    return [json.dumps(summary, indent=2, allow_nan=False), *image_blocks]


if __name__ == "__main__":
    serve({**TOOLS, **{fn.__name__: fn for fn in (describe_model, prepare_strength, measure_design)}})
