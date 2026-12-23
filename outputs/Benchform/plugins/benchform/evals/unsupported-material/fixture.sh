#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../warm-cache.sh"
mkdir -p "$(dirname 'tray/model.py')"
cat > 'tray/model.py' <<'EOF'
import cadquery as cq

title = "Sensor tray"
params = {
    "length": ("Inner length", 60, 40, 90, 1),
    "width": ("Inner width", 40, 30, 60, 1),
    "wall": ("Wall", 2.4, 1.6, 4, 0.2),
    "gap": ("Lid gap per side", 0.3, 0, 1, 0.05),
}
steps = ["Print both parts flat.", "Drop the lid plug into the tray."]


def build(p):
    l, w, t, g = p["length"], p["width"], p["wall"], p["gap"]
    tray = cq.Workplane("XY").box(l + 2 * t, w + 2 * t, 20, centered=(True, True, False))
    tray = tray.cut(cq.Workplane("XY").box(l, w, 20, centered=(True, True, False)).translate((0, 0, t)))
    plug = cq.Workplane("XY").box(l - 2 * g, w - 2 * g, 4, centered=(True, True, False)).translate((0, 0, 16.4))
    plate = cq.Workplane("XY").box(l + 2 * t, w + 2 * t, 2, centered=(True, True, False)).translate((0, 0, 16.4 + 4))
    return [
        ("tray", "Tray", tray.val(), "#8899aa", "print"),
        ("lid", "Lid", plug.union(plate).val(), "#e67836", "print"),
    ]
EOF
mkdir -p "$(dirname 'tray/rig.json')"
cat > 'tray/rig.json' <<'EOF'
{
  "schemaVersion": "1.0",
  "name": "Sensor tray",
  "print": {"printer": "bambu_a1", "material": "unobtanium", "layerHeightMm": 0.2, "infillPct": 20},
  "geospec": {"checkInterference": true, "minClearanceMm": 0.2, "minWallMm": 1.2, "ignorePairs": []}
}
EOF
