# Beoplay A1 (Gen 1) replacement lower shell

An unofficial, home-made replacement for a broken lower shell. Not made or approved by Bang & Olufsen.

> **PLA prints are for checking the fit only.** PLA softens at about 55 to 60 °C and burns. Never use a PLA shell with the real battery, a charger or power, and never carry the speaker by its strap. Use the dummy battery instead.
>
> **The design is not ready for a real battery.** Have someone qualified check it before any version is used with one.

## What is here

- `3d-builds/shell/`: the current design, made with Claude 3D Builds. `main.asm.txt` is the whole assembly and `shell.part.txt` is the shell and `outer_cup.part.txt` is the soft TPU skin with the buttons.
- `3d-builds/dummy-battery/`: a plastic block the size of the battery (68 x 38 x 18.8 mm) for fit checks.
- `3d-builds/leak-test-lid/`: a lid for finding air leaks in the empty shell, and the leak estimate (`leak.py`).
- `cad/` and `rig.json`: the first draft, kept for history. Don't print it.

## Checked so far (on the computer only, no physical tests)

- The whole design builds and no parts overlap.
- The saved strap load results are in the `strap_*.stress.txt` files. They are estimates for PLA, and a poor print could still break.

## Still open

- The battery is only about 0.6 mm from the board and 1 mm from a screw head, but positions may be 1 to 2 mm out.
- The battery wires may be pinched: the channel is about 4 mm wide and the real sleeve looks 8 to 10 mm.
- An earlier PLA shape failed a 75 cm drop estimate, and the new shape has not been tested.
- The battery's lean and its foam support are not confirmed.
- The shell's wall check is set to 0.8 mm, and the outer cup is TPU about 0.8 mm thick. That is thinner than a V-0 rating at 1.5 mm covers.
- The shell carries no printed warning, so label every PLA print "PLA TEST, NO BATTERY".
- A version for the real battery needs a plastic rated UL 94 V-0 at the wall thickness used, such as natural ULTEM 9085 (listed at 1.5 mm).
- The gas vent must never be sealed.
