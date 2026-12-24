# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["playwright>=1.49.0"]
# ///
"""End-to-end browser UI test for Benchform Studio (including live model.py reload)."""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import tempfile
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
ESP32_PROJECT = ROOT / "outputs" / "ESP32-Enclosure"
STUDIO_PATH = (
    ROOT
    / "outputs"
    / "Benchform"
    / "plugins"
    / "benchform"
    / "skills"
    / "benchform"
    / "scripts"
    / "studio.py"
)

# The results must not depend on an installed OrcaSlicer, nor touch the approvals of the person who runs the tests
HOME = tempfile.TemporaryDirectory(prefix="benchform-home-")
NO_ORCA = {**os.environ, "BENCHFORM_ORCASLICER": "0", "BENCHFORM_HOME": HOME.name}

BAD_MODEL = """
import cadquery as cq
title, steps = "Bad", ["Print."]
params = {"gap": ("Gap", 0.02, 0.01, 1, 0.01)}
def build(p):
    shell = cq.Workplane("XY").box(20, 20, 20).cut(cq.Workplane("XY").box(19.6, 19.6, 19.6).translate((0, 0, 1)))
    block = cq.Workplane("XY").box(10, 20, 20).translate((15 + p["gap"], 0, 0))
    peg = cq.Workplane("XY").box(6, 6, 6).translate((22, 0, 0))
    return [("shell", "Shell", shell.val(), "#4488cc", "print"), ("block", "Block", block.val(), "#ddaa55", "print"),
            ("peg", "<i>Peg</i>", peg.val(), "#88aa66", "print")]
"""


