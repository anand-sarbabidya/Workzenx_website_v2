# Detailed bug report

Confirmed defects only. Each item was reproduced in Chrome against revision `bd4c209`. Recommended corrections are for a later review. They were not applied.

## BUG-001 — Platform integration monitoring returns 403

- Module: Platform integrations
- Screen and route: Global integration monitoring, `/m/integrationEvents`
- Actor: System Super Admin
- Business context: Harborline platform scope
- Severity: High
- Priority: P1
- Preconditions: System Super Admin menu includes Global integration monitoring.
- Steps: Open `/m/integrationEvents`.
- Expected: The integration event list opens.
- Actual: 403 Forbidden. The same refusal occurred for `?status=FAILED,RETRYING`.
- Affected records: Platform menu item. Event rows EVT-901 through EVT-906 were not reachable from this route.
- Business impact: The platform monitor cannot open the screen named for that job.
- Source files: `src/nav/menus.ts`, `src/metadata/lists.ts`, `src/auth/access.ts`, `src/auth/actors.ts`
- Suspected root cause: Menu permission `platform.integration.monitor` differs from list permission `connect.event.view`.
- Recommended correction: Use one permission for the menu, list, and route guard.
- Regression test: Super Admin opens the route and sees event rows.
- Reproduction status: Reproduced in journey-audit-2, journey-audit-6, and journey-audit-7.

## BUG-002 — Employee leave link opens a forbidden route

- Module: Leave
- Screen and route: `/schedule`, `/m/leaveRequests/new`
- Actor: Employee, Rafiul Islam
- Business context: Harborline Hospitality
- Severity: High
- Priority: P1
- Preconditions: Employee has `leave.request`. Schedule shows Request leave.
- Steps: Open `/schedule`, follow Request leave, open `/m/leaveRequests/new`.
- Expected: The employee leave form opens.
- Actual: 403 Forbidden. The page text says the route is outside the current actor’s access.
- Affected records: emp-04. LV-02 remains PENDING.
- Business impact: Employee self-service leave cannot start. HR leave create still works.
- Source files: `src/pages/WorkforcePages.tsx`, `src/auth/access.ts`, `src/metadata/lists.ts`, `src/metadata/modules.ts`
- Suspected root cause: `routeAccess` checks list permission `leave.manage` before the `leave.request` exception.
- Recommended correction: Let `leave.request` open the employee leave routes.
- Regression test: Employee submits leave from Request leave.
- Reproduction status: Reproduced in journey-audit-2, journey-audit-3, and journey-audit-12.

## BUG-003 — Meeting room list is empty for the organizer

- Module: Meetings
- Screen and route: Create meeting, `/meetings/new`
- Actor: Meeting Organizer, Arif Hossain
- Business context: Harborline Hospitality
- Severity: High
- Priority: P1
- Preconditions: Isolated Harborline database contained 17 SPACE, ROOM, BUILDING, or FLOOR locations.
- Steps: Open `/meetings/new` and open Meeting room.
- Expected: Seeded rooms are listed.
- Actual: The dropdown text is No data.
- Affected records: Meeting room options. Boardroom booking was not created.
- Business impact: Room booking and overlap refusal cannot be demonstrated.
- Source files: `src/store/api.ts`, `src/store/scope.ts`, `src/auth/actors.ts`, `src/metadata/forms.ts`
- Suspected root cause: OWN/TEAM scope uses `ownsRecord`, and locations are not owned records. The organizer `teamId` is null.
- Recommended correction: Return site meeting rooms as reference options.
- Regression test: Organizer books the boardroom and a second overlap is refused.
- Reproduction status: Reproduced in journey-audit-6, journey-audit-8, and journey-audit-11.

## BUG-004 — Employee request location list is empty

