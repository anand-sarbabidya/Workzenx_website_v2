#!/usr/bin/env python3
"""Build audit CSV and HTML deliverables from recorded evidence. Does not modify application source."""

import csv
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path("/agent/repos/tmp-581a7d263b7262b8")
AUDIT = ROOT / "workzenx-independent-functional-audit"
EVIDENCE = AUDIT / "evidence"


def write_csv(path, rows, fieldnames):
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


def inventory_rows():
    rows = []
    app = (ROOT / "src/App.tsx").read_text()
    for index, route in enumerate(re.findall(r'<Route path="([^"]+)"', app), start=1):
        rows.append({
            "inventory_id": f"RTE-{index:03d}",
            "kind": "route",
            "name": route,
            "route_or_key": route,
            "owner": "application",
            "module": "routing",
            "notes": "Declared in src/App.tsx",
        })
    actors = (ROOT / "src/auth/actors.ts").read_text()
    for block in re.split(r"\n  \{\n    id: '", actors)[1:]:
        actor_id = block.split("'", 1)[0]
        name = re.search(r"name: '([^']+)'", block).group(1)
        title = re.search(r"title: '([^']+)'", block).group(1)
        scope = re.search(r"scope: '([^']+)'", block).group(1)
        rows.append({
            "inventory_id": f"ACT-{actor_id}",
            "kind": "persona",
            "name": f"{title} · {name}",
            "route_or_key": actor_id,
            "owner": name,
            "module": "access",
            "notes": f"Harborline demo persona, scope {scope}",
        })
    rows.append({
        "inventory_id": "ACT-first_admin",
        "kind": "persona",
        "name": "First administrator session",
        "route_or_key": "first_admin",
        "owner": "signed-in first administrator",
        "module": "onboarding",
        "notes": "Created by invitation acceptance and sign-in. Harbor scenario uses Nadia Islam.",
    })
    rows.append({
        "inventory_id": "ACT-operational",
        "kind": "persona",
        "name": "Operational signed-in account",
        "route_or_key": "operational",
        "owner": "invited operational user",
        "module": "onboarding",
        "notes": "Configured Harbor fixture signs in Laila. Role stays ineffective until granted.",
    })
    seed = (ROOT / "src/data/seed.ts").read_text()
    for role_id, ref, title in re.findall(r"id: '(role-[^']+)', ref: '([^']+)', title: '([^']+)'", seed):
        rows.append({
            "inventory_id": f"ROL-{ref}",
            "kind": "seeded-role",
            "name": title,
            "route_or_key": role_id,
            "owner": "company or platform",
            "module": "roles",
            "notes": "Seeded role record. Custom role creation was not executed in this audit.",
        })
    menus = (ROOT / "src/nav/menus.ts").read_text()
    menu_index = 0
    current = ""
    for line in menus.splitlines():
        header = re.match(r"  ([a-z_]+): \[", line)
        if header:
            current = header.group(1)
        item = re.search(r"label: '([^']+)', path: '([^']+)'", line)
        if item and current:
            menu_index += 1
            rows.append({
                "inventory_id": f"MNU-{menu_index:03d}",
                "kind": "menu",
                "name": item.group(1),
                "route_or_key": item.group(2),
                "owner": current,
                "module": "navigation",
                "notes": "Menu item",
            })
    modules = (ROOT / "src/metadata/modules.ts").read_text()
    for key in re.findall(r"^  ([A-Za-z0-9]+): \{ collection:", modules, re.M):
        rows.append({
            "inventory_id": f"MOD-{key}",
            "kind": "module",
            "name": key,
            "route_or_key": f"/m/{key}",
            "owner": "metadata",
            "module": key,
            "notes": "List/detail module key",
        })
    forms = (ROOT / "src/metadata/forms.ts").read_text()
    for key in re.findall(r"^  ([A-Za-z0-9]+): \{", forms, re.M):
        if key in {"timezones"}:
            continue
        rows.append({
            "inventory_id": f"FRM-{key}",
            "kind": "form",
            "name": key,
            "route_or_key": key,
            "owner": "metadata",
            "module": key,
            "notes": "Form schema key",
        })
    flows = (ROOT / "src/demo/flows.ts").read_text()
    for index, title in enumerate(re.findall(r"title: '([^']+)'", flows), start=1):
        rows.append({
            "inventory_id": f"FLW-{index:02d}",
            "kind": "guided-flow",
            "name": title,
            "route_or_key": "Demo tools / Test Flows",
            "owner": "demo",
            "module": "demo",
            "notes": "Guided demonstration flow declared in src/demo/flows.ts",
        })
    return rows


