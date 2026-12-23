# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["playwright>=1.49.0"]
# ///
"""End-to-end browser UI test for Benchform Studio (including live model.py reload)."""

from __future__ import annotations

import subprocess
import tempfile
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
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


def main() -> None:
    with tempfile.TemporaryDirectory() as td:
        project_dir = Path(td) / "ui_demo"
        proc = subprocess.Popen(
            ["uv", "run", "--python", "3.12", str(STUDIO_PATH), str(project_dir), "--demo", "--no-browser"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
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

                page.locator("#print").click()
                page.wait_for_selector("#package")
                page.wait_for_selector("#bview-bed.on")
                page.wait_for_selector("#printerSel")
                page.wait_for_selector("#printScrub")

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

                # Switch to interactive Parts Assembly mode and step through
                page.locator("#bview-assembly").click()
                page.wait_for_selector("#asmMeta")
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

                browser.close()
                assert not errors, f"Browser console/page errors: {errors}"
                print("UI PASS")
        finally:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()


if __name__ == "__main__":
    main()
