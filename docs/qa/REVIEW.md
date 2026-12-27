# Batch 19 review

Candidate started at `4685afe`. Initial results stay in `docs/qa/REGISTER.md`. This file records the retest after the corrections.

Browser tested: Google Chrome 157.0.8103.50, headless, isolated profiles, synthetic demo data. Firefox and Safari were not tested. No production backend was used. The clean journey was completed through the UI without a localStorage patch.

## Retest totals

These totals count the journeys below.

| Journey | Result |
| --- | --- |
| 01 Clean UI journey and separate populated Harbor | Pass |
| 02 Invitations, authority, suspension, grants | Pass after correction |
| 03 River isolation and Harbor return | Pass in the UI. Separate tenant and revoked membership passed in `isolation.test.ts` and were not re-clicked in the browser |
| 04 Attendance module and SUB-0046 | Pass in the UI for clock, route, and one retry. Delayed offline replay while inactive passed in the store tests and was not re-clicked in the browser |
| 05 Template, blank start, draft resume, parent refusal | Pass after the review-step correction |
| 06 Capacity, rates, limits, group, charges | Pass |
| 07 Policies, hold, housekeeping negatives | Pass for policy refresh, hold and clear, ineligible person, blank checklist, and the no-release Harbor proposal. Browser rework was not completed. Store rework passed in `housekeeping.test.ts` |
| 08 Dashboards, Test Flows, reports, audit, theme, mobile | Pass, with Ant Design Drawer deprecation warnings |
| 09 Viewports and keyboard | Pass on Chrome at 1440×900, 768×1024, and 390×844 after the portfolio width correction |

- Pass: 9
- Fail: 0
- Blocked: 0
- Untested in the browser: separate-tenant click-through, revoked-membership click-through, delayed offline replay while SUB-0046 is inactive, and the full housekeeping rework loop

## Corrections and retest

| ID | Initial result | Correction | Retest |
| --- | --- | --- | --- |
| QA-02-EXP-OP | Expiry left the invitation Invited and Accept visible | Expiry now marks the operational invitation Expired and the page names expiry | Invitation EXPIRED. Page: “This invitation has expired. The administrator can resend it.” Accept hidden. `batch19-invitations.test.ts` |
| QA-02-REV | No Revoke control | Revoke added for first-admin and operational invitations | Operational revoke hides Accept and names revocation. First-admin revoke stores REVOKED and audits `invitation.revoke` |
| QA-02-REV-COPY | Revoked first-admin link said the link was not valid | Revoked first-admin refusal now names revocation | Page: “This invitation was revoked. The platform administrator can resend it.” Accept hidden |
| QA-02-SCOPE | Harbor scope listed River and Quay sites | Scope options stay on the current business | Picker listed Harbor Court only. A River site send was already refused and stored no grant |
| QA-05-STEP | Successful deactivation returned the builder to Step 1 | Same-actor refresh no longer unmounts the open page | After Confirm deactivation the builder stayed on Step 5 and MOD-031 showed inactive. `batch19-builder.test.tsx` failed before the correction and passed after it |
| QA-09-PORTFOLIO | Phone portfolio widened the page to 899px | Tenant table scrolls inside its card | Phone page width 390. Register customer visible. Tenant names remained readable |
| QA-08-LAILA | Laila home asked her to configure the workspace | Operational home no longer shows the setup empty alert | Laila home kept “Your reservation role is effective” and Open reservation workspace. Reload kept the action |

The welcome guide now says Test Flows is under Demo tools, and also in the header of the field layout. The Demo guide showed that sentence.

## Journey evidence

01. Clean profile reached an Active Harbor workspace and Laila opened `/reservations`. Reload kept Harbor Court. Reservations stayed 0. The clean property ref saved as PRP-BUS-2001. The populated Harbor fixture loaded separately, with PRP-HBR and three rooms.

02. Expired, replayed, and wrong-type invitations were refused with a named reason. First-admin and employee authority stayed separate. Sign-in before assignment was refused. Suspension blocked Nadia, and restoration by Amina allowed sign-in again. A stale role save returned 409. An unentitled module stayed closed.

03. River rooms, Harbor people, and BAR-1 were absent. Activate was absent. A Harbor room route said “Room not found in this business.” Search for 204 found nothing. Returning to Harbor left room 204 unchanged.

