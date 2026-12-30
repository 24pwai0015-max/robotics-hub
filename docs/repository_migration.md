# Repository transformation

Date: December 30, 2026.

## Architecture changes

The original chronological `learning/phase-0/week-*/day-*/` structure has been replaced by domain- and topic-based names.

| Previous location | New concept |
| --- | --- |
| Foundation week 1, days 1–7 | `learning/robotics_fundamentals/{introduction,robot_anatomy,robot_types,joints_and_degrees_of_freedom,actuators,sensors,concept_design}/` |
| Electronics week 2, days 1–6 | `learning/electronics/{electrical_fundamentals,voltage_current_and_power,ohms_law,electronic_components,breadboard_connections,circuit_troubleshooting}/` |
| `hardware/mini-project-01/inventory.md` | `hardware/hardware_inventory.md` |
| Initial PDF | `docs/history/initial_project_brief.pdf` |
| Website robot and meet routes | `/system` and `/architecture` (legacy redirect compatibility) |

Educational image basenames use descriptive snake_case, including inferred names for the water analogy and sensor/motor load illustrations. Original figure bytes are retained. One empty schedule was removed; an exactly duplicated actuators assignment section was deduplicated. Meaningful historical student notes, assessments and schedules remain.

## Design

The README and portal use a restrained neutral palette, accessible typography, keyboard-visible focus, responsive layout and no decorative motion. Existing 3D showcase, cursor effects, scroll reveals, glowing background, animated branding banner, unused scaffold graphics, old promotional thumbnail, logo, favicon and decorative site banner were removed. Conceptual architecture and subsystem exploration remain available; the LED calculator and offline motor simulator are explicitly educational. The simulator retains signed command visualization and a shaft-direction marker, disabled under reduced motion. There is no physical I/O.

## Branding exceptions

The original name RoboNova remains only where needed for the existing public GitHub repository slug, compatibility redirects, external YouTube handle, and historical records (including archived PDF and figures which were preserved byte-for-byte rather than rewritten). The old GitHub repo slug is externally controlled; rename to `robotics-hub` requires repository administration, unavailable through the current connected tool. Instagram handle `robo.0x` is also externally controlled. Previous Git history is unchanged.

## Evidence

New battery, meter, LED, resistor-network and motor-learning records describe the actual owner-reported session. Provisional meter readings are not validated. Earlier diagrams and robot design values are historical teaching examples. The motor controller is software-only; no ESP32 or driver integration is physically complete.

## Validation

The pre-migration audit inspected the complete recursive remote Git tree (209 tracked files), all 134 text files, original recent commits and asset references. Seventy-one original binary blobs (educational figures and historical brief) remain byte-identical by Git SHA; embedded image/PDF lettering was not exhaustively OCR-audited. The original remote head was `8c3c64941a8bfeef5b1611aab26cd2406ccff538`. A local text snapshot was used for diffing, not to rewrite remote history; local changes on the owner's computer were not accessed.

Final checks are recorded in the execution report and simulation test record.

The first redesign was browser-tested, and an unsupported diagonal arrow glyph was replaced with a widely supported right arrow after visual inspection. See [validation record](validation.md).
