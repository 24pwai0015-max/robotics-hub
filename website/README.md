# Learning portal

A responsive Next.js App Router website for the Robotics Hub learning workspace. Eight main routes cover overview, learning, experiments, progress, system concept, architecture, builder and contact. Old system and architecture URLs redirect to their new counterparts.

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

No external fonts, 3D engine, motion library, credentials or network API calls are required at runtime. The existing public GitHub URL and social handles remain unchanged until their owners rename them.
