# Requirement alignment report

Sources compared: `docs/DEMO_SCRIPT.md`, `docs/IMPLEMENTATION_TRACKER.md`, `docs/qa/REGISTER.md`, `docs/qa/REVIEW.md`, `docs/API_CONTRACT.md`, and the running application. REVIEW pass claims were treated as prior claims, not as this audit’s results. Proposed research policies were not treated as approved requirements.

## Correctly implemented in the executed checks

- Clean registration, invitation acceptance, tenant activation, company save, and business creation.
- Company save blocked before tenant activation.
- Template apply without module activation.
- Harbor fixture isolation from River.
- Clock, correction approval time update, HR leave, approval decision, housekeeping pass, facility close, lost and found, inbox, search, audit export, webhook create, event recovery, offline clock, session revoke, user suspension, and tenant suspend and restore.
- Unauthorized direct routes listed in the role matrix were refused.
- Configured Harbor allowed Laila to open reservations. Nadia was refused.

## Partially implemented

- From-scratch customer setup reached site, blank draft, template copy, and a readiness page. Property, rooms, rates, activation, and operational invitation were not completed in this audit.
- Meeting minutes, action-item save, and conversion worked for the organizer. Room booking and assignment to Rafiul did not.
- Facility work orders can be completed from seeded or scan-created requests. Employee request-form creation did not complete.
- Reports showed Export CSV and Print. Export file contents were not checked.
- Attendance correction approval updated the clock time and dropped the stored shift.

## Incorrectly implemented

- Super Admin integration menu permission does not match the route permission.
- Employee leave create permission does not match the route guard.
- OWN and OWN/TEAM option filtering hides reference locations and employees needed by implemented forms.
- Correction recalculation clears a shift when no roster row exists.

## Missing within implemented scope

These are current-scope gaps confirmed at runtime:

1. Employee self-service leave route.
2. Platform global integration monitoring page.
3. Meeting room options for the organizer.
4. Employee service-request location options.
5. Meeting action-item assignees beyond the organizer.
6. Sign out for a signed-in session.

## Outside current scope or deferred

- Reservation creation.
- Night-audit close.
- Production backend, email delivery, and payment.
- HRS-DEC-001 not-ready arrival.
- HRS-DEC-003 Harbor inspection pass does not release the room.
- Terminal tenant deactivation remains unresolved in the prior register.

## Prior QA items not retested here

Invitation revoke, operational expiry copy, invitation scope site lists, SUB-0046 delayed replay, and the full clean hotel activation through Laila were claimed Pass in `docs/qa/REVIEW.md`. This audit did not re-execute those items, so they are Not tested here.

## Frontend simulation limitations

Data lives in browser storage. Credentials are demo credentials. There is no production API. Actor switching is the Harborline session model. The audit browser timezone was UTC, while attendance work dates use Asia/Dhaka.
