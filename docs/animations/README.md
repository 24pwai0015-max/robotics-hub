# Engineering animations

These original, lightweight SVGs illustrate specific engineering ideas. Each plays for no more than 4.8 seconds and stops. Reduced-motion settings use the static diagram. They are not photographs, measurements, or proof of completed hardware.

## Sense, plan, validate, act

![Conceptual obstacle decision sequence: sense blocked path, propose forward motion, reject unsafe request, issue stop.](control_loop.svg)

The robot remains stationary in this teaching example. This is a simplified policy illustration, not a verified collision-avoidance design. See [concept design](../../learning/robotics_fundamentals/concept_design/concept_design.md).

## Current in a closed circuit

![Illustrated current path from battery through closed switch, resistor and LED.](led_current_path.svg)

This uses the December 30 tutorial's idealized 2.4 V / 2.0 V forward-voltage / 220 Ω assumptions. No physical current was measured. See [current limiting](../../learning/electronics/resistor_networks/notes.md).

## Pulse-width modulation

![Three pulse-width-modulated signals with equal period and different duty cycles.](pwm_duty_cycle.svg)

The time cursor is illustrative. The motor's RPM, winding current, driver efficiency and physical behavior cannot be determined from the duty cycle alone. See [DC motor fundamentals](../../learning/motor_control/dc_motor_fundamentals/notes.md).

## Interactive lab

The [learning portal](../../website/README.md) includes a Visual Lab at `/animations` with independent controls for the circuit, PWM and decision sequence. Motion starts only on request. The actual controls work with reduced motion; animated playback is disabled. All actions are software-only.

## Validation

- All three SVGs were loaded in Chromium; normal playback has a finite 4.8-second duration, and reduced motion disables their CSS animations.
- The production Next.js build, lint and TypeScript checks passed.
- The browser smoke tests passed all nine routes at 1440, 390 and 320 CSS pixels, including the circuit switch, adjustable PWM, blocked/clear/stale sensor scenarios, animation playback/pause and reduced-motion behavior.
- These are local software and browser checks. GitHub's embedded SVG animation playback, a public website deployment and physical hardware behavior are not verified by these tests.