WORKFLOWS = [
    ("WF-01", "Platform", "System Super Admin", "clean", "Clean onboarding starts with no tenants and a draft catalog", "Pass", "journey-audit-12.json", "Scenario clean, 0 tenants, 14 draft modules"),
    ("WF-02", "Platform", "System Super Admin", "clean", "Publish the modules required for registration", "Pass", "journey-audit-12.json", "MOD-001, MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, MOD-057 published"),
    ("WF-03", "Platform", "System Super Admin", "clean", "Register a customer and queue the first-administrator invitation", "Pass", "journey-audit-12.json", "TNT-2002 PROVISIONING, invitation INVITED"),
    ("WF-04", "Onboarding", "First administrator", "clean", "Accept the first-administrator invitation", "Pass", "journey-audit-12.json", "Tenant admin ACTIVE"),
    ("WF-05", "Onboarding", "First administrator", "clean", "Sign in after invitation acceptance", "Pass", "journey-audit-11.json", "Landed on /onboarding/ready"),
    ("WF-06", "Onboarding", "First administrator", "clean", "Company save stays blocked while the tenant is provisioning", "Pass", "journey-audit-12.json", "Save company disabled; tenant is not Active"),
    ("WF-07", "Platform", "System Super Admin", "clean", "Activate the newly registered tenant", "Pass", "journey-audit-12.json", "TNT-2002 ACTIVE"),
    ("WF-08", "Company", "First administrator", "clean", "Save the company profile after tenant activation", "Pass", "journey-audit-12.json", "Northline Audit Hotels, Asia/Dhaka"),
    ("WF-09", "Company", "First administrator", "clean", "Create a hotel business", "Pass", "journey-audit-12.json", "Northline City Hotel BUS-1001 SETUP"),
    ("WF-10", "Organization", "First administrator", "clean", "Create the first site for the new business", "Pass", "journey-audit-15.json", "NL-01 Northline City saved after organization structure was enabled"),
    ("WF-11", "Workspace", "First administrator", "clean", "Start a blank workspace draft", "Pass", "journey-audit-13.json", "Draft created with no modules"),
    ("WF-12", "Workspace", "First administrator", "clean", "Apply the published hotel template without activating modules", "Pass", "journey-audit-14.json", "Draft modules copied; business activatedModules stayed empty"),
    ("WF-13", "Workspace", "First administrator", "clean", "Select an entitled hotel module into a draft", "Pass", "journey-audit-13.json", "Draft saved MOD-001 through MOD-006"),
    ("WF-14", "Readiness", "First administrator", "clean", "New business readiness lists remaining checks", "Pass", "journey-audit-14.json", "Workspace Configuring, 7/24 passed, site check failed with No site"),
    ("WF-15", "Hotel", "First administrator", "clean", "Configure property, rooms, rates, readiness, and activate the new workspace", "Not tested", "journey-audit-14.json", "Property page opened empty. Property creation through activation was not executed"),
    ("WF-16", "Hotel", "First administrator", "clean", "Invite an operational user and complete role assignment", "Not tested", "", "Not executed after the new business was created"),
    ("WF-17", "Hotel", "Nadia Islam", "harbor", "Harbor scenario starts without Harborline rooms", "Pass", "journey-audit-2.json", "Harbor rooms page did not show Harborline room 801"),
    ("WF-18", "Hotel", "Nadia Islam", "harbor", "Configured Harbor fixture is active with rooms and Laila grant", "Pass", "journey-audit-2.json", "Workspace ACTIVE, 3 rooms, room 204 present, Laila grant true"),
    ("WF-19", "Hotel", "Nadia Islam", "harbor", "River business does not show Harbor room 204", "Pass", "journey-audit-2.json", "Context bus-river, 0 river rooms, no Harbor Court"),
    ("WF-20", "Hotel", "Nadia Islam", "harbor", "Maintenance hold stores an active room restriction", "Pass", "journey-audit-2.json", "Room 301 restriction ACTIVE"),
    ("WF-21", "Reservations", "Nadia Islam", "harbor", "Reservation workspace stays closed without operational sign-in", "Pass", "journey-audit-3.json", "Nadia /reservations refused"),
    ("WF-22", "Reservations", "Laila", "harbor", "Operational Laila opens the Harbor reservation workspace", "Pass", "journey-audit-3.json", "Signed-in Laila opened /reservations for Harbor Court"),
    ("WF-23", "Reservations", "Laila", "harbor", "Create a reservation", "Not applicable", "docs/IMPLEMENTATION_TRACKER.md", "Reservation creation is outside the current simulation"),
    ("WF-24", "Readiness", "Nadia Islam", "harbor", "Attendance-only readiness treats hotel checks as not applicable", "Pass", "journey-audit-2.json", "Run recorded Pass after the page text matched not applicable. Stored excerpt is truncated to the shell"),
    ("WF-25", "Platform", "System Super Admin", "harborline", "Suspend and restore North Pier Suites", "Pass", "journey-audit-5.json", "TEN-1004 SUSPENDED then ACTIVE"),
    ("WF-26", "Attendance", "Employee", "harborline", "Record the next clock action", "Pass", "journey-audit.json", "CLOCK IN raised attendance events from 7 to 8"),
    ("WF-27", "Attendance", "Employee and HR", "harborline", "Submit and approve a same-day attendance correction", "Pass", "journey-audit-2.json", "COR-2 APPROVED and ar-rafiul-yday clockIn changed. Shift link was cleared; see BUG-007"),
    ("WF-28", "Leave", "HR Admin", "harborline", "HR creates leave and approval updates the leave record", "Pass", "journey-audit-5.json and journey-audit-6.json", "LV-4 PENDING then APPROVED"),
    ("WF-29", "Leave", "Employee", "harborline", "Employee requests leave from the schedule", "Fail", "journey-audit-12.json", "Request leave is shown; /m/leaveRequests/new returns 403"),
    ("WF-30", "Leave", "Employee", "harborline", "Approved leave changes the affected roster", "Not tested", "journey-audit-6.json", "LV-4 covered 2026-12-29 to 2026-12-30. Schedule still showed those shifts as SCHEDULED. Roster update rule was not separately verified"),
    ("WF-31", "Access", "Company Admin and Employee", "harborline", "Suspended user cannot clock", "Pass", "journey-audit-5.json", "user-rafiul SUSPENDED; clock page ACCOUNT_INACTIVE; events stayed 7"),
    ("WF-32", "Workforce", "HR Admin", "harborline", "Edit shifts and rosters", "Not tested", "", "Schedule opened. Shift and roster edits were not executed"),
    ("WF-33", "Modules", "Company Admin", "harborline", "Deactivating Attendance stops a new clock action", "Pass", "journey-audit-3.json", "Attendance INACTIVE; clock events stayed 7"),
    ("WF-34", "Facility", "Employee", "harborline", "Employee creates a service request from the request form", "Fail", "journey-audit-12.json", "Location list showed No data. Location is required"),
    ("WF-35", "Facility", "Facility Technician", "harborline", "Asset scan issue report creates a service request", "Pass", "journey-audit-2.json", "SR-1185 NEW"),
    ("WF-36", "Housekeeping", "Housekeeping Staff and Supervisor", "harborline", "Issue, rework, resubmit, and pass a room", "Pass", "journey-audit.json", "HK-801 READY, room 801 READY, SR-1185 NEW"),
    ("WF-37", "Facility", "Facility Supervisor", "harborline", "Triage converts the housekeeping issue request", "Pass", "journey-audit-2.json", "SR-1185 CONVERTED to work order wo-gzpnbsmlei"),
    ("WF-38", "Facility", "Facility Technician and Supervisor", "harborline", "Hold, resume, complete, and verify WO-5522", "Pass", "journey-audit-8.json", "WO-5522 CLOSED and source request RESOLVED"),
    ("WF-39", "Facility", "Facility Supervisor", "harborline", "Verify seeded WO-5510", "Pass", "journey-audit-8.json", "WO-5510 CLOSED"),
    ("WF-40", "Meetings", "Meeting Organizer", "harborline", "Book a meeting room and refuse an overlap", "Fail", "journey-audit-11.json", "Meeting room list showed No data while 17 room-like locations exist. Conflict check blocked"),
    ("WF-41", "Meetings", "Meeting Organizer", "harborline", "Save minutes on MTG-301", "Pass", "journey-audit-8.json", "Minutes text persisted: Audit minutes for the morning huddle."),
    ("WF-42", "Meetings", "Meeting Organizer", "harborline", "Add an action item and convert it to a task", "Pass", "journey-audit-15.json", "Action item assigned to emp-10; TSK-2407 OPEN"),
    ("WF-43", "Meetings", "Meeting Organizer and Employee", "harborline", "Assign the meeting action item to Rafiul and open it as the employee", "Fail", "journey-audit-10.json", "Assignee list contained only HL-010 Arif Hossain"),
    ("WF-44", "Approvals", "Approver", "harborline", "Approve a pending item and update the source record", "Pass", "journey-audit.json", "APR-771 APPROVED; lv-sumaiya-dec APPROVED; audit hit"),
    ("WF-45", "Lost and found", "Housekeeping Supervisor", "harborline", "Store and claim a found item", "Pass", "journey-audit.json", "LF-0002 STORED then CLAIMED"),
    ("WF-46", "Inbox", "Employee", "harborline", "Mark one inbox item read", "Pass", "journey-retest.json", "Unread count 3 to 2"),
    ("WF-47", "Search", "Company Admin", "harborline", "Global search finds Rafiul", "Pass", "journey-audit-2.json", "Search result opened"),
    ("WF-48", "Reports", "Company Admin", "harborline", "Export a report file", "Not tested", "journey-audit-2.json", "Export CSV and Print controls were visible. Downloaded file contents were not checked"),
    ("WF-49", "Audit", "Security Admin", "harborline", "Export audit history", "Pass", "journey-audit-2.json", "audit.export count 1 to 2"),
    ("WF-50", "Integrations", "Integration Admin", "harborline", "Create a webhook", "Pass", "journey-audit-6.json", "WH-02 ACTIVE"),
    ("WF-51", "Integrations", "Integration Admin", "harborline", "Retry a dead-letter event on a healthy connector", "Pass", "journey-audit-2.json", "EVT-905 DELIVERED"),
    ("WF-52", "Integrations", "Integration Admin", "harborline", "Repair the payroll connector and deliver the failed event", "Pass", "journey-audit-6.json", "INT-PAY HEALTHY; event DELIVERED"),
    ("WF-53", "Offline", "Employee", "harborline", "Queue an offline clock action and sync it", "Pass", "journey-audit-2.json", "Events stayed 7 while offline and became 8 after sync"),
    ("WF-54", "Offline", "Housekeeping or Facility", "harborline", "Queue an offline cleaning or work-order action", "Not tested", "", "Only offline clock was executed"),
    ("WF-55", "Security", "Security Admin", "harborline", "Revoke an active session", "Pass", "journey-audit-5.json", "SES-11 REVOKED"),
    ("WF-56", "Session", "HR Admin", "harborline", "Reload restores the selected actor", "Pass", "journey-audit-2.json", "HR actor restored after reload"),
    ("WF-57", "Session", "Company Admin and first administrator", "harborline and clean", "Sign out of the current session", "Fail", "journey-audit-12.json", "No Sign out or Log out control on the signed-in shell"),
    ("WF-58", "Housekeeping", "Housekeeping Supervisor", "harborline", "Create a consumable", "Pass", "journey-audit-5.json", "CON-5 ACTIVE quantity 12"),
    ("WF-59", "Communications", "Company Admin", "harborline", "Publish an announcement", "Not tested", "", "Announcements page was not exercised"),
    ("WF-60", "Integrations", "Integration Admin", "harborline", "Revoke an API client", "Not tested", "", "Client list was not exercised"),
    ("WF-61", "Security", "Security Admin", "harborline", "Wipe or retire a device", "Not tested", "", "Device actions were not exercised"),
    ("WF-62", "Roles", "Company Admin", "harborline", "Create a custom role and confirm effective access", "Not tested", "", "Role editor was inventoried and not executed"),
    ("WF-63", "Access", "Multiple", "harborline", "Unauthorized direct routes are refused", "Pass", "journey-audit-3.json", "Eight unauthorized routes returned denied"),
    ("WF-64", "Platform", "System Super Admin", "harborline", "Open global integration monitoring from the platform menu", "Fail", "journey-audit-7.json", "/m/integrationEvents returned 403"),
    ("WF-65", "Hotel", "First administrator", "clean", "New business rooms page does not show Harborline room 801", "Pass", "journey-audit-12.json", "Empty room list; no Harborline room"),
    ("WF-66", "Theme", "System Super Admin", "harborline", "Switch the shell to the dark theme", "Pass", "browser-results.json", "data-theme=dark"),
    ("WF-67", "Workforce", "Company Admin", "harborline", "Register an employee and send an invitation", "Not tested", "", "Employee create and invitation were not executed"),
    ("WF-68", "Tasks", "Employee", "harborline", "Start and complete an assigned task", "Not tested", "", "Converted task TSK-2407 was created. Employee execution was not completed"),
    ("WF-69", "Attendance", "Company Admin", "harborline", "Deactivate attendance submodule SUB-0046 and confirm clock commands stop", "Not tested", "", "Not re-clicked in this audit"),
    ("WF-70", "Platform", "System Super Admin", "clean", "Change a recorded entitlement after registration", "Not tested", "", "Registration recorded an entitlement. A later grant change was not executed"),
]


