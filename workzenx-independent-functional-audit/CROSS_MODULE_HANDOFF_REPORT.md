# Cross-module handoff report

Each result below was checked against stored records or a later screen in an isolated browser profile. A screen that merely opened is not treated as a completed handoff.

## Handoffs that completed

| Trigger | Source result | Related result | Evidence |
| --- | --- | --- | --- |
| Invitation acceptance | First administrator ACTIVE | Sign-in opened `/onboarding/ready` | journey-audit-11.json, journey-audit-12.json |
| Tenant activation | TNT-2002 ACTIVE | Company save became available | journey-audit-12.json |
| Company save | Northline Audit Hotels saved | Business creation opened | journey-audit-12.json |
| Template apply | Draft received hotel modules | Business `activatedModules` stayed empty | journey-audit-14.json |
| Correction approval | COR-2 APPROVED | `ar-rafiul-yday` clock-in changed to `2026-12-27T09:30:00.000Z` | journey-audit-2.json |
| Approval decision | APR-771 APPROVED | Leave `lv-sumaiya-dec` APPROVED and audit hit recorded | journey-audit.json |
| HR leave approval | LV-4 APPROVED | Employee schedule listed LV-4 as APPROVED | journey-audit-6.json |
| Housekeeping issue | SR-1185 NEW | Supervisor rework then pass left HK-801 and room 801 READY | journey-audit.json |
| Facility triage | SR-1185 CONVERTED | Work order `wo-gzpnbsmlei` created | journey-audit-2.json |
| Work-order verification | WO-5522 CLOSED | Source request RESOLVED | journey-audit-8.json |
| Dead-letter retry | EVT-905 DELIVERED | Healthy connector accepted the retry | journey-audit-2.json |
| Payroll recovery | INT-PAY HEALTHY after credential change and test | Failed event DELIVERED | journey-audit-6.json |
| Attendance deactivation | Attendance module INACTIVE | Clock events stayed 7 | journey-audit-3.json |
| User suspension | `user-rafiul` SUSPENDED | Clock page ACCOUNT_INACTIVE; events stayed 7 | journey-audit-5.json |
| Offline clock | Events stayed 7 while offline | Sync added one event, total 8 | journey-audit-2.json |
| Inbox mark read | Mark read clicked | Unread count 3 to 2 | journey-retest.json |
| Audit export | Export clicked | `audit.export` count 1 to 2 | journey-audit-2.json |
| River switch | Context `bus-river` | River rooms 0; room 204 and Harbor Court absent | journey-audit-2.json |
| Meeting action conversion | Action item CONVERTED | TSK-2407 OPEN, assigned to emp-10 | journey-audit-15.json |

## Handoffs that failed or stopped

| Trigger | Expected related result | Observed result | Status |
| --- | --- | --- | --- |
| Employee Request leave | Leave form opens | `/m/leaveRequests/new` returns 403 | Fail, BUG-002 |
| Employee request form | Location can be chosen and request saved | Location list No data; request not saved | Fail, BUG-004 |
| Meeting room selection | Seeded room can be booked | Room list No data; conflict check not reached | Fail, BUG-003 |
| Meeting action for Rafiul | Employee task appears for Rafiul | Assignee list contains only Arif Hossain | Fail, BUG-005 |
| Platform integration menu | Super Admin sees integration events | 403 | Fail, BUG-001 |
| Correction approval | Shift on the attendance record remains | `shiftId` and `rosterId` became null | Fail side effect, BUG-007 |
| Approved future leave | Roster reflects leave dates | LV-4 dates 2026-12-29 to 2026-12-30 still showed SH-FO-DAY SCHEDULED. Employee stayed ACTIVE because leave did not cover the audit day | Not tested as a completed schedule rule |

## Invalid sequences that held

- Company save stayed disabled while TNT-2002 was PROVISIONING.
- Nadia could not open `/reservations` without operational sign-in.
- Employee, housekeeping staff, integration admin, security admin, HR, Super Admin, and Company Admin were refused the unauthorized routes listed in the role matrix.
- A failed payroll retry stayed RETRYING while INT-PAY was unhealthy. After repair, the same recovery path reached DELIVERED.

## Not executed

Role assignment after a new invitation, module activation updating a new business menu, leave approval changing a roster row, offline cleaning or work-order replay, and announcement publication were not executed to a related-module outcome.
