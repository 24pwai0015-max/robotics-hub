# LED current limiting and resistor networks

Session: December 30, 2026. Status: studied; calculations only.

An LED is a diode. It emits light with forward current, and its current increases sharply with forward voltage. Its anode is positive relative to its cathode in forward operation; package markings and datasheet are more reliable than lead length if leads were trimmed. Reverse bias normally prevents light and excessive reverse voltage can damage it. An ordinary fixed resistor has no polarity.

A series resistor limits current. Without appropriate current limiting the LED, supply or wiring may be damaged. Lower resistance generally increases current and brightness within safe ratings; higher resistance generally decreases both. More current is not always safe or proportionally brighter.

Assume a 2.4 V source and a red LED forward voltage of 2.0 V. The resistor drop is 0.4 V. Use:

```text
I = (V_supply - V_forward) / R
R_series = R1 + R2
1/R_parallel = 1/R1 + 1/R2
```

| Configuration | Equivalent resistance | Theoretical current |
| --- | ---: | ---: |
| One 220 Ω resistor | 220 Ω | 1.82 mA |
| One 100 Ω resistor | 100 Ω | 4.00 mA |
| Two 220 Ω resistors in series | 440 Ω | 0.91 mA |
| Two 220 Ω resistors in parallel (network in series with LED) | 110 Ω | 3.64 mA |

The parallel network has two current paths across the same two nodes; equivalent resistance is lower than either branch. The LED still requires the entire network in series with it.

All numerical values are illustrative. The actual supply voltage, LED forward voltage (which varies with current, device and temperature), tolerances and internal cell resistance affect real current. No LED current was measured. Alternate resistor configurations were not physically verified. Do not remove the current-limiting resistor as an experiment.

Student correctly explained current limiting, polarity of the ordinary resistor, current vs resistance, general brightness behavior and series resistance; parallel resistance required guided explanation.

[Physical LED record](../../../hardware/led_circuit/README.md)

## Visual model

![Animated current-path diagram using the theoretical 220 Ω series resistor.](../../../docs/animations/led_current_path.svg)

The animated dashes indicate conventional current direction rather than particle speed. This diagram is a calculation model, not verified physical wiring.