BUGS = [
    {
        "bug_id": "BUG-001",
        "module": "Platform integrations",
        "screen": "Global integration monitoring",
        "route": "/m/integrationEvents",
        "actor": "System Super Admin",
        "business": "Harborline seed and clean platform scope",
        "severity": "High",
        "priority": "P1",
        "preconditions": "Signed in as System Super Admin. Menu item Global integration monitoring is visible.",
        "steps": "Open /m/integrationEvents from the platform menu or by direct URL.",
        "expected": "The platform monitor opens the integration event list.",
        "actual": "The page returns 403 Forbidden. The actor remains outside the list.",
        "records": "Menu path /m/integrationEvents. Query ?status=FAILED,RETRYING also 403.",
        "impact": "The platform administrator cannot monitor failed integration events from the menu provided for that job.",
        "sources": "src/nav/menus.ts; src/metadata/lists.ts; src/auth/access.ts; src/auth/actors.ts",
        "cause": "The menu checks platform.integration.monitor. The route guard checks the list permission connect.event.view, which the platform actor does not have.",
        "correction": "Align the menu permission, list permission, and route guard for platform integration monitoring.",
        "regression": "System Super Admin opens /m/integrationEvents and sees event rows. Integration Admin still uses /connect/events.",
        "reproduction": "Reproduced",
    },
    {
        "bug_id": "BUG-002",
        "module": "Leave",
        "screen": "My schedule and leave create",
        "route": "/schedule and /m/leaveRequests/new",
        "actor": "Employee",
        "business": "Harborline Hospitality",
        "severity": "High",
        "priority": "P1",
        "preconditions": "Harborline seed. Actor Employee, Rafiul Islam, permission leave.request.",
        "steps": "Open /schedule. Follow Request leave. Observe /m/leaveRequests/new.",
        "expected": "The employee can open the leave request form and submit a request.",
        "actual": "The schedule shows Request leave. The destination returns 403 Forbidden.",
        "records": "Rafiul Islam emp-04. Existing leave LV-02 remains PENDING.",
        "impact": "Employee self-service leave cannot start. HR can still create leave.",
        "sources": "src/pages/WorkforcePages.tsx; src/auth/access.ts; src/metadata/lists.ts; src/metadata/modules.ts",
        "cause": "routeAccess refuses /m/leaveRequests when the actor lacks the list permission leave.manage, before the leave.request exception for /new is applied.",
        "correction": "Allow leave.request to open the employee leave list and create route, while keeping manager actions on leave.manage.",
        "regression": "Employee opens /m/leaveRequests/new from Request leave and can save a pending request. HR approval still works.",
        "reproduction": "Reproduced",
    },
    {
        "bug_id": "BUG-003",
        "module": "Meetings",
        "screen": "Create meeting",
        "route": "/meetings/new",
        "actor": "Meeting Organizer",
        "business": "Harborline Hospitality",
        "severity": "High",
        "priority": "P1",
        "preconditions": "Harborline seed contains meeting-capable locations, including the boardroom.",
        "steps": "Open /meetings/new as Meeting Organizer. Open Meeting room.",
        "expected": "Seeded meeting rooms are listed and a booking can be saved.",
        "actual": "The room list shows No data. A room booking and the overlap check cannot be completed.",
        "records": "17 locations with SPACE, ROOM, BUILDING, or FLOOR type were present in the isolated browser database.",
        "impact": "The meeting-room booking journey cannot reach a saved room reservation.",
        "sources": "src/pages/MeetingPages.tsx; src/store/api.ts; src/store/scope.ts; src/auth/actors.ts",
        "cause": "Meeting Organizer scope is OWN/TEAM with teamId null. inScope returns ownsRecord for locations, and location records are not owned by the organizer.",
        "correction": "Treat meeting rooms as site reference data for actors who can create meetings.",
        "regression": "Organizer selects the boardroom, saves a meeting, and a second overlapping booking is refused.",
        "reproduction": "Reproduced",
    },
    {
        "bug_id": "BUG-004",
        "module": "Facility requests",
        "screen": "Service request create",
        "route": "/m/serviceRequests/new",
        "actor": "Employee",
        "business": "Harborline Hospitality, Meridian Grand Dhaka",
        "severity": "High",
        "priority": "P1",
        "preconditions": "Harborline seed has 18 locations. Employee has facility.request.create. The form prefills site-mgd.",
        "steps": "Open Requests create. Open Site and Location. Attempt Create.",
        "expected": "The employee can choose a location at the assigned site and save the request.",
        "actual": "Site and Location lists show No data. Location is required, so the employee form cannot be saved. Asset scan can still create a request.",
        "records": "No new employee-form request was stored. SR-1185 was created from the asset scan path in a separate run.",
        "impact": "Employee self-service issue reporting from the request form is blocked.",
        "sources": "src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/store/scope.ts",
        "cause": "Employee scope OWN filters option rows through ownsRecord. Sites and locations are not owned records, so the dependent location list is empty.",
        "correction": "Return the employee's assigned site and its locations as reference options on the request form.",
        "regression": "Employee selects a Meridian location and Create stores a NEW request.",
        "reproduction": "Reproduced",
    },
    {
        "bug_id": "BUG-005",
        "module": "Meetings",
        "screen": "Meeting detail action items",
        "route": "/m/meetings/mt-1",
        "actor": "Meeting Organizer",
        "business": "Harborline Hospitality",
        "severity": "High",
        "priority": "P1",
        "preconditions": "MTG-301 organizer is Arif Hossain. Seed includes other active employees, including Rafiul Islam.",
        "steps": "Open MTG-301. Open the action-item Assignee list.",
        "expected": "The organizer can assign an action item to another employee, including Rafiul, and convert it to that employee's task.",
        "actual": "The assignee list contains only HL-010 Arif Hossain. An action item can be converted only for the organizer.",
        "records": "MTG-301. Later conversion created TSK-2407 assigned to emp-10.",
        "impact": "The documented meeting-to-employee-task handoff cannot be completed.",
        "sources": "src/pages/MeetingPages.tsx; src/store/api.ts; src/store/scope.ts; docs/DEMO_SCRIPT.md",
        "cause": "Employee options use the same OWN/TEAM ownership filter. The organizer teamId is null, so only the organizer employee record remains.",
        "correction": "Offer active employees the organizer is allowed to assign, at least within the organizer sites.",
        "regression": "Organizer assigns Rafiul, converts the item, and Employee opens the new task.",
        "reproduction": "Reproduced",
    },
    {
        "bug_id": "BUG-006",
        "module": "Session",
        "screen": "Application shell and first-administrator session",
        "route": "/",
        "actor": "Company Admin and first administrator",
        "business": "Harborline and newly registered Northline",
        "severity": "Medium",
        "priority": "P2",
        "preconditions": "A Harborline persona is selected, or a first administrator has signed in.",
        "steps": "Inspect the signed-in shell for Sign out or Log out.",
        "expected": "The signed-in user can end the session and return to sign-in.",
        "actual": "No Sign out or Log out control is present. Harborline personas can switch actors. The first-administrator session stays signed in.",
        "records": "First administrator Amina Audit after sign-in. Company Admin shell.",
        "impact": "A signed-in administrator cannot complete session management from the interface.",
        "sources": "src/layout/AppShell.tsx; src/pages/OnboardingPages.tsx",
        "cause": "The shell exposes actor switching and Demo tools. It does not expose a sign-out action.",
        "correction": "Add a sign-out action that clears the stored session and returns to sign-in.",
        "regression": "After sign-out, /company requires sign-in again and the previous session is not restored by reload.",
        "reproduction": "Reproduced",
    },
    {
        "bug_id": "BUG-007",
        "module": "Attendance",
        "screen": "Attendance correction approval",
        "route": "/corrections",
        "actor": "HR Admin",
        "business": "Harborline Hospitality",
        "severity": "Medium",
        "priority": "P2",
        "preconditions": "Seed record ar-rafiul-yday / ATT-04-20261227 has shiftId shift-fo-day. Rafiul has no roster row for yesterday.",
        "steps": "Employee submits COR-2 for 2026-12-27. HR approves it. Re-read the attendance record.",
        "expected": "Approval updates the corrected clock time and keeps the shift that belonged to that attendance record.",
        "actual": "clockInAt became 2026-12-27T09:30:00.000Z. status stayed LATE. shiftId and rosterId became null. lateMinutes became 375.",
        "records": "COR-2, ar-rafiul-yday, ATT-04-20261227",
        "impact": "The corrected attendance row loses its shift context. Late minutes also depend on the stored instant; the audit browser timezone was UTC, so the late-minute figure is not treated as a separate confirmed defect.",
        "sources": "src/store/api.ts; src/store/attendance.ts; src/data/seed.ts",
        "cause": "Approval recalculates the attendance record from rosterFor. Seed has no Rafiul roster for yesterday, so recalculation drops the shift that the seeded record already stored.",
        "correction": "Keep the existing shift when no roster is found, or seed the yesterday roster that the attendance record already references.",
        "regression": "Approving a correction on ATT-04-20261227 keeps shift-fo-day on the record.",
        "reproduction": "Reproduced",
    },
]


