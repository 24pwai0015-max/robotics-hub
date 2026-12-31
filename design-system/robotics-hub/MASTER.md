# Design System Master — Robotics Hub (`HUB.OS` v2.1)

> **Source of Truth** following the `ui-ux-pro-max` Master + Page Overrides architecture.
> When designing or building any new route (e.g., `/robonova`, `/logbook`, `/telemetry`, `/docs`), read this file first, then check `design-system/robotics-hub/pages/<route>.md` for page-specific overrides.

---

## 1. Visual Identity & Design Dials

- **Product:** Robotics Hub — Open R&D Lab & 2-Year Personal AI Robot Programme (**RoboNova**, 2026–2028, \$500 self-funded).
- **Aesthetic Style:** OLED Dark-Mode Precision Engineering (`HUB.OS`) · Asymmetric Bento Grids · Interactive WebGL CAD & 60fps Canvas Telemetry.
- **Design Dials:**
  - **Variance:** `7/10` (Structured asymmetric Bento + editorial hero typography)
  - **Motion:** `8/10` (Spring physics, scroll-linked word reveals, page curtain transitions, Three.js interactive shaders — always respecting `prefers-reduced-motion`)
  - **Density:** `5/10` (Spacious editorial sections on marketing views; compact instrument clusters on Lab/Hardware/Simulations)

---

## 2. Multi-Theme Color Tokens (WCAG AA Contrast Verified)

All colors live as CSS custom properties in `website/src/app/globals.css` and switch live via `<html data-theme="plasma | amber | blueprint">` (persisted in `localStorage['hub-theme']` and synced to WebGL scenes via the `hub:theme` window event).

### Theme A — Plasma Cyan *(Default)*
| Token | Hex | Role & Min Contrast |
| :--- | :--- | :--- |
| `--color-ink` | `#04050a` | Primary OLED canvas |
| `--color-ink-2` | `#070912` | Secondary band / mobile drawer |
| `--color-panel` | `#0a0d17` | Card & instrument surface |
| `--color-panel-2` | `#10141f` | Elevated interactive container |
| `--color-line` / `--color-line-2` | `#1a2032` / `#262e45` | Hairline borders & interactive frames |
| `--color-fg` | `#e9edf7` | Primary text (≥ 15:1 on ink/panel) |
| `--color-mute` | `#9aa4bc` | Secondary body copy (≥ 7.2:1 on panel) |
| `--color-dim` | `#828ca8` | Monospace metadata & labels (≥ 5.4:1 on panel — WCAG AA) |
| `--color-cyan` | `#5cf2ff` | Primary accent, active beams, focus ring |
| `--color-violet` | `#8f7dff` | Brain / AI track secondary accent |
| `--color-amber` | `#ffb547` | Act / Robotics track & warning states |
| `--color-mint` | `#4dffb0` | Nominal / owned / protected status |
| `--color-rose` | `#ff5c8a` | Fault / brownout / back-EMF alert |

### Theme B — Amber Cyber *(RoboNova Stealth)*
- Canvas `#070709`, Panel `#111014`, Primary `#ffb000`, Secondary `#ff5e3a`, Text `#f7f2e8` / `#b8ad9a` / `#968a78`.

### Theme C — CAD Blueprint *(Engineering Drafting)*
- Canvas `#040d1e`, Panel `#0a1b3a`, Primary `#38bdf8`, Secondary `#93c5fd`, Text `#edf6ff` / `#a5c4e8` / `#84a9d8`.

**Rule:** Never hardcode hex values for themed UI chrome or glows in new components — use Tailwind theme tokens (`bg-ink`, `text-cyan`, `border-line`) or `var(--color-*)` + `color-mix()`.

---

## 3. Typography Scale (`next/font/google`)

Self-hosted via `next/font/google` in `website/src/app/layout.tsx` (zero layout shift):
- **Display / Headlines (`--font-display`):** `Space Grotesk` (`300–700`), tight tracking (`-0.03em` to `-0.055em`), leading `0.88–1.05`.
- **Body (`--font-sans`):** `Inter` (`300–600`), relaxed reading measure (`max-w-2xl`), leading `1.6`.
- **Telemetry / Labels / Code (`--font-mono`):** `JetBrains Mono` (`400–500`), uppercase eyebrows with `letter-spacing: 0.2em–0.25em`.

---

## 4. Layout, Spacing & Architecture Rules

- **Container:** `.shell` (`max-width: 1320px`, responsive fluid padding `clamp(1.1rem, 4vw, 2.5rem)`).
- **Vertical Rhythm:** `.section` (`clamp(5rem, 11vw, 9rem)`), card radii `20px` (`.panel`), pill controls `9999px`.
- **Next.js Server/Client Boundary:** Keep `src/app/*/page.tsx` as thin Server Components exporting `metadata` and delegating interactive trees to `src/components/*/*View.tsx` (`"use client"`).
- **Data Separation:** Keep placeholder and future repo-synced content isolated in `src/data/` so real-data wiring never disturbs layout or animation code.

---

## 5. Motion, WebGL & Canvas Standards

- **Primary Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (expo out); Framer Motion springs `{ stiffness: 380–420, damping: 30–35 }` for shared `layoutId` pills.
- **Scroll Targets:** Every element passed to Framer Motion's `useScroll({ target: ref })` MUST carry `position: relative` (or `absolute`/`fixed`).
- **Three.js Resource Hygiene (`stacks/threejs.csv`):**
  - Always set `antialias: true` at `WebGLRenderer` construction time and wrap construction in `try/catch` with graceful fallback UI.
  - Pause `requestAnimationFrame` loops when off-screen via `IntersectionObserver`.
  - Explicitly call `geometry.dispose()`, `material.dispose()`, `texture.dispose()`, `controls.dispose()`, and `renderer.dispose()` on unmount.
- **Reduced Motion:** Respect `@media (prefers-reduced-motion: reduce)` globally and provide skip/pause controls for auto-running loops (`BootLoader`, `Orbit`, `Auto Sweep`, `Ultrasonic Arena`).

---

## 6. Accessibility & Pre-Delivery Checklist (Mandatory)

- [ ] **Contrast ≥ 4.5:1** for all normal text across Plasma, Amber, and Blueprint themes.
- [ ] **Visible Keyboard Focus:** Global `:focus-visible` cyan ring + `scroll-padding-top: 6rem` so sticky header never obscures focused targets (WCAG 2.2 AA).
- [ ] **Pointer Affordance:** All interactive buttons and clickable cards show `cursor: pointer`, with `select-none` on draggable CAD/slider HUDs.
- [ ] **Semantic Dialogs & Controls:** Modals and Command Palette carry `role="dialog"`, `aria-modal="true"`, and dismiss on `Escape`.
- [ ] **Vector Icons Only:** Use `lucide-react` or custom theme-aware SVG icons; never emojis as structural UI icons.
- [ ] **Disabled / Coming Soon Clarity:** Unlaunched links (e.g. LinkedIn, TikTok) render as clearly labeled `SOON` elements, never broken `href="#" target="_blank"` anchors.
- [ ] **Verification:** Clean `npm run build`, `npx tsc --noEmit`, and desktop/mobile zero-overflow check before shipping.
