# Benchform

Local-first parametric 3D CAD studio, ECAD/PCB verification bridge, multi-joint MuJoCo motion simulator, 3D printer slicing previewer, and stdio MCP server for coding agents (Claude Code, Codex, Antigravity, Cursor).

## Prerequisites

- **[uv](https://docs.astral.sh/uv/getting-started/installation/)** (installs Python 3.12 + CadQuery/OCCT/MuJoCo automatically on first run; zero manual virtualenv setup).
- **Optional — Node.js >= 20** only if you want `verify_pcb` (`tscircuit` TSX -> Gerbers/SVG/GLB) or frontend development (`npm run build`).
- **Optional — OrcaSlicer** for real print times and filament use (tested with 2.4.2). Benchform looks for it on `PATH` and in the usual place on Windows and macOS, or at `BENCHFORM_ORCASLICER=<path>`. Without it the numbers are a rough estimate.

## Quickstart

### macOS / Linux (`bash` / `zsh`)

```bash
# Open the interactive bridge demo in your browser
uv run --python 3.12 outputs/Benchform/plugins/benchform/skills/benchform/scripts/studio.py outputs/Twin-Bridge --demo

# Open the ESP32 enclosure + tscircuit PCB example
uv run --python 3.12 outputs/Benchform/plugins/benchform/skills/benchform/scripts/studio.py outputs/ESP32-Enclosure
```

### Windows (`PowerShell`)

```powershell
# Double-click Launch-Workshop.cmd (Reachy live simulation) or Open-Benchform.cmd (bridge demo), or run:
uv run --python 3.12 .\outputs\Benchform\plugins\benchform\skills\benchform\scripts\studio.py .\outputs\Twin-Bridge --demo

# Open the ESP32 enclosure + tscircuit PCB example
uv run --python 3.12 .\outputs\Benchform\plugins\benchform\skills\benchform\scripts\studio.py .\outputs\ESP32-Enclosure
```

See [outputs/Benchform/Getting-started.md](outputs/Benchform/Getting-started.md) for Claude Code / Codex plugin installation, standalone MCP registration, and optional `~/.benchform/pcb-runtime` setup.

## Repository Layout

- `outputs/Benchform/` — Distributable `uv`-only plugin (`< 1 MB` zip), skill, MCP server, modular frontend (`assets/src/`), and setup guide.
- `outputs/ESP32-Enclosure/` — Reference electromechanical project (`cad/model.py`, `pcb/carrier.tsx`, `rig.json`).
- `outputs/Reachy-Workshop/` — Editable model, workshop guide, live simulation data, and reference replay.
- `outputs/Twin-Bridge/` — Parametric yaw-hinge cable bridge demo.
- `outputs/Penguin/` — Multi-part printable character assembly example.
- `scripts/` — Frontend esbuild bundler (`build.mjs`) and reproducible plugin zip packager (`package_plugin.py`).
- `tests/` — Automated backend, GeoSpec/multi-joint, PCB sidecar, stdio MCP, and Playwright UI suites.

## Development & Verification

| Command | Description |
|---|---|
| `npm install` | Install local dev dependencies (`esbuild`, `three`, and pinned `tscircuit` packages for tests) |
| `npm run build` | Bundle `assets/src/main.js` -> `assets/studio.js` (minified) |
| `npm run build:dev` | Bundle `assets/studio.js` with inline source maps for local debugging |
| `npm run watch` | Watch `assets/src/` and rebuild `assets/studio.js` automatically |
| `npm run pack` | Build `outputs/Benchform-plugin.zip` (`uv`-only, enforces `< 1 MB`, zero `node_modules`) |
| `npm run test` | Run backend, STEP/3MF/STL export, `/slice`, `/pcb/*` security, packaging, and live-reload tests |
| `npm run test:geospec` | Run exact B-Rep GeoSpec, multi-joint 3-way FK parity, joint motion, and OrcaSlicer tests |
| `npm run test:pcb` | Run offline `tscircuit` sidecar, `pcb-facts.json` staleness, failure-path, and timeout tests |
| `npm run test:mcp` | Run bounded LRU/lazy-eval unit tests + live stdio MCP tool tests (all tools, time limits, and cancel) |
| `npm run test:strength` | Compare the strength check with textbook formulas, and check that it rejects a weak lid |
| `npm run test:lab` | Run the background lab with planted hangs, crashes, and a restart |
| `npm run test:ui` | Run headless Playwright E2E tests (demo, live reload, Checks, Lab, and ESP32 PCB inspector) |
| `npm run check` | Run `build` -> `pack` -> `test` -> `test:geospec` -> `test:pcb` -> `test:mcp` -> `test:strength` -> `test:lab` |

> Add `.benchform/` to your project `.gitignore` — generated PCB artifacts (`.benchform/pcb-facts.json`, Gerbers, SVG, GLB) are local build outputs.

### Try it

[Interactive workshop guide](outputs/Benchform/Getting-started.md#try-it-on-the-workbench). Run `npm run test:try` after bundling. Set `BENCHFORM_CASES` to a space-separated selection of Twin-Bridge, Penguin, multi, static and Reachy-Workshop. The Reachy case uses the bundled motion.bin and reachy.json fixtures. Run `npm run test:ui` for the general studio tests.

### Revision J

Launch-Workshop.cmd opens [Live](outputs/Reachy-Workshop/Workshop.md). Run npm run test:reachy to check six-link closure, all 121 reference samples, torque coupling and contact stops. The standalone workshop needs both motion.bin and reachy.json. To regenerate the latter, run scripts/prepare_reachy.py with NumPy and the reachy_120_build and reachy-mini-black directories as its two arguments.

## License

Benchform is available under the [MIT License](LICENSE), except for:

- **Geist Sans**, embedded in the studio, under the [SIL Open Font License 1.1](outputs/Benchform/plugins/benchform/skills/benchform/assets/GEIST-LICENSE.txt).
- **three.js**, bundled in `studio.js`, under its own [MIT License](outputs/Benchform/plugins/benchform/skills/benchform/assets/THREE-LICENSE.txt).
- **Reachy robot data**, `outputs/Reachy-Workshop/motion.bin` and `reachy.json`. The MIT License does not cover these two files.

Benchform is not affiliated with Bambu Lab, Cursor, or the makers of Reachy.