def workflow_rows():
    rows = []
    for item in WORKFLOWS:
        rows.append({
            "journey_id": item[0],
            "module": item[1],
            "actor": item[2],
            "scenario": item[3],
            "journey": item[4],
            "status": item[5],
            "evidence": item[6],
            "result": item[7],
        })
    return rows


def screen_rows():
    data = json.loads((EVIDENCE / "journey-audit-7.json").read_text())
    rows = []
    for index, screen in enumerate(data["screens"], start=1):
        failed = screen.get("forbidden") or screen.get("status") == "Fail"
        rows.append({
            "screen_id": f"SCR-{index:03d}",
            "module": "navigation",
            "actor": screen.get("actorId"),
            "route": screen.get("path"),
            "check": "Menu navigation opens for the actor",
            "status": "Fail" if failed else "Pass",
            "severity": "High" if failed else "",
            "evidence": "journey-audit-7.json",
            "notes": "Navigation only. Opening the screen is not a completed workflow. Field checks were not repeated on this row.",
        })
    extras = [
        ("SCR-X01", "Leave", "employee", "/m/leaveRequests/new", "Employee leave create route is authorized", "Fail", "High", "journey-audit-12.json", "403 Forbidden"),
        ("SCR-X02", "Meetings", "meeting_organizer", "/meetings/new", "Meeting room list contains seeded rooms", "Fail", "High", "journey-audit-11.json", "Dropdown text No data"),
        ("SCR-X03", "Facility requests", "employee", "/m/serviceRequests/new", "Location list contains seeded locations", "Fail", "High", "journey-audit-12.json", "Location dropdown No data"),
        ("SCR-X04", "Session", "company_admin", "/", "Signed-in shell offers sign out", "Fail", "Medium", "journey-audit-12.json", "No Sign out control"),
        ("SCR-X05", "Platform", "system_super_admin", "/m/tenants/register", "Registration wizard saves a customer", "Pass", "", "journey-audit-12.json", "TNT-2002 created"),
        ("SCR-X06", "Onboarding", "first administrator", "/invite/:token", "Invitation acceptance activates the administrator", "Pass", "", "journey-audit-12.json", "Admin ACTIVE"),
        ("SCR-X07", "Reports", "company_admin", "/reports", "Reports page opens and shows export controls", "Pass", "", "journey-audit-2.json", "Export file contents not checked"),
        ("SCR-X08", "Viewport", "system_super_admin", "/", "No page overflow at 1440, 1280, 768, and 390", "Pass", "", "browser-results.json", "Dashboard and tenants only"),
        ("SCR-X09", "Viewport", "employee", "/schedule", "No page overflow at 1440, 1280, 768, and 390", "Pass", "", "journey-audit-9.json", "Overflow check only"),
        ("SCR-X10", "Search", "company_admin", "/", "Search finds Rafiul", "Pass", "", "journey-audit-2.json", "Search journey"),
        ("SCR-X11", "Modules", "company_admin", "/m/employees", "Create, edit, and deactivate every employee field path", "Not tested", "", "", "Employee registration was not executed"),
        ("SCR-X12", "Roles", "company_admin", "/m/roles", "Create a custom role and save permissions", "Not tested", "", "", "Role editor not executed"),
        ("SCR-X13", "Hotel", "first administrator", "/hotel/properties", "Create the property for the new business", "Not tested", "", "journey-audit-14.json", "Page opened with no property"),
        ("SCR-X14", "Communications", "company_admin", "/communications/announcements", "Publish an announcement", "Not tested", "", "", "Not executed"),
        ("SCR-X15", "Keyboard", "company_admin", "/", "Keyboard operation of menus, dialogs, and forms", "Not tested", "", "", "Keyboard pass was not executed in this audit"),
    ]
    for item in extras:
        rows.append({
            "screen_id": item[0],
            "module": item[1],
            "actor": item[2],
            "route": item[3],
            "check": item[4],
            "status": item[5],
            "severity": item[6],
            "evidence": item[7],
            "notes": item[8],
        })
    browser = json.loads((EVIDENCE / "browser-results.json").read_text())
    control_count = 0
    labels = set()
    for screen in browser["screens"]:
        for button in screen.get("buttons") or []:
            if button:
                control_count += 1
                labels.add(button)
    rows.append({
        "screen_id": "SCR-CTL",
        "module": "controls",
        "actor": "menu sweep",
        "route": "157 actor menu screens",
        "check": "Visible button inventory",
        "status": "Pass",
        "severity": "",
        "evidence": "browser-results.json",
        "notes": f"{control_count} visible button instances and {len(labels)} unique labels were captured. Record-level buttons that appear only after opening a record are outside this count. Capture is not an execution of each button.",
    })
    return rows, control_count, len(labels)


