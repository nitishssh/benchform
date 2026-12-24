# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = []
# ///
"""Reproducibly package outputs/Benchform into outputs/Benchform-plugin.zip (uv-only, <1 MB)."""

from __future__ import annotations

import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLUGIN_DIR = ROOT / "outputs" / "Benchform"
OUT_ZIP = ROOT / "outputs" / "Benchform-plugin.zip"
MAX_ZIP_BYTES = 1024 * 1024  # 1 MB guardrail (core plugin stays uv-only, zero node_modules)

REQUIRED_FILES = [
    ".agents/plugins/marketplace.json",
    ".claude-plugin/marketplace.json",
    "Getting-started.md",
    "plugins/benchform/.codex-plugin/plugin.json",
    "plugins/benchform/.codex-plugin/mcp.json",
    "plugins/benchform/.claude-plugin/plugin.json",
    "plugins/benchform/.mcp.json",
    "plugins/benchform/LICENSE",
    "plugins/benchform/skills/benchform/SKILL.md",
    "plugins/benchform/skills/benchform/assets/THREE-LICENSE.txt",
    "plugins/benchform/skills/benchform/assets/GEIST-LICENSE.txt",
    "plugins/benchform/skills/benchform/assets/index.html",
    "plugins/benchform/skills/benchform/assets/model.py",
    "plugins/benchform/skills/benchform/assets/src/main.js",
    "plugins/benchform/skills/benchform/assets/src/trial.js",
    "plugins/benchform/skills/benchform/assets/src/a1.js",
    "plugins/benchform/skills/benchform/scripts/try_scene.py",
    "plugins/benchform/skills/benchform/scripts/reachy_live.py",
    "plugins/benchform/skills/benchform/assets/src/reachy.js",
    "plugins/benchform/skills/benchform/assets/studio.js",
    "plugins/benchform/skills/benchform/assets/src/lab.js",
    "plugins/benchform/skills/benchform/scripts/experiments.py",
    "plugins/benchform/skills/benchform/scripts/geospec.py",
    "plugins/benchform/skills/benchform/scripts/goal.py",
    "plugins/benchform/skills/benchform/scripts/lab.py",
    "plugins/benchform/skills/benchform/scripts/loads.py",
    "plugins/benchform/skills/benchform/scripts/measure.py",
    "plugins/benchform/skills/benchform/scripts/mcp_server.py",
    "plugins/benchform/skills/benchform/scripts/mcp_worker.py",
    "plugins/benchform/skills/benchform/scripts/pcb_bridge.py",
    "plugins/benchform/skills/benchform/scripts/pcb_worker.mjs",
    "plugins/benchform/skills/benchform/scripts/search.py",
    "plugins/benchform/skills/benchform/scripts/strength.py",
    "plugins/benchform/skills/benchform/scripts/studies.py",
    "plugins/benchform/skills/benchform/scripts/studio.py",
    "plugins/benchform/skills/benchform/scripts/worker_loop.py",
]

IGNORE_NAMES = {"__pycache__", ".DS_Store", "Thumbs.db", "node_modules", ".benchform", ".venv", "evals"}
IGNORE_SUFFIXES = (".pyc", ".map", ".tmp")


def main() -> None:
    missing = [rel for rel in REQUIRED_FILES if not (PLUGIN_DIR / rel).is_file()]
    if missing:
        raise SystemExit(f"Cannot package plugin; missing required files: {missing}")

    manifest = json.loads((PLUGIN_DIR / "plugins/benchform/.codex-plugin/plugin.json").read_text(encoding="utf8"))
    version = manifest.get("version", "unknown")

    files: list[Path] = []
    for path in sorted(PLUGIN_DIR.rglob("*")):
        if any(part in IGNORE_NAMES for part in path.parts):
            continue
        if path.name.endswith(IGNORE_SUFFIXES):
            continue
        if path.is_file():
            files.append(path)

    tmp_zip = OUT_ZIP.with_suffix(".zip.tmp")
    with zipfile.ZipFile(tmp_zip, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for file_path in files:
            arcname = Path("Benchform") / file_path.relative_to(PLUGIN_DIR)
            zf.write(file_path, arcname.as_posix())
    tmp_zip.replace(OUT_ZIP)

    size_bytes = OUT_ZIP.stat().st_size
    if size_bytes >= MAX_ZIP_BYTES:
        raise SystemExit(f"Plugin zip exceeded 1 MB uv-only limit: {size_bytes} bytes")
    print(f"Packaged Benchform v{version} -> {OUT_ZIP.relative_to(ROOT)} ({len(files)} files, {size_bytes / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
