# Validation record

December 30, 2026.

| Check | Result |
| --- | --- |
| Repository audit | 209 original tracked blobs; all 134 text files retrieved and matched to original Git blob hashes |
| Preserved educational assets | 71 original binary blobs retained at matching SHA values |
| Markdown and HTML relative references | Passed; checked against intended complete Git tree, including preserved binary paths |
| Concept naming | Week/day/project-number paths eliminated from the active engineering layout |
| Dependency installation | Passed with npm ci (install scripts disabled; package-lock reconciled by npm) |
| ESLint | Passed |
| TypeScript | Passed (tsc --noEmit) |
| Production Next.js build | Passed; eight static content routes plus icon, not-found and redirects |
| Production HTTP | Passed for eight content routes, simulation asset, icon and both legacy redirects |
| Browser interaction and overflow | Passed Chromium desktop 1440 px and mobile 390/320 px; eight routes, navigation, calculator, subsystem details, motor demo, legacy redirects; no uncaught page errors |
| Reduced motion | Passed: scroll behavior auto; shaft marker stationary during simulation |
| C++/JavaScript simulation | Passed: 13 named behavior checks, 40,401 integer target transitions, 10,096 cross-language steps, demo sequence and saved CSV comparison |
| Model copy | Generated simulator shipped in both standalone and website paths; byte-identical |
| Remote tree | Complete intended blob set and hashes checked against GitHub tree before branch update |

The browser screenshot review covered overview, learning lab, experiments, system explorer and motor simulator at desktop and mobile sizes. The diagonal arrow glyph was corrected following that review. The tested browser is a local Chromium build. No production deployment was made; external account availability, every image's embedded text, actual hardware wiring and physical motor behavior were not verified. Instrument readings are provisional.

## Repeat checks

```bash
python scripts/validate_repository.py
cd simulation/motor_control
python tools/build.py
python tests/verify.py
cd ../../website
npm ci
npm run lint
npm run typecheck
npm run build
```

See the [portal README](../website/README.md) for optional browser smoke checks, and [simulation results](../simulation/motor_control/test_results.txt) for the reproducible model test report.