def role_rows():
    browser = json.loads((EVIDENCE / "browser-results.json").read_text())
    rows = []
    for role in browser["roles"]:
        rows.append({
            "check_id": f"ROL-{role['actorId']}",
            "actor": role.get("title") or role["actorId"],
            "actor_id": role["actorId"],
            "route": "/",
            "check": "Dashboard opens after actor selection",
            "status": "Pass" if role.get("status") == "Pass" else role.get("status"),
            "evidence": "browser-results.json",
            "notes": role.get("dashboardHeading") or "",
        })
    denials = json.loads((EVIDENCE / "journey-audit-3.json").read_text())["roles"]
    for index, item in enumerate(denials, start=1):
        expected_deny = item.get("path") != "/m/employees"
        if item.get("actorId") == "meeting_organizer" and item.get("path") == "/m/employees":
            status = "Pass"
            note = "Opened. This actor has workforce.employee.view."
        elif item.get("denied"):
            status = "Pass"
            note = "Direct route was refused."
        else:
            status = "Fail"
            note = "Expected refusal was not observed."
        if item.get("path") == "/m/leaveRequests/new":
            status = "Fail"
            note = "Route was refused, and the employee is supposed to request leave. Recorded as BUG-002."
        rows.append({
            "check_id": f"DENY-{index:02d}",
            "actor": item.get("actorId"),
            "actor_id": item.get("actorId"),
            "route": item.get("path"),
            "check": "Direct navigation authorization",
            "status": status,
            "evidence": "journey-audit-3.json",
            "notes": note,
        })
    extras = [
        ("ROLE-X01", "System Super Admin", "system_super_admin", "/m/integrationEvents", "Authorized menu route opens", "Fail", "journey-audit-7.json", "403 despite menu visibility"),
        ("ROLE-X02", "Laila", "operational", "/reservations", "Operational sign-in opens Harbor reservations", "Pass", "journey-audit-3.json", "Harbor Court workspace opened"),
        ("ROLE-X03", "Nadia Islam", "first_admin", "/reservations", "First administrator cannot open reservations", "Pass", "journey-audit-3.json", "Route refused"),
        ("ROLE-X04", "Amina Audit", "first_admin", "/company", "Signed-in first administrator can open company setup", "Pass", "journey-audit-12.json", "Company form opened; save waited for tenant activation"),
        ("ROLE-X05", "Rafiul Islam", "employee", "/clock", "Suspended account cannot clock", "Pass", "journey-audit-5.json", "ACCOUNT_INACTIVE"),
        ("ROLE-X06", "Custom role", "custom", "/m/roles", "Custom role changes effective access", "Not tested", "", "Custom role was not created"),
        ("ROLE-X07", "Disabled customer", "first_admin", "/sign-in", "Suspended tenant blocks sign-in", "Not tested", "", "North Pier suspend was executed; suspended-tenant sign-in was not rechecked in this audit"),
        ("ROLE-X08", "Pending role", "operational", "/", "Accepted operational user stays without effective role until assignment", "Not tested", "", "From-scratch operational invitation was not executed"),
    ]
    for item in extras:
        rows.append({
            "check_id": item[0],
            "actor": item[1],
            "actor_id": item[2],
            "route": item[3],
            "check": item[4],
            "status": item[5],
            "evidence": item[6],
            "notes": item[7],
        })
    return rows


