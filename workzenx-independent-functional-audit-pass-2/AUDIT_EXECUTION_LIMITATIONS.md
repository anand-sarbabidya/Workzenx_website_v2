# Audit execution limitations

## Scope

This pass audited the browser simulation. It did not modify application source, existing test assertions, or the previous audit directory. Batch 20 was not started. `src/test/batch19-builder.test.tsx` was left unchanged.

## Environment

- Application: Vite React TypeScript simulation.
- Dev server: `WORKZENX_BASE_URL`, default `http://127.0.0.1:4317`.
- Browser: Chrome through puppeteer-core. `WORKZENX_CHROME`, default `/usr/bin/google-chrome`.
- Timezone for time-sensitive checks: Asia/Dhaka.
- Scripts resolve paths from their own directory. They do not depend on a fixed repository name.
- Start the app with `npm run dev` from the project root before running a browser script.
- Install dependencies with `npm install`. The browser scripts expect puppeteer-core to be available to the runner.
- Full suite command: `npm test`. Pass 2 repeated that command five times under the normal parallel Vitest run.

Reproduction scripts set local audit credentials for the fictional accounts they create. Those values are not repeated in this report. Invitation tokens in evidence are redacted. Credential values were not written into the evidence files.

## What was not fully established

- Scenario G did not deactivate SUB-0046 on Hillside. Harborline fixture checks covered deactivation, refresh, clock refusal, history, reactivation, and a queued clock action. Those checks are fixture results.
- Scenario B stored a draft list that did not itself show MOD-031, even though the script flag said Attendance was included. Full hotel activation was not repeated on Lakeside.
- Scenario C checked `/clock` as the first administrator, not as an employee.
- Scenario I showed two Hillside businesses with different types. It did not prove that records from one business are hidden from the other.
- SB-05 cross-business isolation remains Requires additional evidence.
- The employee picker on the custom-role retry did not select HL-016. The created account stayed linked to `emp-01`.
- Employee list search was typed without a stored submit. The search control applies on submit, so that check is Not tested.
- Role permission search and the triage open check need additional evidence.
- Housekeeping staff search was not executed.
- 130 distinct control labels from the Harborline inventory were not executed. A visible label is not an executed test.
- Of 27 inventory forms, one empty employee save was executed as a validation check.
- Cedarline route excerpts stored headings and alerts. The stored body text is truncated to the shell.
- The first Harborline route file `evidence/route-coverage.json` is an earlier truncated pass. Final route reporting uses `evidence/route-coverage-recheck.json` and `evidence/cedar-admin-routes.json`.
- `evidence/findings-runtime.json` recorded F-02 as not reproducible because the first-administrator session was still active. The operational recheck in `evidence/operational-findings.json` is the authoritative F-02 result.
- Batches 1–10 source reports were not in this repository.
- The stakeholder PDF was available to the audit as an uploaded guide. It is not stored in the repository.
- Five full-suite runs each passed 79 tests with 2 todo. That repeated success does not by itself prove the earlier intermittent timing failure is resolved.
- No screenshots, videos, or recordings were produced.
- Reservation creation and night-audit close remain outside this simulation.

## Fixture rule

Harborline, Harbor, and later isolated customers can show downstream behavior. They do not prove that the clean Cedarline journey succeeded. The clean journey is recorded separately in `CLEAN_CUSTOMER_TO_HOTEL_JOURNEY.md`.
