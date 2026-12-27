# WorkzenX

One Platform. Every Operation.

WorkzenX is a frontend-only operations workspace. The shared metadata engines, localStorage demo database, and actor switcher support all 14 actors: System Super Admin, Company Admin, HR / Workforce Admin, Employee, Team Leader, Housekeeping Staff, Housekeeping Supervisor, Facility Technician, Facility Supervisor, Property / Site Manager, Meeting Organizer / Manager, Approver / Verifier, Integration Admin / Developer, and Security / Audit Admin.

## Quick start

```bash
npm install
npm run dev
npm run build
npm test
```

The dev server listens on `http://127.0.0.1:4317`.

## Environment variables

Copy `.env.example` to `.env` when you want to change the API mode.

- `VITE_USE_MOCK_API=true` keeps the local demo database. The UI calls `src/services/api` and stores records in `localStorage` under `workzenx.demo.db.v1`.
- Set `VITE_USE_MOCK_API=false` and `VITE_API_BASE_URL` to the Laravel API origin to send the same service methods to REST endpoints under `/api/v1`.

The Laravel mapping is in [docs/API_CONTRACT.md](docs/API_CONTRACT.md). A five-minute walkthrough is in [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md).

Deep links fall back to `index.html` through `vercel.json` and `public/_redirects`, so a refresh on a nested route does not 404 after deploy.

The compiled app zip is served at `/workzenx_compiled_app.zip`. Open `/download.html` to save it. Demo tools and the Demo guide also offer Download zip. After a new `npm run build`, recreate that zip from `dist` and leave the zip itself out of the archive.

## How to use the demo

