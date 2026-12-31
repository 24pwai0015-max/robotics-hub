# Hardware inventory

Original inspection recorded December 25, 2026. Updated December 30, 2026. Seven owner-supplied component photographs were used in the initial inventory; originals remain outside the repository.

| Component | Quantity | Evidence and limitations |
| --- | ---: | --- |
| ESP32 development board | 1 | ESP-32 shield, 30 pins, USB-C-style port; exact board revision unknown |
| Dual motor driver | 1 | Red board with IN1–IN4, unpopulated connection holes; MX1508-style candidate, chip/ratings unconfirmed |
| Brushed DC motor candidate | 1 | Two terminals and exposed shaft; exact part number, voltage rating and stall current unknown |
| AA NiCd rechargeable cells | 3 | Yellow, nominal 1.2 V; two visibly 700 mAh, third label needs confirmation |
| Other heavy-duty cells | 2 | Gold/green; verify chemistry and rating; keep separate |
| Two-slot battery holder | 1 | Red and black leads; internal wiring not verified |
| 9 V battery with snap | 1 | 6F22-style; replacement for meter pending; confirm fresh battery |
| Digital multimeter with leads | 1 | DT830D-style, low-battery warning during session |
| Breadboards | 2 | Different sizes; rail continuity and existing connections unverified |
| Jumper wires | Assorted | Inspect before use |
| Red LED | 1 reported | Illuminated per student, ratings unknown |
| Nominal 220 Ω resistor | 1 reported | Displayed ~218 Ω; not reliable until meter battery replaced |

## Measurement status

| Item | Displayed value | Status |
| --- | ---: | --- |
| Cell A | 1.78 V | Provisional |
| Cell B | 1.67 V | Provisional |
| Cell C | 1.78 V | Provisional |
| Resistor | ~218 Ω | Provisional |

The cell readings are unusually high for nominal 1.2 V NiCd. Replace the meter battery and repeat. Open-circuit voltage does not establish current capability under load. Do not energize the motor or driver until exact specifications, power source and safe connections are verified. No powered motor test reported.

[Meter notes](../learning/electronics/multimeter_operation/notes.md) · [LED experiment](led_circuit/README.md)
