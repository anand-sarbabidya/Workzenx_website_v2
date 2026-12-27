# Prioritized correction plan

This plan is a recommendation for review. No correction was implemented in this audit.

## P1 — Restore blocked journeys

1. BUG-001. Align platform integration monitoring permissions so System Super Admin can open `/m/integrationEvents`.
2. BUG-002. Let an employee with `leave.request` open Request leave and save a request.
3. BUG-004. Return the employee’s site and locations on the service-request form.
4. BUG-003. Return meeting rooms to the organizer.
5. BUG-005. Return assignable employees on meeting action items.

Retest each journey from the actor’s starting screen through the stored business outcome. Include the overlap refusal and the employee task open.

## P2 — Session and attendance record integrity

6. BUG-006. Add sign out and confirm reload does not restore the session.
7. BUG-007. Keep the attendance shift after correction approval, and add the missing yesterday roster if the demonstration requires it.

## P3 — Complete untested journeys before calling the simulation demonstration-ready

These are gaps in this audit’s execution, not confirmed defects:

- Finish clean hotel setup: property, rooms, rates, readiness, workspace activation, operational invitation, role assignment, and Laila sign-in.
- Execute shift and roster edits, announcement publish, API client revoke, device action, custom role save, and employee invitation.
- Verify report export contents.
- Execute offline cleaning or work-order replay and SUB-0046 clock refusal in the browser.
- Repeat the confirmed defects and the from-scratch hotel path in a browser timezone of Asia/Dhaka.
- Run keyboard and dark-theme checks on the operational pages.

## Separate from defects

Reservation creation, night audit, HRS-DEC-001, and HRS-DEC-003 stay outside this correction list unless a later decision changes the implementation scope.

## Suggested regression set

- The seven confirmed defects.
- Clean registration through site creation and template apply.
- Harborline housekeeping, facility close, correction, leave approval, and payroll recovery.
- River isolation and new-business room isolation.
- `npm test`, `npm run lint`, `npm run build`, and eight repeats of `batch19-builder.test.tsx`.
