# Benchform

Double-click Launch-Workshop.cmd to open the Reachy motion study, or Open-Benchform.cmd to open the bridge demo. Both launchers use uv and Python 3.12.

- outputs/Benchform contains the plugin marketplace, source, bundled viewer and setup guide.
- outputs/Reachy-Workshop contains the editable model, workshop guide and recorded motion data.
- outputs/Twin-Bridge contains the bridge project.
- scripts/ contains the frontend bundler (`build.mjs`).
- tests/ contains automated backend, manufacturing export, and browser UI verification suites.
- work contains legacy development scripts, test fixtures, earlier UI versions and one-off investigation scripts. Use the launchers or root npm scripts for normal development.

## Development & Verification

```powershell
npm install        # install three and esbuild locally
npm run build      # rebuild outputs/.../assets/studio.js from source.js
npm run watch      # watch source.js and rebuild automatically
npm run test       # run backend, STEP/3MF/STL export, caching, and live-reload tests
npm run test:geospec # run GeoSpec pass/fail tests (gaps, walls, keep-outs, kernel errors)
npm run test:ui    # run headless Playwright UI end-to-end tests
npm run check      # rebuild bundle + run backend/export test suite
```

Keep outputs and work together. The plugin marketplace is registered to this folder on this PC.
