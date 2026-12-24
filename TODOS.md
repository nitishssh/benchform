# Benchform TODOS

## P2 — Pure-Python KiCad `.kicad_pcb` / STEP Board Importer & Dev-Board Presets (v0.9.0)
- **What:** Add a pure-Python ECAD adapter that parses KiCad `.kicad_pcb` S-expressions and STEP board assemblies (plus 5-10 preset profiles: ESP32-S3-DevKitC, Seeed Xiao, Adafruit Feather, RPi Zero 2W) into the shared `.benchform/pcb-facts.json` contract.
- **Why:** Most hardware builders design enclosures around KiCad boards or off-the-shelf dev boards rather than writing `tscircuit` TSX. Reusing `.benchform/pcb-facts.json` unlocks 90% of hardware workflows with zero Node dependencies.
- **Pros:** 100% Python/`uv`-only; reuses v0.8.0's `load_rig()`, GeoSpec keep-out checks, and Studio PCB preview unchanged.
- **Cons:** Requires maintaining an S-expression parser for KiCad v7/v8/v9 board outlines, mounting holes, and courtyard heights.
- **Context:** Surfaced during `/autoplan` Phase 1 CEO review (`master` @ `743016d`). Unblocked immediately once v0.8.0 locks the `.benchform/pcb-facts.json` schema.
- **Effort:** M (human: ~4 days / CC: ~1 hour)
- **Depends on / blocked by:** v0.8.0 task `T1` (`.benchform/pcb-facts.json` schema).

## P2 — Persistent Chromium Browser Pool for `capture_views`
- **What:** Reuse a warm Playwright Chromium instance across `capture_views` MCP calls (with idle TTL shutdown and `atexit` cleanup) instead of cold-launching Chrome/Edge on every call.
- **Why:** Cold-launching Chromium dominates multi-turn agent verification wall-clock time (~3-5s per `capture_views` call vs <1s warm).
- **Pros:** 3-5x faster visual verification loop for multimodal agents.
- **Cons:** Must handle browser crash recovery and Windows orphan-process cleanup cleanly.
- **Context:** Identified in `/autoplan` Phase 1 CEO review (`mcp_server.py:170-296`).
- **Effort:** M (human: ~2 days / CC: ~30 min)
- **Depends on / blocked by:** v0.8.0 task `T3` (LRU session cache in `mcp_server.py`).

## P3 — Eliminate first-load CPU wood-texture hitch in Try it
- **What:** Downscale or tile the procedural wood texture in `workshop()` (`assets/source.js` -> `assets/src/workshop.js`) from 2048x1024 (2,097,152 CPU pixels) to 512x256 with `RepeatWrapping` (or lazy off-main-thread generation).
- **Why:** First entry into **Try it** runs a synchronous 2.1M-pixel loop on the UI thread, causing a ~400-800 ms frame freeze on laptops.
- **Pros:** Removes first-open stutter in `Try it` with negligible visual difference on the workbench planks.
- **Cons:** Modifies procedural grain parameters in `workshop.js`; requires a visual spot-check of `Workshop.png` and `Desk-top.png`.
- **Context:** Triggered lazily inside `workshop()` when `mode === 1` is first opened. Captured during `/plan-eng-review` (`master` @ `b8ce83b`).
- **Depends on / blocked by:** Best landed after v0.8.0 task `T5a` extracts `assets/src/workshop.js`.

## P3 — Author formal `DESIGN.md` via `/design-consultation`
- **What:** Capture Benchform Studio's dark-industrial visual grammar (`index.html` color palette, semantic pills, typography scale, 3D overlay palette, responsive breakpoints) into a formal `DESIGN.md` source of truth.
- **Why:** Currently `index.html` CSS custom properties act as an implicit design system, making future UI contributions prone to drift.
- **Pros:** Gives future `/plan-design-review` and `/design-review` passes an explicit design contract to check against.
- **Cons:** Small documentation maintenance overhead whenever Studio CSS tokens evolve.
- **Context:** Flagged in `/autoplan` Phase 2 Design Review (`master` @ `743016d`).
- **Effort:** S (human: ~2 hours / CC: ~10 min)
- **Depends on / blocked by:** None.

## P3 — QA leftovers from 2026-12-24 (all low severity)
- **MCP server exits on malformed messages** (functional): send `tools/call` with `params` as a list or string, or `name` as a list. Expected JSON-RPC error -32602.
- **CLI errors show Python tracebacks** (UX): run `studio.py` on a folder without `model.py`. The exit code is right.
- **Raw conversion messages** (content): `/slice?infill=abc`, rig.json `"minWallMm": "thick"`, and a joint with equal limits.
- **Imperial units leave volumes in cm³** (content): Display → Imperial, then open Parts.
- **Joint combinations beyond the first four** (functional): `_sample_swept_poses` in `geospec.py` tries extreme combinations for four joints only; later joints are swept one at a time.
