---
name: benchform
description: Create or revise parametric mechanical parts, multi-joint assemblies, and code-first tscircuit PCBs in Benchform; run rig.json GeoSpec B-Rep clearance, wall-thickness, keep-out, and swept-joint collision checks; verify PCBs (ERC/DRC/Gerbers/SVG/GLB) via verify_pcb; simulate multi-joint MuJoCo dynamics; preview 3D printer slicing and animated assembly; or export STEP, STL, and 3MF bundles.
---

Resolve paths relative to this `SKILL.md`. Use `uv run --python 3.12 "<skill>/scripts/studio.py" "<project>"` to start the local 3D Studio (add `--port <N>`, `--printer <id>`, `--workshop`, or `--no-browser`). One-shot CLI modes: `--geospec`, `--verify-pcb`, `--export "<out.zip>"`. For a quick demo add `--demo` with a new project directory. On Windows launch background Studio servers with `Start-Process -WindowStyle Hidden`, quoted paths, and redirected output to a unique work log; verify the printed loopback URL and `/scene`, and report the URL and PID. Do not run untrusted `model.py` or `pcb/*.tsx` files.

## Canonical Electromechanical Agent Loop (MCP)

Benchform exposes the 6 stdio MCP tools below (`scripts/mcp_server.py`, wired via `.mcp.json`). On the first start they download about 1 GB of CAD packages. If a tool says they are not ready, call it again until it succeeds; do not report unchecked geometry as checked. Tools 3 to 6 stop after `timeout_sec` seconds (300 unless you set it). The error names the line that was running, and the next call works as usual.
1. `get_rig(project)` — inspect `rig.json`, overlaid `.benchform/pcb-facts.json`, staleness warnings, and resolved `model.py` / `cad/model.py`.
2. `verify_pcb(project, entry, generate_gerbers, generate_glb, timeout_sec)` — compile `pcb/*.tsx` via the isolated Node/`tscircuit` worker, run ERC/DRC, and write `.benchform/pcb-facts.json`, Gerbers, `pcb.svg`, and `pcb.glb`.
3. `build_cad(project, params, run_geospec, export_zip, printer, check_swept, timeout_sec)` — compile CadQuery geometry + multi-joint MuJoCo motion, run exact OCCT B-Rep GeoSpec (including swept-joint collision checks), and optionally export a build ZIP. With `run_geospec=False` nothing is checked: `passed` is `null` and `checksRun` is `false`. Never report that as a pass.
4. `check_geospec(project, params, printer, check_swept, timeout_sec)` — run exact OCCT `BRepExtrema` clearances, interference volumes, wall thickness, PCB keep-out checks, swept-joint collisions, overhangs, and bounds.
5. `slice_plate(project, params, printer, material, layer_height_mm, infill_pct, output_3mf, use_orca, timeout_sec)` — pack printable parts, run external OrcaSlicer CLI sidecar if installed (strict AGPLv3 isolation) or analytical fallback, and return filament/time/overhang/bed-fit telemetry. `slicerBackend` says where the time and filament come from. `orcaslicer-cli` is a real slice. `benchform-analytical` is a rough estimate that can be several times too low, so call it an estimate. `orcaError` says why OrcaSlicer could not slice the plate.
6. `capture_views(project, params, views, width, height, output_dir, include_images, timeout_sec)` — render multi-angle PNG screenshots (`iso`, `front`, `right`, `top`, `section`, `exploded`, `bed`) paired with hard GeoSpec telemetry. With `params` it pictures a variant and leaves the project as it is.

Typical closed-loop workflow for a PCB + enclosure or articulated mechanism:
1. Author `rig.json` (and `pcb/carrier.tsx` if designing electronics). Add `.benchform/` to the project `.gitignore`.
2. Call `verify_pcb(project)` — writes `.benchform/pcb-facts.json` (overlaid automatically into `RIG["pcb"]`).
3. **Non-looping fallback rule:** If `verify_pcb` returns `NODE_NOT_FOUND` or `TSCIRCUIT_NOT_INSTALLED`, **do not retry in a loop**. Surface the exact `fix` command once to the user, and proceed with manual `rig.json` `pcb.boardOutlineMm`, `mountingHolesMm`, and `keepOutsMm` so CAD/GeoSpec work continues unblocked.
4. Author `cad/model.py` (or `model.py`) consuming `RIG["pcb"]` (and optional `pcb_placement(p)` hook when board Z/origin depends on parametric wall/standoff height).
5. Call `build_cad(project, run_geospec=True)`. Fix every overlap, tight clearance, thin wall, keep-out violation, or swept-joint clash until `passed == True`.
6. Call `slice_plate(project, printer=...)` and adjust `print_rotation` or bed-fit if needed.
7. Call `capture_views(project, views=["iso", "front", "section", "bed"])` to visually verify the geometry alongside hard GeoSpec numbers.
8. Export final STEP/3MF/STL bundle (`export_zip`) or launch `studio.py` for human inspection.

## Model API (`model.py` or `cad/model.py`)

