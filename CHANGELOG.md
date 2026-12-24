# Benchform changelog

## Unreleased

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