- The first visit opens a Demo guide. It explains the Actor switcher, Test Flows, Mobile View, the Dev / QA toolbar, and Reset Demo Data. Dismiss it once and the browser remembers that choice. Demo guide in the header opens it again.
- Use the Actor dropdown in the top bar to switch among the 14 WorkzenX actors. The sidebar, dashboard, data scope, and action buttons follow the selected actor.
- Dashboard cards show a formatted figure and a link that opens the matching filtered list. Company Admin sees Needs attention above the chart. Shared page patterns are in [docs/UI_PATTERNS.md](docs/UI_PATTERNS.md).
- Use Light or Dark in the header to switch the Ant Design theme. Status and priority badges use the shared StatusTag colors on every module.
- Turn on Mobile View, then switch to Employee, Housekeeping Staff, or Facility Technician. The phone frame uses My Day, Work, Quick Action, Inbox, and Me. The same store and workflow actions render as cards and bottom action sheets.
- Open Dev / QA and turn on Offline Mode to queue clock in/out, cleaning submit, and work-order actions. Queued rows show Pending Sync and the header shows the pending count. Turn Offline Mode off, or use Sync Now, to replay each queued action once with its original idempotency key.
- Demo tools holds Test Flows, theme, Mobile View, scenario changes, and Reset Demo Data. The original five flows still accept a personal check. Start clean Harbor, Explore configured Harbor, Attendance only, and River isolation complete only from a saved record or audit event.
- Company Admin opens Workspace readiness. Hotel readiness uses the same evaluator. Mark ready and Activate workspace are separate decisions. A missing TWIN capacity opens the TWIN form and returns to readiness after save.
- After Harbor is Active, Nadia can invite Laila Noor. Laila accepts the simulated invitation, signs in, and sees the reservation workspace only after Nadia assigns the Reservation clerk role. Creating a reservation stays outside this simulation.
- Search the header or press Ctrl+K / Cmd+K to find employees, sites, locations, tasks, rooms, assets, service requests, work orders, meetings, and audit events that the current actor is allowed to see. A result opens that record.
- Every actor has Reports. Charts and tables follow that actor’s data scope. Filter by date, site, and department, then export CSV or print / save PDF.
- Switch to System Super Admin for tenant provisioning, plans, the module catalog, platform users, system health, feature flags, global integration monitoring, and audit.
- Demo tools → Start Harbor hotel configuration loads the labeled Harbor scenario. Nadia Islam configures property, rooms, and people for Harbor Court. River stays empty. Harborline rooms and assignments stay on the Harborline demo.
- After Harbor inventory is saved, activate MOD-003, grant rates.configure and reservations.policy.configure, then activate MOD-004. Rate plans, availability, reservation policies, group inventory policy, property policies, and Rates & availability are under Hotel. A rejected sell limit opens one configuration exception.
- Activate MOD-006 after MOD-001, then add housekeeping.configure. Housekeeping configuration, checklists, and personnel are under Housekeeping. A local restriction is applied from the room detail. Activate MOD-005 only after MOD-004, then add folio.configure and open Charge types. Hotel readiness marks the hotel ready, and Activate workspace is a separate decision. Harbor operations stay closed while the workspace is Configuring unless Demo tools loads the labeled Harbor operations fixture. The original Harborline cleaning, rework, and facility loop is unchanged.
- After a clean onboarding, the first administrator saves the company profile, creates Harbor Hotels and River Hotel, and uses the business switcher. Each business keeps its own sites, workspace state, and records.
- Switch to HR / Workforce Admin to manage employees, departments, teams, shifts, rosters, attendance policies, leave, and attendance corrections.
- Switch to Employee for My Day, clock in and out, attendance corrections, tasks, service requests, inbox, and profile.
- Switch to Team Leader to review team attendance, assign tasks, and verify or return submitted work.
- Switch to Housekeeping Supervisor to assign dirty rooms from the room board, then switch to Housekeeping Staff to accept, start, complete the checklist, and submit inspection. A found issue opens a facility service request. The supervisor can return the room for rework and then pass it to Ready.
- Switch to Facility Supervisor to triage a request from an employee or housekeeper and convert it to a work order. Assign the technician, then switch to Facility Technician to accept, arrive, start, hold, resume, and submit completion. The supervisor passes verification to close the work order.
- Switch to Meeting Organizer / Manager to book a room, record minutes, add an action item, and convert it to a task. A second booking of the same room during an overlapping time is blocked.
- Switch to Approver / Verifier to decide attendance corrections, leave, task verification, and service requests from My approvals. The source record updates and the decision appears in Decision history.
- Switch to Property / Site Manager to see site workforce, attendance exceptions, task oversight, housekeeping readiness, facility SLA, meetings, approvals, and reports for Meridian Grand Dhaka.
- Switch to Integration Admin / Developer to configure a connector through the wizard, test the connection, map fields, run a test sync, and activate it only after those checks. Create API clients, rotate a webhook signing secret, and retry a failed or dead-letter event. Credentials and secrets stay masked after they are saved.
- Switch to Security / Audit Admin to search the live audit trail, export the filtered rows as CSV, revoke a session, and wipe a device. Denied actions, sync conflicts, and security events stay filterable, including permission denials recorded while another actor is testing.
- Cross-actor checks: an employee correction appears in the HR queue, a team-leader task with verification returns to the leader after the employee submits it, the housekeeping and facility loops update the other actor’s queue immediately, a converted meeting action item appears in the assignee’s My Tasks, and an approver decision updates the source record and Decision history. Site Manager readiness, SLA, and attendance exceptions follow those same records.
- Company Admin manages communications: inbox, announcements with audience filters, notification templates, delivery logs, and channel preferences. Approval rules and checklist templates are on the same sidebar. Other actors open Inbox, Announcements, and Preferences from their own menus.
- The Dev / QA control in the footer simulates 500ms latency, an empty view, a 403 screen, and a 409 conflict. Clock-in, cleaning submit, and work-order execution send an idempotency key so a repeated retry does not create a second record.
- Status is never edited from a dropdown. Open a record and use the workflow buttons. Required comments are enforced, and each action writes an audit entry.
- Revoke Session, Wipe Device, Reject Request, and Reset Demo Data ask for confirmation before they run.
- Reset Demo Data restores the seeded Harborline Hospitality workspace.
- Company Admin opens Module configuration, confirms deactivation, and an inactive Attendance module stops new clock actions while My attendance stays readable. Module health lists blockers as text. Roles and permissions preview effective access without switching identity.
- Demo tools can start a separate clean onboarding scenario. That scenario contains Amina Rahman, the seeded plans, and a draft catalog. Publish the hotel modules and shared services, register Harbor Hotels, open the simulated invitation, and sign in as the first administrator. Reset stays scoped to the selected scenario. Harborline remains the default demo and does not require sign-in.

## Data

The UI calls `src/services/api`. With `VITE_USE_MOCK_API=true`, that layer uses the local demo database in `localStorage` under `workzenx.demo.db.v1` and returns the same 422, 403, and 409 shapes a Laravel API would return. Set `VITE_USE_MOCK_API=false` and `VITE_API_BASE_URL` to point the same service methods at Laravel REST endpoints under `/api/v1`. Sample data covers two sites, departments, teams, employees, shifts, rosters, attendance, leave, rooms, housekeeping assignments, lost and found, linen stock, assets, preventive maintenance, SLA policies, tasks, service requests, work orders, meetings, approvals, announcements, notification templates, delivery logs, checklist templates, integrations, API clients, webhooks, field mappings, sync rules, sessions, devices, and audit events. Reset Demo Data clears the stored database and reloads the current seed, including when an older browser copy is still present.

## Stack

React, TypeScript, Vite, Ant Design, React Router, Recharts, Vitest, and React Testing Library.