- Module: Facility requests
- Screen and route: `/m/serviceRequests/new`
- Actor: Employee, Rafiul Islam
- Business context: Meridian Grand Dhaka
- Severity: High
- Priority: P1
- Preconditions: Harborline seed has 18 locations. The form prefills `site-mgd`. Location is required.
- Steps: Open the request form, open Site and Location, attempt Create.
- Expected: The employee can choose a location and save the request.
- Actual: Site and Location dropdowns show No data. No employee-form request was saved.
- Affected records: No new request from this form. Asset scan created SR-1185 in a separate run.
- Business impact: Employee self-service reporting from the request form is blocked.
- Source files: `src/metadata/forms.ts`, `src/pages/ModulePages.tsx`, `src/store/api.ts`, `src/store/scope.ts`
- Suspected root cause: OWN scope filters sites and locations through `ownsRecord`.
- Recommended correction: Offer the employee’s assigned site and its locations.
- Regression test: Employee saves a NEW request with a Meridian location.
- Reproduction status: Reproduced in journey-audit-6 and journey-audit-12.

## BUG-005 — Meeting assignee list contains only the organizer

- Module: Meetings
- Screen and route: `/m/meetings/mt-1`
- Actor: Meeting Organizer
- Business context: Harborline Hospitality
- Severity: High
- Priority: P1
- Preconditions: MTG-301 is organized by Arif Hossain. Other active employees exist.
- Steps: Open MTG-301 and open Assignee.
- Expected: The organizer can assign Rafiul, as the demo script describes.
- Actual: The only option is HL-010 · Arif Hossain.
- Affected records: MTG-301. A later conversion created TSK-2407 for emp-10 only.
- Business impact: The meeting-to-employee task handoff cannot be completed.
- Source files: `src/pages/MeetingPages.tsx`, `src/store/api.ts`, `src/store/scope.ts`, `docs/DEMO_SCRIPT.md`
- Suspected root cause: Employee options use the same ownership filter. Organizer `teamId` is null.
- Recommended correction: Offer employees the organizer may assign.
- Regression test: Organizer assigns Rafiul, converts the item, and Employee opens the task.
- Reproduction status: Reproduced in journey-audit-10 and journey-audit-13.

## BUG-006 — Signed-in shell has no sign out

- Module: Session
- Screen and route: Application shell, `/`
- Actor: Company Admin; first administrator Amina Audit
- Business context: Harborline and Northline
- Severity: Medium
- Priority: P2
- Preconditions: A persona is selected, or the first administrator has signed in.
- Steps: Inspect the signed-in shell.
- Expected: The user can sign out and return to sign-in.
- Actual: No Sign out or Log out control is present.
- Affected records: Stored session `workzenx.demo.session` for the first administrator.
- Business impact: A signed-in session cannot be ended from the interface.
- Source files: `src/layout/AppShell.tsx`, `src/pages/OnboardingPages.tsx`
- Suspected root cause: The shell provides actor switching and Demo tools, and no sign-out action.
- Recommended correction: Clear the session and return to sign-in.
- Regression test: After sign-out, reload does not restore the first-administrator session.
- Reproduction status: Reproduced in journey-audit-2, journey-audit-11, and journey-audit-12.

## BUG-007 — Correction approval clears the attendance shift

- Module: Attendance
- Screen and route: Attendance corrections, `/corrections`
- Actor: Employee and HR Admin
- Business context: Harborline Hospitality
- Severity: Medium
- Priority: P2
- Preconditions: `ar-rafiul-yday` stores `shift-fo-day`. Seed has no Rafiul roster for yesterday.
- Steps: Submit COR-2 for 2026-12-27 clock-in. Approve it as HR. Re-read the attendance record.
- Expected: The corrected time is stored and the shift remains on the attendance record.
- Actual: `clockInAt` became `2026-12-27T09:30:00.000Z`. Status remained LATE. `shiftId` and `rosterId` became null. `lateMinutes` became 375.
- Affected records: COR-2, `ar-rafiul-yday`, ATT-04-20261227
- Business impact: The corrected row loses its shift. The late-minute figure follows the stored instant. The audit browser timezone was UTC, so late minutes are not filed as a separate defect.
- Source files: `src/store/api.ts`, `src/store/attendance.ts`, `src/data/seed.ts`
- Suspected root cause: Recalculation reads the shift from the roster. No yesterday roster exists for Rafiul, so the seeded shift is dropped.
- Recommended correction: Keep the existing shift when no roster is found, or seed the missing yesterday roster.
- Regression test: Approving COR-2 leaves `shift-fo-day` on ATT-04-20261227.
- Reproduction status: Reproduced in journey-audit-2.
