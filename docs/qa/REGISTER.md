# Batch 19 QA register — initial results

Candidate revision: `4685afe` (Batch 18). Working tree before fixes: temporary probe only. Checkpoint: private copy of that revision, including the clean tree.

Baseline before Batch 19 edits: `npm test` 74 passed, 2 todo; `npm run lint` clean; `npm run build` succeeded. The two todos stay open.

Browser: Google Chrome 157 headless. Firefox and Safari were not tested. Profiles were isolated. No production backend was used. No localStorage patch was used to finish the clean journey.

Severity: unauthorized data access and cross-business writes are Critical. A blocked essential journey or silent incorrect state is High. Visual issues, scope limits, and open business policies are listed separately.

| ID | Source screen | Actor | Precondition | Steps | Expected | Observed | Severity | Evidence | Fix | Retest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| QA-01-CLEAN | Clean onboarding through reservations | Amina, Nadia, Laila | Fresh clean profile | UI only: publish, register, accept, activate tenant, company, business, site, template, modules, property, rooms, rates, policies, readiness, activate, invite Laila, sign in, reload | Harbor Active, Laila enters reservations, no reservation created | Completed. Workspace ACTIVE. Laila opened `/reservations` for Harbor Court. Reload kept the page. Reservations stayed 0. Property ref saved as PRP-BUS-2001. | — | Clean profile `/tmp/workzenx-qa-clean-journey` | — | Pass on the continued clean profile |
| QA-01-POP | Configured Harbor | Nadia, Laila | Fresh Harbor profile | Demo tools, Start Harbor, Explore configured Harbor, Laila sign-in, reload | Active Harbor and Laila grant | Workspace ACTIVE, Harbor rooms 3, Laila grant true. Earlier populated run opened reservations and kept Harbor after reload. | — | `/tmp/workzenx-qa-populated-2` | — | Pass for fixture load |
| QA-02-EXP-FA | Tenant invitation | Amina | Unused first-admin invitation | Apply expiry fixture, open link | Expired refusal | 422 “This invitation has expired. The platform administrator can resend it.” | — | Store probe before fixes | — | Pass |
| QA-02-REV | Tenant and operational invitations | Amina, Nadia | Invited account | Look for Revoke, then open the old link | Revoked invitation can be produced and refused | No Revoke control on tenant detail or operational users. REVOKED is refused only if status is written outside the UI. | High | Operational users page; PlatformPages tenant actions | Pending | Pending |
| QA-02-REPLAY | First-admin invitation | Nadia | Consumed invitation | Open the same link again | Replay refused | 422 “This invitation link is not valid.” | — | Store probe | — | Pass |
| QA-02-TYPE | Invitation accept | Invitee | Wrong invitation kind | Accept first-admin token as operational, and the reverse | Wrong type refused | Operational accept of first-admin token: 409 “This operational invitation cannot be accepted.” First-admin accept of operational token: 422 “This invitation link is not valid.” | — | Store probe | — | Pass |
| QA-02-AUTH | Tenant lifecycle | Nadia, Amina | Active tenant | Nadia activates or restores; Amina suspends and restores | Employee/admin authority stays separate; suspension blocks sign-in | Nadia activate/restore 403. Suspended Nadia sign-in 403. Restore by Amina, then sign-in succeeds. Sign-in before operational accept 403. | — | Store probe | — | Pass |
| QA-02-EXP-OP | Operational invitation | Nadia, invitee | Harbor Active, Farzana invited | Apply expiry fixture, open the link, submit matching credentials | Link is expired, Accept is hidden, refusal names expiry, no account activation | User EXPIRED, invitation stayed INVITED. Accept form still shown. Submit refused “This operational invitation cannot be accepted.” Account stayed unactivated. | High | `/tmp/workzenx-qa-populated-2` | Pending | Pending |
| QA-02-SCOPE | Operational invitation | Nadia | Harbor selected | Open Scope site, choose River site, send | Other-business site refused and not offered as a Harbor site | Picker listed HBR, RVR, and QUAY. Send with RVR refused “SITE scope must name a site in this business.” Farzana stayed CREATED. | Medium | Same profile | Pending | Pending |
| QA-02-STALE | Roles | Nadia | Saved role | Save with an old version | Stale update refused | 409 “This role changed since you opened it. Refresh and try again.” | — | Store probe | — | Pass |
| QA-02-SELF | Module activation | Nadia | MOD-031 not entitled | Activate MOD-001 on attendance-only Harbor | Inactive or unentitled module stays closed | MOD-001 refused “MOD-001 is not entitled.” Inactive-module self-assignment was not separately clicked. | — | Store probe | — | Partial |
| QA-03-RIVER | River rooms, people, rates, readiness | Nadia | Configured Harbor | Switch to River, inspect lists, try activation, open Harbor room, search 204, return to Harbor | River empty; Harbor records unchanged | River rooms empty, people absent, BAR-1 absent, readiness failed, Activate absent. Direct Harbor room: “Room not found in this business.” Search 204 found nothing. Harbor room 204 still present, version unchanged. | — | Populated profile | — | Pass |
| QA-03-TENANT | Isolation tests | Separate tenant, revoked membership | Fresh test state | Existing isolation suite | Cross-tenant and revoked membership stay closed | Existing `isolation.test.ts` covers separate tenant and revoked membership. Not re-clicked in the browser this batch. | — | isolation.test.ts | — | Suite retest pending |
| QA-04-MOD | Clock in/out | Rafiul, Farah | Harborline, fresh profile | Clock in, deactivate Attendance, open clock route, reactivate, clock out twice | No event while inactive; history remains; one later action adds one event | CLOCK IN recorded, events 7 to 8. After deactivate, button hidden and page said “MOD-031 is inactive. New actions are stopped.” Events stayed 8. My attendance still showed the 27 Dec punch. After reactivate, one CLOCK OUT made events 9. A second click left 9. | — | `/tmp/workzenx-qa-attendance` | — | Pass for MOD-031 UI |
| QA-04-SUB | Clock commands | Company Admin, employee | Harborline | Deactivate SUB-0046, clock, queue, delayed replay | No event while inactive; one replay after reauthorization | Store probe: inactive clock and queue 403; delayed replay while inactive synced 0 and failed 1; after reauthorization one replay added one event; second sync added none. Clock button for SUB-0046 alone was not clicked. | — | Store probe | — | Partial |
| QA-04-ATT-ONLY | Workspace readiness | Nadia | Attendance only | Apply labeled scenario | Hotel checks not applicable; attendance checks fail until policy and employee exist | Hotel checks not applicable. Readiness failed attendance policy and employee. | — | Store probe | — | Pass for store |
| QA-05 | Solution builder | Nadia | Clean Harbor draft | Preview, resume, dependency review | Preview changes nothing; missing required services are named | Template preview left drafts unchanged. Dependency review said Missing: None while MOD-048 and MOD-057 were not active. Readiness later requires those shared services. Both could be selected and activated. Blank start was not run on an inactive workspace this batch. | Medium | Clean profile | — | Observed |
| QA-06 | Readiness and commercial guards | Nadia | Short fixture and configured Harbor | Remove only TWIN capacity; unpriced plan; draft package; negative limit; group of 7 | Only the relevant check fails; invalid commercial saves refused | Store probe: short fixture failed only capacity. Unpriced BAR-2 activation 409. Package on Draft BAR-2 409. Negative sell limit 422. Seven-room preview on 2026-12-27 refused with ceiling 2. UI correction of the short fixture was not re-run after the store probe. | — | Store probe | — | Partial |
| QA-07 | Policies, hold, housekeeping | Nadia | Configured or clean Harbor | Save nondefault policy, hold and clear room, legacy walkthrough | Refresh keeps policy; hold does not auto-release | Clean journey saved reservation, group, and property policies through the UI. Hold and clear succeeded in the store probe. Legacy walkthrough and housekeeping negatives were not fully re-clicked. | — | Clean profile and store probe | — | Partial |
| QA-08 | Dashboards and Test Flows | 14 Harborline actors | Harborline seed | Open each dashboard; dark mode | Each actor home opens | All 14 dashboards opened at 1440×900. Dark mode set `data-theme=dark`. Five Test Flows, guided flows, notifications, and audit search were not completed in the browser. Reports opened for Nadia on River. | — | Earlier dashboard pass | — | Partial |
| QA-09 | Management and Laila pages | Nadia, Laila | Configured Harbor | 1440×900, 768×1024, 390×844 | Essential action remains visible | Nadia pages opened without page overflow in the earlier populated run. Laila home at the three viewports was not rechecked after this continuation. Keyboard, zoom, reduced motion, and contrast remain untested. | — | Chrome only | — | Partial |

