---
name: benchform
description: Create or revise parametric mechanical parts, multi-joint assemblies, and code-first tscircuit PCBs in Benchform; run rig.json GeoSpec B-Rep clearance, wall-thickness, keep-out, and swept-joint collision checks; verify PCBs (ERC/DRC/Gerbers/SVG/GLB) via verify_pcb; simulate multi-joint MuJoCo dynamics; preview 3D printer slicing and animated assembly; check strength under load; run long unattended design studies in the background lab; or export STEP, STL, and 3MF bundles.
---

Resolve paths relative to this `SKILL.md`. Use `uv run --python 3.12 "<skill>/scripts/studio.py" "<project>"` to start the local 3D Studio (add `--port <N>`, `--printer <id>`, `--workshop`, or `--no-browser`). One-shot CLI modes: `--geospec`, `--verify-pcb`, `--export "<out.zip>"`. For a quick demo add `--demo` with a new project directory. On Windows launch background Studio servers with `Start-Process -WindowStyle Hidden`, quoted paths, and redirected output to a unique work log; verify the printed loopback URL and `/scene`, and report the URL and PID. Do not run untrusted `model.py` or `pcb/*.tsx` files.

## Canonical Electromechanical Agent Loop (MCP)

Benchform exposes the 10 stdio MCP tools below (`scripts/mcp_server.py`, wired via `.mcp.json`). On the first start they download about 1 GB of CAD packages. If a tool says they are not ready, call it again until it succeeds; do not report unchecked geometry as checked. Tools 3 to 7 stop after `timeout_sec` seconds (300 unless you set it). The error names the line that was running, and the next call works as usual.
1. `get_rig(project)` — inspect `rig.json`, overlaid `.benchform/pcb-facts.json`, staleness warnings, and resolved `model.py` / `cad/model.py`.
2. `verify_pcb(project, entry, generate_gerbers, generate_glb, timeout_sec)` — compile `pcb/*.tsx` via the isolated Node/`tscircuit` worker, run ERC/DRC, and write `.benchform/pcb-facts.json`, Gerbers, `pcb.svg`, and `pcb.glb`.
3. `build_cad(project, params, run_geospec, export_zip, printer, check_swept, timeout_sec)` — compile CadQuery geometry + multi-joint MuJoCo motion, run exact OCCT B-Rep GeoSpec (including swept-joint collision checks), and optionally export a build ZIP. With `run_geospec=False` nothing is checked: `passed` is `null` and `checksRun` is `false`. Never report that as a pass.
4. `check_geospec(project, params, printer, check_swept, timeout_sec)` — run exact OCCT `BRepExtrema` clearances, interference volumes, wall thickness, PCB keep-out checks, swept-joint collisions, overhangs, and bounds.
5. `slice_plate(project, params, printer, material, layer_height_mm, infill_pct, output_3mf, use_orca, timeout_sec)` — pack printable parts, run external OrcaSlicer CLI sidecar if installed (strict AGPLv3 isolation) or analytical fallback, and return filament/time/overhang/bed-fit telemetry. `slicerBackend` says where the time and filament come from. `orcaslicer-cli` is a real slice. `benchform-analytical` is a rough estimate that can be several times too low, so call it an estimate. `orcaError` says why OrcaSlicer could not slice the plate.
6. `capture_views(project, params, views, width, height, output_dir, include_images, timeout_sec)` — render multi-angle PNG screenshots (`iso`, `front`, `right`, `top`, `section`, `exploded`, `bed`) paired with hard GeoSpec telemetry. With `params` it pictures a variant and leaves the project as it is.
7. `check_strength(project, params, timeout_sec)` — work out how far printed parts bend and how close they are to breaking under the `loads` in `rig.json`. The first use downloads about 60 to 95 MB more.
8. `start_study(project, reason, prediction, variants, sweep, search, model, timeout_sec)` — queue designs for the background lab and return at once. Give exactly one of `variants`, `sweep` or `search`.
9. `get_study(project, study, design, wait_sec)` — read how the lab is doing. This is all a new chat needs to go on.
10. `stop_study(project, study)` — end one study or all of them, including a stuck design. Finished results stay.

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

## Loads

