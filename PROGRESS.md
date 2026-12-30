# Engineering progress

## Status vocabulary

**Studied** = covered in learning notes. **Implemented** = executable code exists. **Simulated** = software-model results, not physical behavior. **Physically demonstrated** = reported observable hardware behavior. **Verified through measurement** = credible instrument, wiring and repeatable data documented. **Planned** = not yet achieved.

## Earlier foundation records (dates preserved where known)

- Robotics foundations: seven original learning topics, assignments, quizzes and robot concept design. See [learning index](learning/README.md).
- Electronics through circuit integration and troubleshooting: original notes and quizzes retained. Historical breadboard quiz reports full credit; prior Ohm's law quiz reports 19/20. These are study records, not proof of real-world hardware performance.
- September 22, 2026 — circuit integration and troubleshooting notes and 12 illustrative schematics committed (historical Git record).
- December 16, 2026 — standalone software-only motor lab developed. Integrated into this workspace on December 30; see [simulation](simulation/motor_control/README.md) for reproducible checks and assumptions.
- December 25, 2026 — photographed hardware inventory recorded in Git. No motor power test.

## December 30, 2026 — batteries, measurement and first LED

| Activity | Status and evidence |
| --- | --- |
| Battery voltage, mAh, series/parallel | Studied; two nominal 1.2 V 700 mAh NiCd cells in series = nominal 2.4 V, 700 mAh |
| Multimeter operation | Studied; COM, VΩmA, DC voltage, resistance, low battery warning |
| Cells A/B/C | Displayed 1.78 V / 1.67 V / 1.78 V; unusually high, unvalidated |
| Resistor | Displayed approximately 218 Ω; provisional |
| Breadboard connectivity | Studied; terminal groups, placement, short-circuit prevention |
| Red LED circuit | Student reports successful illumination; intended series wiring; exact wiring and trustworthy electrical readings pending |
| Current limiting and resistor networks | Theoretical examples at 2.4 V supply and assumed 2.0 V LED forward voltage; 220/100/440/110 Ω |
| Assessment | Student understood resistance/current and brightness relationships, overcurrent risk and series resistance; parallel resistance required explanation |

See [battery notes](learning/electronics/battery_capacity/notes.md), [measurement notes](learning/electronics/multimeter_operation/notes.md), [resistor networks](learning/electronics/resistor_networks/notes.md), [LED record](hardware/led_circuit/README.md) and [inventory](hardware/hardware_inventory.md).

No current measurement or powered motor, driver or ESP32 integration was performed. Replace the meter's 9 V battery, repeat measurements, identify the motor and driver and confirm their ratings.

## Learning visualization update

Implemented three [engineering diagrams](docs/animations/README.md) and a software-only interactive Visual Lab covering current, PWM and robot decision logic. Browser-tested at desktop and mobile widths. This records a software feature, not additional student coursework, hardware measurements or a physical motor demonstration.

## Next milestone

[DC motor fundamentals](learning/motor_control/dc_motor_fundamentals/notes.md): construction, terminals, shaft, direction, speed, torque, stall current, driver control, PWM and ESP32 integration. Motor experimentation remains gated by hardware verification.
