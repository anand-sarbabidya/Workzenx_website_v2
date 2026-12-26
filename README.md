# WorkzenX

One Platform. Every Operation.

WorkzenX is a frontend-only operations workspace. The shared metadata engines, localStorage demo database, and actor switcher support System Super Admin, Company Admin, HR / Workforce Admin, Employee, Team Leader, Housekeeping Staff, Housekeeping Supervisor, Facility Technician, Facility Supervisor, Property / Site Manager, Meeting Organizer / Manager, and Approver / Verifier.

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on `http://127.0.0.1:4317`.

## How to use the demo

- Use the Actor dropdown in the top bar to switch among the 14 WorkzenX actors. The sidebar, dashboard, data scope, and action buttons follow the selected actor.
- Company Admin starts as the default actor and can manage company setup, sites and locations, users, roles, employees, module configuration, approval rules, integrations, reports, and audit.
- Switch to System Super Admin for tenant provisioning, plans, the module catalog, platform users, system health, feature flags, global integration monitoring, and audit.
- Switch to HR / Workforce Admin to manage employees, departments, teams, shifts, rosters, attendance policies, leave, and attendance corrections.
- Switch to Employee for My Day, clock in and out, attendance corrections, tasks, service requests, inbox, and profile.
- Switch to Team Leader to review team attendance, assign tasks, and verify or return submitted work.
- Switch to Housekeeping Supervisor to assign dirty rooms from the room board, then switch to Housekeeping Staff to accept, start, complete the checklist, and submit inspection. A found issue opens a facility service request. The supervisor can return the room for rework and then pass it to Ready.
- Switch to Facility Supervisor to triage a request from an employee or housekeeper and convert it to a work order. Assign the technician, then switch to Facility Technician to accept, arrive, start, hold, resume, and submit completion. The supervisor passes verification to close the work order.
- Switch to Meeting Organizer / Manager to book a room, record minutes, add an action item, and convert it to a task. A second booking of the same room during an overlapping time is blocked.
- Switch to Approver / Verifier to decide attendance corrections, leave, task verification, and service requests from My approvals. The source record updates and the decision appears in Decision history.
- Switch to Property / Site Manager to see site workforce, attendance exceptions, task oversight, housekeeping readiness, facility SLA, meetings, approvals, and reports for Meridian Grand Dhaka.
- Cross-actor checks: an employee correction appears in the HR queue, a team-leader task with verification returns to the leader after the employee submits it, the housekeeping and facility loops update the other actor’s queue immediately, a converted meeting action item appears in the assignee’s My Tasks, and an approver decision updates the source record and Decision history. Site Manager readiness, SLA, and attendance exceptions follow those same records.
- Status is never edited from a dropdown. Open a record and use the workflow buttons. Required comments are enforced, and each action writes an audit entry.
- Reset Demo Data restores the seeded Harborline Hospitality workspace.

## Data

All creates, edits, workflow transitions, and audit events persist in `localStorage` under `workzenx.demo.db.v1`. There is no backend. Sample data covers two sites, departments, teams, employees, shifts, rosters, attendance, leave, rooms, housekeeping assignments, lost and found, linen stock, assets, preventive maintenance, SLA policies, tasks, service requests, work orders, meetings, approvals, integrations, and audit events. Reset Demo Data reloads the current seed if an older browser copy is still stored.

## Stack

React, TypeScript, Vite, Ant Design, React Router, and Recharts.