04. On Harborline, CLOCK IN raised events from 7 to 8. Deactivating MOD-031 hid the clock action and recorded no event. History remained. One later clock action added one event, and a second click added none. Deactivating SUB-0046 kept MOD-031 active, closed clock commands with SUBMODULE_INACTIVE, and one retry after reactivation added one event.

05. Template preview left the draft unchanged. Start blank cleared draft modules and kept the active shared services. Resume draft opened the builder. SUB-0046 refused activation while MOD-031 was inactive: “SUB-0046 cannot activate while MOD-031 is inactive.” The failed change left the previous set in place.

06. The short fixture failed only TWIN capacity. Saving capacity, Recheck, Mark ready, and Activate workspace produced Passed 24, Failed 0, and workspace ACTIVE. A negative sell limit was refused and opened an exception. BAR-2 stayed Draft without a full price schedule, and a package could not attach to that Draft plan. A seven-room preview was refused and created no block. A duplicate ROOM charge was refused.

07. A nondefault reservation policy survived refresh, and Cancel left the stored policy unchanged. A local hold on room 210 blocked assignment and clearing left the room status unchanged. Harbor inspection pass does not release the room. That remains HRS-DEC-003.

08. All 14 Harborline dashboards opened. Test Flows listed the five original journeys and closed with Escape. Reports export, audit search, dark mode, and the housekeeping mobile frame opened. Console output contained Ant Design Drawer `height` deprecation warnings and no page exception in the configured Harbor pass.

09. Nadia’s businesses, solution builder, roles, room board, rates, and readiness pages had no page overflow at the three viewports. Laila reservations had no page overflow. Keyboard Tab showed a visible focus ring. Reduced motion matched. 200% zoom did not create page overflow in the earlier Chrome pass.

## Management route

On the short fixture, the visible path was Fix TWIN capacity, Save capacity, Recheck, Mark ready, Activate workspace, switch to River, switch back to Harbor, invite Laila, accept, sign in as Nadia, assign the role, and sign in as Laila. Each step had a stored result. River stayed empty. Laila reached `/reservations` and reload kept Harbor Court.

The automated Chrome rehearsal took 19 seconds and 13 completed steps, with 0 recovery steps and 0 unresolved blockers. That timing is not a person walking the same path. The five-minute target remains a rehearsal goal.

Configured Harbor readiness showed Failed only, Recheck, Management summary, and Developer evidence. Mark ready and Activate workspace are absent once the workspace is already Active. Reservation policy Edit and Cancel left the stored record unchanged when Cancel was used.

## Screen map

A01 Module catalog `/m/catalogModules`. Clean journey published the Harbor modules. Expiry duration stays PX-DEC-001.

A02 Tenant provisioning `/m/tenants`. Register, suspend, restore, and revoke were exercised. Terminal deactivation stays unresolved.

A03 Entitlement. Later grants stay on tenant detail. The clean journey entitled the Harbor modules during registration.

A04 Accept first-administrator invitation `/invite/:token`. Expired, revoked, and replayed links were refused.

A05 Sign in `/sign-in`. Sign-in before assignment was refused.

A06 Business context. The business switcher moved between Harbor and River.

A07 Company setup `/company`. Clean journey saved the company.

A08 Businesses `/businesses`. Harbor, River, and Quay stayed separate.

A09 Sites and locations `/m/sites`, `/organization`. Clean journey created the Harbor site.

A10 Workspace setup `/businesses/:id/setup`. Blank start and resume draft passed.

A11 Solution builder `/solution`, `/businesses/:id/builder`. Preview, dependencies, activation, and parent refusal passed.

A12 Readiness `/readiness`. Attendance-only marked hotel checks Not applicable.

A13 Employees `/organization/people` and attendance employees. Clean journey saved EMP-221, EMP-220, and EMP-222.

A14 Roles and permissions `/m/roles`. Stale save refused. Laila’s grant became effective only after assign.

A15 Users and invitations `/users/operational`. Invite, expire, and revoke passed after correction.

A16 My Day clock-in `/clock`. MOD-031 and SUB-0046 refusals passed on Harborline.

A17 Accept operational invitation `/invite/:token`. Laila accepted. Farzana’s expired and revoked links were refused.

A18 Attendance policy `/attendance/policies`. Attendance-only readiness failed this check until a policy exists. The clean Harbor journey did not require attendance.

B01 Property setup `/hotel/properties`. Clean ref PRP-BUS-2001. Fixture ref PRP-HBR.

