# Pass 2 audit scripts

These scripts reproduce the Pass 2 browser checks. They do not change application source.

## Requirements

- Node.js and the project dependencies from `npm install`.
- The application running at `WORKZENX_BASE_URL` (default `http://127.0.0.1:4317`).
- Google Chrome at `WORKZENX_CHROME` (default `/usr/bin/google-chrome`).
- puppeteer-core available to the runner.
- Browser timezone checks use Asia/Dhaka.

Paths are resolved from this directory. Run a script from the project root, for example:

```bash
node workzenx-independent-functional-audit-pass-2/tests/clean-journey.mjs
```

## Scripts

- `harness.mjs` shared browser helpers.
- `clean-journey.mjs` clean customer-to-hotel journey.
- `workflows.mjs`, `workflows-retry.mjs`, `workflows-finish.mjs` previously untested workflows and reassessments.
- `route-recheck.mjs` 124 Harborline routes.
- `cedar-admin-routes.mjs` Cedarline first-administrator routes.
- `config-scenarios.mjs`, `config-continue.mjs` configuration scenarios A–I.
- `builder-supplement.mjs` Solution Builder supplements SB-01 through SB-08.
- `controls.mjs` representative control checks.
- `role-journey.mjs`, `role-retry.mjs` custom role assignment.
- `operational-findings.mjs` operational finding recheck.
- `findings.mjs` earlier finding probes. Use the operational recheck for F-01 and F-02.
- `generate_pass2.py` rebuilds the CSV deliverables from stored evidence.

Local audit credentials are set inside the browser scripts so the fictional accounts can sign in. Do not copy those values into reports.
