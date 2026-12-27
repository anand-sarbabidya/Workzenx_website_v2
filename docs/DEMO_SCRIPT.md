# WorkzenX five-minute demo

Harborline Hospitality is already seeded. Company Admin is the starting actor. The first visit opens the Demo guide; dismiss it, or open Demo guide again from the header. Use the Actor menu to change roles. Reset Demo Data restores the seed and clears Test Flows checks.

## Minute 1 — platform and company

1. System Super Admin: open tenant provisioning, plans, the module catalog, and system health. Reports shows company-wide operations for the platform scope.
2. Company Admin: open company setup, a site record, approval rules, and Reports. Export CSV, then use Print / Save PDF.
3. Press Ctrl+K, search `Rafiul`, and open the employee record.

## Minute 2 — workforce

4. Employee, Rafiul Islam: clock in if the day is still open, then submit an attendance correction from Request correction.
5. HR / Workforce Admin: open Attendance corrections and decide Rafiul's request. Workforce figures stay on Reports for this actor's company and site scope.
6. Team Leader: open team attendance and task verification. Reports covers the Front Office team only.
7. Employee again: open My attendance and confirm the correction is no longer pending.

## Minute 3 — rooms and facilities

8. Housekeeping Supervisor: open the room board. Mina Akter already has rooms, including HK-803 in progress and HK-901 waiting for inspection.
9. Housekeeping Staff: open HK-803, start it if needed, mark Issue found, add a category and description, and submit inspection.
10. Housekeeping Supervisor: inspect that room, return it for rework with notes, then pass it after staff resubmits.
11. Facility Supervisor: triage the request created by that issue. Convert a request to a work order and dispatch Tanvir Ahmed.
12. Facility Technician: accept, arrive, start, hold with a reason, resume, and submit the work order complete.
13. Facility Supervisor: pass verification. Property / Site Manager can then open housekeeping readiness and facility SLA for Meridian Grand Dhaka.

## Minute 4 — meetings, approvals, and audit

14. Meeting Organizer: create a meeting, then try the same room and time again. The second booking is blocked. Save minutes, add an action item for Rafiul, and convert it to a task.
15. Employee: open My tasks and confirm the converted item.
16. Approver / Verifier: open My approvals and decide a pending item with a comment.
17. Security / Audit Admin: open Audit trail and export CSV. Search can also open an audit event this actor is allowed to see.

## Minute 5 — integrations, search, and QA

18. Integration Admin / Developer: open a connected app, confirm secrets stay masked, and retry a failed event if one is waiting. Reports for this actor shows only rows inside the integration scope.
19. Open Test Flows and use Switch to actor to jump between the five journeys. A step turns green when the demo data changes after the drawer was first opened.
20. Open Dev / QA. Turn on 500ms latency, then Empty state, then 403 Forbidden, then 409 Conflict. Save any operational form while 409 is on to see the conflict dialog. Turn the simulation off before continuing.
21. Reset Demo Data and confirm the actor menus, queues, and reports return to the seed.

Attendance enforcement: as Company Admin, open Module configuration, deactivate Attendance, and confirm the dialog. Switch to Employee Rafiul Islam, open My Day and Clock in/out, and confirm clock-in is refused with no new event. Reactivate Attendance and submit one valid clock-in. Authorized history remains on My attendance throughout.

Each of the 14 actors has a Reports item. Numbers follow that actor's data scope, so an employee sees their own attendance and tasks, a site manager sees Meridian Grand Dhaka, and a company admin sees Harborline.