## Defects recorded before any product fix

1. **QA-02-EXP-OP (High).** Apply expiry fixture marks the operational user Expired and leaves the invitation Invited. The old link still shows Accept invitation. Submit is refused, so the account is not activated, but the refusal does not name expiry.
2. **QA-02-REV (High).** No Revoke control exists for a first-administrator or operational invitation. Case 02 cannot produce a revoked invitation from the UI.
3. **QA-02-SCOPE (Medium).** Harbor invitation scope lists River and Quay sites. The save is refused, and no cross-business grant was stored.

## Open decisions and limits

- PX-DEC-001 expiry remains an explicit demo fixture.
- HRS-DEC-001 not-ready arrival remains Open. The property policy screen says so.
- Terminal tenant deactivation remains unresolved on the tenant screen.
- Clean property ref PRP-BUS-2001 differs from the Harbor fixture ref PRP-HBR. The clean journey still reached Laila.
- Hotel template draft omits MOD-048 and MOD-057. Dependency review did not require them. Readiness shared-service check does. They were added through the builder during the clean journey.
- Existing todos in isolation and readiness tests remain.
- V4 was not used as a requirement source.

## Findings recorded after the initial register and before each later fix

| ID | Source screen | Actor | Precondition | Steps | Expected | Observed | Severity | Evidence | Fix | Retest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| QA-02-REV-COPY | First-admin invitation | Invitee | Amina revoked the unused first-admin invitation | Open the old link | Refusal names revocation and hides Accept | Page said “This invitation link is not valid.” and advised a resend only if the invitation expired. Accept was hidden. Account stayed inactive. | High | `/tmp/workzenx-qa-revoke-admin-3` | Pending at the time of this row | Pending at the time of this row |
| QA-05-STEP | Solution builder review | Nadia | Harbor attendance module active, review step open | Deactivate MOD-031 and confirm | Review step stays open and the activation panel remains available | Stored modules updated and the toast said “MOD-031 is Inactive.” The builder returned to Step 1 of 5 and the activation cards disappeared. Returning with Next restored the review step. A failed SUB-0046 activation stayed on Step 5. | Medium | `/tmp/workzenx-qa-parent-19` | Pending | Pending |
| QA-05-BLANK | Workspace setup | Nadia | Harbor draft has modules | Start blank and accept the replace confirmation | Draft modules and systems clear; active modules stay | Replace confirmation listed the draft modules. Draft modules and systems became empty. Active modules stayed MOD-048, MOD-049, MOD-050, and MOD-057. Resume draft remained on setup. | — | `/tmp/workzenx-qa-harbor-blank-2` | — | Pass |
| QA-05-PARENT | Solution builder review | Nadia | MOD-031 inactive, SUB-0046 inactive | Activate SUB-0046 | Refusal names the inactive parent and stores no submodule | “SUB-0046 cannot activate while MOD-031 is inactive.” Submodules stayed empty. Active modules stayed the shared services only. | — | `/tmp/workzenx-qa-parent-19` | — | Pass |
| QA-09-PORTFOLIO | Tenant portfolio | Amina | Harborline, 390×844 | Open `/m/tenants` | Page stays within the phone width; the tenant table may scroll inside its card | Document scroll width 899 against a 390 client width. The tenant table was 877 wide. Register customer remained visible. | Medium | `/tmp/workzenx-qa-amina-19b` | Pending | Pending |
| QA-08-LAILA | Laila home | Laila | Configured Harbor, operational sign-in | Open `/` | Home names the reservation role and does not ask Laila to configure the workspace | Home showed “Your reservation role is effective” and also “This business has no records yet. Configure the workspace or add a site to begin.” | Medium | `/tmp/workzenx-qa-visual-19b` | Pending | Pending |

Retest results are recorded separately in `docs/qa/REVIEW.md`. The observed column above is the initial result and is not rewritten.

## Initial totals

These totals count the register rows above, not every acceptance identifier.

- Pass: 12
- Fail: 2
- Blocked: 0
- Partial or untested: 8