def main():
    inventory = inventory_rows()
    write_csv(AUDIT / "APPLICATION_FUNCTIONAL_INVENTORY.csv", inventory, list(inventory[0].keys()))
    workflows = workflow_rows()
    write_csv(AUDIT / "END_TO_END_WORKFLOW_TEST_MATRIX.csv", workflows, list(workflows[0].keys()))
    screens, control_count, label_count = screen_rows()
    write_csv(AUDIT / "SCREEN_AND_BUTTON_TEST_MATRIX.csv", screens, list(screens[0].keys()))
    roles = role_rows()
    write_csv(AUDIT / "ROLE_AND_PERMISSION_TEST_MATRIX.csv", roles, list(roles[0].keys()))
    write_csv(AUDIT / "CONSOLIDATED_BUG_REGISTER.csv", BUGS, list(BUGS[0].keys()))

    cases = []
    for row in workflows:
        cases.append({"id": row["journey_id"], "module": row["module"], "actor": row["actor"], "status": row["status"], "severity": "", "title": row["journey"], "kind": "workflow"})
    for row in screens:
        cases.append({"id": row["screen_id"], "module": row["module"], "actor": row["actor"], "status": row["status"], "severity": row["severity"], "title": row["check"], "kind": "screen"})
    for row in roles:
        cases.append({"id": row["check_id"], "module": "access", "actor": row["actor"], "status": row["status"], "severity": "High" if row["status"] == "Fail" else "", "title": row["check"], "kind": "role"})
    test_cases = list(cases)
    for bug in BUGS:
        cases.append({"id": bug["bug_id"], "module": bug["module"], "actor": bug["actor"], "status": "Fail", "severity": bug["severity"], "title": bug["actual"], "kind": "defect"})

    counts = Counter(case["status"] for case in test_cases)
    workflow_counts = Counter(row["status"] for row in workflows)
    executed_workflows = workflow_counts["Pass"] + workflow_counts["Fail"] + workflow_counts["Blocked"]
    summary = {
        "routes": sum(1 for row in inventory if row["kind"] == "route"),
        "personas": sum(1 for row in inventory if row["kind"] == "persona"),
        "seeded_roles": sum(1 for row in inventory if row["kind"] == "seeded-role"),
        "menus": sum(1 for row in inventory if row["kind"] == "menu"),
        "modules": sum(1 for row in inventory if row["kind"] == "module"),
        "forms": sum(1 for row in inventory if row["kind"] == "form"),
        "flows": sum(1 for row in inventory if row["kind"] == "guided-flow"),
        "menu_screens": 157,
        "control_instances": control_count,
        "control_labels": label_count,
        "workflows": len(workflows),
        "workflow_counts": dict(workflow_counts),
        "workflow_completion_rate": round(100 * workflow_counts["Pass"] / executed_workflows, 1) if executed_workflows else 0,
        "workflow_completion_denominator": executed_workflows,
        "cases": len(test_cases),
        "case_counts": dict(counts),
        "executed_cases": counts["Pass"] + counts["Fail"] + counts["Blocked"],
        "coverage": round(100 * (counts["Pass"] + counts["Fail"] + counts["Blocked"]) / len(test_cases), 1),
        "dashboard_rows": len(cases),
        "defects": Counter(bug["severity"] for bug in BUGS),
    }
    (AUDIT / "evidence" / "audit-metrics.json").write_text(json.dumps(summary, indent=2))

    payload = json.dumps(cases)
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>WorkzenX independent functional audit</title>
  <style>
    body {{ font-family: sans-serif; margin: 24px; color: #1f1f1f; }}
    .filters {{ display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }}
    table {{ border-collapse: collapse; width: 100%; }}
    th, td {{ border: 1px solid #d9d9d9; padding: 6px 8px; text-align: left; vertical-align: top; }}
    th {{ background: #f5f5f5; }}
    .Fail {{ color: #a8071a; }}
    .Pass {{ color: #237804; }}
  </style>
</head>
<body>
  <h1>WorkzenX independent functional audit</h1>
  <p>Audit of revision bd4c209. Opening a screen is not a workflow pass. Unexecuted cases stay Not tested.</p>
  <p>Cases: {summary['cases']}. Passed: {counts['Pass']}. Failed: {counts['Fail']}. Blocked: {counts['Blocked']}. Not tested: {counts['Not tested']}. Not applicable: {counts['Not applicable']}.</p>
  <div class="filters">
    <label>Module <select id="module"><option value="">All</option></select></label>
    <label>Actor <select id="actor"><option value="">All</option></select></label>
    <label>Severity <select id="severity"><option value="">All</option><option>High</option><option>Medium</option><option>Low</option><option>Critical</option></select></label>
    <label>Status <select id="status"><option value="">All</option><option>Pass</option><option>Fail</option><option>Blocked</option><option>Not tested</option><option>Not applicable</option></select></label>
  </div>
  <table>
    <thead><tr><th>ID</th><th>Kind</th><th>Module</th><th>Actor</th><th>Status</th><th>Severity</th><th>Title</th></tr></thead>
    <tbody id="rows"></tbody>
  </table>
  <script>
    const cases = {payload};
    const moduleSelect = document.getElementById('module');
    const actorSelect = document.getElementById('actor');
    [...new Set(cases.map(row => row.module))].sort().forEach(value => moduleSelect.append(new Option(value, value)));
    [...new Set(cases.map(row => row.actor))].sort().forEach(value => actorSelect.append(new Option(value, value)));
    function render() {{
      const moduleValue = moduleSelect.value;
      const actorValue = actorSelect.value;
      const severityValue = document.getElementById('severity').value;
      const statusValue = document.getElementById('status').value;
      const body = document.getElementById('rows');
      body.innerHTML = '';
      cases.filter(row => (!moduleValue || row.module === moduleValue) && (!actorValue || row.actor === actorValue) && (!severityValue || row.severity === severityValue) && (!statusValue || row.status === statusValue)).forEach(row => {{
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${{row.id}}</td><td>${{row.kind}}</td><td>${{row.module}}</td><td>${{row.actor}}</td><td class="${{row.status}}">${{row.status}}</td><td>${{row.severity}}</td><td>${{row.title}}</td>`;
        body.append(tr);
      }});
    }}
    document.querySelectorAll('select').forEach(select => select.addEventListener('change', render));
    render();
  </script>
</body>
</html>
"""
    (AUDIT / "AUDIT_DASHBOARD.html").write_text(html)
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
