# Page Override — `/simulations` (Interactive Engineering Sandboxes)

> Overrides `design-system/robotics-hub/MASTER.md` for dense interactive telemetry & physics views.

- **Density Override:** `7/10` — tighten vertical card spacing inside instrument benches so live canvas/SVG visualizers and controls remain simultaneously visible above the fold at `1440×900`.
- **Canvas Crispness:** Always scale `<canvas>` backing stores by `Math.min(window.devicePixelRatio || 1, 2)` and sync trace colors via the `hub:theme` event.
- **Controls:** Every continuous simulation (`Power Scope`, `PWM Sweep`, `Ultrasonic Arena`) must provide an explicit pause/reset or trigger affordance, high-contrast range thumbs (`.hub-range`), and clear nominal vs. fault state badges (`#4dffb0` mint vs. `#ff5c8a` rose / `#ffb547` amber).