Refer to `assets/model.py` for an API example. Use CadQuery in mm, **Z up**, and **front facing `-Y`**.
- Define `title`, `steps`, `params` (`key: (label, default, min, max, step)`), and `build(p)` returning `(id, label, shape, "#rrggbb", role)` tuples where `role` is `"print"`, `"reference"`, or `"buy"`.
- Optional `assembly`: list of `{"title": str, "description": str, "parts": [part_id, ...]}` for **Build it -> Assembly**.
- Optional `pcb_placement(p)`: returns `{"originMm": [x, y, z], "rotationDeg": [rx, ry, rz]}` so `rig.json` PCB facts and keep-outs track parametric standoff/wall dimensions dynamically.
- Optional `print_rotation`: how each printable part lies on the bed, as `{part_id: [rx, ry, rz]}` in degrees about X, then Y, then Z, e.g. `print_rotation = {"top_lid": [180, 0, 0]}`. Keep `build(p)` in assembled positions: the studio's print bed, support checks, slicing, STL and 3MF use the rotation; STEP and clearance checks do not. Results list `suggestedRotationDeg` when another side down needs much less support. Do not add a parameter for this.
- Optional `joints`: list of articulated hinge (`"hinge"`, degrees) or linear slide (`"slide"`, mm) joints (mutually exclusive with legacy single `joint` dict). Only 3 keys are required (`id`, `parts`, `limits`); optional keys are `name`, `parent`, `type`, `pivotMm`, `axis`, `initial`, `damping`, `torque`:

```python
joints = [
    {"id": "shoulder", "parts": ["arm"], "pivotMm": [0, 0, 20], "axis": [0, 0, 1], "limits": [-60, 60]},
    {"id": "wrist", "parent": "shoulder", "type": "slide", "parts": ["tip"], "axis": [1, 0, 0], "limits": [0, 15]},
]
```

GeoSpec also checks the joints in motion (`checkSweptJoints`, default `true`). Each joint moves alone through its whole range, and no part travels more than 0.2 mm between two checks. `pose` in a clash is where the parts first touch, coming from the rest position. Several joints moving together are only checked along the simulated motion and at the ends of their ranges, so a pass does not cover every combination. In motion, overlaps less than about 0.2 mm deep can go unreported. Parts that already overlap as modelled are listed under `interferences` only: check the motion again after fixing them.

**CadQuery watertight geometry rules (important):** Every part is tessellated with `shape.tessellate(0.04, 0.12)` and must satisfy `trimesh.Trimesh(...).is_volume == True`. Avoid OCCT `sphere()` poles and 360° `spline()` revolves; prefer flat-capped `threePointArc` revolves, filleted cylinders/ellipses, boxes, and `loft(ruled=True)`. Avoid unioning coplanar faces at identical heights before filleting.

## Dimensions edited in the studio

The studio saves edited dimensions in `revisions.json` (with `revisions.defaults.json`), and they take precedence over the defaults in `model.py`. Changing a default in `model.py` afterwards overrides the saved value of that dimension. Tool results list the dimensions they used in `params`, and those that differ from `model.py` in `savedEdits`. Tell the user before replacing a value they set in the studio.

## `rig.json` & GeoSpec Rules

When `rig.json` exists, `studio.py` injects `RIG` as a global in `model.py` (with `.benchform/pcb-facts.json` overlaid via `pcb.placement` when present, plus union-merged manual `keepOutsMm`). Specify `pcb.referencePartId` (e.g. `"pcb_board"`) so Studio automatically hides the placeholder CAD PCB block whenever the real 3D `pcb.glb` is toggled on. Custom build plates can be set via `print.bedMm: [x, y, z]`.

Write `pcb.mountingHolesMm` as `[x, y]` pairs in mm from the board centre, for example `[[-22.5, -10.5], [22.5, 10.5]]`. `verify_pcb` writes the same format and its holes replace yours, so a `model.py` that reads pairs works with both. Set the hole diameter in `model.py`. The PCB panel also draws `{"x": 22.5, "y": 10.5, "diameter": 2.7}`, but `RIG` passes holes to `model.py` exactly as written.

`print` (`printer`, `material`, `layerHeightMm`, `infillPct`, or a custom `bedMm`) sets the starting values in **Build it**. The studio shows a warning and uses a default for unsupported values; slicing and exports reject them.

GeoSpec `passed` is `false` when parts overlap, a gap is below `minClearanceMm`, a printable wall is below `minWallMm`, a keep-out is entered, a swept joint pose collides, bounds are exceeded, `.benchform/pcb-facts.json` is corrupt, or any check raises an error (never treat `errors` as a pass). List intentional overlaps or tight fits in `geospec.ignorePairs`. Never start a physical printer from this workflow.

## Try it

Use `--workshop` to open the interactive scene. Distinguish hand-set joint poses, torque-limited MuJoCo drives without part contact, single-envelope free-body drops against the desktop and local `motion.bin` playback. These modes never command hardware. See Getting-started.md for controls and assumptions.


For Revision J projects with reachy.json and motion.bin, Live uses a separate closed-chain solver with FCL contact and assumed tension-only cable springs. Launch with --workshop. Replay uses recorded samples. Distinguish simulated angles and estimated cable loads from physical measurements. See the project Workshop.md.
