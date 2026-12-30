# DC motor fundamentals

Status: next learning objective; powered experiments pending.

## What to understand first

- A brushed DC motor typically contains a stator magnetic field, rotor windings, commutator, brushes, bearings, shaft and two terminals.
- Current through the rotor produces torque; the commutator switches winding current as it rotates.
- Swapping the supply polarity reverses a typical permanent-magnet brushed motor's direction. Clockwise and anticlockwise depend on viewing direction.
- Speed is angular rate; torque is twisting force. Load affects speed and current.
- Back EMF rises with rotation and opposes applied voltage. At stall, speed and back EMF are zero and current can become large. Do not intentionally stall this unidentified motor.
- An H-bridge switches motor polarity. PWM varies the fraction of time a command is on; duty cycle alone does not establish RPM.
- The ESP32 would issue bounded control signals to a suitable driver rather than directly power a motor.

## Before any powered test

Identify exact motor and driver markings, obtain ratings and pinout documentation, choose a compatible current-limited supply, verify wiring and meter health, and plan a safe stop. Do not use a breadboard or GPIO for unverified high-current paths. No pin assignment or rated supply is approved yet.

Use the [software-only control lab](../../../simulation/motor_control/README.md) to explore ramping, reversal, communication loss and stop behavior without powering hardware. Review results as model outputs, not physical motor behavior.

[Hardware inventory](../../../hardware/hardware_inventory.md)

## PWM visual model

![Equal-period digital signals with 25%, 50% and 75% duty cycles.](../../../docs/animations/pwm_duty_cycle.svg)

Compare the on-time while the period stays the same. The visualization does not predict actual motor speed or approve a motor supply.
