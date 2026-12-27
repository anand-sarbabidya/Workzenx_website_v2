# Test execution and limitations

## Environment

- Revision: `bd4c209`
- Application: Vite React simulation served at `http://127.0.0.1:4317`
- Browser: headless Chrome through puppeteer-core
- Storage: isolated Chrome profiles and cleared `localStorage` / `sessionStorage` at the start of each journey script
- Browser timezone: UTC
- Attendance work dates: Asia/Dhaka
- Audit clock: evidence timestamps are UTC. The latest recorded journey finished at 2026-12-28 02:32 Asia/Dhaka.

## Baseline commands

| Command | Result | Log |
| --- | --- | --- |
| `npm test` | 79 passed, 2 todo | `evidence/baseline/audit-npm-test-rerun.log` |
| `npm run lint` | Exit 0. Warnings are unused variables and unused expressions in audit scripts | `evidence/baseline/audit-npm-lint-rerun.log` |
| `npm run build` | Succeeded | `evidence/baseline/audit-npm-build-rerun.log` |
| `batch19-builder.test.tsx` repeated 8 times | 8 passes, about 3.8 to 4.1 seconds each | `evidence/baseline/audit-builder-rerun-1.log` through `audit-builder-rerun-8.log` |

The two todos remain in `src/test/isolation.test.ts`: room 204 readiness variant, and readiness incomplete variant. They were not converted into passes.

The timing-sensitive builder failure did not reproduce. REVIEW previously associated a builder failure with refresh after deactivation. This audit did not reproduce that failure.

## Browser evidence

Journey scripts are in `tests/`. Raw results are in `evidence/`.

Later runs replace earlier automation failures when the later run completed the same business outcome. Examples:

- Catalog publish failed in several runs because the confirmation button was OK, not Publish. journey-audit-12 published all 7 required modules.
- Tenant activation failed in journey-audit-11 because the first-administrator session overrode the actor switch. journey-audit-12 cleared that session and activated TNT-2002.
- Site creation failed until organization structure was enabled. journey-audit-15 saved NL-01.
- Meeting action-item save failed until a due date was chosen. journey-audit-15 saved the item and created TSK-2407.
- Attendance deactivation failed in journey-audit-2 because the deactivate click did not complete. journey-audit-3 recorded Attendance INACTIVE and clock events unchanged.

Those earlier failures are automation failures. They are not filed as product defects.

The first browser sweep marked some reports pages failed because the page text contained the characters 403 or 404. The later strict sweep did not repeat that false failure. Reports navigation is not filed as a defect. Export file contents remain Not tested.

## Counting rules

- A workflow Pass requires the intended business outcome, not merely an opened screen.
- A menu-screen Pass means the actor menu route opened. It does not mean the screen’s buttons were exercised.
- Not tested means the case was planned and not executed.
- Not applicable means the current implementation scope excludes the journey.
- Source inspection supported root-cause notes. Runtime failure required a browser or stored-record observation.
- Defects are counted separately from test cases so a failed journey is not counted twice in the test totals.

## Percentage denominators

- Workflow completion rate 89.1% = 49 / 55. Denominator is executed workflows: 49 Pass + 6 Fail + 0 Blocked.
- Verified journey outcome 70.0% = 49 / 70 discovered journeys.
- Functional test coverage 91.6% = 252 / 275. Denominator is workflow, screen, and role cases. Numerator is Pass + Fail + Blocked.
- 157 of the 275 cases are menu-navigation checks. Coverage is therefore higher than workflow completion.

## Limitations

- Not every screen received create, edit, delete, validation, refresh, and deep-link checks.
- From-scratch hotel property creation through operational sign-in was not completed.
- Configured Harbor fixture results are labeled as fixture results.
- Report export contents, keyboard use, dark theme on operational pages, Firefox, and Safari were not tested.
- Correction late-minute behavior was observed in a UTC browser and was not retested in Asia/Dhaka.
- Invitation revoke, operational expiry, and SUB-0046 replay were not re-executed. Prior REVIEW claims are not this audit’s passes.
- No production backend was available.
- Visible button counts come from the menu sweep and omit buttons that appear only on record pages.
- Application source and existing tests were not modified. Audit files were added only under `workzenx-independent-functional-audit/`.

## Reproduction of confirmed defects

The defect steps are in `DETAILED_BUG_REPORT.md`. Evidence files named in that report contain the recorded page text, record ids, and statuses.