The other checks do not notice a part that is too weak. `check_geospec` lists loads it did not check in `loadsNotChecked`. Say in `rig.json` what each part must carry:

```json
"loads": [{"name": "lid_push", "part": "top_lid", "newtons": 30, "hold": "bottom_shell",
           "push": {"side": "+Z", "at": [0, -8], "radius": 7}, "maxBendMm": 0.06, "minSafety": 2}]
```

- `hold` is the part it rests on, or an area. `push` is an area: a `side` (`+Z`, `-X`, …), optionally with a disc (`at` in mm on that side, and `radius`), or a `box` `[[x, y, z], [x, y, z]]`. The push goes into the side unless `direction` says otherwise.
- `minSafety` (default 2) is how many times the load it takes to break the part. `breaks` says whether that happens in the plastic or between two layers, which depends on `print_rotation`.
- Use it to compare designs, not to certify one. It assumes solid plastic, small bending and a slow push. It leaves out infill, impact, heat, creep and screws. Differences below 2% in bending or 5% in safety are noise. Say so when you report a result.

## The lab: improve a design for hours

Use the lab when the user wants a design improved, or experiments to run while they are away. It is a separate process. It goes on when the chat ends. After a crash or restart it continues where the log ends, as soon as the studio or an agent with Benchform starts again.

1. Call `get_study(project)` first. If there is work already, go on from there, and read `notes.md`.
2. Put what a good design must withstand in `rig.json`, above all `loads`. A search uses every weakness that no check covers.
3. Draft `goal.json` and show it to the user:

```json
{
  "title": "Lighter enclosure",
  "improve": {"measure": "filamentG", "want": "lower", "target": 14.5},
  "limits": {"printMinutes": {"max": 60}},
  "change": {"wall": [1.6, 3.2], "clearance": [0.4, 1.5]},
  "newShapes": false,
  "budget": {"designs": 300, "hours": 12}
}
```

   Measures: `filamentG`, `printMinutes`, `volumeCm3`, `widthMm`, `depthMm`, `heightMm`, `overhangPct`, `gapMm`, `wallMm`, and `<load>.bendMm` and `<load>.safety` for each load. `target` is optional. Leave out of `change` every size whose purpose no check covers, such as the opening for a plug: a search will shrink it if that saves plastic.
4. Queue the first study with `start_study`, open the studio and ask the user to approve the goal under **Lab**. **Never approve a goal, write the approval file or choose the winner yourself.** Any change to `goal.json`, `rig.json` or the model needs a new approval.
5. Give each study a real reason and a prediction with numbers. Then compare the two. Try your own ideas from engineering sense first as `variants`, and use `search` to fine-tune. Sizes you leave out stay as in the best design so far.
6. For a new shape (`newShapes: true`), copy the model to a file of its own such as `ideas/ribbed_lid.py`, keep all parts and their roles, and pass it as `model`. Use a new file for each version. The checks cannot see a missing feature such as a cable hole, so compare pictures and tell the user what is different.
7. Do not poll. End your turn, or use `wait_sec`. After each study, write what you learned and what to try next in `notes.md`. If your app can schedule a message, let it call `get_study` each morning and pass on the first lines as the report.
8. A study ends when its designs are measured, the goal is met, the budget is spent, or a search finds no real gain in 50 designs. The best design is then measured again in a new process. Only the user puts it to use, with **Use design** in the studio.

Only Benchform writes `experiments.jsonl`: one line per design, never changed. `goal.json`, `experiments.jsonl` and `notes.md` belong to the project. `.benchform/lab/` can be deleted while the lab is not running. Without OrcaSlicer, filament and time are rough estimates: say so.

## Try it

Use `--workshop` to open the interactive scene. Distinguish hand-set joint poses, torque-limited MuJoCo drives without part contact, single-envelope free-body drops against the desktop and local `motion.bin` playback. These modes never command hardware. See Getting-started.md for controls and assumptions.


For Revision J projects with reachy.json and motion.bin, Live uses a separate closed-chain solver with FCL contact and assumed tension-only cable springs. Launch with --workshop. Replay uses recorded samples. Distinguish simulated angles and estimated cable loads from physical measurements. See the project Workshop.md.
