# Executive audit summary

This is an independent functional, workflow, and UX audit of the WorkzenX frontend simulation at revision `bd4c209`. Application source and existing test assertions were not changed. Prior QA review claims were not copied as results of this audit.

The simulation can complete several Harborline operating loops and a partial clean-customer setup. It is not ready for unrestricted demonstration. Six operational journeys failed after the intended business outcome was checked. Five of those failures are High severity.

## Measured results

| Figure | Value | Calculation |
| --- | --- | --- |
| Declared routes | 124 | `Route` declarations in `src/App.tsx`, including redirects and the catch-all |
| Unique menu paths | 109 | Distinct `path` values across 189 menu items |
| Runtime menu screens visited | 157 | Actor and menu-path pairs in the journey-audit-7 sweep |
| Menu screens that opened | 156 | 157 minus the Super Admin integration-monitoring 403 |
| Visible button instances | 1,378 | Buttons captured on those 157 screens in `browser-results.json` |
| Unique button labels | 131 | Distinct non-empty labels in that capture |
| Discovered operational journeys | 70 | Rows in `END_TO_END_WORKFLOW_TEST_MATRIX.csv` |
| Test cases | 275 | 70 workflow rows + 173 screen rows + 32 role rows |
| Passed | 239 | Test cases whose recorded status is Pass |
| Failed | 13 | Test cases whose recorded status is Fail |
| Blocked | 0 | No test case was left Blocked after retest |
| Not tested | 22 | Planned cases that were not executed |
| Not applicable | 1 | Reservation creation, documented outside the simulation |
| Confirmed defects | 7 | 0 Critical, 5 High, 2 Medium, 0 Low |
| Workflow completion rate | 89.1% | 49 passed workflows / 55 executed workflows. Executed means Pass, Fail, or Blocked. Not tested and Not applicable are excluded |
| Journeys with a verified complete outcome | 70.0% | 49 passed workflows / 70 discovered journeys |
| Functional test coverage | 91.6% | 252 executed test cases / 275 planned test cases |
| Modules requiring correction | 6 | Platform integrations, leave, meetings, facility requests, session, attendance |
| Missing demonstration data gaps | 4 | Listed in `DEMO_DATA_AND_PREREQUISITE_GAPS.md` |
| Unimplemented requirements within current scope | 6 | Employee leave route, platform integration monitor, organizer room list, employee request locations, meeting assignee list, sign out |

The 91.6% coverage figure includes 157 menu-navigation checks. Those checks confirm that a screen opened or was refused. They do not confirm create, edit, validation, or workflow completion. Field-level checks remain Not tested on most screens.

## What completed

Harborline clock-in, same-day correction approval, HR leave create and approval, approval of APR-771, lost and found, inbox mark-read, housekeeping rework and pass, facility work-order close, webhook create, dead-letter retry, payroll recovery, offline clock sync, attendance deactivation, user suspension, North Pier suspend and restore, session revoke, and River isolation all reached the recorded business outcome.

A new customer was registered from the clean scenario through tenant activation, company save, business creation, site creation, blank start, and hotel template copy. The new business did not show Harborline room 801. Property creation, rates, workspace activation, and operational invitation were not executed on that new business.

The configured Harbor fixture opened an active workspace, kept River empty of Harbor room 204, and let Laila open the reservation workspace. That fixture is not a substitute for the unfinished from-scratch hotel activation.

## What failed

- System Super Admin `/m/integrationEvents` returns 403.
- Employee Request leave opens `/m/leaveRequests/new`, which returns 403.
- Meeting Organizer room list and employee request location list show No data.
- Meeting Organizer assignee list contains only Arif Hossain.
- No sign-out control is available.
- Approving correction COR-2 updated the clock-in and cleared the stored shift on `ar-rafiul-yday`.

## Baseline

`npm test`: 79 passed, 2 todo. `npm run lint`: exit 0, with warnings only in audit scripts. `npm run build`: succeeded. `batch19-builder.test.tsx` passed 8 isolated repeats, each about 3.8 to 4.1 seconds. The earlier timing-sensitive failure did not reproduce.

## Stop point

No defect was corrected. Batch 20 was not started. The application was not deployed.
