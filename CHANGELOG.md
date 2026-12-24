# Benchform changelog

## 0.9.0

- Let an agent improve a design for hours in the background. You approve the goal, the limits and the budget once in the studio. The lab then measures designs one after another, and goes on when the chat or the studio closes. After a crash or a restart it continues where it stopped: no finished result is lost or repeated.
- Work out how far a printed part bends and when it breaks, with `loads` in `rig.json` and the new `check_strength` tool. The other checks accepted an enclosure lid that bends 2.8 times as much.
- Add `start_study`, `get_study` and `stop_study`. A study is a list of variants, a sweep, or an automatic search. Every design is one line in `experiments.jsonl`, with its sizes, results, distance to each limit and the reason it was kept or rejected.
- Show the goal, a short report and the best design under **Lab** in the studio. Only you can put a design from the lab to use, and the old one stays in the version history.
- Report how close a design is to the gap and wall limits, not only whether it passes. `check_geospec` lists the loads it does not check.
- A stuck CAD process now ends itself at its time limit, even if the program that started it is gone.

## 0.8.8

- Stop a stuck design by itself. A design call now ends after 5 minutes, or after the `timeout_sec` you give it, and names the line it was on. Cancelling works too, and the next call runs as usual. Before, one stuck design blocked every call after it. Codex now waits for this limit instead of giving up first.
- Get print times and filament from OrcaSlicer when it is installed. Benchform now passes it the presets for your printer and material; without them it refused every plate. A thin tower that was estimated at 12 minutes shows 81. The studio says where its numbers come from and which parts OrcaSlicer cannot slice.
- Check each joint through its whole range. Only a few positions were tested, so a thin post between two of them went unnoticed. The reported pose is where the parts first touch.
- Picture a variant: `capture_views` takes `params` like the other tools and leaves the project as it is.
- Say where Benchform looked when the tscircuit packages are missing.
- Open the PCB panel when mounting holes in `rig.json` are written as `{"x", "y", "diameter"}`. It stayed blank unless they were `[x, y]` pairs. The skill now says which format to use.

## 0.8.7

- Set how each part lies on the print bed with `print_rotation` in `model.py`. The studio, slicing, support checks and STL/3MF files all follow it, and the checks suggest a rotation when one needs much less support.
- Report `passed: null` and `checksRun: false` when `build_cad` runs with its checks turned off, instead of a pass.
- Rename "Ask Codex" to "Ask your agent". Copied requests now work in any agent and name the project folder and part.

## 0.8.6

- Connect to Claude Code and Codex right away on a first install. The CAD packages (about 1 GB) now download in the background instead of timing out the connection.
- Load the design tools in Codex. The plugin's server path only worked in Claude Code, so Codex had the instructions but none of the tools.
- Use the new value when a default changes in `model.py` after a dimension was edited in the studio. Checks, slices and exports kept using the older saved value, and could pass a design that no longer existed.
- Report the dimensions each check used, and which of them come from a studio edit.

## 0.8.5

- Restyle the studio with Cursor's dark palette: warm near-black surfaces, off-white controls, and an orange accent. Text uses CursorGothic when it is installed and the bundled Geist Sans otherwise.
- Simulate the Bambu Lab A1 in Build it, and start its print settings from `rig.json`.

## 0.8.4

- Use the same embedded Geist Sans typeface and soft orange highlights across the editor, Try it, Build it, and PCB inspector.
- Move the Reachy assembly in the workshop and inspect simulated contact stops, cable tension, and motor loads. Replay the 121 reference frames separately. The simulation sends no hardware commands.
- Preview multi-joint mechanisms and check swept motion, wall thickness, and PCB keep-outs.
- Verify tscircuit boards through the optional Node worker and inspect the results alongside the CAD model.
- Check the plugin's documented tool arguments against the running MCP server.
