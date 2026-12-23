#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../warm-cache.sh"
mkdir -p "$(dirname 'carrier/pcb/carrier.tsx')"
cat > 'carrier/pcb/carrier.tsx' <<'EOF'
export default () => (
  <board width="40mm" height="20mm">
    <hole name="H1" diameter="2.7mm" pcbX={-17} pcbY={-7} />
    <hole name="H2" diameter="2.7mm" pcbX={17} pcbY={7} />
    <resistor name="R1" resistance="1k" footprint="0402" />
  </board>
)
EOF
mkdir -p "$(dirname 'carrier/rig.json')"
cat > 'carrier/rig.json' <<'EOF'
{"schemaVersion": "1.0", "name": "Carrier", "pcb": {"entry": "pcb/carrier.tsx"}}
EOF
