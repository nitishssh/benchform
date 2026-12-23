# Claude 3D Builds • How a design becomes a print

23 December 2026 | Behavioral and file-format analysis of the existing Reachy wire holders v3 artifact

## Evidence and boundaries

I inspected the running artifact in Claude Desktop, its existing project files, the creation and revision records for this project, and the third-party notices returned with this artifact type. I did not edit or republish the artifact. No Anthropic runtime or project assets are included in the independent plugin. This is a reconstruction of observable interfaces, not a reconstruction of private server code. File paths below are relative to the artifact.

## What happens on an edit

1. The recorded authoring client created a typed artifact and retrieved a JavaScript CLI, kernel module, Partdown reference and packaged engine resources. The existing workspace separates the publisher's artifact-type directory from the user's project directory.
2. Seven project/*.part.txt files describe solid parts using Partdown 2. The right tie bar defines typed, bounded lengths. The left tie bar references those definitions. A post size change therefore affects both bars. Sketches define repeated circles and rectangles, followed by extrusion, subtraction and a swept cable groove. Parts can declare alternative processes, materials and named attachment frames.
3. project/main.asm.txt references those files. A fixed base supports two fixed bars. A revolute joint carries the moving body from −45° to +45°. A bracket and post follow that body and the board attaches to a bracket frame. The editor exposes one adjustable joint, matching this hierarchy.
4. design.json stores design metadata including metric units and Z up. change.json records a change title and reason. design.mesh.txt and preview.mesh.txt coexist with the editable source. The design cache has a gzip-labelled data URI. Its payload encoding was not established. Treating the mesh as a derived preview is an inference.
5. The trace contains three patch publications with base versions. One updates just the two tie-bar files. The editor shows v3 and version history. The base version plausibly supports concurrency control. Conflict behavior was not tested.

## Evidence from three views

| View | Observed | Implication for a local implementation |
|---|---|---|
| Editor | Two hidden parts, seven listed components, floor and posts as separate extrusions, 141 g if solid, 120 × 136.5 × 160.5 mm | Separate visibility, manufacturing role and parametric source. A solid mass estimate cannot predict sliced filament use. |
| Try it | Separate scene with turn, rotate, restart and mute controls. Invoking Turn left dismissed the cue. | Store motion separately from fabrication geometry. The cue alone does not prove a measured angle. |
| Build it | One purchase item, four printable parts, other parts and optional assembly instructions. Filament menu offers 3MF, STL, per-piece STL and STEP. | Filter by manufacturing role even if parts are hidden. Keep the assembly transform separate from bed placement. |

The four printable parts were both bars, the servo board bracket and the left USB post. The bracket and USB post were hidden in the editor. The saved printer profile identifies a Bambu Lab A1 with a 256 mm cube. The 3MF request reached a 116.1 kB download prompt.

## Engine evidence

The kernel and stress solver notices name ShapeKit and include the Rust standard library compiled into WebAssembly. They do not identify a full underlying CAD algorithm or prove a particular finite-element formulation. The physics notice names MuJoCo 4.1.0. The stored try_it.tab.txt defines a seven-second scene with four cable paths, friction, camera framing, a torque cap, drives toward +45°, −45° and zero, and a final angular expectation. This is stronger evidence for a physics scene than a video preview. I did not verify solver accuracy or cable contact forces.

## Reproduction checks

Change post diameter from 11 to 12 mm in a separate model. With 0.2 mm diametral play and 2.6 mm walls, expect both bore diameters to become 12.2 mm and both outer diameters to become 17.4 mm. Preserve the 58.2 mm centre spacing. Reject a negative wall. Verify that visibility does not change the manufacturing list, that pose changes leave the exported parts unchanged, and that restoring a revision recovers the original dimensions. These are computational tests. The source explicitly leaves post size and fit unmeasured.

## Public references

[Anthropic launch article](https://claude.com/resources/articles/claude-3d-builds) describes the workflow. [Claude Help Center](https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds) documents imports, exports, revision controls and simulation limits. Component names and project details above come from the local evidence.