def stop_server(proc: subprocess.Popen) -> None:
    """Stop uv and the studio it launched; on Windows, terminating uv alone leaves the studio running."""
    if os.name == "nt":
        subprocess.run(["taskkill", "/T", "/F", "/PID", str(proc.pid)], capture_output=True, check=False)
    else:
        proc.terminate()
    try:
        proc.wait(timeout=5)
    except subprocess.TimeoutExpired:
        proc.kill()


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        project_dir = Path(td) / "ui_demo"
        proc = subprocess.Popen(
            ["uv", "run", "--python", "3.12", str(STUDIO_PATH), str(project_dir), "--demo", "--no-browser"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            env=NO_ORCA,
        )
        try:
            assert proc.stdout is not None
            url = proc.stdout.readline().strip()
            assert url.startswith("http://127.0.0.1:"), f"Unexpected URL: {url!r}"
            print(f"Server started at {url}")

            with sync_playwright() as pw:
                launch_args = ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]
                browser = None
                last_err: Exception | None = None
                for kwargs in ({}, {"channel": "chrome"}, {"channel": "msedge"}):
                    try:
                        browser = pw.chromium.launch(args=launch_args, **kwargs)
                        break
                    except Exception as exc:
                        last_err = exc
                if browser is None:
                    raise RuntimeError(f"Could not launch Chromium/Chrome/Edge: {last_err}") from last_err
                page = browser.new_page(viewport={"width": 1280, "height": 820})
                errors: list[str] = []
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.on(
                    "console",
                    lambda m: errors.append(m.text[:250]) if m.type == "error" else None,
                )
                page.set_default_timeout(12000)

                page.goto(url)
                page.wait_for_selector("#parts")
                assert "Twin cable bridge" in page.title()
                assert page.evaluate("""() => [...document.fonts].some(f => f.family === 'Geist' && f.status === 'loaded')""")
                def check_theme(selector, color="rgb(43, 41, 35)"):
                    # Wait for the active button's background transition to finish.
                    page.wait_for_function("""([selector, color]) => {
                        const el = document.querySelector(selector)
                        if (!el) return false
                        const css = getComputedStyle(el)
                        return css.fontFamily.includes('CursorGothic') && css.fontFamily.includes('Geist') && css.backgroundColor === color && css.backgroundImage === 'none'
                    }""", arg=[selector, color], timeout=5000)
                check_theme("nav .on")
                # 0-PCB models must hide the PCB inspector button
                assert page.locator("#pcb").count() == 0

                # Exercise core panels
                for tool_id in ("parts", "display", "section", "explode", "views", "edit"):
                    page.locator(f"#{tool_id}").click()
                    page.wait_for_timeout(120)

                # Edit parameter -> v2, then restore v1 -> v3
                page.locator("[name=diameter]").fill("12")
                page.locator("form .white").click()
                page.wait_for_function("document.querySelector('#history').innerText === 'v2'")

                page.locator("#history").click()
                page.locator("#popup summary").last.click()
                page.locator("[data-version]").click()
                page.wait_for_function("document.querySelector('#history').innerText === 'v3'")
                assert page.locator("[name=diameter]").input_value() == "11"

                # Live reload test: edit model.py on disk, wait for #reload.stale, click reload
                model_file = project_dir / "model.py"
                src = model_file.read_text(encoding="utf8")
                time.sleep(0.05)
                model_file.write_text(
                    src.replace('title = "Twin cable bridge"', 'title = "Live Reloaded Bridge"'),
                    encoding="utf8",
                )
                page.wait_for_selector("#reload.stale", timeout=8000)
                page.locator("#reload").click()
                page.wait_for_function("document.title.includes('Live Reloaded Bridge')")
                assert "stale" not in (page.locator("#reload").get_attribute("class") or "")

                # Exercise Try it and Build it modes (3D Printer Simulation, Assembly, Parts)
                page.locator("#test").click()
                page.wait_for_selector("#rotate")
                check_theme("nav .on")

                page.locator("#print").click()
                page.wait_for_selector("#package")
                page.wait_for_selector("#bview-bed.on")
                check_theme("#bview-bed")
                check_theme("#printPlay", "rgb(237, 236, 236)")
                page.wait_for_selector("#printerSel")
                page.wait_for_selector("#printScrub")

                # The A1 slides its bed under the head: scrubbing within one layer redraws the scene
                assert page.locator("#printerSel").input_value() == "bambu_a1"
                frames = []
                for step in ("430", "437"):
                    page.locator("#printScrub").fill(step)
                    page.wait_for_timeout(300)
                    frames.append(page.locator("canvas").screenshot())
                assert frames[0] != frames[1]
                page.locator("#printerSel").select_option("bambu_p1s")
                assert "P1S" in page.locator("#printMeta").inner_text()

                # Build it starts from rig.json, offers its unlisted values, and keeps on-screen choices
                def print_values() -> list[str]:
                    return [page.locator(f"#{i}").input_value() for i in ("printerSel", "matSel", "layerSel", "infillSel")]

                def reload_with(print_rig: dict) -> None:
                    (project_dir / "rig.json").write_text(json.dumps({"print": print_rig}), encoding="utf8")
                    page.wait_for_selector("#reload.stale", timeout=8000)
                    page.locator("#reload").click()
                    page.wait_for_selector("#reload:not(.stale)")
                    page.wait_for_selector(".statgrid[aria-busy=false]")

                reload_with({"printer": "prusa_mk4", "material": "petg", "layerHeightMm": 0.15, "infillPct": 25})
                assert print_values() == ["prusa_mk4", "petg", "0.15", "25"], print_values()
                page.locator("#matSel").select_option("tpu")
                reload_with({"bedMm": [300, 200, 150], "material": "petg", "layerHeightMm": 0.15, "infillPct": 25})
                assert print_values() == ["custom", "tpu", "0.15", "25"], print_values()
                assert "300×200" in page.locator("#side").inner_text()
                reload_with({"printer": "voron_350", "material": "wood"})
                assert "print.material 'wood' is not supported" in page.locator("#side").inner_text()

                # Switch printer & material, run layer-by-layer print simulation
                page.locator("#printerSel").select_option("bambu_a1_mini")
                page.locator("#matSel").select_option("petg")
                page.locator("#layerSel").select_option("0.16")
                page.locator("#printScrub").fill("550")
                page.locator("#printScrub").dispatch_event("input")
                assert "Layer" in page.locator("#printLayer").inner_text()
                assert "A1 mini" in page.locator("#printMeta").inner_text()
                page.locator("#printPlay").click()
                page.wait_for_timeout(350)
                page.locator("#printPlay").click()

                # With OrcaSlicer, the estimate shows at once and the sliced numbers replace it
                assert page.locator("#printSource").inner_text() == "Rough estimate, not sliced"
                asked = []

                def with_orca(route) -> None:
                    url = route.request.url
                    asked.append("orca=1" in url)
                    data = {**route.fetch(url=url.replace("&orca=1", "")).json(), "orcaAvailable": True}
                    if asked[-1]:
                        data.update(estimatedPrintMinutes=81, orcaPresets={"process": "0.20mm Standard @BBL A1M"})
                    route.fulfill(json=data)

                page.route("**/slice?*", with_orca)
                page.locator("#layerSel").select_option("0.2")
                page.wait_for_selector("#printSource:has-text('Sliced by OrcaSlicer · 0.20mm Standard @BBL A1M')")
                assert "1h 21m" in page.locator("#printMeta").inner_text()
                assert asked == [False, True], asked
                page.wait_for_selector("body:not([data-slicing])")
                page.unroute("**/slice?*")

                # Switch to interactive Parts Assembly mode and step through
                page.locator("#bview-assembly").click()
                page.wait_for_selector("#asmMeta")
                check_theme("#bview-assembly")
                check_theme("#asmPlay", "rgb(237, 236, 236)")
                assert "Step 1" in page.locator("#asmMeta").inner_text()
                page.locator("#asmNext").click()
                page.wait_for_timeout(300)
                assert "Step 2" in page.locator("#asmMeta").inner_text()
                page.locator("[data-asm='2']").click()
                page.wait_for_timeout(300)
                assert "Step 3" in page.locator("#asmMeta").inner_text()

                # Switch to Build Parts explorer and jump back to bed
                page.locator("#bview-parts").click()
                page.wait_for_selector("#goBed")
                page.locator("#goBed").click()
                page.wait_for_selector("#bview-bed.on")

                # The demo passes its checks, and the status opens the panel from any mode
                page.wait_for_selector("#checks.ok")
                page.locator("#checks").click()
                assert "Passed" in page.locator("#side").inner_text()
                assert page.locator(".issue").count() == 0
                assert page.locator("nav .on").inner_text() == "Editor"

                # A failing revision lists each issue; selecting one marks it on the model
                model_file.write_text(BAD_MODEL, encoding="utf8")
                page.wait_for_selector("#reload.stale", timeout=8000)
                assert "changed on disk" in page.locator("#side").inner_text()
                page.locator("#reload").click()
                page.wait_for_selector("#checks.bad")
                assert page.locator("#checks").inner_text() == "3 issues"
                text = page.locator("#side").inner_text()
                for expected in ("Shell is too close to Block", "0.02 mm gap, needs 0.15 mm",
                                 "Shell has a thin wall", "Block and <i>Peg</i> overlap"):
                    assert expected in text, (expected, text)
                before = page.locator("canvas").screenshot()
                wall = page.locator(".issue", has_text="thin wall")
                wall.click()
                page.wait_for_timeout(300)
                assert wall.get_attribute("aria-pressed") == "true"
                assert page.locator("canvas").screenshot() != before
                wall.click()
                assert wall.get_attribute("aria-pressed") == "false"

                # A check that cannot run is never shown as a pass, and can be retried
                page.route("**/geospec", lambda r: r.abort())
                page.locator("#edit").click()
                page.locator("[name=gap]").fill("0.5")
                page.locator("form .white").click()
                page.wait_for_function("document.querySelector('#checks').innerText.includes('did not run')")
                page.locator("#checks").click()
                page.unroute("**/geospec")
                errors.clear()  # the aborted request logs a console error by design
                page.locator("#recheck").click()
                page.wait_for_function("document.querySelector('#checks').innerText === '2 issues'")

                # The header still fits on a phone
                page.set_viewport_size({"width": 375, "height": 740})
                assert page.evaluate("document.querySelector('header').scrollWidth <= innerWidth")

                # The PCB panel draws holes written as [x, y] or {"x", "y", "diameter"}, and skips broken ones
                page.set_viewport_size({"width": 1280, "height": 820})
                holes = [[-15, 8], {"x": 15, "y": -8, "diameter": 3.2}, {"x": 15, "y": 8}, {"x": 1}, None, "M3"]
                rig_file = model_file.with_name("rig.json")
                rig_file.write_text(
                    json.dumps({"pcb": {"boardOutlineMm": [40, 24], "mountingHolesMm": holes}}), encoding="utf8"
                )
                page.wait_for_selector("#reload.stale", timeout=8000)
                page.locator("#reload").click()
                page.locator("#pcb").click()
                page.wait_for_selector("#pcbExpand")
                read_holes = "() => [...document.querySelectorAll('.pcb-svg-inner circle')].map(c => ['cx', 'cy', 'r'].map(k => +c.getAttribute(k)))"
                drawn = page.evaluate(read_holes)
                assert drawn == [[-15, -8, 1.45], [15, 8, 1.6], [15, -8, 1.45]], drawn
                side = " ".join(page.locator("#side").inner_text().split())
                assert "Mounting holes 3" in side, side

                browser.close()
                assert not errors, f"Browser console/page errors: {errors}"
                print("UI PASS (demo + checks + PCB holes)")
        finally:
            stop_server(proc)

    # 2. v0.8.0 PCB inspector + 2D/3D modal + persistent Checks overlay on ESP32-Enclosure
    with tempfile.TemporaryDirectory() as td:
        esp_dir = Path(td) / "esp32_ui"
        shutil.copytree(
            ESP32_PROJECT,
            esp_dir,
            ignore=shutil.ignore_patterns(".benchform", "__pycache__", "revisions.json"),
        )
        env = {**os.environ, "BENCHFORM_OFFLINE": "1"}
        verify_proc = subprocess.run(
            ["uv", "run", "--python", "3.12", str(STUDIO_PATH), str(esp_dir), "--verify-pcb"],
            capture_output=True,
            text=True,
            env=env,
            timeout=60,
            check=False,
        )
        assert verify_proc.returncode == 0, verify_proc.stderr

        proc2 = subprocess.Popen(
            ["uv", "run", "--python", "3.12", str(STUDIO_PATH), str(esp_dir), "--no-browser"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            env=NO_ORCA,
        )
        try:
            assert proc2.stdout is not None
            url2 = proc2.stdout.readline().strip()
            assert url2.startswith("http://127.0.0.1:"), f"Unexpected ESP32 URL: {url2!r}"

            with sync_playwright() as pw:
                launch_args = ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]
                browser = None
                last_err: Exception | None = None
                for kwargs in ({}, {"channel": "chrome"}, {"channel": "msedge"}):
                    try:
                        browser = pw.chromium.launch(args=launch_args, **kwargs)
                        break
                    except Exception as exc:
                        last_err = exc
                if browser is None:
                    raise RuntimeError(f"Could not launch Chromium/Chrome/Edge: {last_err}") from last_err

                page = browser.new_page(viewport={"width": 1280, "height": 820})
                errors2: list[str] = []
                page.on("pageerror", lambda e: errors2.append(str(e)))
                page.on(
                    "console",
                    lambda m: errors2.append(m.text[:250]) if m.type == "error" else None,
                )
                page.set_default_timeout(15000)

                page.goto(url2)
                page.wait_for_selector("#pcb")
                page.wait_for_selector("#checks.ok")

                # A copied request works in any agent: it names the project folder, part and version
                assert page.locator("#ask").inner_text().strip() == "Ask your agent"
                page.evaluate("() => { navigator.clipboard.writeText = async t => { window.copied = t } }")
                page.locator("#ask").click()
                page.locator("#popup textarea").fill("Make it taller")
                page.locator("#send").click()
                page.wait_for_function("() => window.copied")
                copied = page.evaluate("() => window.copied")
                assert str(esp_dir.resolve()) in copied and "(v1)" in copied and copied.endswith("Make it taller"), copied
                assert "codex" not in (copied + page.content()).lower().replace("claude code, codex or", ""), copied

                # Open PCB inspector panel -> 2D mechanical SVG + copper SVG + Expand 2D modal + 3D toggle
                page.locator("#pcb").click()
                page.wait_for_selector("#pcbExpand")
                assert "52" in page.locator("#side").inner_text()
                page.locator("#pcbExpand").click()
                page.wait_for_selector("#popup.modal-2d")
                page.keyboard.press("Escape")
                page.wait_for_timeout(150)

                # Toggle 3D PCB board mesh
                if page.locator("#pcb3d").count():
                    page.locator("#pcb3d").click()
                    page.wait_for_timeout(350)

                # Open Checks panel -> verify persistent overlay toggle exists
                page.locator("#checks").click()
                page.wait_for_selector("#keepOverlay")

                # The Lab appears with a goal, shows it in plain words, and only the button approves it
                assert page.locator("#lab").is_hidden()
                goal = {
                    "title": "Lighter enclosure",
                    "improve": {"measure": "filamentG", "want": "lower"},
                    "change": {"wall": [1.6, 3.2]},
                }
                (esp_dir / "goal.json").write_text(json.dumps(goal), encoding="utf8")
                page.wait_for_selector("#lab.needs")
                page.locator("#lab").click()
                page.wait_for_selector("#labApprove")
                text = page.locator("#side").inner_text()
                assert "Wall thickness: 1.6 to 3.2 (now 2.4)" in text and "lid_push: 30 N on top_lid" in text, text
                assert not (Path(HOME.name) / "approvals.json").exists()
                page.locator("#labApprove").click()
                page.wait_for_selector("#labApprove", state="detached")
                assert str(esp_dir.resolve()) in json.loads((Path(HOME.name) / "approvals.json").read_text(encoding="utf8"))

                # Mobile header still fits on 375px
                page.set_viewport_size({"width": 375, "height": 740})
                assert page.evaluate("document.querySelector('header').scrollWidth <= innerWidth")

                browser.close()
                assert not errors2, f"ESP32 UI console/page errors: {errors2}"
                print("UI PASS (ESP32 PCB inspector)")
        finally:
            stop_server(proc2)
    print("UI ALL PASS")


if __name__ == "__main__":
    main()
