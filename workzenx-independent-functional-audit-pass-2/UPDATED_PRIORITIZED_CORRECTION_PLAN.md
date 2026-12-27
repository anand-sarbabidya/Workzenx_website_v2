# Updated prioritized correction plan

This plan is a recommendation only. No application correction is authorized by this audit.

BUG-001 through BUG-007 are retained from the previous audit. BUG-008 through BUG-019 are new.

## P1

1. BUG-001. Align platform integration monitoring permissions so System Super Admin can open `/m/integrationEvents`.
2. BUG-002. Allow an employee with `leave.request` to open the leave request form.
3. BUG-003. Show meeting rooms to the Meeting Organizer.
4. BUG-004. Show the employee’s site locations on the service request form.
5. BUG-005. Allow a meeting organizer to assign an action item to another employee.
6. BUG-009. Store the operational credential as a hash. Do not keep the plaintext field.
7. BUG-010. Refuse an authenticated session whose user cannot be resolved. Do not restore the demonstration persona.
8. BUG-014. Stop `/hotel/rates` from throwing when the business date is missing. Show the active-property prerequisite.
9. BUG-016. Apply a later entitlement grant to the RECORDED entitlement and leave earlier grant receipts unchanged.

## P2

1. BUG-006. Add Sign out and clear the stored session.
2. BUG-007. Keep the attendance shift when correction approval cannot find a roster. Pass 2 repeated the check in Asia/Dhaka. The corrected clock-in was 2026-12-27 09:30, status LATE, and late minutes 15. `shiftId` and `rosterId` became null. The Pass 1 late-minute figure of 375 was a UTC browser result and is not a separate defect.
3. BUG-008. Replace Harbor reservation wording on a newly onboarded operational dashboard and reservation workspace.
4. BUG-011. Describe Attendance from the tenant entitlement and activation state.
5. BUG-012. Return a signed-in first administrator to the company workspace after setup already exists.
6. BUG-015. Use the same shared-service rule on registration review and show the missing module names.
7. BUG-017. Name the signed-in administrator on the configuration-role assignment.
8. BUG-018. Include required shared services in the hotel template, or list them as missing.

## P3

1. BUG-013. Stop sign-in instructions from treating every user as a first administrator.
2. BUG-019. Stop the locations empty state from naming Harbor Court for Harborline.

## Not classified as bugs in this pass

- WF-30. Approved leave LV-4 did not change roster RST-03. The stakeholder guide requires leave and roster screens and an on-leave dashboard count. No reviewed sentence requires approval to rewrite the roster row.
- Reservation creation. The reservation workspace states that creating a reservation stays outside this simulation.
- Night-audit close. `docs/qa/REVIEW.md` and `docs/IMPLEMENTATION_TRACKER.md` record the business date as read-only and night audit as unavailable.
- HRS-DEC-001 and HRS-DEC-003. The implementation tracker records these as open decisions.
- Custom-role removal. Scenario J found no removal control. No reviewed requirement in this pass required that control.
- Laravel backend. The stakeholder guide requires it. The delivered application is a browser simulation, recorded as a boundary rather than a new defect.

## Regression order

Correct permission and session defects first, then entitlement persistence, then the rates crash, then onboarding copy and hotel template contents. Re-run the clean customer journey after those corrections. A Harbor fixture pass is not a substitute for that journey.
