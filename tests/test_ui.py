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

                # Exercise Try it and Build it modes
                page.locator("#test").click()
                page.wait_for_selector("#rotate")
                page.locator("#print").click()
                page.wait_for_selector("#package")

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
