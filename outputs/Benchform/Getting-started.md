# Benchform 0.9.0

In Claude Code or Codex, try: *"Use Benchform to create an editable two-piece enclosure for a 52 × 28 mm ESP32 carrier PCB, verify clearances and keep-outs, and open the studio."* Your agent writes local plain-text CAD (`model.py`), optional PCB (`pcb/carrier.tsx`), and `rig.json` files while the browser studio edits dimensions, inspects 2D/3D boards, runs GeoSpec and swept-pose checks, previews 3D print slicing, and exports STEP/3MF/STL/Gerbers.

## Prerequisites & Installation

Install **[uv](https://docs.astral.sh/uv/getting-started/installation/)** first (handles Python 3.12 and all CAD/MuJoCo packages automatically on first run). The first run downloads about 1 GB. The plugin connects right away and finishes the download in the background, so your first design check may take a few minutes.

### macOS / Linux (`bash` / `zsh`)

```bash
# Inside the unzipped Benchform folder:
# Claude Code plugin
claude plugin marketplace add "$(pwd)"
claude plugin install benchform@benchform-local

# Codex plugin
codex plugin marketplace add "$(pwd)"
codex plugin add benchform@benchform-local

# Antigravity plugin
agy plugin install "$(pwd)/plugins/benchform"

# Or register the standalone MCP server directly in Claude Code:
claude mcp add benchform -- uv run --python 3.12 "$(pwd)/plugins/benchform/skills/benchform/scripts/mcp_server.py"

# Launch the interactive demo directly:
uv run --python 3.12 ./plugins/benchform/skills/benchform/scripts/studio.py ./Bridge --demo
```

### Windows (`PowerShell`)

```powershell
# Inside the unzipped Benchform folder:
# Claude Code plugin
claude plugin marketplace add (Resolve-Path .).Path
claude plugin install benchform@benchform-local

# Codex plugin
codex plugin marketplace add (Resolve-Path .).Path
codex plugin add benchform@benchform-local

# Antigravity plugin
agy plugin install "$((Resolve-Path .).Path)\plugins\benchform"

# Or register the standalone MCP server directly in Claude Code:
claude mcp add benchform -- uv run --python 3.12 "$((Resolve-Path .).Path)\plugins\benchform\skills\benchform\scripts\mcp_server.py"

# Launch the interactive demo directly:
uv run --python 3.12 .\plugins\benchform\skills\benchform\scripts\studio.py .\Bridge --demo
```

### Optional: Local `tscircuit` PCB Sidecar Runtime

Benchform's plugin zip stays `uv`-only (`< 1 MB`, zero `node_modules`). To compile `pcb/*.tsx` boards with `verify_pcb` or `--verify-pcb` (generating `.benchform/pcb-facts.json`, Gerbers, `pcb.svg`, and `pcb.glb`), install Node.js >= 20 and run this one-time command:

```bash
npm install --prefix ~/.benchform/pcb-runtime @tscircuit/core@0.0.2559 circuit-json-to-gerber@0.0.132 circuit-json-to-gltf@0.0.169 circuit-to-svg@0.0.481 esbuild@0.25.10
```

> Add `.benchform/` to your hardware project's `.gitignore` so compiled PCB build artifacts are not committed unless you explicitly want to share them.

Use `Ctrl+C` in the launching console to stop the server. Run only trusted `model.py` and `pcb/*.tsx` files, as they execute locally. The server binds strictly to loopback (`127.0.0.1`).

## Studio

Use the four-corner button beside Share to enter full screen. Press `Esc` to close an open modal/panel or clear selection.

- **Editor** opens the assembly. Drag to orbit, scroll to zoom, and right-drag to pan. Choose the cube for Home, Fit, and saved camera views.
- **Parts (`P`)** inspects sizes, isolates parts, and adjusts joints. **Edit by hand** updates numeric dimensions in mm and appends a revision snapshot (`v1`, `v2`, …). When `model.py`, `rig.json`, or `.benchform/pcb-facts.json` changes on disk, the **Reload** button highlights so you can re-evaluate live without restarting the server.
- **Checks (`C`)** in the header shows exact OCCT B-Rep GeoSpec status (`Passed`, `N issues`, or amber warnings for stale PCB facts). Select an issue to highlight parts, jump to a swept-joint clash pose, toggle persistent 3D overlays (thin-wall pins, keep-out boxes), or copy a ready-to-paste fix prompt for your coding agent. Each joint is checked through its whole range. Several joints moving together are only checked along the simulated motion and at the ends of their ranges.
- **Lab** appears in the header when the project has a goal. See [The lab](#the-lab-improve-a-design-while-you-are-away).
- **PCB (`B`)** appears automatically on projects with PCB facts or `rig.json` board definitions. View the ECAD-agnostic 2D mechanical outline + mounting holes + keep-outs, toggle the compiled `pcb.svg` copper view, open the **Expand 2D** zoomable modal, or toggle the 3D `pcb.glb` board mesh inside the enclosure (auto X-raying housing shells and hiding placeholder `pcb_board` blocks).
- **Try it** opens a 3D workbench with multi-joint FK sliders (`°` for hinges, `mm` for slides), MuJoCo dynamics playback, and optional local `motion.bin` pose replays. Add `--workshop` to launch directly into Try it.
- **Build it** starts from the printer, material, layer height and infill in `rig.json`. It offers **Print bed** (textured PEI plate, printer profiles including custom `print.bedMm`, print time and filament, and layer-by-layer printing simulation), **Assembly** (step-by-step animated seating), and **Parts** (Print / Buy / Reference explorer). Export STEP, 3MF, per-part STLs, or the full build ZIP. With OrcaSlicer installed, print time and filament come from a real slice with its own presets for your printer. Without it they are a rough estimate, which can be several times too low. The line under the numbers says which one you see.

## The lab: improve a design while you are away

Try: *"Use the Benchform lab to make this enclosure lighter overnight. The lid must hold a 30 N push."*

1. Your agent writes down the goal: what to improve, the limits, which sizes may change, and the budget. Open **Lab** in the studio, check it, and choose **Approve this goal**. Nothing but your current design is measured before that. A changed goal, `rig.json` or model needs a new approval.
2. The lab measures designs in the background, a few at a time and at low priority. You can close the chat and the studio. After a restart of the computer it continues when you open the studio or your agent again. It does not start by itself with the computer.
3. The **Lab** panel shows a short report: the best design, what changed, what was rejected and why, and what needs you.
4. **Use design** makes the best design a new version of yours. The old one stays in the version history. Benchform never does this by itself, and it never starts a printer.

The lab asks the computer to stay awake while it works (on a Mac only on mains power). Closing a laptop still puts it to sleep. **Stop the lab** ends all studies and withdraws your approval. Set `BENCHFORM_LAB_WORKERS` to choose how many designs run at once.

The strength check compares designs: it assumes solid plastic and a slow push. Print and test a part before you rely on it.

## CLI Flags

`studio.py <project>` supports:
- `--demo` — initialize and open the Twin Cable Bridge demo
- `--workshop` — launch directly into **Try it**
- `--geospec` — print exact GeoSpec JSON report to stdout and exit (`0` pass / `1` fail)
- `--verify-pcb` — compile `pcb/*.tsx` via the isolated Node sidecar, write `.benchform/pcb-facts.json`, print JSON, and exit
- `--printer <id>` — set default printer profile (`bambu_a1`, `bambu_p1s`, `bambu_a1_mini`, `prusa_mk4`, `voron_350`)
- `--export <out.zip>` — export STEP + 3MF + STLs + `build.json` headlessly
- `--port <N>` / `--no-browser` — pin loopback port / suppress browser launch

## Developer Notes

The modular Studio frontend lives in `assets/src/{state,joints,pcb,checks,lab,workshop,printer,a1,main}.js` and bundles to `assets/studio.js` via `npm run build` (`npm run watch` for live rebuilds). Run `npm run check` and `npm run test:ui` from the Benchform workspace root to execute the full backend, GeoSpec, PCB, MCP, packaging, and Playwright verification suites. Retain `THREE-LICENSE.txt`.

## Try it on the workbench

Open **Try it** or launch with `--workshop`. The camera starts at the desk. Click **Close-up** to inspect a mechanism, **Top** to see a pivot or **Room** to explore the workshop. Drag empty space to orbit and scroll to zoom.

- **Joint motion**. Drag a moving part or open **Motion** for precise hinge and slide controls. Direct manipulation sets a pose. Left, right and Home request a short MuJoCo drive from that pose. The selected joint has a force or torque limit and may fall short. Other joints try to hold their positions. **Run sweep** plays the full design trajectory. These drives exclude part contact. Use Design checks for geometric interference.
- **Free body**. Choose this in the selector at the upper left. Designs without joints open here. Lift an object and release it, or use Push and Drop. The desktop is the contact surface. One convex envelope represents the assembled design at its original pose, including any reference geometry. Props have no collision shapes. The default density is 650 kg/m³. Holes, independent parts, flexible elements and breakage are outside this approximation.
- **Live Revision J**. When the separate Reachy-Workshop project contains reachy.json and motion.bin, Try it opens in Live. Drag the head or body. Use Motion for individual drives and cable settings. A mesh or cable collision stops the move. Cable loads and servo response are modeled estimates. See that project's Workshop.md. The generic plugin archive excludes robot data.
- **Recorded study**. Select Replay for saved data. For a local Reachy study, drag the robot horizontally to scrub its recorded path. Open Motion for key poses, motor readouts, looping and cable visibility. Cutaway exposes internal components. Measure pauses playback. The robot is a CAD replay with no physical motor connection.
- **Playback**. Drag the time slider to review the last trajectory. Choose 0.25× to 2× speed. Space toggles playback with focus on the canvas. Use the arrow keys to move, M for sound effects and R to restart in the same view. The pose is temporary and does not change saved dimensions or exported geometry.

The browser interpolates the local solver's 50 Hz samples. Each drive starts from rest. A free release uses estimated pointer velocity. The local server accepts a pose and revision on `POST try`, verifies the current revision, and runs a bounded simulation with separate state for each request. These visual checks do not establish load capacity or physical fit.

The studio's colors follow Cursor's dark theme. CursorGothic is proprietary and is not bundled: it is used only if you have it installed. Otherwise, Benchform uses [Geist Sans](https://vercel.com/font) from Vercel, bundled offline with the Latin variable webfont from @fontsource-variable/geist 5.3.1. The font is bundled under the SIL Open Font License 1.1. See assets/GEIST-LICENSE.txt.
