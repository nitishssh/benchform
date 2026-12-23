export default () => (
  <board width="52mm" height="28mm" thickness={1.6}>
    {/* Four M2.5 mounting holes matching outputs/ESP32-Enclosure/rig.json */}
    <hole pcbX={-22.5} pcbY={-10.5} diameter="2.7mm" />
    <hole pcbX={22.5} pcbY={-10.5} diameter="2.7mm" />
    <hole pcbX={-22.5} pcbY={10.5} diameter="2.7mm" />
    <hole pcbX={22.5} pcbY={10.5} diameter="2.7mm" />

    {/* Local parametric ESP32-S3 carrier, USB-C interface, decoupling cap & status LED (100% offline) */}
    <chip
      name="U1"
      footprint="soic8"
      pcbX={0}
      pcbY={3.5}
      pinLabels={{
        pin1: "VCC",
        pin2: "GND",
        pin3: "GPIO18",
        pin4: "DP",
        pin5: "DN",
        pin6: "EN",
        pin7: "TX",
        pin8: "RX",
      }}
    />
    <chip
      name="J1"
      footprint="soic8"
      pcbX={0}
      pcbY={-8.0}
      pinLabels={{
        pin1: "VBUS",
        pin2: "GND",
        pin3: "DP",
        pin4: "DN",
        pin5: "CC1",
        pin6: "CC2",
        pin7: "SBU1",
        pin8: "SHIELD",
      }}
    />
    <resistor name="R1" resistance="1k" footprint="0603" pcbX={9} pcbY={3.5} />
    <capacitor name="C1" capacitance="100nF" footprint="0603" pcbX={-6.5} pcbY={3.5} maxDecouplingTraceLength={20} />
    <led name="D1" footprint="0603" pcbX={14} pcbY={3.5} />

    <trace from=".J1 > .VBUS" to=".U1 > .VCC" />
    <trace from=".J1 > .GND" to=".U1 > .GND" />
    <trace from=".U1 > .VCC" to=".C1 > .pin1" maxLength="20mm" />
    <trace from=".U1 > .GND" to=".C1 > .pin2" maxLength="20mm" />
    <trace from=".U1 > .GPIO18" to=".R1 > .pin1" />
    <trace from=".R1 > .pin2" to=".D1 > .anode" />
    <trace from=".D1 > .cathode" to=".U1 > .GND" />
  </board>
)
