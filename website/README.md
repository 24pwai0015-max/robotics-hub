# Learning portal

A responsive Next.js App Router website for the Robotics Hub learning workspace. Nine main routes cover overview, learning, visual lab, experiments, progress, system concept, architecture, builder and contact. Old system and architecture URLs redirect to their new counterparts.

## Development
```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

The LED calculator is theoretical. The offline motor lab is a generated static asset, not hardware firmware. Regenerate it from the simulator source rather than edit its website copy:

```bash
cd ../simulation/motor_control
python tools/build.py
cp motor_control_lab.html ../../website/public/motor_control_lab.html
```

Use `Copy-Item motor_control_lab.html ../../website/public/motor_control_lab.html` in PowerShell.

No external fonts, 3D engine, motion library, credentials or network API calls are required at runtime. The public GitHub URL now uses the robotics-hub slug. Existing external social handles are retained until their owners change them.

## Browser smoke tests (optional)

With Python Playwright and its Chromium browser installed, run the production server on port 3100 and then execute `python tests/browser_smoke.py` from this folder. Set `BASE_URL` or `CHROMIUM_PATH` if using another address or installed Chromium. The smoke test checks nine routes at desktop and mobile widths, layout overflow, calculator outputs, subsystem expansion, compatibility redirects, motor demo, reduced motion and uncaught JavaScript errors.

## Visual lab

Open `/animations` for the interactive current-path, PWM and bounded robot decision demonstrations. Buttons start motion on request; reduced-motion settings retain the non-animated controls. All are conceptual, software-only models. The [README SVG diagrams](../docs/animations/README.md) play once and do not rely on JavaScript.
