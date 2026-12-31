# Robotics Hub

An engineering workspace for robotics, electronics, embedded systems, artificial intelligence, and autonomous system development.

The objective is to learn physical systems from first principles, build small reproducible experiments, then integrate perception and agentic AI with bounded, independently validated control systems. The autonomous service robot remains a concept, not a delivered prototype.

![Animated conceptual control loop: sensor observation, planning request, validation and a stop decision.](docs/animations/control_loop.svg)

[Explore the engineering animations — LED current and PWM](docs/animations/README.md). All diagrams are conceptual, not hardware evidence.

## Current development

Updated December 30, 2026.

| Area | Evidence status |
| --- | --- |
| Robot anatomy, joints, actuators, sensors | Studied; concept design recorded |
| Electrical fundamentals, Ohm's law, breadboard and troubleshooting | Studied; historical assignments and quizzes retained |
| Battery and multimeter fundamentals | Studied; voltage/resistance readings provisional |
| [Current-limited red LED](hardware/led_circuit/README.md) | Physically demonstrated (student-reported illumination); wiring and reliable measurements pending |
| [Single-motor control lab](simulation/motor_control/README.md) | Implemented in software and tested in simulation only |
| DC motor, driver, ESP32 | Hardware inventory recorded; powered testing pending |
| Vision, AI agents, autonomy | Planned |

[Progress log](PROGRESS.md) · [Hardware inventory](hardware/hardware_inventory.md) · [Learning index](learning/README.md)

## How the workspace is organized

| Domain | Contents |
| --- | --- |
| [Robotics fundamentals](learning/robotics_fundamentals/) | Anatomy, robot types, joints, actuators, sensors, concept design |
| [Electronics](learning/electronics/) | Power, resistance, components, breadboards, circuit integration, measurement |
| [Motor control](learning/motor_control/) | DC motor fundamentals and prerequisites |
| [Hardware](hardware/) | Inventory and physical experiment records |
| [Simulation](simulation/) | Reproducible software-only motor-control model and tests |
| [Website](website/) | Next.js learning portal and interactive calculations |
| [Documentation](docs/) | Working standards, historical design brief and migration record |

## Engineering workflow

Learn → Understand → Document → Implement → Verify.

- Distinguish a theoretical calculation, software simulation, physical observation and validated measurement.
- Verify component ratings and supply compatibility before energizing new circuits.
- Record assumptions, test conditions, actual results and unresolved issues.
- Keep AI planning separate from safety-critical actuation; add deterministic limits and stop conditions before connecting any agent to hardware.

## Practical work

Start with [battery capacity](learning/electronics/battery_capacity/notes.md), [meter operation](learning/electronics/multimeter_operation/notes.md), [breadboard connectivity](learning/electronics/breadboard_connections/notes.md), and [current limiting](learning/electronics/resistor_networks/notes.md). The [LED experiment](hardware/led_circuit/README.md) records the first reported illumination.

Next: [DC motor fundamentals](learning/motor_control/dc_motor_fundamentals/notes.md). Replace the meter battery and confirm the motor and driver specifications before powered work.

## Getting started

Read the learning notes on GitHub, or clone the repository and open the offline simulation in a browser. For developer verification:

```bash
cd simulation/motor_control
python tools/build.py
python tests/verify.py
```

Run the learning portal:

```bash
cd website
npm ci
npm run dev
```

See [website instructions](website/README.md) for lint, type checking and production build. See [contribution standards](CONTRIBUTING.md) for naming and evidence conventions.

## Roadmap

1. Finish basic electrical measurements and DC motor characterization.
2. Establish driver compatibility and bench-test bounded control with ESP32.
3. Integrate sensor feedback, microcontroller telemetry and deterministic control.
4. Explore perception, computer vision and navigation in simulation.
5. Investigate agent planning over an explicit, validated command interface.
6. Select a feasible final-year prototype after proof-of-concept results and budget review.

Current tools: ESP32 (owned, integration pending), Python, C++, JavaScript, TypeScript, Next.js and Git. ROS, computer vision libraries, ML frameworks and a larger robot are future investigation areas.

## License

[MIT License](LICENSE), copyright 2026 24pwai0015-max.
