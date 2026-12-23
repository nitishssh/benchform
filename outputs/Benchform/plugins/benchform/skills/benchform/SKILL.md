---
name: benchform
description: Create or revise parametric mechanical parts and assemblies in Benchform, open a local 3D editor with live reload, simulate a yaw hinge, preview 3D printer bed slicing and animated step-by-step assembly, or generate STEP, STL and 3MF manufacturing bundles.
---

Resolve paths relative to this SKILL.md. Use `uv run --python 3.12 "<skill>/scripts/studio.py" "<project>"` to start the local editor and open the browser (add `--port <N>` to pin a loopback port, or `--no-browser` for headless runs). For an explicit demonstration add `--demo` with a new project directory. On Windows launch the interactive server with `Start-Process -WindowStyle Hidden`, quoted paths and redirected output to a unique work log. Verify the printed loopback URL and `/scene` relative to it. Report the URL and server PID. Stop only servers you started when asked. For a one-shot build use `--export "<new-file.zip>"` instead. First run may download Python packages. Do not run unreviewed model scripts.

For a custom request, write a project-specific `model.py` in the user's project directory. Refer to `assets/model.py` as an API example. Use CadQuery in mm, **Z up**, and **front facing `-Y`** (the default isometric and Front camera views look from `-Y` toward `+Y`). Keep editable dimensions in `params` as `key: (label, default, minimum, maximum, step)`. Define `title`, `steps`, and `build(p)` returning tuples of unique lowercase key, label, CadQuery shape, `#rrggbb` hex color, and role `print`, `reference`, or `buy`. Optionally define `assembly` as a list of `{"title": str, "description": str, "parts": [part_id, ...]}` dictionaries to drive the animated step-by-step assembly sequence in **Build it → Assembly**. Use actual user geometry where supplied, including `cq.importers.importStep`. Preserve named parts and reject impossible dimensions.

**CadQuery watertight geometry rules (important):** `studio.py` validates every part with `shape.tessellate(0.04, 0.12)` and requires `trimesh.Trimesh(...).is_volume == True`. Avoid OCCT `sphere()` poles and 360° `spline()` revolves, which can emit degenerate pole or seam edges that fail `is_watertight`. Instead prefer flat-capped `threePointArc` revolves, filleted cylinders (for domes/eyes/pills), filleted ellipses, boxes, and `loft(ruled=True)` on closed polygons. Avoid unioning coplanar faces at identical heights before filleting.

The export centers axis-aligned printable parts in rows with 5 mm bed margins and 6 mm gaps. Default bed size is 256 × 256 × 256 mm (`bambu_a1`); **Build it** also supports `bambu_a1_mini` (180 mm), `prusa_mk4` (250 × 210 × 220 mm), and `voron_350` (350 mm) via `?printer=<id>` on `plate.3mf`, `parts.zip`, and `download.zip`. Orient print parts Z up. STEP contains all components. Printable meshes exclude `reference` and `buy` components. The 3MF has geometry only.

Optionally define `joint` as in the example. The supported live physics simulation is a world-Z hinge at the origin with symmetric angular limits in degrees, inertia in kg·m², viscous damping in N·m·s/rad, and torque cap in N·m. This does not model contacts, loads on clips, or cable forces. Label assumptions. Do not claim physical fit.

When revising, inspect `model.py` and `revisions.json` first. The last parameter entry overrides defaults. The UI appends a snapshot on Apply and on restoring an older set. After editing `model.py`, use the header **Reload** button (or `POST /reload`) to re-evaluate live without restarting the server; syntax or geometry errors roll back atomically to the last valid state, and parameter schema changes automatically back up `revisions.json` to `revisions.bak.json` and reset to new defaults. Verify the bundle by reimport and report untested dimensions. Never start a printer from this workflow.

For workshop requests add `--workshop` to launch **Try it**, or append `#workshop` to the local URL. Projects with a compatible `motion.bin` include a separate pose replay (smoothly interpolated at display refresh rate). Keep replay data local to its project, distinguish recorded CAD transforms from live physics, and never use them as servo commands.

## MCP Verification Loop & `rig.json` (v0.7.0)

Benchform bundles a local stdio MCP server (`scripts/mcp_server.py`, wired via `.mcp.json`) for autonomous closed-loop hardware design:
- `get_rig(project)` — reads `rig.json` (PCB outline, mounting holes, keep-out zones, printer & GeoSpec rules) and resolves `model.py` or `cad/model.py`.
- `build_cad(project, params, run_geospec, export_zip, printer)` — compiles CadQuery geometry, runs exact B-Rep GeoSpec interference/clearance/keep-out checks, and optionally exports a build ZIP.
- `check_geospec(project, params, printer)` — runs exact OCCT `BRepExtrema` pairwise clearances, interference volumes, PCB keep-out checks, overhang %, and bounds checks (also available via `studio.py <project> --geospec` and `GET /geospec`).
- `slice_plate(project, printer, material, layer_height_mm, infill_pct, output_3mf)` — packs the build plate, invokes an external OrcaSlicer CLI sidecar if installed (strict AGPLv3 isolation) or Benchform's deterministic analytical slicer, and returns print time, filament weight/length, layers, and overhang warnings.
- `capture_views(project, views, width, height)` — renders multi-angle PNG screenshots (`iso`, `front`, `right`, `top`, `section`, `exploded`, `bed`) paired with hard GeoSpec telemetry to prevent visual misreads.

When a project contains `rig.json`, `studio.py` injects `RIG` as a global in `model.py` (or `cad/model.py`) so enclosures can reference `RIG["pcb"]["boardOutlineMm"]`, `mountingHolesMm`, and `keepOutsMm` directly.