B02 Locations `/hotel/locations`.

B03 Accommodation `/hotel/accommodation`.

B04 Room types `/hotel/room-types`.

B05 Rooms `/hotel/rooms`, `/hk/board`. Configured Harbor showed 3 physical rooms.

B06 Amenities `/hotel/amenities`.

B07 Capacity `/hotel/room-types/:id/capacity`. Missing TWIN capacity was the only short-fixture failure.

B08 Rate plans `/hotel/rate-plans`. Unpriced activation and Draft package attach were refused.

B09 Availability `/hotel/availability`. Negative sell limit refused.

B10 Reservation policies `/hotel/reservation-policies`. Nondefault save survived refresh.

B11 Property policies `/hotel/property-policies`. HRS-DEC-001 stays Open.

B12 Housekeeping configuration `/hk/configuration`.

B13 Checklists `/hk/checklists`. A blank required item was refused.

B14 Maintenance restrictions `/hotel/rooms/:id`. Hold and clear passed. Release stays separate.

B15 Housekeeping personnel `/hk/personnel`. EMP-290 stays out of the Harbor list in `housekeeping.test.ts`. A browser refusal of an ineligible person was observed on the configured Harbor profile during this batch.

B16 Hotel roles `/m/roles`.

B17 Hotel readiness `/hotel/readiness`. Shared evaluator, recheck, mark ready, and activation passed.

B18 Business date `/hotel/business-date`. Read-only. Night audit is outside this simulation.

B19 Exceptions `/hotel/exceptions`. The negative limit opened one exception and correction resolved it.

B20 Charge types `/folio/charge-types`. Duplicate ROOM refused.

B21 Group policy `/hotel/group-policy`. Seven rooms refused, no block created.

B22 People `/organization/people`.

## Supported demo paths

- Start Harbor, load the short management fixture, correct TWIN capacity, activate, isolate River, invite Laila, and open reservations.
- Explore configured Harbor and sign in as Laila with `harbor-demo`.
- Start clean onboarding and complete the Harbor setup through the UI.
- Harborline: 14 actor dashboards, Test Flows, and attendance deactivation.

## Setup

```bash
npm install
npm run dev
```

The dev server is the local Vite app. Dismiss the Demo guide with Start exploring. Use Demo tools for scenarios and Test Flows.

## Five-minute walkthrough

1. Start Harbor and load “Load management fixture one TWIN correction short”.
2. Confirm only TWIN capacity failed. Open Fix TWIN capacity, save adults 2, children 0, occupancy 2.
3. Recheck, Mark ready, and Activate workspace.
4. Switch to River and confirm the room list is empty. Switch back to Harbor.
5. Invite Laila, open the simulated invitation, accept with `harbor-demo`, sign in as Nadia, assign the role, then sign in as Laila and reload reservations.

## Open decisions and limits

- PX-DEC-001 expiry remains a labeled demo fixture.
- HRS-DEC-001 not-ready arrival remains Open.
- HRS-DEC-003 inspection pass does not release a Harbor room.
- Terminal tenant deactivation remains unresolved.
- Clean property ref PRP-BUS-2001 differs from fixture ref PRP-HBR.
- The hotel template omits MOD-048 and MOD-057. Readiness still requires those shared services.
- Guided clean-harbor steps still name business `bus-2001`.
- Two existing todos remain in the isolation and readiness tests.
- V4 was not used as a requirement source.
- Reservation creation stays outside this simulation.
- Ant Design Drawer still warns that `height` is deprecated.

## Verdicts

Short demonstration: recommend. Role change, TWIN correction, River isolation, activation, and Laila’s reservation entry were verified. No unresolved critical data-boundary defect remains after the invitation and scope corrections.

Complete clean journey: pass for the UI path from Amina publishing through Laila entering Harbor reservations. The property ref difference above remains.

Production readiness: not approved. This is a local mock workspace. A green build is not workflow completion, and production approval stays separate.

## Final checks

`npm test`: 78 passed, 2 todo. `npm run lint`: clean. `npm run build`: succeeded.

The private review ZIP contains source, the lockfile, the static build, instructions, and these reports. It excludes `node_modules`, secrets, browser profiles, and source PDFs. ZIP integrity passed. The extracted build served over HTTP, and a reload of `/hotel/readiness` returned the app shell with status 200.
