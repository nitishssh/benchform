# Benchform 0.7.0

In a new Codex chat, try “Use $benchform to create an editable two-piece enclosure for a 65 × 30 × 15 mm controller. Open the studio.” Codex writes a local CadQuery model. The browser studio edits dimensions, displays the assembly and exports parts. Chat remains in Codex.

This folder is the registered local marketplace for both Claude Code and Codex. Keep it in place. On another computer with Claude Code (or Codex) and uv, run these commands inside the unzipped Benchform folder.

```powershell
# Claude Code
claude plugin marketplace add (Resolve-Path .).Path
claude plugin install benchform@benchform-local

# Codex
codex plugin marketplace add (Resolve-Path .).Path
codex plugin add benchform@benchform-local

# Launch demo directly
uv run --python 3.12 .\plugins\benchform\skills\benchform\scripts\studio.py .\Bridge --demo
```

The last command opens the example and creates the project if missing. Use Ctrl+C in the launching console to stop the server. Python dependencies download on first use. Run only trusted model.py files, as they execute locally. The server listens on loopback. Treat its address as private.

## Studio

Use the four-corner button beside Share to enter full screen. Press Esc to return. The board adjusts to the available space when you resize the window, change display scaling or open a panel.

- Editor opens the assembly. Drag to orbit, scroll to zoom and right-drag to pan. Choose the cube for Home, Fit and saved camera views. Click Top, Front or Right on the cube. Camera bookmarks and comments are local to the open tab.
- Open Parts to inspect sizes, isolate a part and adjust the joint. Hover a row to hide its part. Edit by hand opens the numeric dimensions in mm. Apply dimensions creates a parameter revision. Open the version at the top right to restore a previous set. History does not snapshot Python code. When `model.py` changes on disk, the Reload button in the header highlights so you can re-evaluate the model without restarting the server.
- The shield button in the header shows the design checks for the current version in every view. Select it, or press C in Editor, to see overlaps, gaps, walls, keep-out zones and overall size. Select an issue to highlight its parts and mark a thin wall or keep-out zone on the model. Limits come from `rig.json`, or defaults when there is none.
- Use F to fit, 4 for Home, M to measure two mesh points, E to explode, X for a section, T for display options and P for Parts. Measurements in exploded view include the visual offsets. Select the percentage or drag the slider to change part separation. Section allows axis, position and direction changes. Reset returns the assembly to its initial display.
- Try it opens a 3D workbench. Choose Room, Desk, Close-up or Top. Add --workshop to open Try it directly. A project with a local motion.bin study also offers recorded poses in the model selector. In that mode, Motion opens pose presets, motor readouts and an accessory toggle. The separate Reachy study is supplied outside this plugin. Rotate controls the camera, accessories, lamp and joint. Run sweep plays the MuJoCo trajectory. Pause and resume keep the current position. The tabletop, mat and tools scale with the model and serve as scenery only. They are excluded from exports and physics. Use Editor for measurement. The demo uses assumed properties and one ideal world-Z hinge. It does not simulate cables, contact, stress or real hardware.
- Build it offers three interactive 3D views: **Print bed** (textured PEI plate with selectable printer profiles — Bambu Lab A1/P1S/X1C, A1 mini, Prusa MK4S, Voron 2.4 350 — plus live mesh-sliced layer-by-layer printing simulation, Z-hops, molten filament trail, and material/time estimates), **Assembly** (step-by-step animated seating with insertion guides and lock-in rings), and **Parts** (role-grouped explorer for Print, Buy, and Reference components). Share and Download export STEP (all parts), 3MF plate (packed for the selected printer), per-part STLs, or the full build ZIP. Exports use the last applied parameter revision and the assembled pose. Check bed size, orientation and slicing settings before printing. No printer commands are sent.
- Ask Codex and Change prepare a request with the selected part and revision for you to paste into Codex. Nothing is sent to an external service.

## Verification

The demo passed a browser edit from 11 to 12 mm, page reload, restore to 11 mm and rejection of an excessive clip opening. The exported STEP reopened with four solids. Both STLs were closed and their volumes differed from the corresponding CAD volumes by less than 0.05%. The 3MF reopened with two printable meshes within the bed. The simulated hinge reached both requested limits and returned to zero. These checks apply to the supplied demo only.

## Developer notes

The skill contains the model API, `rig.json` manifest format, and MCP verification loop (`build_cad`, `check_geospec`, `slice_plate`, `capture_views`, `get_rig` via `scripts/mcp_server.py`). The browser source is `assets/source.js`. From the Benchform workspace root, run `npm run build` (or `npm run watch`) to rebuild `assets/studio.js`, `npm run pack` to rebuild `outputs/Benchform-plugin.zip`, `npm run test` for backend/export tests, `npm run test:mcp` for live stdio MCP tests, and `npm run test:ui` for Playwright UI checks. Retain `THREE-LICENSE.txt`. The Python backend declares its dependencies inline and supports `--geospec` and `--port` in addition to `--demo`, `--workshop`, `--export`, and `--no-browser`. No Claude runtime is required.




