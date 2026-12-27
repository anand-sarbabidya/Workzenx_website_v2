#!/usr/bin/env python3
"""Build Pass 2 deliverables from stored evidence. Paths are project-relative."""
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = ROOT / "evidence"
PASS1 = ROOT.parent / "workzenx-independent-functional-audit"


def load(name):
    return json.loads((EVIDENCE / name).read_text())


def write_csv(name, fieldnames, rows):
    path = ROOT / name
    with path.open("w", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        for row in rows:
            writer.writerow({key: row.get(key, "") for key in fieldnames})


workflows = {row["id"]: row for row in load("workflow-execution.json")["results"]}
finish = {row["id"]: row for row in load("workflow-finish.json")["results"]}
workflows.update(finish)
clean = load("clean-journey.json")
routes = load("route-coverage-recheck.json")
cedar = load("cedar-admin-routes.json")
controls = load("control-execution.json")
inventory = load("control-inventory.json")
config = load("configuration-scenarios.json")
builder = load("builder-supplement.json")
roles = load("role-retry.json")
grant2 = load("entitlement-second-grant.json")

supplementary = [
    ("WF-15", "Hotel", "First administrator", "clean-cedarline", "Complete hotel configuration and activation", "Pass", "clean-journey.json", "Cedarline workspace WS-BUS-1001 ACTIVE, property PRP-BUS-1001 ACTIVE. Harbor fixture was not used."),
    ("WF-16", "Hotel", "First administrator and operational user", "clean-cedarline", "Operational invitation and role assignment", "Pass", "clean-journey.json", "Rafi Chowdhury accepted the invitation. The grant stayed ineffective until assignment, then became effective."),
    ("WF-30", "Leave", "HR / Workforce Admin", "harborline", "Approved leave and roster impact", "Fail", "workflow-execution.json", "LV-4 APPROVED for 2026-12-29. RST-03 stayed SCHEDULED. Leave approval does not rewrite roster rows."),
    ("WF-32", "Workforce", "HR / Workforce Admin", "harborline", "Shift and roster editing", "Pass", "workflow-execution.json", "Shift end changed from 18:00 to 17:30 and the roster note was saved."),
    ("WF-48", "Reports", "Company Admin and Employee", "harborline", "Report export and file contents", "Pass", "evidence/downloads/workzenx-reports-company_admin.csv", "Company CSV has 278 lines and scoped employees. Employee CSV has 73 lines and only HL-004."),
    ("WF-54", "Offline", "Housekeeping Staff", "harborline", "Offline cleaning synchronization", "Pass", "workflow-execution.json", "HK-801 inspection submit queued while offline, then became PENDING_INSPECTION after sync."),
    ("WF-59", "Communications", "Company Admin", "harborline", "Announcement publication", "Pass", "workflow-execution.json", "ANN-04 PUBLISHED and visible to the employee."),
    ("WF-60", "Integrations", "Integration Admin / Developer", "harborline", "API client revocation", "Pass", "workflow-execution.json", "CLI-01 REVOKED. CLI-02 stayed ACTIVE. Secret values were not recorded."),
    ("WF-61", "Security", "Security / Audit Admin", "harborline", "Device retirement or wipe", "Pass", "workflow-execution.json", "DEV-K1 WIPED. DEV-M6 stayed ACTIVE."),
    ("WF-62", "Roles", "Company Admin", "harborline", "Custom role creation", "Pass", "workflow-execution.json", "Role role-3fo1xf5tz5 saved with attendance.record.view. Effective access is recorded under ROLE-X06."),
    ("WF-67", "Workforce", "Company Admin", "harborline", "Employee registration and invitation", "Pass", "workflow-execution.json", "Employee HL-AUD-01 created PENDING. Operational invitation is WF-16."),
    ("WF-68", "Tasks", "Employee", "harborline", "Assigned task execution and completion", "Pass", "workflow-execution.json", "TSK-2401 moved from OPEN to PENDING_VERIFICATION. TSK-2402 stayed IN_PROGRESS."),
    ("WF-69", "Attendance", "Company Admin and Employee", "harborline", "Attendance submodule deactivation", "Pass", "workflow-finish.json", "After reload SUB-0046 stayed inactive, clock-in was refused, and history remained readable."),
    ("WF-70", "Platform", "System Super Admin", "clean-hillside", "Entitlement modification after registration", "Fail", "entitlement-second-grant.json", "The first grant added MOD-031 to ENT-2002 and did not activate it. A later grant of MOD-029 reported success but ENT-2002 still omitted MOD-029."),
    ("SCR-X11", "Modules", "Company Admin", "harborline", "Create, edit, and deactivate an employee", "Pass", "workflow-finish.json", "HL-AUD-02 created PENDING, activated, last name edited, then SUSPENDED. HL-005 stayed ACTIVE."),
    ("SCR-X12", "Roles", "Company Admin", "harborline", "Create a custom role and save permissions", "Pass", "workflow-execution.json", "Custom role saved."),
    ("SCR-X13", "Hotel", "First administrator", "clean-cedarline", "Create the property for the new business", "Pass", "clean-journey.json", "Cedarline Court PRP-BUS-1001 created and activated."),
    ("SCR-X14", "Communications", "Company Admin", "harborline", "Publish an announcement", "Pass", "workflow-execution.json", "ANN-04 PUBLISHED."),
    ("SCR-X15", "Keyboard", "Company Admin", "harborline", "Keyboard reachability", "Pass", "workflow-execution.json", "Tab moved focus. This is not full keyboard coverage of every dialog."),
    ("ROLE-X06", "Custom role", "Operational user", "harborline", "Custom role changes effective access", "Pass", "role-retry.json", "Audit reservation clerk grant became effective. Sign-in opened /reservations and /clock was refused. The linked employee picker did not select HL-016; the created account used emp-01."),
    ("ROLE-X07", "Disabled customer", "First administrator", "clean-hillside", "Suspended tenant blocks sign-in", "Pass", "configuration-scenarios.json", "Hillside tenant SUSPENDED. Sign-in failed and no session was stored."),
    ("ROLE-X08", "Pending role", "Operational user", "clean-cedarline", "Accepted operational user stays without effective role until assignment", "Pass", "clean-journey.json", "Pending sign-in landed on /. /reservations returned 403 until the role was assigned."),
    ("WF-27", "Attendance", "Employee and HR", "harborline", "Reassess correction approval in Asia/Dhaka", "Fail", "workflow-finish.json", "COR-2 APPROVED. Clock-in 2026-12-27 09:30 Asia/Dhaka. Status LATE. lateMinutes 15. shiftId and rosterId became null."),
    ("WF-49", "Audit", "Security / Audit Admin", "harborline", "Reassess audit export file contents", "Pass", "evidence/downloads/workzenx-audit.csv", "The CSV header and rows were read. Seeded refs AUD-5001, AUD-5002, and AUD-5011 were present. An audit-event count alone was not treated as proof."),
]
write_csv(
    "SUPPLEMENTARY_WORKFLOW_TEST_MATRIX.csv",
    ["case_id", "module", "actor", "scenario", "check", "status", "evidence", "result"],
    [dict(zip(["case_id", "module", "actor", "scenario", "check", "status", "evidence", "result"], row)) for row in supplementary],
)

route_rows = []
for row in routes["rows"]:
    note = ""
    if row["declaredRoute"] == "/hotel/rates":
        note = "Render error RangeError: Invalid time value when Harborline has no business date."
    elif row["classification"] == "redirect":
        note = "Legitimate report redirect to /reports."
    elif row["declaredRoute"] == "*":
        note = "Catch-all route. Missing page is the declared behavior."
    elif row["declaredRoute"] == "/reservations":
        note = "Company Admin is refused. Operational reservation access is a separate signed-in check."
    elif row["declaredRoute"] == "/attendance/employees":
        note = "Company Admin reached the route and the page refused attendance setup. HR opened the same route."
    elif row.get("alerts"):
        note = row["alerts"][0][:180]
    route_rows.append({
        "declared_route": row["declaredRoute"],
        "scenario": "harborline",
        "concrete_route": row["route"],
        "actor": row["actor"],
        "actor_shown": row.get("actorShown", ""),
        "landed": row["landed"],
        "classification": row["classification"],
        "prerequisite": row.get("prerequisite", ""),
        "heading": (row.get("headings") or [""])[0],
        "notes": note,
        "evidence": "evidence/route-coverage-recheck.json",
    })
for row in cedar["rows"]:
    route_rows.append({
        "declared_route": row["declaredRoute"],
        "scenario": "clean-cedarline",
        "concrete_route": row["route"],
        "actor": row["actor"],
        "actor_shown": row.get("actorShown", ""),
        "landed": row["landed"],
        "classification": row["classification"],
        "prerequisite": row.get("prerequisite", ""),
        "heading": (row.get("headings") or [""])[0],
        "notes": "Signed-in Cedarline first administrator. Harbor fixture was not used.",
        "evidence": "evidence/cedar-admin-routes.json",
    })
write_csv(
    "COMPLETE_ROUTE_COVERAGE.csv",
    ["declared_route", "scenario", "concrete_route", "actor", "actor_shown", "landed", "classification", "prerequisite", "heading", "notes", "evidence"],
    route_rows,
)

control_rows = []
for row in controls["results"]:
    result = row["result"]
    actual = row["actualAction"]
    if row["id"] == "CTL-SEARCH-EMP":
        result = "Not tested"
        actual = "The stored run typed a name without submitting the search. SchemaList applies search on submit. The intended filtered list was not verified in stored evidence."
    if row["id"] == "CTL-ROLE-SEARCH":
        result = "Requires additional evidence"
        actual = "Attendance remained visible after search. The stored check did not show that non-matching permissions were removed."
    if row["id"] == "CTL-TRIAGE-OPEN":
        result = "Requires additional evidence"
        actual = "The stored result lists toolbar labels and says a request reference was visible. The selected triage record change was not independently rechecked."
    if row["id"] == "CTL-APPROVAL-QUEUE":
        actual = "The approval queue opened. Opening the queue is not an approval decision."
    if row["id"] == "CTL-LEAVE-LIST":
        actual = "Approve was executed in WF-30. LV-4 became APPROVED. This control row does not claim a second approval click."
    if row["id"] == "CTL-COMPANY-CANCEL":
        result = "Not applicable"
        actual = "Cancel was not present on company setup. The company record stayed unchanged."
    control_rows.append({
        "control_id": row["id"],
        "screen": row["screen"],
        "route": row["route"],
        "actor": row["actor"],
        "label": row["label"],
        "required_state": row["requiredState"],
        "expected_action": row["expectedAction"],
        "actual_action": actual,
        "expected_destination": row["expectedDestination"],
        "actual_destination": row["actualDestination"],
        "expected_record_change": row["expectedRecordChange"],
        "verified_record_change": row["verifiedRecordChange"],
        "result": result,
        "evidence": row["evidence"],
    })

executed_labels = {row["label"] for row in control_rows}
workflow_controls = [
    ("CTL-WF-EXPORT-REPORT", "/reports", "Company Admin", "Export CSV", "Pass", "WF-48 read the downloaded company and employee CSV files."),
    ("CTL-WF-EXPORT-AUDIT", "/security/audit", "Security / Audit Admin", "Export Audit (CSV)", "Pass", "WF-49 read workzenx-audit.csv."),
    ("CTL-WF-PUBLISH-ANN", "/communications/announcements", "Company Admin", "Publish", "Pass", "WF-59 stored ANN-04 PUBLISHED."),
    ("CTL-WF-REVOKE-CLIENT", "/connect/clients", "Integration Admin / Developer", "Revoke client", "Pass", "WF-60 stored CLI-01 REVOKED and left CLI-02 ACTIVE."),
    ("CTL-WF-WIPE-DEVICE", "/m/devices", "Security / Audit Admin", "Wipe", "Pass", "WF-61 stored DEV-K1 WIPED and left DEV-M6 ACTIVE."),
    ("CTL-WF-SAVE-ROLE", "/m/roles", "Company Admin", "Save role", "Pass", "WF-62 stored the custom role."),
    ("CTL-WF-ASSIGN-ROLE", "/users/operational", "Company Admin", "Assign role", "Pass", "Clean journey and role retry made the grant effective."),
    ("CTL-WF-CLOCK", "/clock", "Employee", "CLOCK IN", "Pass", "SB-02 refused clock-in after SUB-0046 deactivation. SB-04 restored the clock control."),
    ("CTL-WF-DEACTIVATE-SUB", "/solution", "Company Admin", "Deactivate", "Pass", "SB-01 kept SUB-0046 inactive after refresh."),
    ("CTL-WF-REACTIVATE-SUB", "/solution", "Company Admin", "Reactivate", "Pass", "SB-04 restored SUB-0046 and the clock control."),
]
for item in workflow_controls:
    control_rows.append({
        "control_id": item[0], "screen": item[1], "route": item[1], "actor": item[2], "label": item[3],
        "required_state": "See the cited workflow", "expected_action": "Complete the labeled action and verify the stored result",
        "actual_action": item[5], "expected_destination": item[1], "actual_destination": item[1],
        "expected_record_change": "See the cited workflow", "verified_record_change": item[5],
        "result": item[4], "evidence": "workflow and builder evidence",
    })
    executed_labels.add(item[3])

for label in sorted({row["label"] for row in inventory["controls"]}):
    if label in executed_labels or label in {"Dark", "Demo tools", "Demo guide", "Dev / QA"}:
        continue
    control_rows.append({
        "control_id": f"CTL-UNTESTED-{label}",
        "screen": "Harborline inventory",
        "route": "multiple",
        "actor": "varies",
        "label": label,
        "required_state": "Not established in this pass",
        "expected_action": "Execute the control and verify the stored result",
        "actual_action": "Visible label captured. The control was not executed in Pass 2.",
        "expected_destination": "",
        "actual_destination": "",
        "expected_record_change": "",
        "verified_record_change": "Not verified",
        "result": "Not tested",
        "evidence": "evidence/control-inventory.json",
    })
write_csv(
    "ACTIONABLE_CONTROL_TEST_REGISTER.csv",
    ["control_id", "screen", "route", "actor", "label", "required_state", "expected_action", "actual_action", "expected_destination", "actual_destination", "expected_record_change", "verified_record_change", "result", "evidence"],
    control_rows,
)

findings = [
    ("F-01", "Effective operational roles redirecting automatically to Reservations", "Confirmed", "src/pages/OnboardingPages.tsx", "evidence/operational-findings.json", "Cedarline operational sign-in landed on /reservations after the grant was effective."),
    ("F-02", "Operational dashboards displaying unrelated Harbor reservation descriptions", "Confirmed", "src/pages/DashboardPage.tsx; src/pages/ReservationWorkspacePage.tsx; src/store/invitations.ts", "evidence/operational-findings.json", "Cedarline Court dashboard and reservation workspace used Harbor reservation wording."),
    ("F-03", "Operational credentials persisted in plaintext", "Confirmed", "src/store/invitations.ts", "evidence/operational-findings.json", "The operational user record has a credential field. The value was not recorded. The first-administrator credential is stored as a hash."),
    ("F-04", "Invalid authenticated sessions falling back to demonstration personas", "Confirmed", "src/context/AppContext.tsx", "evidence/findings-runtime.json", "An operational session for a missing user left the Harborline Company Admin persona on screen."),
    ("F-05", "Attendance incorrectly described as commercially unavailable after selection", "Confirmed", "src/pages/OnboardingPages.tsx", "configuration-scenarios.json", "Northbank entitled and activated MOD-031. The ready page still said Attendance stays unavailable because Attendance was not entitled."),
    ("F-06", "Returning first administrators redirected to onboarding completion", "Confirmed", "src/pages/OnboardingPages.tsx", "evidence/cedar-admin-routes.json", "A returning Cedarline first-administrator sign-in landed on /onboarding/ready after company setup already existed."),
    ("F-07", "Generic sign-in instructions assuming that every user is a first administrator", "Confirmed", "src/pages/OnboardingPages.tsx", "evidence/findings-runtime.json", "The sign-in page tells every visitor to use the first administrator email."),
    ("F-08", "Missing sign-out functionality", "Confirmed", "src/layout/AppShell.tsx", "evidence/operational-findings.json", "No Sign out or Log out control was visible for the Cedarline operational session or the first administrator. This remains BUG-006."),
]
write_csv(
    "PREVIOUS_FINDINGS_RECONCILIATION.csv",
    ["finding_id", "finding", "classification", "source", "runtime_evidence", "notes"],
    [dict(zip(["finding_id", "finding", "classification", "source", "runtime_evidence", "notes"], row)) for row in findings],
)

requirements = [
    ("REQ-01", "Stakeholder PDF", "Actor-wise screens, permissions, and workflows", "Partially aligned", "Actor menus and many workflows exist. Several permission and scope defects remain."),
    ("REQ-02", "Stakeholder PDF", "Laravel backend is authoritative", "Not implemented", "The delivered application is a browser simulation. This is a documented implementation boundary, not a new defect."),
    ("REQ-03", "Stakeholder PDF", "List search, filter, sort, and pagination", "Partially aligned", "Employee search works after the search is submitted. Not every list control was executed."),
    ("REQ-04", "Stakeholder PDF", "HR leave and on-leave status", "Partially aligned", "HR leave approval updates the leave record. Roster rewrite was not found as an explicit requirement."),
    ("REQ-05", "Stakeholder PDF", "Security audit export", "Aligned", "WF-49 read the exported audit CSV."),
    ("REQ-06", "Stakeholder PDF", "Offline queue for supported actions", "Partially aligned", "Offline clock and offline cleaning inspection were executed. Mobile offline behavior was not in this web audit."),
    ("REQ-07", "docs/IMPLEMENTATION_TRACKER.md", "Hotel property, rooms, rates, policies, readiness", "Aligned on the clean Cedarline journey", "The clean customer completed those screens through the UI."),
    ("REQ-08", "docs/IMPLEMENTATION_TRACKER.md", "Operational invitation after workspace activation", "Aligned", "WF-16 completed invitation, acceptance, and assignment on Cedarline."),
    ("REQ-09", "docs/IMPLEMENTATION_TRACKER.md", "Reservation creation", "Deferred", "The reservation workspace states that creating a reservation stays outside this simulation."),
    ("REQ-10", "docs/IMPLEMENTATION_TRACKER.md", "Night-audit close", "Deferred", "Business date is read-only. Night audit is not available."),
    ("REQ-11", "docs/qa/REVIEW.md", "Batch 19 invitation and builder claims", "Partially retested", "Pass 2 retested builder deactivation supplements. Prior review claims were not treated as this audit's results."),
    ("REQ-12", "Batches 1-10 source reports", "Original batch reports", "Unavailable", "Batch 1-10 report files were not present in this repository. The stakeholder PDF and current docs were used instead."),
    ("REQ-15", "Stakeholder PDF page 3", "Security audit export", "Aligned", "The Security / Audit Admin activity list includes Export audit. WF-49 read the exported CSV."),
    ("REQ-16", "Stakeholder PDF page 10", "HR leave, shifts and rosters, and on-leave dashboard count", "Partially aligned", "Leave approval stored LV-4 as APPROVED. The guide does not state that approval must rewrite a roster row."),
    ("REQ-17", "Stakeholder PDF page 1", "Laravel is authoritative", "Not implemented", "The delivered application is a browser simulation. This remains a documented boundary."),
    ("REQ-18", "docs/IMPLEMENTATION_TRACKER.md", "Operational invitation after workspace activation", "Aligned", "SCR-A15 and SCR-A17 are implemented. Cedarline completed invitation, acceptance, and assignment."),
    ("REQ-19", "docs/qa/REVIEW.md", "Night audit is outside this simulation", "Deferred", "Business date is read-only. Night-audit close was not classified as a bug."),
    ("REQ-20", "src/data/templateSeed.ts", "Attendance template includes required shared services", "Partially aligned", "The attendance template lists MOD-031, MOD-048, MOD-049, MOD-050, MOD-057, and SUB-0046. Registration still requires MOD-052 and MOD-053."),
    ("REQ-13", "Reviewed research proposals", "HRS-DEC-001 and HRS-DEC-003", "Not classified as bugs", "The implementation tracker records these as open decisions."),
    ("REQ-14", "Stakeholder PDF", "Definition of done includes forbidden and validation states", "Partially aligned", "Empty employee save showed validation. Registration refusal used a generic message."),
]
write_csv(
    "REQUIREMENT_TO_IMPLEMENTATION_MATRIX.csv",
    ["requirement_id", "source", "requirement", "alignment", "notes"],
    [dict(zip(["requirement_id", "source", "requirement", "alignment", "notes"], row)) for row in requirements],
)

pass1_bugs = list(csv.DictReader((PASS1 / "CONSOLIDATED_BUG_REGISTER.csv").open()))
new_bugs = [
    {"bug_id": "BUG-008", "module": "Reservations", "screen": "Operational dashboard and reservation workspace", "route": "/ and /reservations", "actor": "Operational reservation clerk", "business": "Cedarline Hotels", "severity": "Medium", "priority": "P2", "preconditions": "Clean Cedarline customer completed. Operational user signed in.", "steps": "Sign in as the Cedarline operational user. Open the dashboard and /reservations.", "expected": "The workspace describes Cedarline Court.", "actual": "The dashboard and reservation page used Harbor reservation wording, including Harbor Court reservations.", "records": "user-rhbxeo1jdi; prp-6pheutzr2o", "impact": "A newly onboarded hotel sees another property's reservation context.", "sources": "src/pages/DashboardPage.tsx; src/pages/ReservationWorkspacePage.tsx; src/store/invitations.ts", "cause": "Operational reservation copy is hardcoded to Harbor.", "correction": "Render the signed-in business and property names.", "regression": "Cedarline operational sign-in shows Cedarline Court and does not mention Harbor.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-009", "module": "Access", "screen": "Operational invitation acceptance", "route": "/invite/:token", "actor": "Operational user", "business": "Cedarline Hospitality", "severity": "High", "priority": "P1", "preconditions": "Operational invitation accepted.", "steps": "Accept an operational invitation. Inspect the stored user record without copying the credential value.", "expected": "The credential is stored as a hash, as the first-administrator credential is.", "actual": "The operational user record stores a credential field in plaintext. Sign-in compares that field directly.", "records": "Operational user record. Credential value omitted.", "impact": "Anyone who can read browser storage can read the operational demo credential.", "sources": "src/store/invitations.ts; src/store/onboarding.ts", "cause": "acceptOperationalInvite assigns user.credential.", "correction": "Store a hash and compare the hash at sign-in.", "regression": "Accepted operational user has no plaintext credential field.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-010", "module": "Session", "screen": "Application shell", "route": "/", "actor": "Company Admin demonstration persona", "business": "Harborline Hospitality", "severity": "High", "priority": "P1", "preconditions": "Harborline demo. Actor Company Admin stored.", "steps": "Store an operational session whose user id does not exist. Reload the dashboard.", "expected": "The invalid session is refused and the demonstration persona is not restored as the signed-in user.", "actual": "The page showed the Company Admin demonstration persona.", "records": "workzenx.demo.session with a missing user id", "impact": "An invalid authenticated session falls back to a demonstration persona.", "sources": "src/context/AppContext.tsx", "cause": "resolveActor returns the stored demonstration actor when the session user cannot be resolved.", "correction": "Clear the invalid session and require sign-in.", "regression": "A missing session user does not restore Company Admin.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-011", "module": "Onboarding", "screen": "Administrator ready page", "route": "/onboarding/ready", "actor": "First administrator", "business": "Northbank Attendance", "severity": "Medium", "priority": "P2", "preconditions": "Northbank entitled MOD-031 and activated Attendance.", "steps": "Sign in as the Northbank first administrator and read the ready page.", "expected": "The page describes the Attendance entitlement that was recorded.", "actual": "The page said Attendance stays unavailable because Attendance was not entitled.", "records": "Northbank entitlement included MOD-031. Activated modules included MOD-031.", "impact": "The administrator is told Attendance is unavailable after it was entitled and activated.", "sources": "src/pages/OnboardingPages.tsx", "cause": "AdminReadyPage uses a fixed sentence.", "correction": "Derive the Attendance sentence from the tenant entitlement and activation state.", "regression": "An Attendance-entitled tenant does not see the unavailable sentence.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-012", "module": "Onboarding", "screen": "Sign in", "route": "/sign-in", "actor": "First administrator", "business": "Cedarline Hospitality and Northbank Attendance", "severity": "Medium", "priority": "P2", "preconditions": "Company setup already saved.", "steps": "Sign in again as the first administrator.", "expected": "The administrator returns to the company workspace.", "actual": "Sign-in always navigated to /onboarding/ready.", "records": "Cedarline and Northbank first-administrator sessions", "impact": "A returning administrator is sent back to the onboarding completion page.", "sources": "src/pages/OnboardingPages.tsx", "cause": "Successful first-administrator sign-in always navigates to /onboarding/ready.", "correction": "Send a returning administrator to the company dashboard or company setup.", "regression": "Second sign-in after company save does not land on /onboarding/ready.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-013", "module": "Onboarding", "screen": "Sign in", "route": "/sign-in", "actor": "Any signing-in user", "business": "Clean customers", "severity": "Low", "priority": "P3", "preconditions": "Sign-in page open.", "steps": "Read the sign-in instructions.", "expected": "The instructions cover first administrators and operational users.", "actual": "The page says to use the first administrator email.", "records": "None", "impact": "Operational users are given instructions for a different account type.", "sources": "src/pages/OnboardingPages.tsx", "cause": "Sign-in copy is written only for the first administrator.", "correction": "State that the invited email and the credential set at acceptance are used.", "regression": "Sign-in copy does not say that every user is a first administrator.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-014", "module": "Hotel", "screen": "Rates and availability", "route": "/hotel/rates", "actor": "Company Admin", "business": "Harborline Hospitality", "severity": "High", "priority": "P1", "preconditions": "Harborline reset. No active property business date.", "steps": "Open /hotel/rates as Company Admin.", "expected": "The page explains that an active property is required.", "actual": "The page threw RangeError: Invalid time value and rendered no content.", "records": "Harborline route visit", "impact": "The rates screen crashes instead of showing the configuration prerequisite.", "sources": "src/pages/RatesCalendar.tsx", "cause": "The calendar builds dates from an empty business date.", "correction": "Skip date generation until a business date exists and show the prerequisite message.", "regression": "Harborline /hotel/rates shows the active-property message and does not throw.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-015", "module": "Platform", "screen": "Register customer", "route": "/m/tenants/register", "actor": "System Super Admin", "business": "Clean registration", "severity": "Medium", "priority": "P2", "preconditions": "Attendance and MOD-048, MOD-049, MOD-050, MOD-057 published. MOD-052 and MOD-053 not selected.", "steps": "Register an attendance customer without MOD-052 and MOD-053.", "expected": "The review names the missing shared services, and a refusal names those fields.", "actual": "The review said shared services were included where required. Registration stayed on the review step with only the generic message Please correct the highlighted fields.", "records": "No tenant created in that attempt", "impact": "An attendance registration can be refused without naming MOD-052 and MOD-053.", "sources": "src/pages/PlatformPages.tsx; src/store/onboarding.ts; src/data/catalogMap.ts", "cause": "The review checks shared services only when a MOD-00 module is selected. The server requires shared services for Attendance as well. Field errors are not shown on the review step.", "correction": "Use the same shared-service rule on the review step and show the returned field errors.", "regression": "Attendance registration without MOD-052 and MOD-053 names those modules before submit.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-016", "module": "Platform", "screen": "Tenant entitlements", "route": "/m/tenants/:id", "actor": "System Super Admin", "business": "Hillside Hotels", "severity": "High", "priority": "P1", "preconditions": "Hillside already entitled hotel modules and MOD-031.", "steps": "Publish MOD-029. Grant MOD-029 with a reason.", "expected": "The recorded entitlement keeps the earlier modules and adds MOD-029. The module stays inactive.", "actual": "The page said Module entitled. It is not active. ENT-2002 still omitted MOD-029. The earlier MOD-031 grant receipt gained MOD-029.", "records": "ENT-2002; ENT-7r2lf1; ENT-up3b0m", "impact": "A later entitlement change can report success without updating the recorded entitlement.", "sources": "src/store/onboarding.ts", "cause": "grantEntitlement updates the first entitlement row for the tenant. After the first grant, that row is the grant receipt.", "correction": "Update the RECORDED entitlement and keep grant receipts unchanged.", "regression": "A second grant adds the module to ENT-2002 and leaves earlier modules in place.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-017", "module": "Hotel configuration", "screen": "Roles and permissions", "route": "/m/roles", "actor": "First administrator", "business": "Cedarline Hotels", "severity": "Medium", "priority": "P2", "preconditions": "Cedarline first administrator Farhana Rahman is signed in.", "steps": "Assign a configuration role.", "expected": "The confirmation names the signed-in administrator.", "actual": "The button and success message say Assign to Nadia and Role assigned to Nadia.", "records": "Cedarline first administrator", "impact": "The assignment confirmation names a different person.", "sources": "src/pages/AccessPages.tsx", "cause": "The assignment label is hardcoded to Nadia.", "correction": "Name the current first administrator.", "regression": "Cedarline assignment confirmation names Farhana Rahman.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-018", "module": "Solution builder", "screen": "Workspace setup", "route": "/businesses/:id/setup", "actor": "First administrator", "business": "Cedarline Hotels and Hillside Hotel", "severity": "Medium", "priority": "P2", "preconditions": "Hotel template applied.", "steps": "Apply the hotel template and read the draft modules.", "expected": "Required shared services for the hotel draft are included or Add required adds them.", "actual": "The hotel template draft contained MOD-001 through MOD-006, MOD-049, and MOD-050. MOD-048 and MOD-057 were absent. The dependency step reported Missing: None. The clean journey added MOD-048 and MOD-057 manually.", "records": "Cedarline and Hillside drafts", "impact": "A hotel template can omit shared services that later readiness requires.", "sources": "src/data/templateSeed.ts; clean-journey.json; configuration-scenarios.json", "cause": "The published hotel template module list omits MOD-048 and MOD-057.", "correction": "Include the required shared services in the hotel template or make Add required add them.", "regression": "Applying the hotel template leaves MOD-048 and MOD-057 in the draft or lists them as missing.", "reproduction": "Reproduced"},
    {"bug_id": "BUG-019", "module": "Hotel", "screen": "Locations", "route": "/hotel/locations", "actor": "Company Admin", "business": "Harborline Hospitality", "severity": "Low", "priority": "P3", "preconditions": "Harborline reset. No building or floor exists.", "steps": "Open /hotel/locations as Company Admin.", "expected": "The empty state names the current company or property context.", "actual": "The page said No building or floor exists for Harbor Court. Create the property first.", "records": "Harborline route visit", "impact": "A Harborline administrator is told that Harbor Court is the missing property.", "sources": "src/pages/HotelPages.tsx; evidence/route-coverage-recheck.json", "cause": "The empty-state title is hardcoded to Harbor Court.", "correction": "Name the current property or state that no property is configured.", "regression": "Harborline /hotel/locations does not name Harbor Court.", "reproduction": "Reproduced"},
]
bug_fields = list(pass1_bugs[0].keys())
write_csv("UPDATED_CONSOLIDATED_BUG_REGISTER.csv", bug_fields, pass1_bugs + new_bugs)

print("generated csv deliverables", len(route_rows), len(control_rows), len(pass1_bugs) + len(new_bugs))
print("harbor classifications", {key: sum(1 for row in routes["rows"] if row["classification"] == key) for key in sorted({row["classification"] for row in routes["rows"]})})
print("control results", {key: sum(1 for row in control_rows if row["result"] == key) for key in sorted({row["result"] for row in control_rows})})
print("distinct labels", inventory["distinctLabels"])
print("grant2 recorded", grant2["recordedIncludesCandidate"])
print("role landing", roles.get("landing"), roles.get("reservationsOpen"))
print("config ids", [row["id"] for row in config["results"]])
print("builder", [(row["id"], row["status"]) for row in builder["results"]])
print("clean completed", clean["completed"], clean["identifiers"]["tenant"]["id"])
