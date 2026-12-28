# WorkzenX V1 Master End-to-End Onboarding Flow

This document describes the original WorkzenX application (V1) from the first visit through the first successful business operation. V1 is a frontend-only demonstration with fictional records stored in the browser. All behavior below comes from the V1 source, its original documentation and tests, and targeted V1 runtime checks.

Related documents: [V1_ACTOR_WISE_ONBOARDING_FLOWS](V1_ACTOR_WISE_ONBOARDING_FLOWS.md) · [V1_BUSINESS_CONFIGURATION_FLOWS](V1_BUSINESS_CONFIGURATION_FLOWS.md) · [V1_EXCEPTION_AND_RECOVERY_FLOWS](V1_EXCEPTION_AND_RECOVERY_FLOWS.md) · [V1_ONBOARDING_FLOW_DIAGRAMS](V1_ONBOARDING_FLOW_DIAGRAMS.md) · [Interactive guide](V1_COMPLETE_ONBOARDING_GUIDE.html) · [Coverage register](V1_ONBOARDING_COVERAGE_AND_GAPS.csv) · [Evidence register](V1_SOURCE_AND_EVIDENCE_REGISTER.csv)

Reading guide: arrows (->) show the order of actions. **[HANDOFF]** marks a change of actor, which in V1 is made with the Actor selector. **[PARTIAL]** marks a stage that is only partly implemented. **[BLOCKED]** marks a stage that cannot be completed. Verification status, evidence basis, and evidence references are in the collapsible technical notes.

<a id="archive"></a>
## Original application identity

| Item | Value |
| --- | --- |
| Original archive filename | workzenx-review.zip |
| Uploaded attachment | workzenx_review_original.zip (stored upload name workzenx_review_original_7677.zip; identical bytes) |
| SHA-256 | 1f344d7c570ec0ec1f7bddfca8d9eb6b4cfb9f9d3a12ddd6a76f958af75b9c8c |
| Archive size | 258982 bytes, 120 entries |
| Reference directory | workzenx-version-comparison/v1-original-source/ (read-only) |
| Package name | workzenx |
| Package version | 0.1.0 (private, type module) |
| Scripts | dev: vite --host 127.0.0.1 --port 4317; build: tsc -b && vite build; lint: oxlint; preview: vite preview --host 127.0.0.1 --port 4317; test: vitest run |
| Runtime dependencies | @ant-design/icons ^6.3.4, antd ^6.7.5, dayjs ^1.11.23, react ^19.3.1, react-dom ^19.3.1, react-router-dom ^7.18.8, recharts ^3.11.3 |
| Development dependencies | @testing-library/jest-dom ^8.0.0, @testing-library/react ^16.3.3, @testing-library/user-event ^14.6.15, @types/node ^26.6.12, @types/react ^19.3.4, @types/react-dom ^19.3.0, @vitejs/plugin-react ^6.3.1, jsdom ^31.3.0, oxlint ^1.98.0, typescript ~7.1.2, vite ^8.4.5, vitest ^5.1.2 |
| Environment | VITE_USE_MOCK_API=true; VITE_API_BASE_URL is empty |
| Data schema version | workzenx.demo.db.v1, schemaVersion 9 |
| Identifiable source revision | Contents match commit ee178ba, "Add first-visit demo guide, filtered KPI drill-downs, and print polish" (27 Dec 2026, 05:35 UTC+6) |

<a id="index"></a>
## Workflow index

### Master flow

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-001](#v1-wf-001) | Master end-to-end onboarding and operational flow | Primary | Partially implemented |

### Actor journeys

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-002](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-002) | System Super Admin | Primary | Partially implemented |
| [V1-WF-003](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-003) | Company Admin | Primary | Partially implemented |
| [V1-WF-004](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-004) | HR / Workforce Admin | Primary | Partially implemented |
| [V1-WF-005](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-005) | Employee | Primary | Partially implemented |
| [V1-WF-006](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-006) | Team Leader / Department Manager | Primary | Partially implemented |
| [V1-WF-007](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-007) | Property / Site Manager | Primary | Partially implemented |
| [V1-WF-008](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-008) | Housekeeping Supervisor | Primary | Implemented but not runtime-verified |
| [V1-WF-009](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-009) | Housekeeping Staff | Primary | Implemented but not runtime-verified |
| [V1-WF-010](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-010) | Facility Supervisor / Manager | Primary | Partially implemented |
| [V1-WF-011](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-011) | Facility Technician | Primary | Implemented but not runtime-verified |
| [V1-WF-012](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-012) | Meeting Organizer / Manager | Primary | Implemented but not runtime-verified |
| [V1-WF-013](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-013) | Approver / Verifier | Primary | Implemented but not runtime-verified |
| [V1-WF-014](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-014) | Integration Admin / Developer | Primary | Partially implemented |
| [V1-WF-015](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-015) | Security / Audit Admin | Primary | Implemented but not runtime-verified |
| [V1-WF-016](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-016) | Demonstration actor switching | Primary | Implemented but not runtime-verified |
| [V1-WF-017](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-017) | Returning visitor | Primary | Implemented but not runtime-verified |

### Business journeys

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-018](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-018) | Platform tenant and catalog configuration | Primary | Partially implemented |
| [V1-WF-019](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-019) | Company, site, and location configuration | Primary | Implemented and runtime-verified |
| [V1-WF-020](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-020) | Module configuration | Primary | Partially implemented |
| [V1-WF-021](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-021) | Employee registration and user access | Primary | Partially implemented |
| [V1-WF-022](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-022) | Workforce and attendance configuration | Primary | Partially implemented |
| [V1-WF-023](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-023) | Attendance correction loop | Primary | Implemented but not runtime-verified |
| [V1-WF-024](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-024) | Leave recording and approval | Primary | Implemented but not runtime-verified |
| [V1-WF-025](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-025) | Task assignment and verification loop | Primary | Implemented but not runtime-verified |
| [V1-WF-026](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-026) | Housekeeping cleaning and inspection loop | Primary | Implemented but not runtime-verified |
| [V1-WF-027](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-027) | Facility service request and work order loop | Primary | Implemented but not runtime-verified |
| [V1-WF-028](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-028) | Meeting to task loop | Primary | Implemented but not runtime-verified |
| [V1-WF-029](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-029) | Approval configuration and decision | Primary | Partially implemented |
| [V1-WF-030](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-030) | Communications configuration | Primary | Partially implemented |
| [V1-WF-031](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-031) | Integration configuration | Primary | Partially implemented |
| [V1-WF-032](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-032) | Site oversight and reporting | Primary | Partially implemented |

### Recovery workflows

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-033](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-033) | Restore a suspended tenant | Recovery | Partially implemented |
| [V1-WF-034](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-034) | Restore a suspended user | Recovery | Implemented but not runtime-verified |
| [V1-WF-035](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-035) | Reinstate a suspended employee | Recovery | Implemented but not runtime-verified |
| [V1-WF-036](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-036) | Invite a user saved without an invitation | Recovery | Partially implemented |
| [V1-WF-037](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-037) | Finish an integration after the wizard resets | Recovery | Partially implemented |
| [V1-WF-038](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-038) | Restore the demonstration workspace | Recovery | Implemented but not runtime-verified |

### Worked examples

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WX-001](#v1-wx-001) | A platform operator provisions and activates a tenant | Example | Implemented and runtime-verified |
| [V1-WX-002](#v1-wx-002) | A company administrator adds a site, an employee, and a user | Example | Implemented and runtime-verified |
| [V1-WX-003](#v1-wx-003) | An employee clocks in and corrects attendance | Example | Implemented and runtime-verified |
| [V1-WX-004](#v1-wx-004) | A team leader assigns and verifies a task | Example | Implemented and runtime-verified |
| [V1-WX-005](#v1-wx-005) | Housekeeping cleans and inspects a room | Example | Implemented and runtime-verified |
| [V1-WX-006](#v1-wx-006) | Facility resolves a service request | Example | Implemented and runtime-verified |
| [V1-WX-007](#v1-wx-007) | An integration administrator finishes a connection | Example | Implemented and runtime-verified |

### Shared stages

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-039](#v1-wf-039) | Open the application for the first time | Primary | Implemented and runtime-verified |
| [V1-WF-040](#v1-wf-040) | Switch demonstration actor | Primary | Implemented and runtime-verified |
| [V1-WF-041](#v1-wf-041) | Use the actor dashboard | Primary | Implemented but not runtime-verified |
| [V1-WF-042](#v1-wf-042) | Return to the workspace | Primary | Implemented and runtime-verified |
| [V1-WF-043](#v1-wf-043) | Find and open a record in a list | Primary | Implemented but not runtime-verified |
| [V1-WF-044](#v1-wf-044) | Edit an existing record | Alternative | Implemented but not runtime-verified |
| [V1-WF-045](#v1-wf-045) | Add and publish a catalog module | Primary | Partially implemented |
| [V1-WF-046](#v1-wf-046) | Create and activate a subscription plan | Primary | Implemented but not runtime-verified |
| [V1-WF-047](#v1-wf-047) | Provision a tenant | Primary | Partially implemented |
| [V1-WF-048](#v1-wf-048) | Activate a tenant | Primary | Partially implemented |
| [V1-WF-049](#v1-wf-049) | Add and activate a platform user | Primary | Implemented but not runtime-verified |
| [V1-WF-050](#v1-wf-050) | Create and enable a feature flag | Primary | Implemented but not runtime-verified |
| [V1-WF-051](#v1-wf-051) | Acknowledge a system health issue | Primary | Implemented but not runtime-verified |
| [V1-WF-052](#v1-wf-052) | Review subscriptions and platform audit | Primary | Implemented but not runtime-verified |
| [V1-WF-053](#v1-wf-053) | Save the company profile | Primary | Implemented and runtime-verified |
| [V1-WF-054](#v1-wf-054) | Create a site | Primary | Implemented and runtime-verified |
| [V1-WF-055](#v1-wf-055) | Add a location to a site | Primary | Implemented and runtime-verified |
| [V1-WF-056](#v1-wf-056) | Review and toggle company modules | Primary | Partially implemented |
| [V1-WF-057](#v1-wf-057) | Create a role | Primary | Partially implemented |
| [V1-WF-058](#v1-wf-058) | Register an employee | Primary | Implemented and runtime-verified |
| [V1-WF-059](#v1-wf-059) | Activate an employee | Primary | Implemented and runtime-verified |
| [V1-WF-060](#v1-wf-060) | Create and invite a user | Primary | Partially implemented |
| [V1-WF-061](#v1-wf-061) | Activate a user | Primary | Partially implemented |
| [V1-WF-062](#v1-wf-062) | Add an approval rule | Primary | Partially implemented |
| [V1-WF-063](#v1-wf-063) | Build a checklist template | Primary | Implemented and runtime-verified |
| [V1-WF-064](#v1-wf-064) | Review company integrations | Primary | Implemented and runtime-verified |
| [V1-WF-065](#v1-wf-065) | View the company audit log | Primary | Implemented but not runtime-verified |
| [V1-WF-066](#v1-wf-066) | Add a department | Primary | Implemented and runtime-verified |
| [V1-WF-067](#v1-wf-067) | Add a team | Primary | Implemented and runtime-verified |
| [V1-WF-068](#v1-wf-068) | Add a shift template | Primary | Implemented but not runtime-verified |
| [V1-WF-069](#v1-wf-069) | Add an attendance policy | Primary | Partially implemented |
| [V1-WF-070](#v1-wf-070) | Add a roster entry | Primary | Implemented and runtime-verified |
| [V1-WF-071](#v1-wf-071) | Clock in and out | Primary | Implemented and runtime-verified |
| [V1-WF-072](#v1-wf-072) | View my schedule | Primary | Partially implemented |
| [V1-WF-073](#v1-wf-073) | Request an attendance correction | Primary | Implemented and runtime-verified |
| [V1-WF-074](#v1-wf-074) | Review an attendance correction | Primary | Implemented and runtime-verified |
| [V1-WF-075](#v1-wf-075) | Record leave for an employee | Primary | Implemented but not runtime-verified |
| [V1-WF-076](#v1-wf-076) | Approve a leave request | Primary | Implemented and runtime-verified |
| [V1-WF-077](#v1-wf-077) | View my profile | Primary | Implemented but not runtime-verified |
| [V1-WF-078](#v1-wf-078) | Review team attendance | Primary | Implemented but not runtime-verified |
| [V1-WF-079](#v1-wf-079) | Assign a task | Primary | Implemented and runtime-verified |
| [V1-WF-080](#v1-wf-080) | Execute a task | Primary | Implemented and runtime-verified |
| [V1-WF-081](#v1-wf-081) | Verify a completed task | Primary | Implemented and runtime-verified |
| [V1-WF-082](#v1-wf-082) | Review team workload | Primary | Implemented but not runtime-verified |
| [V1-WF-083](#v1-wf-083) | View approvals as a manager | Primary | Partially implemented |
| [V1-WF-084](#v1-wf-084) | Assign rooms for cleaning | Primary | Implemented and runtime-verified |
| [V1-WF-085](#v1-wf-085) | Clean an assigned room | Primary | Implemented and runtime-verified |
| [V1-WF-086](#v1-wf-086) | Inspect a cleaned room | Primary | Implemented and runtime-verified |
| [V1-WF-087](#v1-wf-087) | Review housekeeping workload | Primary | Implemented but not runtime-verified |
| [V1-WF-088](#v1-wf-088) | Log a shift handover | Primary | Implemented and runtime-verified |
| [V1-WF-089](#v1-wf-089) | Log a lost and found item | Primary | Implemented but not runtime-verified |
| [V1-WF-090](#v1-wf-090) | Process a lost and found item | Primary | Implemented but not runtime-verified |
| [V1-WF-091](#v1-wf-091) | Add a consumable stock item | Primary | Implemented but not runtime-verified |
| [V1-WF-092](#v1-wf-092) | Submit a service request | Primary | Implemented and runtime-verified |
| [V1-WF-093](#v1-wf-093) | Triage a service request | Primary | Implemented and runtime-verified |
| [V1-WF-094](#v1-wf-094) | Dispatch a work order | Primary | Implemented and runtime-verified |
| [V1-WF-095](#v1-wf-095) | Execute a work order | Primary | Implemented and runtime-verified |
| [V1-WF-096](#v1-wf-096) | Verify a work order | Primary | Implemented and runtime-verified |
| [V1-WF-097](#v1-wf-097) | Scan an asset and report an issue | Primary | Implemented and runtime-verified |
| [V1-WF-098](#v1-wf-098) | View assets | Primary | Implemented but not runtime-verified |
| [V1-WF-099](#v1-wf-099) | Add a preventive maintenance plan | Primary | Partially implemented |
| [V1-WF-100](#v1-wf-100) | Monitor SLA and technician workload | Primary | Implemented but not runtime-verified |
| [V1-WF-101](#v1-wf-101) | Schedule a meeting | Primary | Implemented but not runtime-verified |
| [V1-WF-102](#v1-wf-102) | Record minutes and convert an action item | Primary | Implemented and runtime-verified |
| [V1-WF-103](#v1-wf-103) | View a meeting as a participant | Primary | Implemented but not runtime-verified |
| [V1-WF-104](#v1-wf-104) | Decide an approval | Primary | Implemented and runtime-verified |
| [V1-WF-105](#v1-wf-105) | Review decision history | Primary | Implemented but not runtime-verified |
| [V1-WF-106](#v1-wf-106) | Review site workforce and attendance | Primary | Partially implemented |
| [V1-WF-107](#v1-wf-107) | Reassign a site task | Primary | Implemented and runtime-verified |
| [V1-WF-108](#v1-wf-108) | Monitor site housekeeping and facility | Primary | Implemented but not runtime-verified |
| [V1-WF-109](#v1-wf-109) | Handle inbox notifications | Primary | Implemented but not runtime-verified |
| [V1-WF-110](#v1-wf-110) | Publish an announcement | Primary | Implemented and runtime-verified |
| [V1-WF-111](#v1-wf-111) | Read announcements | Primary | Implemented but not runtime-verified |
| [V1-WF-112](#v1-wf-112) | Maintain notification templates | Primary | Partially implemented |
| [V1-WF-113](#v1-wf-113) | Set notification preferences | Primary | Implemented but not runtime-verified |
| [V1-WF-114](#v1-wf-114) | Review delivery logs | Primary | Implemented but not runtime-verified |
| [V1-WF-115](#v1-wf-115) | Configure and enable an integration | Primary | Partially implemented |
| [V1-WF-116](#v1-wf-116) | Create an API client | Primary | Partially implemented |
| [V1-WF-117](#v1-wf-117) | Register a webhook | Primary | Partially implemented |
| [V1-WF-118](#v1-wf-118) | Add a field mapping | Primary | Partially implemented |
| [V1-WF-119](#v1-wf-119) | Add a sync rule | Primary | Partially implemented |
| [V1-WF-120](#v1-wf-120) | Retry an integration event | Primary | Implemented but not runtime-verified |
| [V1-WF-121](#v1-wf-121) | Review API usage | Primary | Implemented but not runtime-verified |
| [V1-WF-122](#v1-wf-122) | Review and export the audit trail | Primary | Implemented but not runtime-verified |
| [V1-WF-123](#v1-wf-123) | Revoke a session | Primary | Implemented and runtime-verified |
| [V1-WF-124](#v1-wf-124) | Wipe a device | Primary | Implemented but not runtime-verified |
| [V1-WF-125](#v1-wf-125) | Review security events, conflicts, and denied actions | Primary | Implemented but not runtime-verified |
| [V1-WF-126](#v1-wf-126) | Run and export reports | Primary | Implemented but not runtime-verified |
| [V1-WF-127](#v1-wf-127) | Search across records | Primary | Implemented and runtime-verified |
| [V1-WF-128](#v1-wf-128) | Use Mobile View | Alternative | Implemented and runtime-verified |
| [V1-WF-129](#v1-wf-129) | Follow a guided test flow | Alternative | Implemented but not runtime-verified |
| [V1-WF-130](#v1-wf-130) | Work offline and sync | Alternative | Implemented and runtime-verified |
| [V1-WF-131](#v1-wf-131) | Reset demonstration data | Recovery | Implemented and runtime-verified |

### Exception workflows

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-132](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-132) | Stored demonstration data is unreadable | Exception | Implemented but not runtime-verified |
| [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) | Page is outside the actor access | Exception | Implemented and runtime-verified |
| [V1-WF-134](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-134) | Unknown address | Exception | Implemented but not runtime-verified |
| [V1-WF-135](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-135) | Record is outside the actor data scope | Exception | Implemented but not runtime-verified |
| [V1-WF-136](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-136) | Action without permission | Exception | Implemented but not runtime-verified |
| [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) | Missing or invalid form input | Exception | Implemented and runtime-verified |
| [V1-WF-138](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-138) | Duplicate identifier | Exception | Implemented and runtime-verified |
| [V1-WF-139](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-139) | End before start | Exception | Implemented but not runtime-verified |
| [V1-WF-140](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-140) | Required comment is missing | Exception | Implemented but not runtime-verified |
| [V1-WF-141](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-141) | Required checklist items are incomplete | Exception | Implemented but not runtime-verified |
| [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) | Record changed before saving | Recovery | Implemented but not runtime-verified |
| [V1-WF-143](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-143) | No records in the current view | Exception | Implemented but not runtime-verified |
| [V1-WF-144](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-144) | Module is not entitled | Exception | Blocked or incomplete |
| [V1-WF-145](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-145) | Clock action refused | Exception | Implemented but not runtime-verified |
| [V1-WF-146](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-146) | Employee cannot request leave | Exception | Blocked or incomplete |
| [V1-WF-147](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-147) | No rooms available to assign | Exception | Partially implemented |
| [V1-WF-148](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-148) | Asset code not found | Exception | Implemented but not runtime-verified |
| [V1-WF-149](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-149) | Meeting room conflict | Exception | Implemented but not runtime-verified |
| [V1-WF-150](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-150) | Integration wizard resets after saving | Recovery | Partially implemented |
| [V1-WF-151](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-151) | Connection test fails | Exception | Implemented but not runtime-verified |
| [V1-WF-152](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-152) | One-time secret is not displayed | Exception | Partially implemented |
| [V1-WF-153](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-153) | Queued offline action conflicts | Recovery | Partially implemented |
| [V1-WF-154](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-154) | QA simulation is active | Recovery | Implemented but not runtime-verified |
| [V1-WF-155](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-155) | Mock API is disabled | Exception | Blocked or incomplete |

## Entry paths and workflow areas

Diagram: [V1-DG-012](V1_ONBOARDING_FLOW_DIAGRAMS.md#v1-dg-012)

| Area | Workflow | Description |
| --- | --- | --- |
| Default demonstration entry | [V1-WF-039](#v1-wf-039) | The first visit opens the seeded Harborline workspace as Company Admin. |
| Demonstration actor switching | [V1-WF-016](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-016) | The Actor selector moves between the 14 personas. |
| Platform administrative workflows | [V1-WF-002](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-002) | System Super Admin maintains platform records. |
| Company administrative workflows | [V1-WF-003](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-003) | Company Admin configures the seeded company. |
| Employee onboarding | [V1-WF-021](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-021) | Employees and users are registered and activated as records. |
| Operational workflows | [V1-WF-025](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-025) | Tasks, attendance, housekeeping, facility, meetings, and approvals run between personas. |
| Returning-user behavior | [V1-WF-017](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-017) | The same browser restores the last actor and stored data. |

## How access is controlled

Diagram: [V1-DG-011](V1_ONBOARDING_FLOW_DIAGRAMS.md#v1-dg-011)

| Control | Owner | Stage | Effect |
| --- | --- | --- | --- |
| Persona selection | Any demonstration actor | [V1-WF-040](#v1-wf-040) | The header Actor selector chooses one of 14 fixed personas. There is no sign-in. |
| Fixed permissions | Any demonstration actor | [V1-WF-043](#v1-wf-043) | Each persona carries a fixed permission list that decides routes and actions. |
| Data scope | Any demonstration actor | [V1-WF-041](#v1-wf-041) | Each persona sees only records inside its fixed scope. |
| Workflow state | Any demonstration actor | [V1-WF-044](#v1-wf-044) | Status changes only through workflow actions allowed from the current state. |

Company, user, role, tenant, and module records are stored data. They do not change the persona permissions used for access.

<a id="v1-wf-001"></a>
## V1-WF-001 Master end-to-end onboarding and operational flow

**Actor:** All V1 actors  
**Workflow type:** Primary  
**Diagram:** [V1-DG-001](V1_ONBOARDING_FLOW_DIAGRAMS.md#v1-dg-001)  

The V1 journey from the first visit through platform and company administration, employee registration, and the first successful operational action. All company work takes place in the seeded Harborline workspace, and each change of actor uses the Actor selector.

**Sequence**

[V1-WF-001.1](#v1-wf-001-1) Open the application for the first time (Company Admin)  
-> **[HANDOFF]** [V1-WF-001.2](#v1-wf-001-2) Enter as System Super Admin (System Super Admin)  
-> **[PARTIAL]** [V1-WF-001.3](#v1-wf-001-3) Add and publish a catalog module (System Super Admin)  
-> [V1-WF-001.4](#v1-wf-001-4) Create and activate a subscription plan (System Super Admin)  
-> **[PARTIAL]** [V1-WF-001.5](#v1-wf-001-5) Provision a tenant (System Super Admin)  
-> **[PARTIAL]** [V1-WF-001.6](#v1-wf-001-6) Activate a tenant (System Super Admin)  
-> **[HANDOFF]** [V1-WF-001.7](#v1-wf-001-7) Enter as Company Admin (Company Admin)  
-> [V1-WF-001.8](#v1-wf-001-8) Save the company profile (Company Admin)  
-> [V1-WF-001.9](#v1-wf-001-9) Create a site (Company Admin)  
-> [V1-WF-001.10](#v1-wf-001-10) Add a location to a site (Company Admin)  
-> **[PARTIAL]** [V1-WF-001.11](#v1-wf-001-11) Review and toggle company modules (Company Admin)  
-> **[PARTIAL]** [V1-WF-001.12](#v1-wf-001-12) Create a role (Company Admin)  
-> [V1-WF-001.13](#v1-wf-001-13) Register an employee (Company Admin)  
-> [V1-WF-001.14](#v1-wf-001-14) Activate an employee (Company Admin)  
-> **[PARTIAL]** [V1-WF-001.15](#v1-wf-001-15) Create and invite a user (Company Admin)  
-> **[PARTIAL]** [V1-WF-001.16](#v1-wf-001-16) Activate a user (Company Admin)  
-> **[PARTIAL]** [V1-WF-001.17](#v1-wf-001-17) Add an approval rule (Company Admin)  
-> [V1-WF-001.18](#v1-wf-001-18) Build a checklist template (Company Admin)  
-> **[HANDOFF]** [V1-WF-001.19](#v1-wf-001-19) Enter as HR / Workforce Admin (HR / Workforce Admin)  
-> [V1-WF-001.20](#v1-wf-001-20) Add a department (HR / Workforce Admin)  
-> [V1-WF-001.21](#v1-wf-001-21) Add a team (HR / Workforce Admin)  
-> [V1-WF-001.22](#v1-wf-001-22) Add a shift template (HR / Workforce Admin)  
-> **[PARTIAL]** [V1-WF-001.23](#v1-wf-001-23) Add an attendance policy (HR / Workforce Admin)  
-> [V1-WF-001.24](#v1-wf-001-24) Add a roster entry (HR / Workforce Admin)  
-> **[HANDOFF]** [V1-WF-001.25](#v1-wf-001-25) Enter as Employee (Employee)  
-> [V1-WF-001.26](#v1-wf-001-26) Clock in and out (Employee)  
-> **[HANDOFF]** [V1-WF-001.27](#v1-wf-001-27) Enter as Team Leader / Department Manager (Team Leader / Department Manager)  
-> [V1-WF-001.28](#v1-wf-001-28) Assign a task (Team Leader / Department Manager)  
-> **[HANDOFF]** [V1-WF-001.29](#v1-wf-001-29) Enter as Employee (Employee)  
-> [V1-WF-001.30](#v1-wf-001-30) Execute a task (Employee)  
-> **[HANDOFF]** [V1-WF-001.31](#v1-wf-001-31) Enter as Team Leader / Department Manager (Team Leader / Department Manager)  
-> [V1-WF-001.32](#v1-wf-001-32) Verify a completed task (Team Leader / Department Manager)  
-> **[HANDOFF]** [V1-WF-001.33](#v1-wf-001-33) Return to the workspace (Any demonstration actor)

<a id="v1-wf-001-1"></a>
### V1-WF-001.1 Open the application for the first time

Shared stage [V1-WF-039](#v1-wf-039) · Company Admin · `/` · Entry

<details><summary>Show the screen-level actions</summary>

Open the application address  
-> The system seeds the Harborline Hospitality demonstration data into browser storage  
-> The system uses the default actor Company Admin  
-> The Company Admin dashboard appears behind the Welcome to WorkzenX dialog  
-> Click Start exploring  
-> The dialog closes and the Company Admin dashboard is usable  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | A browser with no stored WorkzenX data |
| Navigation path | Open the application address |
| Route | `/` |
| Buttons | Start exploring; Demo guide |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Company Admin is used when no valid actor is stored. |
| Validation rules | None |
| Preconditions | The application is served with VITE_USE_MOCK_API=true. |
| Permission requirements | None. There is no sign-in. |
| System response | The Welcome to WorkzenX dialog explains the Actor switcher, Test Flows, Mobile View, Dev / QA, and Reset Demo Data. |
| State transitions | No stored data -&gt; seeded workspace; welcome dialog unseen -&gt; seen |
| Record changes | workzenx.demo.db.v1 is written with schemaVersion 9 and workzenx.ui.welcome is set to seen. |
| Next screen | Company Admin dashboard (/) |
| Next responsible actor | Company Admin |
| Completion condition | The dashboard is visible and the guide is dismissed. |

- Alternative paths
  - Demo guide in the header reopens the same dialog.
- Exceptions and recovery
  - [V1-WF-132](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-132) Stored demonstration data is unreadable -> Continue from the seeded workspace -&gt; Recreate any needed records
  - [V1-WF-155](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-155) Mock API is disabled -> Set VITE_USE_MOCK_API=true -&gt; Rebuild or restart the application

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-035](#v1-ev-035), [V1-EV-036](#v1-ev-036), [V1-EV-020](#v1-ev-020), [V1-EV-021](#v1-ev-021), [V1-EV-088](#v1-ev-088), [V1-EV-086](#v1-ev-086), [V1-EV-118](#v1-ev-118), [V1-EV-095](#v1-ev-095)

</details>

<a id="v1-wf-001-2"></a>
### V1-WF-001.2 Enter as System Super Admin

Shared stage [V1-WF-040](#v1-wf-040) · System Super Admin · `Any route -> /` · Entry

<details><summary>Show the screen-level actions</summary>

Click the Actor selector in the header  
-> Choose "System Super Admin · SYSTEM"  
-> The system shows "Switched to System Super Admin"  
-> The System Super Admin sidebar and dashboard open  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Any page in the workspace |
| Navigation path | Header &gt; Actor |
| Route | `Any route -> /` |
| Buttons | Actor selector |
| Form fields | Actor (choose "System Super Admin · SYSTEM") |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | All 14 personas are always available. |
| Validation rules | An unknown stored actor falls back to Company Admin. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | The workspace reloads for the chosen persona and opens its dashboard. |
| State transitions | Previous actor -&gt; selected actor |
| Record changes | workzenx.demo.actor stores the selected actor id. Business records are unchanged. |
| Next screen | Dashboard (/) |
| Next responsible actor | System Super Admin |
| Completion condition | The System Super Admin dashboard is shown. |

- Alternative paths
  - Test Flows offers Switch to actor for each guided step.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](#v1-ev-037), [V1-EV-080](#v1-ev-080), [V1-EV-019](#v1-ev-019), [V1-EV-085](#v1-ev-085), [V1-EV-086](#v1-ev-086), [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084)

</details>

<a id="v1-wf-001-3"></a>
### V1-WF-001.3 Add and publish a catalog module

Shared stage [V1-WF-045](#v1-wf-045) · System Super Admin · `/m/catalogModules -> /m/catalogModules/new -> /m/catalogModules/:id` · Platform administration

<details><summary>Show the screen-level actions</summary>

Open Module catalog in the sidebar  
-> Click Add catalog module  
-> Complete the Catalog module form, including Module name, Description  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new DRAFT record  
-> Click Publish  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes PUBLISHED  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Module catalog &gt; Add catalog module |
| Route | `/m/catalogModules -> /m/catalogModules/new -> /m/catalogModules/:id` |
| Buttons | Add catalog module; Create; Cancel; Publish; Return to draft; Edit; Save changes |
| Form fields | Module name (required); Description (required; textarea); Category (optional; default Business module) |
| Required and conditional inputs | Required: Module name, Description. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Module name, Description. A missing value shows "&lt;field&gt; is required." |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | platform.catalog.manage; edits need platform.catalog.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; DRAFT. Publish: DRAFT -&gt; PUBLISHED; Return to draft: PUBLISHED -&gt; DRAFT (comment required). |
| Record changes | One catalogModules record is added with a generated reference, and an audit event catalogModules.create is written. |
| Next screen | Record detail (/m/catalogModules/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The catalog module is PUBLISHED. |

- Alternative paths
  - Return to draft moves it back to DRAFT and requires a comment.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Partially implemented (Source-inferred). Evidence: [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-4"></a>
### V1-WF-001.4 Create and activate a subscription plan

Shared stage [V1-WF-046](#v1-wf-046) · System Super Admin · `/m/plans -> /m/plans/new -> /m/plans/:id` · Platform administration

<details><summary>Show the screen-level actions</summary>

Open Plans & subscriptions in the sidebar  
-> Click Create plan  
-> Complete the Plan form, including Plan name, Seats, Included modules  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new DRAFT record  
-> Click Activate plan  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Plans & subscriptions &gt; Create plan |
| Route | `/m/plans -> /m/plans/new -> /m/plans/:id` |
| Buttons | Create plan; Create; Cancel; Activate plan; Retire plan; Edit; Save changes |
| Form fields | Plan name (required); Seats (required; number); Monthly fee (optional; number); Included modules (required; Workforce / Attendance / Tasks / Housekeeping / Facility / Meetings / Connect / Security; multiSelect) |
| Required and conditional inputs | Required: Plan name, Seats, Included modules. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Plan name, Seats, Included modules. A missing value shows "&lt;field&gt; is required." Seats minimum 1. Monthly fee minimum 0. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | platform.plan.manage; edits need platform.plan.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; DRAFT. Activate plan: DRAFT or RETIRED -&gt; ACTIVE; Retire plan: ACTIVE -&gt; RETIRED (comment required). |
| Record changes | One plans record is added. Activation changes only that record. |
| Next screen | Record detail (/m/plans/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The plan is ACTIVE. |

- Alternative paths
  - Retire plan moves an ACTIVE plan to RETIRED and requires a comment.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Implemented but not runtime-verified (Source-inferred). Evidence: [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-5"></a>
### V1-WF-001.5 Provision a tenant

Shared stage [V1-WF-047](#v1-wf-047) · System Super Admin · `/m/tenants -> /m/tenants/new -> /m/tenants/:id` · Platform administration

<details><summary>Show the screen-level actions</summary>

Open Tenant / company provisioning in the sidebar  
-> Click Provision tenant  
-> Complete the Tenant form, including Company name, Contact email, Region, Plan  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new PROVISIONING record  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Tenant / company provisioning &gt; Provision tenant |
| Route | `/m/tenants -> /m/tenants/new -> /m/tenants/:id` |
| Buttons | Provision tenant; Create; Cancel; Activate tenant; Suspend tenant; Edit; Save changes |
| Form fields | Company name (required); Contact email (required; email); Region (required; South Asia / Middle East / Europe); Plan (required; from plans in any status) |
| Required and conditional inputs | Required: Company name, Contact email, Region, Plan. No conditional inputs. |
| Selection criteria | Plan: plans in any status. |
| Validation rules | Required: Company name, Contact email, Region, Plan. A missing value shows "&lt;field&gt; is required." Contact email must contain @. |
| Preconditions | At least one plan exists. |
| Permission requirements | platform.tenant.manage; edits need platform.tenant.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; PROVISIONING. Activate tenant: PROVISIONING or SUSPENDED -&gt; ACTIVE; Suspend tenant: ACTIVE -&gt; SUSPENDED (comment required). |
| Record changes | One tenants record with a new companyId is added. No company, user, or subscription is created. |
| Next screen | Record detail (/m/tenants/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | A tenant record exists in PROVISIONING. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Partially implemented (Runtime-verified). Evidence: [V1-EV-039](#v1-ev-039), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-6"></a>
### V1-WF-001.6 Activate a tenant

Shared stage [V1-WF-048](#v1-wf-048) · System Super Admin · `/m/tenants -> /m/tenants/:id` · Platform administration

<details><summary>Show the screen-level actions</summary>

Open Tenant / company provisioning in the sidebar  
-> Click Open on the record  
-> Click Activate tenant  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Tenant / company provisioning &gt; Open &gt; Activate tenant |
| Route | `/m/tenants -> /m/tenants/:id` |
| Buttons | Open; Activate tenant; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A record in PROVISIONING or SUSPENDED within the actor scope. |
| Validation rules | Allowed only from PROVISIONING or SUSPENDED. The record version must be current. |
| Preconditions | A record exists in PROVISIONING or SUSPENDED. |
| Permission requirements | platform.tenant.manage |
| System response | The action dialog closes and the detail page shows ACTIVE. |
| State transitions | PROVISIONING or SUSPENDED -&gt; ACTIVE |
| Record changes | The tenants record status, version, and workflow history are updated, and an audit event tenants.activate is written. |
| Next screen | Record detail (/m/tenants/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The tenant record shows ACTIVE. |

- Alternative paths
  - Suspend tenant moves ACTIVE to SUSPENDED and requires a comment. Activate tenant restores a SUSPENDED tenant.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid

Verification: Partially implemented (Runtime-verified). Evidence: [V1-EV-040](#v1-ev-040), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-7"></a>
### V1-WF-001.7 Enter as Company Admin

Shared stage [V1-WF-040](#v1-wf-040) · Company Admin · `Any route -> /` · Entry

**In this journey:** The new tenant cannot be entered, so the journey continues in the seeded company.

<details><summary>Show the screen-level actions</summary>

Click the Actor selector in the header  
-> Choose "Company Admin · COMPANY"  
-> The system shows "Switched to Company Admin"  
-> The Company Admin sidebar and dashboard open  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Any page in the workspace |
| Navigation path | Header &gt; Actor |
| Route | `Any route -> /` |
| Buttons | Actor selector |
| Form fields | Actor (choose "Company Admin · COMPANY") |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | All 14 personas are always available. |
| Validation rules | An unknown stored actor falls back to Company Admin. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | The workspace reloads for the chosen persona and opens its dashboard. |
| State transitions | Previous actor -&gt; selected actor |
| Record changes | workzenx.demo.actor stores the selected actor id. Business records are unchanged. |
| Next screen | Dashboard (/) |
| Next responsible actor | Company Admin |
| Completion condition | The Company Admin dashboard is shown. |

- Alternative paths
  - Test Flows offers Switch to actor for each guided step.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](#v1-ev-037), [V1-EV-080](#v1-ev-080), [V1-EV-021](#v1-ev-021), [V1-EV-085](#v1-ev-085), [V1-EV-086](#v1-ev-086), [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084)

</details>

<a id="v1-wf-001-8"></a>
### V1-WF-001.8 Save the company profile

Shared stage [V1-WF-053](#v1-wf-053) · Company Admin · `/company` · Company administration

<details><summary>Show the screen-level actions</summary>

Open Company setup  
-> Review the prefilled Harborline Hospitality Group values  
-> Edit the company fields  
-> Click Save company  
-> The system shows "Company setup saved"  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Company setup |
| Route | `/company` |
| Buttons | Save company |
| Form fields | Legal name (required); Trade name (required); Registration number (optional); Timezone (required; Asia/Dhaka / Asia/Dubai / Europe/London / UTC); Currency (optional; BDT / USD / AED / GBP); Contact email (required; email); Contact phone (optional; phone); Address (optional; textarea) |
| Required and conditional inputs | Required: Legal name, Trade name, Timezone, Contact email. No conditional inputs. |
| Selection criteria | The single seeded company record. |
| Validation rules | Required: Legal name, Trade name, Timezone, Contact email. A missing value shows "&lt;field&gt; is required." Maximum characters: Legal name 160, Trade name 120. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | core.tenant.configure |
| System response | "Company setup saved" appears. |
| State transitions | None |
| Record changes | The seeded companies record is updated and an audit event companies.update is written. |
| Next screen | Company setup (/company) |
| Next responsible actor | Company Admin |
| Completion condition | The updated profile is stored. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-041](#v1-ev-041), [V1-EV-104](#v1-ev-104), [V1-EV-096](#v1-ev-096), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-9"></a>
### V1-WF-001.9 Create a site

Shared stage [V1-WF-054](#v1-wf-054) · Company Admin · `/m/sites -> /m/sites/new -> /m/sites/:id` · Company administration

<details><summary>Show the screen-level actions</summary>

Open Sites & location hierarchy in the sidebar  
-> Click Create site  
-> Complete the Site form, including Site code, Site name, Timezone  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Sites & location hierarchy &gt; Create site |
| Route | `/m/sites -> /m/sites/new -> /m/sites/:id` |
| Buttons | Create site; Create; Cancel; Deactivate site; Activate site; Edit; Save changes |
| Form fields | Site code (required); Site name (required); Timezone (required; Asia/Dhaka / Asia/Dubai / Europe/London / UTC); Currency (optional; BDT / USD / AED / GBP); Address (optional; textarea); Active (optional; switch; default on) |
| Required and conditional inputs | Required: Site code, Site name, Timezone. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Site code, Site name, Timezone. A missing value shows "&lt;field&gt; is required." Maximum characters: Site code 20, Site name 120. Site code is stored in uppercase and must be unique in the company. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | core.tenant.configure; edits need core.tenant.configure |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE when Active is on, otherwise INACTIVE. Deactivate site: ACTIVE -&gt; INACTIVE (comment required); Activate site: INACTIVE -&gt; ACTIVE. |
| Record changes | One sites record is added with a generated reference, and an audit event sites.create is written. |
| Next screen | Record detail (/m/sites/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The site exists and is ACTIVE. |

- Alternative paths
  - Deactivate site and Activate site change the site status from the detail page.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again
  - [V1-WF-138](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-138) Duplicate identifier -> Enter a different identifier -&gt; Submit the form again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-042](#v1-ev-042), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-10"></a>
### V1-WF-001.10 Add a location to a site

Shared stage [V1-WF-055](#v1-wf-055) · Company Admin · `/m/sites/:id` · Company administration

<details><summary>Show the screen-level actions</summary>

Open the site detail  
-> In Location hierarchy click Add location  
-> Enter Location name and choose Location type  
-> Optionally choose Parent location  
-> Click the Add location submit button  
-> The system shows "Location added" and the location appears in the hierarchy  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Site detail (/m/sites/:id) |
| Navigation path | Sidebar &gt; Sites & location hierarchy &gt; Open &gt; Location hierarchy &gt; Add location |
| Route | `/m/sites/:id` |
| Buttons | Add location; Close form; Cancel |
| Form fields | Site (required; from sites); Location name (required); Location type (required; Building / Floor / Zone / Room / Space); Parent location (optional; from locations) |
| Required and conditional inputs | Required: Site, Location name, Location type. No conditional inputs. |
| Selection criteria | Parent location lists locations of the selected site. The saved location is always attached to the open site. |
| Validation rules | Required: Site, Location name, Location type. A missing value shows "&lt;field&gt; is required." Maximum characters: Location name 120. The parent must exist. |
| Preconditions | A site exists. |
| Permission requirements | core.tenant.configure |
| System response | "Location added" appears and the hierarchy lists the new location. |
| State transitions | New location -&gt; ACTIVE |
| Record changes | One locations record linked to the site is added. |
| Next screen | Site detail (/m/sites/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The location is listed under the site. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-042](#v1-ev-042), [V1-EV-015](#v1-ev-015), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-11"></a>
### V1-WF-001.11 Review and toggle company modules

Shared stage [V1-WF-056](#v1-wf-056) · Company Admin · `/modules` · Company administration

<details><summary>Show the screen-level actions</summary>

Open Module configuration  
-> Review Entitled, Activated, Membership, and Permission for each module  
-> Click Activate module on an inactive module  
-> Or click Deactivate module on an active module and confirm "Deactivate this module?" with Deactivate module  
-> The system shows "&lt;module&gt; is now &lt;status&gt;"  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Module configuration |
| Route | `/modules` |
| Buttons | Activate module; Deactivate module |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Eight seeded module configurations. Activation requires entitled. |
| Validation rules | A module that is not entitled is refused with "This module is not entitled on the current plan." |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | core.module.configure |
| System response | "&lt;module&gt; is now &lt;status&gt;" appears. |
| State transitions | INACTIVE -&gt; ACTIVE; ACTIVE -&gt; INACTIVE |
| Record changes | The moduleConfigs status and activated flag change and an audit event is written. |
| Next screen | Module configuration (/modules) |
| Next responsible actor | Company Admin |
| Completion condition | The module shows the new status. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-144](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-144) Module is not entitled -> Leave the module inactive; V1 has no screen to grant an entitlement

Verification: Partially implemented (Runtime-verified). Evidence: [V1-EV-045](#v1-ev-045), [V1-EV-065](#v1-ev-065), [V1-EV-104](#v1-ev-104), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-12"></a>
### V1-WF-001.12 Create a role

Shared stage [V1-WF-057](#v1-wf-057) · Company Admin · `/m/roles -> /m/roles/new -> /m/roles/:id` · Company administration

<details><summary>Show the screen-level actions</summary>

Open Roles & permissions in the sidebar  
-> Click Create role  
-> Complete the Role form, including Role name, Permissions  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Roles & permissions &gt; Create role |
| Route | `/m/roles -> /m/roles/new -> /m/roles/:id` |
| Buttons | Create role; Create; Cancel; Deactivate role; Activate role; Edit; Save changes |
| Form fields | Role name (required); Description (optional; textarea); Permissions (required; Configure tenant / Create users / Manage roles / Manage employees / View employees / Execute tasks / Approve / View audit; multiSelect) |
| Required and conditional inputs | Required: Role name, Permissions. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Role name, Permissions. A missing value shows "&lt;field&gt; is required." Maximum characters: Role name 80. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | core.role.manage; edits need core.role.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate role: ACTIVE -&gt; INACTIVE (comment required); Activate role: INACTIVE -&gt; ACTIVE. |
| Record changes | One roles record is added with a generated reference, and an audit event roles.create is written. |
| Next screen | Record detail (/m/roles/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The role exists and is selectable on user forms. |

- Alternative paths
  - Deactivate role removes it from the Roles selection on user forms; Activate role restores it.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Partially implemented (Runtime-verified). Evidence: [V1-EV-068](#v1-ev-068), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-13"></a>
### V1-WF-001.13 Register an employee

Shared stage [V1-WF-058](#v1-wf-058) · Company Admin · `/m/employees -> /m/employees/new -> /m/employees/:id` · Employee onboarding

<details><summary>Show the screen-level actions</summary>

Open Employees in the sidebar  
-> Click Add employee  
-> Complete the Employee form, including Employee No., First name, Employment type  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new PENDING record  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Employees &gt; Add employee |
| Route | `/m/employees -> /m/employees/new -> /m/employees/:id` |
| Buttons | Add employee; Create; Cancel; Activate; Place on leave; Return from leave; Suspend; Reinstate; Terminate; Edit; Save changes |
| Form fields | Employee No. (required); First name (required); Last name (optional); Work email (optional; email); Work phone (optional; phone); Employment type (required; Full time / Part time / Contract / Casual / Intern / Vendor); Job title (optional); Hire date (optional; date); Termination date (optional; shown when Hire date is filled; date); Attendance required (optional; switch; default on); Primary site (optional; from sites); Department (optional; from departments); Team (optional; from teams); Manager (optional; from ACTIVE or ON_LEAVE employees) |
| Required and conditional inputs | Required: Employee No., First name, Employment type. Conditional: Termination date (shown when Hire date is filled). |
| Selection criteria | Primary site: sites; Department: departments filtered by Primary site; Team: teams filtered by Department; Manager: ACTIVE or ON_LEAVE employees. |
| Validation rules | Required: Employee No., First name, Employment type. A missing value shows "&lt;field&gt; is required." Maximum characters: Employee No. 60, First name 100, Last name 100. Employee No. is stored in uppercase and must be unique. Work email must be valid and unique. Termination date cannot precede hire date. Department must belong to the site and Team to the department. |
| Preconditions | Sites, departments, and teams are optional selections. |
| Permission requirements | workforce.employee.create; edits need workforce.employee.update |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; PENDING. Activate: PENDING -&gt; ACTIVE; Place on leave: ACTIVE -&gt; ON_LEAVE (comment required); Return from leave: ON_LEAVE -&gt; ACTIVE; Suspend: ACTIVE or ON_LEAVE -&gt; SUSPENDED (comment required); Reinstate: SUSPENDED -&gt; ACTIVE; Terminate: ACTIVE or ON_LEAVE or SUSPENDED or PENDING -&gt; TERMINATED (comment required). |
| Record changes | One employees record is added. No user account is created. |
| Next screen | Record detail (/m/employees/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The employee record exists in PENDING. |

- Alternative paths
  - HR / Workforce Admin can perform the same steps from Employees.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again
  - [V1-WF-138](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-138) Duplicate identifier -> Enter a different identifier -&gt; Submit the form again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-043](#v1-ev-043), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-14"></a>
### V1-WF-001.14 Activate an employee

Shared stage [V1-WF-059](#v1-wf-059) · Company Admin · `/m/employees -> /m/employees/:id` · Employee onboarding

<details><summary>Show the screen-level actions</summary>

Open Employees in the sidebar  
-> Click Open on the record  
-> Click Activate  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Employees &gt; Open &gt; Activate |
| Route | `/m/employees -> /m/employees/:id` |
| Buttons | Open; Activate; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A record in PENDING within the actor scope. |
| Validation rules | Allowed only from PENDING. The record version must be current. |
| Preconditions | A record exists in PENDING. |
| Permission requirements | workforce.employee.update |
| System response | The action dialog closes and the detail page shows ACTIVE. |
| State transitions | PENDING -&gt; ACTIVE |
| Record changes | The employees record status, version, and workflow history are updated, and an audit event employees.activate is written. |
| Next screen | Record detail (/m/employees/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The employee is ACTIVE and appears in employee selections. |

- Alternative paths
  - Place on leave, Return from leave, Suspend, Reinstate, and Terminate manage later states.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-043](#v1-ev-043), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-15"></a>
### V1-WF-001.15 Create and invite a user

Shared stage [V1-WF-060](#v1-wf-060) · Company Admin · `/m/users -> /m/users/new -> /m/users/:id` · Employee onboarding

<details><summary>Show the screen-level actions</summary>

Open Users in the sidebar  
-> Click Create user  
-> Complete the User access form, including Login email, Display name, Roles, Data scope  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new INVITED record  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Users &gt; Create user |
| Route | `/m/users -> /m/users/new -> /m/users/:id` |
| Buttons | Create user; Create; Cancel; Send invite; Activate; Suspend; Reactivate; Edit; Save changes |
| Form fields | Login email (required; email); Display name (required); Linked employee (optional; from ACTIVE or ON_LEAVE employees); Roles (required; from ACTIVE grantable roles; multiSelect); Data scope (required; Own / Team / Department / Site / Company); Scope targets (required when Data scope is Site or Team or Department; shown when Data scope is Site or Team or Department; from teams, departments, or sites matching Data scope; multiSelect); Send invite (optional; switch; default on) |
| Required and conditional inputs | Required: Login email, Display name, Roles, Data scope. Conditional: Scope targets (required when Data scope is Site or Team or Department); Scope targets (shown when Data scope is Site or Team or Department). |
| Selection criteria | Linked employee: ACTIVE or ON_LEAVE employees; Roles: ACTIVE grantable roles; Scope targets: teams, departments, or sites matching Data scope. |
| Validation rules | Required: Login email, Display name, Roles, Data scope. A missing value shows "&lt;field&gt; is required." Maximum characters: Display name 120. Scope targets is required when Data scope is Site or Team or Department. Login email must be unique. At least one role is required. Platform roles cannot be granted. |
| Preconditions | An active role exists. A linked employee is optional. |
| Permission requirements | core.user.create; edits need core.user.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; INVITED when Send invite is on, otherwise CREATED. Send invite: CREATED or INVITED -&gt; INVITED; Activate: INVITED -&gt; ACTIVE; Suspend: ACTIVE -&gt; SUSPENDED (comment required); Reactivate: SUSPENDED -&gt; ACTIVE. |
| Record changes | One users record is added with the selected roles and data scope. No message is sent. |
| Next screen | Record detail (/m/users/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The user record exists in INVITED. |

- Alternative paths
  - With Send invite off the user is CREATED; click Send invite on the detail page to move it to INVITED.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again
  - [V1-WF-138](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-138) Duplicate identifier -> Enter a different identifier -&gt; Submit the form again

Verification: Partially implemented (Runtime-verified). Evidence: [V1-EV-044](#v1-ev-044), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-16"></a>
### V1-WF-001.16 Activate a user

Shared stage [V1-WF-061](#v1-wf-061) · Company Admin · `/m/users -> /m/users/:id` · Employee onboarding

<details><summary>Show the screen-level actions</summary>

Open Users in the sidebar  
-> Click Open on the record  
-> Click Activate  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Users &gt; Open &gt; Activate |
| Route | `/m/users -> /m/users/:id` |
| Buttons | Open; Activate; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A record in INVITED within the actor scope. |
| Validation rules | Allowed only from INVITED. The record version must be current. |
| Preconditions | A record exists in INVITED. |
| Permission requirements | core.user.manage |
| System response | The action dialog closes and the detail page shows ACTIVE. |
| State transitions | INVITED -&gt; ACTIVE |
| Record changes | The users record status, version, and workflow history are updated, and an audit event users.activate is written. |
| Next screen | Record detail (/m/users/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The user record shows ACTIVE. |

- Alternative paths
  - Suspend moves ACTIVE to SUSPENDED and Reactivate restores ACTIVE.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid

Verification: Partially implemented (Runtime-verified). Evidence: [V1-EV-044](#v1-ev-044), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-17"></a>
### V1-WF-001.17 Add an approval rule

Shared stage [V1-WF-062](#v1-wf-062) · Company Admin · `/admin/approval-rules` · Company administration

<details><summary>Show the screen-level actions</summary>

Open Approval rules  
-> Enter Rule name  
-> Choose Module action and Approver role  
-> For Leave, set Longer than (days)  
-> Optionally choose Site  
-> Click Save rule  
-> The system shows "&lt;reference&gt; saved" and lists the rule  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Approval rules |
| Route | `/admin/approval-rules` |
| Buttons | Save rule; Disable; Enable |
| Form fields | Rule name (required); Module action (required; Attendance correction / Leave / Task verification; default Leave); Approver role (required); Longer than (days) (required and shown for Leave; default 3); Site (optional) |
| Required and conditional inputs | Required: Rule name, Module action, Approver role. No conditional inputs. |
| Selection criteria | Approver role lists all roles; Site lists all sites. |
| Validation rules | Rule name, Module action, and Approver role are required. Leave rules need a threshold of at least 1. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | approval.rule.manage |
| System response | "&lt;reference&gt; saved" appears. |
| State transitions | New rule -&gt; ACTIVE; ACTIVE &lt;-&gt; INACTIVE |
| Record changes | One approvalRules record is added. |
| Next screen | Approval rules (/admin/approval-rules) |
| Next responsible actor | Approver / Verifier |
| Completion condition | The rule is listed as ACTIVE. |

- Alternative paths
  - Disable and Enable toggle a listed rule.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Partially implemented (Runtime-verified). Evidence: [V1-EV-070](#v1-ev-070), [V1-EV-111](#v1-ev-111), [V1-EV-124](#v1-ev-124), [V1-EV-123](#v1-ev-123)

</details>

<a id="v1-wf-001-18"></a>
### V1-WF-001.18 Build a checklist template

Shared stage [V1-WF-063](#v1-wf-063) · Company Admin · `/admin/checklists` · Company administration

<details><summary>Show the screen-level actions</summary>

Open Checklist templates  
-> Enter Checklist name  
-> Choose Used by  
-> Enter each Item label and set Required  
-> Click Add item for more items  
-> Click Save checklist  
-> The system shows "&lt;reference&gt; saved" and lists the template  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Checklist templates |
| Route | `/admin/checklists` |
| Buttons | Add item; Save checklist; Edit |
| Form fields | Checklist name (required); Used by (required; Tasks / Housekeeping cleaning / Housekeeping inspection / Facility work orders; default Tasks); Item label (at least one); Required (switch; default on) |
| Required and conditional inputs | Required: Checklist name, Used by, Item label. No conditional inputs. |
| Selection criteria | Used by decides which operation uses the template. The newest template for a use is applied first. |
| Validation rules | Checklist name and at least one labeled item are required. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | checklist.template.manage |
| System response | "&lt;reference&gt; saved" appears. |
| State transitions | New template -&gt; ACTIVE |
| Record changes | One checklistTemplates record is added or updated. |
| Next screen | Checklist templates (/admin/checklists) |
| Next responsible actor | Team Leader, Housekeeping Supervisor, or Facility Supervisor |
| Completion condition | The template is applied to the next matching operation. |

- Alternative paths
  - Edit loads an existing template into the same form.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-073](#v1-ev-073), [V1-EV-111](#v1-ev-111), [V1-EV-124](#v1-ev-124)

</details>

<a id="v1-wf-001-19"></a>
### V1-WF-001.19 Enter as HR / Workforce Admin

Shared stage [V1-WF-040](#v1-wf-040) · HR / Workforce Admin · `Any route -> /` · Entry

<details><summary>Show the screen-level actions</summary>

Click the Actor selector in the header  
-> Choose "HR / Workforce Admin · COMPANY/SITE"  
-> The system shows "Switched to HR / Workforce Admin"  
-> The HR / Workforce Admin sidebar and dashboard open  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Any page in the workspace |
| Navigation path | Header &gt; Actor |
| Route | `Any route -> /` |
| Buttons | Actor selector |
| Form fields | Actor (choose "HR / Workforce Admin · COMPANY/SITE") |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | All 14 personas are always available. |
| Validation rules | An unknown stored actor falls back to Company Admin. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | The workspace reloads for the chosen persona and opens its dashboard. |
| State transitions | Previous actor -&gt; selected actor |
| Record changes | workzenx.demo.actor stores the selected actor id. Business records are unchanged. |
| Next screen | Dashboard (/) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The HR / Workforce Admin dashboard is shown. |

- Alternative paths
  - Test Flows offers Switch to actor for each guided step.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](#v1-ev-037), [V1-EV-080](#v1-ev-080), [V1-EV-023](#v1-ev-023), [V1-EV-085](#v1-ev-085), [V1-EV-086](#v1-ev-086), [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084)

</details>

<a id="v1-wf-001-20"></a>
### V1-WF-001.20 Add a department

Shared stage [V1-WF-066](#v1-wf-066) · HR / Workforce Admin · `/m/departments -> /m/departments/new -> /m/departments/:id` · Workforce configuration

<details><summary>Show the screen-level actions</summary>

Open Departments in the sidebar  
-> Click Add department  
-> Complete the Department form, including Department name, Department code, Site  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Departments &gt; Add department |
| Route | `/m/departments -> /m/departments/new -> /m/departments/:id` |
| Buttons | Add department; Create; Cancel; Deactivate; Activate; Edit; Save changes |
| Form fields | Department name (required); Department code (required); Site (required; from sites); Department head (optional; from ACTIVE or ON_LEAVE employees); Description (optional; textarea) |
| Required and conditional inputs | Required: Department name, Department code, Site. No conditional inputs. |
| Selection criteria | Site: sites; Department head: ACTIVE or ON_LEAVE employees. |
| Validation rules | Required: Department name, Department code, Site. A missing value shows "&lt;field&gt; is required." Maximum characters: Department name 120, Department code 20. |
| Preconditions | A site exists. |
| Permission requirements | workforce.department.manage; edits need workforce.department.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate: ACTIVE -&gt; INACTIVE (comment required); Activate: INACTIVE -&gt; ACTIVE. |
| Record changes | One departments record is added with a generated reference, and an audit event departments.create is written. |
| Next screen | Record detail (/m/departments/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The department is ACTIVE. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-069](#v1-ev-069), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-21"></a>
### V1-WF-001.21 Add a team

Shared stage [V1-WF-067](#v1-wf-067) · HR / Workforce Admin · `/m/teams -> /m/teams/new -> /m/teams/:id` · Workforce configuration

<details><summary>Show the screen-level actions</summary>

Open Teams in the sidebar  
-> Click Add team  
-> Complete the Team form, including Team name, Team code, Site, Department  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Teams &gt; Add team |
| Route | `/m/teams -> /m/teams/new -> /m/teams/:id` |
| Buttons | Add team; Create; Cancel; Deactivate; Activate; Edit; Save changes |
| Form fields | Team name (required); Team code (required); Site (required; from sites); Department (required; from departments); Team leader (optional; from ACTIVE or ON_LEAVE employees) |
| Required and conditional inputs | Required: Team name, Team code, Site, Department. No conditional inputs. |
| Selection criteria | Site: sites; Department: departments filtered by Site; Team leader: ACTIVE or ON_LEAVE employees. |
| Validation rules | Required: Team name, Team code, Site, Department. A missing value shows "&lt;field&gt; is required." Maximum characters: Team name 120, Team code 20. |
| Preconditions | A site and a department exist. |
| Permission requirements | workforce.team.manage; edits need workforce.team.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate: ACTIVE -&gt; INACTIVE (comment required); Activate: INACTIVE -&gt; ACTIVE. |
| Record changes | One teams record is added with a generated reference, and an audit event teams.create is written. |
| Next screen | Record detail (/m/teams/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The team is ACTIVE. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-069](#v1-ev-069), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-22"></a>
### V1-WF-001.22 Add a shift template

Shared stage [V1-WF-068](#v1-wf-068) · HR / Workforce Admin · `/shifts -> /m/shifts/new -> /m/shifts/:id` · Workforce configuration

<details><summary>Show the screen-level actions</summary>

Open Shifts & rosters in the sidebar  
-> Click Add shift  
-> Complete the Shift template form, including Shift name, Shift code, Site, Start time, End time  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Shifts & rosters &gt; Add shift |
| Route | `/shifts -> /m/shifts/new -> /m/shifts/:id` |
| Buttons | Add shift; Create; Cancel; Deactivate; Activate; Edit; Save changes |
| Form fields | Shift name (required); Shift code (required); Site (required; from sites); Start time (required); End time (required); Break minutes (optional; number; default 60) |
| Required and conditional inputs | Required: Shift name, Shift code, Site, Start time, End time. No conditional inputs. |
| Selection criteria | Site: sites. |
| Validation rules | Required: Shift name, Shift code, Site, Start time, End time. A missing value shows "&lt;field&gt; is required." Maximum characters: Shift name 80, Shift code 20. Break minutes minimum 0. Start and end times are entered as HH:MM text. |
| Preconditions | A site exists. |
| Permission requirements | workforce.shift.manage; edits need workforce.shift.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate: ACTIVE -&gt; INACTIVE (comment required); Activate: INACTIVE -&gt; ACTIVE. |
| Record changes | One shifts record is added with a generated reference, and an audit event shifts.create is written. |
| Next screen | Record detail (/m/shifts/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The shift is ACTIVE and selectable on rosters. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Implemented but not runtime-verified (Source-inferred). Evidence: [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-106](#v1-ev-106)

</details>

<a id="v1-wf-001-23"></a>
### V1-WF-001.23 Add an attendance policy

Shared stage [V1-WF-069](#v1-wf-069) · HR / Workforce Admin · `/m/attendancePolicies -> /m/attendancePolicies/new -> /m/attendancePolicies/:id` · Workforce configuration

<details><summary>Show the screen-level actions</summary>

Open Attendance policies in the sidebar  
-> Click Add policy  
-> Complete the Attendance policy form, including Policy name  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Attendance policies &gt; Add policy |
| Route | `/m/attendancePolicies -> /m/attendancePolicies/new -> /m/attendancePolicies/:id` |
| Buttons | Add policy; Create; Cancel; Deactivate; Activate; Edit; Save changes |
| Form fields | Policy name (required); Site (optional; from sites); Grace minutes (optional; number; default 15); Geofence required (optional; switch; default on); Missing checkout after hours (optional; number; default 0) |
| Required and conditional inputs | Required: Policy name. No conditional inputs. |
| Selection criteria | Site: sites. |
| Validation rules | Required: Policy name. A missing value shows "&lt;field&gt; is required." Grace minutes minimum 0. Missing checkout after hours minimum 0. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | attendance.policy.manage; edits need attendance.policy.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate: ACTIVE -&gt; INACTIVE (comment required); Activate: INACTIVE -&gt; ACTIVE. |
| Record changes | One attendancePolicies record is added at the front of the list. The first ACTIVE policy matching the site supplies Grace minutes. |
| Next screen | Record detail (/m/attendancePolicies/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The policy is ACTIVE. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Partially implemented (Source-inferred). Evidence: [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-121](#v1-ev-121)

</details>

<a id="v1-wf-001-24"></a>
### V1-WF-001.24 Add a roster entry

Shared stage [V1-WF-070](#v1-wf-070) · HR / Workforce Admin · `/shifts -> /m/rosters/new -> /m/rosters/:id` · Workforce configuration

<details><summary>Show the screen-level actions</summary>

Open Shifts & rosters in the sidebar  
-> Click Add roster  
-> Complete the Roster entry form, including Employee, Shift, Work date  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new SCHEDULED record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Shifts & rosters &gt; Add roster |
| Route | `/shifts -> /m/rosters/new -> /m/rosters/:id` |
| Buttons | Add roster; Create; Cancel; Cancel roster; Edit; Save changes |
| Form fields | Employee (required; from ACTIVE or ON_LEAVE employees); Shift (required; from ACTIVE shifts); Work date (required; date); Notes (optional; textarea) |
| Required and conditional inputs | Required: Employee, Shift, Work date. No conditional inputs. |
| Selection criteria | Employee: ACTIVE or ON_LEAVE employees; Shift: ACTIVE shifts. |
| Validation rules | Required: Employee, Shift, Work date. A missing value shows "&lt;field&gt; is required." |
| Preconditions | An active employee and an active shift exist. |
| Permission requirements | workforce.roster.manage; edits need workforce.roster.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; SCHEDULED. Cancel roster: SCHEDULED -&gt; CANCELLED (comment required). |
| Record changes | One rosters record is added with a generated reference, and an audit event rosters.create is written. |
| Next screen | Record detail (/m/rosters/:id) |
| Next responsible actor | Employee |
| Completion condition | The roster entry is SCHEDULED and appears on the employee schedule. |

- Alternative paths
  - Cancel roster moves the entry to CANCELLED and requires a comment.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-076](#v1-ev-076), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-106](#v1-ev-106)

</details>

<a id="v1-wf-001-25"></a>
### V1-WF-001.25 Enter as Employee

Shared stage [V1-WF-040](#v1-wf-040) · Employee · `Any route -> /` · Entry

**In this journey:** Operational work is performed by the seeded Employee persona.

<details><summary>Show the screen-level actions</summary>

Click the Actor selector in the header  
-> Choose "Employee · OWN"  
-> The system shows "Switched to Employee"  
-> The Employee sidebar and dashboard open  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | Any page in the workspace |
| Navigation path | Header &gt; Actor |
| Route | `Any route -> /` |
| Buttons | Actor selector |
| Form fields | Actor (choose "Employee · OWN") |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | All 14 personas are always available. |
| Validation rules | An unknown stored actor falls back to Company Admin. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | The workspace reloads for the chosen persona and opens its dashboard. |
| State transitions | Previous actor -&gt; selected actor |
| Record changes | workzenx.demo.actor stores the selected actor id. Business records are unchanged. |
| Next screen | My Day (/) |
| Next responsible actor | Employee |
| Completion condition | The Employee dashboard is shown. |

- Alternative paths
  - Test Flows offers Switch to actor for each guided step.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](#v1-ev-037), [V1-EV-080](#v1-ev-080), [V1-EV-025](#v1-ev-025), [V1-EV-085](#v1-ev-085), [V1-EV-086](#v1-ev-086), [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084)

</details>

<a id="v1-wf-001-26"></a>
### V1-WF-001.26 Clock in and out

Shared stage [V1-WF-071](#v1-wf-071) · Employee · `/clock` · Workforce operations

<details><summary>Show the screen-level actions</summary>

Open Clock in/out  
-> Choose Work site  
-> Review the mock location  
-> Click CLOCK IN  
-> The system shows "CLOCK IN recorded" and offers BREAK START and CLOCK OUT  
-> Optionally click BREAK START and then BREAK END  
-> Click CLOCK OUT  
-> The system shows "Today’s attendance is closed."  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; Clock in/out, or Open clock on My Day |
| Route | `/clock` |
| Buttons | CLOCK IN; BREAK START; BREAK END; CLOCK OUT |
| Form fields | Work site (defaults to the actor first site) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Sites assigned to the actor. |
| Validation rules | Refused when the employee has Attendance required off. Only the next valid action is offered. |
| Preconditions | The Employee persona is linked to an employee with Attendance required on. |
| Permission requirements | attendance.clock.execute |
| System response | "&lt;action&gt; recorded" appears and Today’s events lists the event. |
| State transitions | NOT_STARTED -&gt; CLOCKED_IN -&gt; ON_BREAK -&gt; CLOCKED_IN -&gt; CLOCKED_OUT |
| Record changes | An attendanceEvents record is added for each action and the day attendanceRecords entry is recalculated as PRESENT, LATE, MISSING_CHECKOUT, or ON_LEAVE. |
| Next screen | Clock in / out (/clock) |
| Next responsible actor | Employee |
| Completion condition | The day attendance is closed after CLOCK OUT. |

- Alternative paths
  - Mobile View Quick Action &gt; Clock in / out opens the same page.
- Exceptions and recovery
  - [V1-WF-145](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-145) Clock action refused -> Open the employee as HR or Company Admin -&gt; Click Edit and turn on Attendance required -&gt; Click Save changes -&gt; Return to the Employee clock page
  - [V1-WF-153](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-153) Queued offline action conflicts -> Click Sync Now to retry -&gt; Use Reset Demo Data to clear the queue

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-047](#v1-ev-047), [V1-EV-106](#v1-ev-106), [V1-EV-119](#v1-ev-119), [V1-EV-121](#v1-ev-121)

</details>

<a id="v1-wf-001-27"></a>
### V1-WF-001.27 Enter as Team Leader / Department Manager

Shared stage [V1-WF-040](#v1-wf-040) · Team Leader / Department Manager · `Any route -> /` · Entry

<details><summary>Show the screen-level actions</summary>

Click the Actor selector in the header  
-> Choose "Team Leader / Department Manager · TEAM/DEPARTMENT"  
-> The system shows "Switched to Team Leader / Department Manager"  
-> The Team Leader / Department Manager sidebar and dashboard open  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting point | Any page in the workspace |
| Navigation path | Header &gt; Actor |
| Route | `Any route -> /` |
| Buttons | Actor selector |
| Form fields | Actor (choose "Team Leader / Department Manager · TEAM/DEPARTMENT") |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | All 14 personas are always available. |
| Validation rules | An unknown stored actor falls back to Company Admin. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | The workspace reloads for the chosen persona and opens its dashboard. |
| State transitions | Previous actor -&gt; selected actor |
| Record changes | workzenx.demo.actor stores the selected actor id. Business records are unchanged. |
| Next screen | Team dashboard (/) |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | The Team Leader / Department Manager dashboard is shown. |

- Alternative paths
  - Test Flows offers Switch to actor for each guided step.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](#v1-ev-037), [V1-EV-080](#v1-ev-080), [V1-EV-026](#v1-ev-026), [V1-EV-085](#v1-ev-085), [V1-EV-086](#v1-ev-086), [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084)

</details>

<a id="v1-wf-001-28"></a>
### V1-WF-001.28 Assign a task

Shared stage [V1-WF-079](#v1-wf-079) · Team Leader / Department Manager · `/m/tasks -> /m/tasks/new -> /m/tasks/:id` · Task operations

<details><summary>Show the screen-level actions</summary>

Open Task assignment in the sidebar  
-> Click Create task  
-> Enter Task title, choose Assignees, and set Priority and Due  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new OPEN record  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting point | Team dashboard (/) |
| Navigation path | Sidebar &gt; Task assignment &gt; Create task |
| Route | `/m/tasks -> /m/tasks/new -> /m/tasks/:id` |
| Buttons | Create task; Create; Cancel; Verify / Pass; Rework; Edit; Save changes |
| Form fields | Task title (required); Description (optional; textarea); Site (optional; from sites); Department (optional; from departments); Priority (required; Low / Medium / High / Critical; default Medium); Assignees (optional; from ACTIVE or ON_LEAVE employees; multiSelect); Start (optional; datetime); Due (optional; datetime); Requires verification (optional; switch; default off); Checklist template (optional; from ACTIVE task checklists); Checklist (optional; checklist); Attachments (optional; upload) |
| Required and conditional inputs | Required: Task title, Priority. No conditional inputs. |
| Selection criteria | Site: sites; Department: departments filtered by Site; Assignees: ACTIVE or ON_LEAVE employees; Checklist template: ACTIVE task checklists. Site and Department default to the actor values; Requires verification defaults on for the Team Leader. Without a chosen checklist the first ACTIVE task checklist is used. |
| Validation rules | Required: Task title, Priority. A missing value shows "&lt;field&gt; is required." Maximum characters: Task title 220. Due must be on or after Start. The Team Leader can assign only members of their team or department. |
| Preconditions | An active employee exists in the team or department. |
| Permission requirements | tasks.task.create; edits need tasks.task.create |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; OPEN. Start: OPEN or OVERDUE -&gt; IN_PROGRESS; Complete: IN_PROGRESS -&gt; DONE; Verify / Pass: PENDING_VERIFICATION -&gt; DONE; Rework: PENDING_VERIFICATION -&gt; IN_PROGRESS (comment required). |
| Record changes | One tasks record is added and each assignee is notified using template TPL-01. |
| Next screen | Record detail (/m/tasks/:id) |
| Next responsible actor | Employee |
| Completion condition | The task is OPEN and assigned. |

- Alternative paths
  - An Employee can create a task from My tasks; the assignee defaults to that employee.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input -> Correct the highlighted fields -&gt; Submit the form again
  - [V1-WF-139](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-139) End before start -> Correct the dates -&gt; Submit the form again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-053](#v1-ev-053), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-29"></a>
### V1-WF-001.29 Enter as Employee

Shared stage [V1-WF-040](#v1-wf-040) · Employee · `Any route -> /` · Entry

<details><summary>Show the screen-level actions</summary>

Click the Actor selector in the header  
-> Choose "Employee · OWN"  
-> The system shows "Switched to Employee"  
-> The Employee sidebar and dashboard open  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | Any page in the workspace |
| Navigation path | Header &gt; Actor |
| Route | `Any route -> /` |
| Buttons | Actor selector |
| Form fields | Actor (choose "Employee · OWN") |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | All 14 personas are always available. |
| Validation rules | An unknown stored actor falls back to Company Admin. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | The workspace reloads for the chosen persona and opens its dashboard. |
| State transitions | Previous actor -&gt; selected actor |
| Record changes | workzenx.demo.actor stores the selected actor id. Business records are unchanged. |
| Next screen | My Day (/) |
| Next responsible actor | Employee |
| Completion condition | The Employee dashboard is shown. |

- Alternative paths
  - Test Flows offers Switch to actor for each guided step.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](#v1-ev-037), [V1-EV-080](#v1-ev-080), [V1-EV-025](#v1-ev-025), [V1-EV-085](#v1-ev-085), [V1-EV-086](#v1-ev-086), [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084)

</details>

<a id="v1-wf-001-30"></a>
### V1-WF-001.30 Execute a task

Shared stage [V1-WF-080](#v1-wf-080) · Employee · `/m/tasks -> /m/tasks/:id` · Task operations

<details><summary>Show the screen-level actions</summary>

Open My tasks  
-> Click Open on the assigned task  
-> Click Start and confirm with OK  
-> The task becomes IN_PROGRESS  
-> Click Submit for verification when verification is required, otherwise Complete  
-> Tick the required Checklist items  
-> Click OK  
-> The task becomes PENDING_VERIFICATION or DONE  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; My tasks &gt; Open |
| Route | `/m/tasks -> /m/tasks/:id` |
| Buttons | Open; Start; Submit for verification; Complete; OK |
| Form fields | Checklist items (required items must be ticked); Comment (optional) |
| Required and conditional inputs | Required: checklist items marked required. No other conditional inputs. |
| Selection criteria | Tasks assigned to the employee. |
| Validation rules | Required checklist items must be ticked. Only an assignee can execute in OWN scope. |
| Preconditions | An OPEN task is assigned to the employee. |
| Permission requirements | tasks.task.execute |
| System response | The task status changes. |
| State transitions | OPEN or OVERDUE -&gt; IN_PROGRESS -&gt; PENDING_VERIFICATION or DONE |
| Record changes | The task record and its workflow history are updated. The task owner is notified when verification is needed. |
| Next screen | Task detail (/m/tasks/:id) |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | The task is PENDING_VERIFICATION or DONE. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-141](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-141) Required checklist items are incomplete -> Tick every required item -&gt; Submit again
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-053](#v1-ev-053), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-31"></a>
### V1-WF-001.31 Enter as Team Leader / Department Manager

Shared stage [V1-WF-040](#v1-wf-040) · Team Leader / Department Manager · `Any route -> /` · Entry

<details><summary>Show the screen-level actions</summary>

Click the Actor selector in the header  
-> Choose "Team Leader / Department Manager · TEAM/DEPARTMENT"  
-> The system shows "Switched to Team Leader / Department Manager"  
-> The Team Leader / Department Manager sidebar and dashboard open  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting point | Any page in the workspace |
| Navigation path | Header &gt; Actor |
| Route | `Any route -> /` |
| Buttons | Actor selector |
| Form fields | Actor (choose "Team Leader / Department Manager · TEAM/DEPARTMENT") |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | All 14 personas are always available. |
| Validation rules | An unknown stored actor falls back to Company Admin. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | The workspace reloads for the chosen persona and opens its dashboard. |
| State transitions | Previous actor -&gt; selected actor |
| Record changes | workzenx.demo.actor stores the selected actor id. Business records are unchanged. |
| Next screen | Team dashboard (/) |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | The Team Leader / Department Manager dashboard is shown. |

- Alternative paths
  - Test Flows offers Switch to actor for each guided step.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](#v1-ev-037), [V1-EV-080](#v1-ev-080), [V1-EV-026](#v1-ev-026), [V1-EV-085](#v1-ev-085), [V1-EV-086](#v1-ev-086), [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084)

</details>

<a id="v1-wf-001-32"></a>
### V1-WF-001.32 Verify a completed task

Shared stage [V1-WF-081](#v1-wf-081) · Team Leader / Department Manager · `/verification -> /m/tasks/:id` · Task operations

<details><summary>Show the screen-level actions</summary>

Open Task verification  
-> Click Review on the task  
-> Click Verify / Pass  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes DONE  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting point | Team dashboard (/) |
| Navigation path | Sidebar &gt; Task verification &gt; Review |
| Route | `/verification -> /m/tasks/:id` |
| Buttons | Review; Verify / Pass; Rework; OK |
| Form fields | Comment (required for Rework) |
| Required and conditional inputs | No unconditionally required inputs. Conditional: Comment (required for Rework). |
| Selection criteria | Tasks in PENDING_VERIFICATION within the team scope. |
| Validation rules | Rework requires a comment. |
| Preconditions | A task is PENDING_VERIFICATION. |
| Permission requirements | tasks.task.verify |
| System response | The task status changes. |
| State transitions | PENDING_VERIFICATION -&gt; DONE or IN_PROGRESS |
| Record changes | The task record is updated. Rework notifies the assignees. |
| Next screen | Task detail (/m/tasks/:id) |
| Next responsible actor | Employee |
| Completion condition | The task is DONE. |

- Alternative paths
  - Rework returns the task to IN_PROGRESS for the assignee.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid
  - [V1-WF-140](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-140) Required comment is missing -> Enter a Comment -&gt; Confirm the action again

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-053](#v1-ev-053), [V1-EV-106](#v1-ev-106), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-001-33"></a>
### V1-WF-001.33 Return to the workspace

Shared stage [V1-WF-042](#v1-wf-042) · Any demonstration actor · `/` · Entry

<details><summary>Show the screen-level actions</summary>

Reopen the application address  
-> The system loads the stored demo data  
-> The system restores the last selected actor  
-> The welcome dialog stays closed  
-> The restored actor dashboard opens  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | A browser that has used WorkzenX before |
| Navigation path | Reopen the application address |
| Route | `/` |
| Buttons | None |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Stored actor and data from the same browser. |
| Validation rules | Data with a different schemaVersion or unreadable content is replaced by the seed. |
| Preconditions | The same browser previously opened WorkzenX. |
| Permission requirements | None |
| System response | Previous records, actor, theme, and Mobile View setting are restored. |
| State transitions | None |
| Record changes | None unless the stored data is invalid and reseeded. |
| Next screen | Restored actor dashboard (/) |
| Next responsible actor | Any demonstration actor |
| Completion condition | Earlier records and the last actor are present. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-132](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-132) Stored demonstration data is unreadable -> Continue from the seeded workspace -&gt; Recreate any needed records

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-036](#v1-ev-036), [V1-EV-038](#v1-ev-038), [V1-EV-086](#v1-ev-086), [V1-EV-118](#v1-ev-118), [V1-EV-087](#v1-ev-087), [V1-EV-088](#v1-ev-088)

</details>

**Completion:** A task assigned inside the configured workspace is executed and verified as DONE.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** 29 of 33 phases runtime-verified; the remainder are source-inferred
- **Evidence:** [V1-EV-035](#v1-ev-035), [V1-EV-036](#v1-ev-036), [V1-EV-020](#v1-ev-020), [V1-EV-021](#v1-ev-021), [V1-EV-088](#v1-ev-088), [V1-EV-086](#v1-ev-086), [V1-EV-118](#v1-ev-118), [V1-EV-095](#v1-ev-095), [V1-EV-037](#v1-ev-037), [V1-EV-080](#v1-ev-080), [V1-EV-019](#v1-ev-019), [V1-EV-085](#v1-ev-085), [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-039](#v1-ev-039), [V1-EV-040](#v1-ev-040), [V1-EV-102](#v1-ev-102), [V1-EV-041](#v1-ev-041), [V1-EV-104](#v1-ev-104), [V1-EV-042](#v1-ev-042), [V1-EV-015](#v1-ev-015), [V1-EV-045](#v1-ev-045), [V1-EV-065](#v1-ev-065), [V1-EV-068](#v1-ev-068), [V1-EV-043](#v1-ev-043), [V1-EV-044](#v1-ev-044), [V1-EV-070](#v1-ev-070), [V1-EV-111](#v1-ev-111), [V1-EV-124](#v1-ev-124), [V1-EV-123](#v1-ev-123), [V1-EV-073](#v1-ev-073), [V1-EV-023](#v1-ev-023), [V1-EV-069](#v1-ev-069), [V1-EV-106](#v1-ev-106), [V1-EV-121](#v1-ev-121), [V1-EV-076](#v1-ev-076), [V1-EV-025](#v1-ev-025), [V1-EV-047](#v1-ev-047), [V1-EV-026](#v1-ev-026), [V1-EV-053](#v1-ev-053), [V1-EV-038](#v1-ev-038), [V1-EV-087](#v1-ev-087)
- **Source files:** src/components/WelcomeGuide.tsx; src/context/AppContext.tsx; src/store/db.ts; src/data/seed.ts; src/layout/AppShell.tsx; src/auth/actors.ts; src/nav/menus.ts; src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts; src/engines/StandardDetailPage.tsx; src/pages/CompanyPages.tsx; src/pages/AdminBuilderPages.tsx; src/store/communications.ts; src/store/governance.ts; src/pages/WorkforcePages.tsx; src/store/attendance.ts; src/context/UiContext.tsx
- **Functional boundaries:** [V1-FB-049](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-049), [V1-FB-040](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-040), [V1-FB-001](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-001), [V1-FB-002](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-002), [V1-FB-007](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-007), [V1-FB-037](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-037), [V1-FB-005](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-005), [V1-FB-004](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-004), [V1-FB-003](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-003), [V1-FB-046](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-046), [V1-FB-020](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-020), [V1-FB-035](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-035), [V1-FB-009](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-009), [V1-FB-015](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-015), [V1-FB-014](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-014), [V1-FB-011](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-011), [V1-FB-010](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-010), [V1-FB-012](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-012), [V1-FB-008](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-008), [V1-FB-006](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-006), [V1-FB-026](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-026), [V1-FB-016](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-016), [V1-FB-042](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-042), [V1-FB-017](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-017), [V1-FB-018](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-018), [V1-FB-033](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-033), [V1-FB-038](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-038), [V1-FB-048](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-048)

</details>

<details><summary>V1-FB-049 — Preconfigured demonstration records (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** New-customer independence
- **V1 behavior:** The seeded Harborline company, sites, employees, users, roles, modules, rooms, assets, and SLA policies are present before any user action.
- **Effect on the V1 journey:** Their presence does not show that a new customer could create them independently.
- **Evidence:** [V1-EV-004](#v1-ev-004), [V1-EV-095](#v1-ev-095)

</details>

<details><summary>V1-FB-040 — Intended production behavior (Unable to establish from available evidence)</summary>

- **Classification:** Unable to establish from available evidence
- **Related V2 workflow reference:** Production deployment
- **V1 behavior:** The archive contains only the frontend demonstration. Whether a production backend would enforce tenant, role, or module state cannot be established.
- **Effect on the V1 journey:** This documentation describes the demonstration as shipped.
- **Evidence:** [V1-EV-003](#v1-ev-003), [V1-EV-005](#v1-ev-005), [V1-EV-129](#v1-ev-129)

</details>

<details><summary>V1-FB-001 — Authentication and sign-in (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-06, ST-35, AC-12
- **V1 behavior:** V1 has no sign-in, credential, or sign-out. Identity is one of 14 fixed personas chosen in the header Actor selector.
- **Effect on the V1 journey:** Every actor is entered directly. There is no authenticated session to start or end.
- **Evidence:** [V1-EV-037](#v1-ev-037), [V1-EV-083](#v1-ev-083), [V1-EV-086](#v1-ev-086), [V1-EV-085](#v1-ev-085)

</details>

<details><summary>V1-FB-002 — Clean onboarding scenario (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-01
- **V1 behavior:** V1 always starts from the seeded Harborline Hospitality workspace. Reset Demo Data restores that same seed.
- **Effect on the V1 journey:** A new customer cannot begin from an empty workspace.
- **Evidence:** [V1-EV-060](#v1-ev-060), [V1-EV-118](#v1-ev-118), [V1-EV-095](#v1-ev-095)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-083](#v1-ev-083), [V1-EV-085](#v1-ev-085)

</details>

<details><summary>V1-FB-037 — Configuration authority grants (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-15
- **V1 behavior:** Each persona has a fixed permission set. Administrative authority is obtained by selecting the matching persona.
- **Effect on the V1 journey:** There is no grant step.
- **Evidence:** [V1-EV-083](#v1-ev-083)

</details>

<details><summary>V1-FB-005 — Module catalog publication (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-02
- **V1 behavior:** Catalog modules can be created and published or returned to draft. No other logic reads catalogModules.
- **Effect on the V1 journey:** Publication changes the catalog record only.
- **Evidence:** [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-004 — Customer entitlement configuration (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-03, ST-39
- **V1 behavior:** Plans list Included modules and each seeded module configuration carries an entitled flag. No screen grants or withdraws an entitlement, and plan records are not read by other logic.
- **Effect on the V1 journey:** Entitlement is displayed from seed data only.
- **Evidence:** [V1-EV-096](#v1-ev-096), [V1-EV-104](#v1-ev-104), [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-003 — Tenant provisioning creates only a tenant record (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-03, ST-04, ST-05, AC-02
- **V1 behavior:** Provision tenant stores a tenants record with a new companyId and status PROVISIONING. Activate tenant changes its status. No company, administrator, subscription, or module configuration is created for it.
- **Effect on the V1 journey:** The new tenant cannot be entered or configured. All company work remains in the seeded Harborline company.
- **Evidence:** [V1-EV-039](#v1-ev-039), [V1-EV-040](#v1-ev-040), [V1-EV-119](#v1-ev-119), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099)

</details>

<details><summary>V1-FB-046 — Duplicate tenant and roster detection (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** EX-04
- **V1 behavior:** V1 does not check for a duplicate tenant name or a second roster entry for the same employee and date.
- **Effect on the V1 journey:** Duplicates can be saved. Site codes, employee numbers, and user emails are checked for uniqueness.
- **Evidence:** [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-020 — User and tenant status enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** RC-03, RC-10
- **V1 behavior:** Suspending a user or tenant changes the record status. The matching persona still opens and operates.
- **Effect on the V1 journey:** Lifecycle status is recorded but does not restrict persona access.
- **Evidence:** [V1-EV-066](#v1-ev-066), [V1-EV-083](#v1-ev-083), [V1-EV-082](#v1-ev-082)

</details>

<details><summary>V1-FB-035 — Company profile (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-07
- **V1 behavior:** Company setup edits the seeded Harborline company record. The saved values are not used elsewhere, and the scope chip shows a fixed company name.
- **Effect on the V1 journey:** The profile is stored for reference.
- **Evidence:** [V1-EV-041](#v1-ev-041), [V1-EV-104](#v1-ev-104), [V1-EV-120](#v1-ev-120)

</details>

<details><summary>V1-FB-009 — Businesses and multiple businesses (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-08, ST-38, AC-04, BZ-07
- **V1 behavior:** V1 has one seeded company with sites beneath it. There is no business entity or business switcher.
- **Effect on the V1 journey:** Multiple properties are represented as sites of the single company.
- **Evidence:** [V1-EV-095](#v1-ev-095), [V1-EV-104](#v1-ev-104)

</details>

<details><summary>V1-FB-015 — Building and floor hierarchy (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-09, ST-19
- **V1 behavior:** Each site detail page has a Location hierarchy card. Add location creates Building, Floor, Zone, Room, or Space entries with an optional parent.
- **Effect on the V1 journey:** Locations are used by service requests and meeting rooms.
- **Evidence:** [V1-EV-042](#v1-ev-042), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096)

</details>

<details><summary>V1-FB-014 — Rooms, assets, and SLA policies are seeded (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-22, ST-26
- **V1 behavior:** Rooms, assets, and SLA policies exist only as seeded records. There is no create or edit form for them. A location of type Room does not create a housekeeping room.
- **Effect on the V1 journey:** Housekeeping and facility work use the preconfigured rooms and assets.
- **Evidence:** [V1-EV-098](#v1-ev-098), [V1-EV-095](#v1-ev-095), [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-011 — Module activation enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-14, BZ-08, BZ-09
- **V1 behavior:** Activate module and Deactivate module change the moduleConfigs status. Navigation and operations do not read that status. After Attendance was deactivated, CLOCK IN still succeeded.
- **Effect on the V1 journey:** Module state is recorded and displayed but does not gate access.
- **Evidence:** [V1-EV-045](#v1-ev-045), [V1-EV-065](#v1-ev-065), [V1-EV-104](#v1-ev-104), [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-010 — Workspace templates, systems, submodules, and dependencies (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-10, ST-11, ST-12, ST-13, ST-40, BZ-05, BZ-06
- **V1 behavior:** V1 has no workspace builder, template, management-system selection, submodule, or module dependency model.
- **Effect on the V1 journey:** The module set is the eight seeded module configurations.
- **Evidence:** [V1-EV-104](#v1-ev-104), [V1-EV-095](#v1-ev-095)

</details>

<details><summary>V1-FB-012 — Readiness checks and workspace activation (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-30, ST-31
- **V1 behavior:** V1 has no readiness evaluation or workspace activation step.
- **Effect on the V1 journey:** Operations are available immediately in the seeded workspace.
- **Evidence:** [V1-EV-081](#v1-ev-081), [V1-EV-082](#v1-ev-082)

</details>

<details><summary>V1-FB-008 — Role permissions and assignment (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-29, ST-34, BZ-11
- **V1 behavior:** Roles store a selection from eight fixed permission options and are attached to users. Access checks use only the fixed persona permission list. Stored user roles are read for approval-rule matching and role-targeted announcements.
- **Effect on the V1 journey:** Changing a role does not change what any persona can do.
- **Evidence:** [V1-EV-068](#v1-ev-068), [V1-EV-083](#v1-ev-083), [V1-EV-096](#v1-ev-096), [V1-EV-123](#v1-ev-123), [V1-EV-124](#v1-ev-124)

</details>

<details><summary>V1-FB-006 — User invitation and acceptance (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-32, ST-33, BZ-10
- **V1 behavior:** Create user with Send invite stores INVITED. The Company Admin then clicks Activate on the same record. No invitation message, link, or acceptance screen exists.
- **Effect on the V1 journey:** Activation is an administrative status change performed by the administrator.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-119](#v1-ev-119), [V1-EV-099](#v1-ev-099)

</details>

<details><summary>V1-FB-026 — Approval rule routing (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Approval configuration
- **V1 behavior:** Approval rules are stored and consulted by the approval queue. The Approver persona holds *.approve, which always passes the rule check, and the queue includes pending items even when no rule matches.
- **Effect on the V1 journey:** Rules do not redirect work to another actor.
- **Evidence:** [V1-EV-070](#v1-ev-070), [V1-EV-123](#v1-ev-123), [V1-EV-124](#v1-ev-124)

</details>

<details><summary>V1-FB-016 — Workforce structure configuration (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-17, ST-28, AC-06, AC-07, BZ-12
- **V1 behavior:** HR / Workforce Admin creates departments, teams, employees, shifts, rosters, attendance policies, and leave through dedicated screens.
- **Effect on the V1 journey:** Workforce configuration is available inside the seeded company.
- **Evidence:** [V1-EV-043](#v1-ev-043), [V1-EV-069](#v1-ev-069), [V1-EV-076](#v1-ev-076), [V1-EV-098](#v1-ev-098), [V1-EV-106](#v1-ev-106)

</details>

<details><summary>V1-FB-042 — Shift and stock configuration values (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Configuration
- **V1 behavior:** Shift break minutes and consumable reorder point are stored but not used by calculations.
- **Effect on the V1 journey:** Shift start and end times are used for attendance.
- **Evidence:** [V1-EV-121](#v1-ev-121), [V1-EV-122](#v1-ev-122)

</details>

<details><summary>V1-FB-017 — Attendance policy effect (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-16, BZ-01
- **V1 behavior:** Grace minutes is used when attendance is recalculated. Geofence required and Missing checkout after hours are stored but not read. Missing checkout is derived from the shift end time.
- **Effect on the V1 journey:** Only the grace period changes attendance outcomes.
- **Evidence:** [V1-EV-121](#v1-ev-121), [V1-EV-096](#v1-ev-096)

</details>

<details><summary>V1-FB-018 — Clock-in availability (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-37, AC-09
- **V1 behavior:** Only the Employee persona holds attendance.clock.execute. Location is a fixed mock coordinate for the selected site.
- **Effect on the V1 journey:** Other personas cannot clock in.
- **Evidence:** [V1-EV-047](#v1-ev-047), [V1-EV-083](#v1-ev-083), [V1-EV-106](#v1-ev-106), [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-033 — Task execution by other personas (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Operational workflows
- **V1 behavior:** Only the Employee persona holds tasks.task.execute. Tasks assigned to other employees remain visible to them but cannot be started by their persona.
- **Effect on the V1 journey:** Task execution is demonstrated through the Employee persona.
- **Evidence:** [V1-EV-053](#v1-ev-053), [V1-EV-083](#v1-ev-083), [V1-EV-099](#v1-ev-099)

</details>

<details><summary>V1-FB-038 — Returning user (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-38, AC-12
- **V1 behavior:** A returning browser restores the last selected actor, the stored demo data, and display preferences.
- **Effect on the V1 journey:** Continuity is per browser.
- **Evidence:** [V1-EV-036](#v1-ev-036), [V1-EV-038](#v1-ev-038), [V1-EV-086](#v1-ev-086), [V1-EV-118](#v1-ev-118), [V1-EV-087](#v1-ev-087)

</details>

<details><summary>V1-FB-048 — Resuming interrupted setup (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** RC-07
- **V1 behavior:** Each saved record is written to browser storage immediately. Unsaved form input is lost on navigation or reload.
- **Effect on the V1 journey:** Setup resumes from the last saved record.
- **Evidence:** [V1-EV-118](#v1-ev-118), [V1-EV-100](#v1-ev-100)

</details>

[Back to index](#index)

## Cross-actor handoffs

Diagram: [V1-DG-002](V1_ONBOARDING_FLOW_DIAGRAMS.md#v1-dg-002)

| ID | From | To | Trigger | Next step | Meaning |
| --- | --- | --- | --- | --- | --- |
| <a id="v1-ho-001"></a>V1-HO-001 | System Super Admin | Company Admin | [V1-WF-048](#v1-wf-048) | [V1-WF-053](#v1-wf-053) | After a tenant record is activated, the visitor switches to Company Admin. The company work remains in the seeded Harborline company. |
| <a id="v1-ho-002"></a>V1-HO-002 | Company Admin | HR / Workforce Admin | [V1-WF-054](#v1-wf-054) | [V1-WF-066](#v1-wf-066) | Sites created by Company Admin become available for departments, teams, and shifts. |
| <a id="v1-ho-003"></a>V1-HO-003 | Company Admin | Team Leader / Department Manager | [V1-WF-063](#v1-wf-063) | [V1-WF-079](#v1-wf-079) | Checklist templates are applied to new tasks. |
| <a id="v1-ho-004"></a>V1-HO-004 | HR / Workforce Admin | Employee | [V1-WF-070](#v1-wf-070) | [V1-WF-072](#v1-wf-072) | Roster entries appear on the employee schedule and drive lateness. |
| <a id="v1-ho-005"></a>V1-HO-005 | Employee | HR / Workforce Admin | [V1-WF-073](#v1-wf-073) | [V1-WF-074](#v1-wf-074) | A submitted correction notifies HR and waits in Attendance corrections. |
| <a id="v1-ho-006"></a>V1-HO-006 | HR / Workforce Admin | Employee | [V1-WF-074](#v1-wf-074) | [V1-WF-109](#v1-wf-109) | The decision notifies the employee. |
| <a id="v1-ho-007"></a>V1-HO-007 | Team Leader / Department Manager | Employee | [V1-WF-079](#v1-wf-079) | [V1-WF-080](#v1-wf-080) | An assigned task notifies the assignee and appears in My tasks. |
| <a id="v1-ho-008"></a>V1-HO-008 | Employee | Team Leader / Department Manager | [V1-WF-080](#v1-wf-080) | [V1-WF-081](#v1-wf-081) | A submitted task notifies its owner and appears in Task verification. |
| <a id="v1-ho-009"></a>V1-HO-009 | Housekeeping Supervisor | Housekeeping Staff | [V1-WF-084](#v1-wf-084) | [V1-WF-085](#v1-wf-085) | Assigned rooms appear in Today’s rooms. |
| <a id="v1-ho-010"></a>V1-HO-010 | Housekeeping Staff | Housekeeping Supervisor | [V1-WF-085](#v1-wf-085) | [V1-WF-086](#v1-wf-086) | Submitted cleans appear in Inspection queue. |
| <a id="v1-ho-011"></a>V1-HO-011 | Housekeeping Staff | Facility Supervisor / Manager | [V1-WF-085](#v1-wf-085) | [V1-WF-093](#v1-wf-093) | An issue found during cleaning opens a service request for triage. |
| <a id="v1-ho-012"></a>V1-HO-012 | Employee | Facility Supervisor / Manager | [V1-WF-092](#v1-wf-092) | [V1-WF-093](#v1-wf-093) | A new service request notifies the facility supervisor. |
| <a id="v1-ho-013"></a>V1-HO-013 | Facility Supervisor / Manager | Facility Technician | [V1-WF-094](#v1-wf-094) | [V1-WF-095](#v1-wf-095) | A dispatched work order notifies the technician. |
| <a id="v1-ho-014"></a>V1-HO-014 | Facility Technician | Facility Supervisor / Manager | [V1-WF-095](#v1-wf-095) | [V1-WF-096](#v1-wf-096) | A completed work order appears in Verification. |
| <a id="v1-ho-015"></a>V1-HO-015 | Facility Technician | Facility Supervisor / Manager | [V1-WF-097](#v1-wf-097) | [V1-WF-093](#v1-wf-093) | An asset issue opens a service request for triage. |
| <a id="v1-ho-016"></a>V1-HO-016 | Meeting Organizer / Manager | Employee | [V1-WF-102](#v1-wf-102) | [V1-WF-080](#v1-wf-080) | A converted action item becomes an assigned task. |
| <a id="v1-ho-017"></a>V1-HO-017 | Property / Site Manager | Employee | [V1-WF-107](#v1-wf-107) | [V1-WF-080](#v1-wf-080) | A reassigned task moves to the new assignee. |
| <a id="v1-ho-018"></a>V1-HO-018 | HR / Workforce Admin | Approver / Verifier | [V1-WF-075](#v1-wf-075) | [V1-WF-104](#v1-wf-104) | Pending leave also appears in the approver queue. |
| <a id="v1-ho-019"></a>V1-HO-019 | Company Admin | Employee | [V1-WF-110](#v1-wf-110) | [V1-WF-111](#v1-wf-111) | A published announcement notifies its audience. |
| <a id="v1-ho-020"></a>V1-HO-020 | Approver / Verifier | Security / Audit Admin | [V1-WF-104](#v1-wf-104) | [V1-WF-122](#v1-wf-122) | Decisions are written to the audit trail. |

## Stage order

| Order | Stage | Category | Actor | Evidence basis |
| --- | --- | --- | --- | --- |
| 1 | [V1-WF-039](#v1-wf-039) Open the application for the first time | Entry | Company Admin | Runtime-verified |
| 2 | [V1-WF-040](#v1-wf-040) Switch demonstration actor | Entry | Any demonstration actor | Runtime-verified |
| 3 | [V1-WF-041](#v1-wf-041) Use the actor dashboard | Entry | Any demonstration actor | Route rendered at runtime; behavior source-inferred |
| 4 | [V1-WF-042](#v1-wf-042) Return to the workspace | Entry | Any demonstration actor | Runtime-verified |
| 5 | [V1-WF-043](#v1-wf-043) Find and open a record in a list | Shared | Any demonstration actor | Route rendered at runtime; behavior source-inferred |
| 6 | [V1-WF-044](#v1-wf-044) Edit an existing record | Shared | Any demonstration actor | Source-inferred |
| 7 | [V1-WF-045](#v1-wf-045) Add and publish a catalog module | Platform administration | System Super Admin | Source-inferred |
| 8 | [V1-WF-046](#v1-wf-046) Create and activate a subscription plan | Platform administration | System Super Admin | Source-inferred |
| 9 | [V1-WF-047](#v1-wf-047) Provision a tenant | Platform administration | System Super Admin | Runtime-verified |
| 10 | [V1-WF-048](#v1-wf-048) Activate a tenant | Platform administration | System Super Admin | Runtime-verified |
| 11 | [V1-WF-049](#v1-wf-049) Add and activate a platform user | Platform administration | System Super Admin | Source-inferred |
| 12 | [V1-WF-050](#v1-wf-050) Create and enable a feature flag | Platform administration | System Super Admin | Source-inferred |
| 13 | [V1-WF-051](#v1-wf-051) Acknowledge a system health issue | Platform administration | System Super Admin | Source-inferred |
| 14 | [V1-WF-052](#v1-wf-052) Review subscriptions and platform audit | Platform administration | System Super Admin | Route rendered at runtime; behavior source-inferred |
| 15 | [V1-WF-053](#v1-wf-053) Save the company profile | Company administration | Company Admin | Runtime-verified |
| 16 | [V1-WF-054](#v1-wf-054) Create a site | Company administration | Company Admin | Runtime-verified |
| 17 | [V1-WF-055](#v1-wf-055) Add a location to a site | Company administration | Company Admin | Runtime-verified |
| 18 | [V1-WF-056](#v1-wf-056) Review and toggle company modules | Company administration | Company Admin | Runtime-verified |
| 19 | [V1-WF-057](#v1-wf-057) Create a role | Company administration | Company Admin | Runtime-verified |
| 20 | [V1-WF-058](#v1-wf-058) Register an employee | Employee onboarding | Company Admin | Runtime-verified |
| 21 | [V1-WF-059](#v1-wf-059) Activate an employee | Employee onboarding | Company Admin | Runtime-verified |
| 22 | [V1-WF-060](#v1-wf-060) Create and invite a user | Employee onboarding | Company Admin | Runtime-verified |
| 23 | [V1-WF-061](#v1-wf-061) Activate a user | Employee onboarding | Company Admin | Runtime-verified |
| 24 | [V1-WF-062](#v1-wf-062) Add an approval rule | Company administration | Company Admin | Runtime-verified |
| 25 | [V1-WF-063](#v1-wf-063) Build a checklist template | Company administration | Company Admin | Runtime-verified |
| 26 | [V1-WF-064](#v1-wf-064) Review company integrations | Company administration | Company Admin | Runtime-verified |
| 27 | [V1-WF-065](#v1-wf-065) View the company audit log | Company administration | Company Admin | Route rendered at runtime; behavior source-inferred |
| 28 | [V1-WF-066](#v1-wf-066) Add a department | Workforce configuration | HR / Workforce Admin | Runtime-verified |
| 29 | [V1-WF-067](#v1-wf-067) Add a team | Workforce configuration | HR / Workforce Admin | Runtime-verified |
| 30 | [V1-WF-068](#v1-wf-068) Add a shift template | Workforce configuration | HR / Workforce Admin | Source-inferred |
| 31 | [V1-WF-069](#v1-wf-069) Add an attendance policy | Workforce configuration | HR / Workforce Admin | Source-inferred |
| 32 | [V1-WF-070](#v1-wf-070) Add a roster entry | Workforce configuration | HR / Workforce Admin | Runtime-verified |
| 33 | [V1-WF-071](#v1-wf-071) Clock in and out | Workforce operations | Employee | Runtime-verified |
| 34 | [V1-WF-072](#v1-wf-072) View my schedule | Workforce operations | Employee | Runtime-verified |
| 35 | [V1-WF-073](#v1-wf-073) Request an attendance correction | Workforce operations | Employee | Runtime-verified |
| 36 | [V1-WF-074](#v1-wf-074) Review an attendance correction | Workforce operations | HR / Workforce Admin | Runtime-verified |
| 37 | [V1-WF-075](#v1-wf-075) Record leave for an employee | Workforce operations | HR / Workforce Admin | Source-inferred |
| 38 | [V1-WF-076](#v1-wf-076) Approve a leave request | Workforce operations | HR / Workforce Admin | Runtime-verified |
| 39 | [V1-WF-077](#v1-wf-077) View my profile | Workforce operations | Employee | Route rendered at runtime; behavior source-inferred |
| 40 | [V1-WF-078](#v1-wf-078) Review team attendance | Task operations | Team Leader / Department Manager | Route rendered at runtime; behavior source-inferred |
| 41 | [V1-WF-079](#v1-wf-079) Assign a task | Task operations | Team Leader / Department Manager | Runtime-verified |
| 42 | [V1-WF-080](#v1-wf-080) Execute a task | Task operations | Employee | Runtime-verified |
| 43 | [V1-WF-081](#v1-wf-081) Verify a completed task | Task operations | Team Leader / Department Manager | Runtime-verified |
| 44 | [V1-WF-082](#v1-wf-082) Review team workload | Task operations | Team Leader / Department Manager | Route rendered at runtime; behavior source-inferred |
| 45 | [V1-WF-083](#v1-wf-083) View approvals as a manager | Approvals | Team Leader / Department Manager | Runtime-verified |
| 46 | [V1-WF-084](#v1-wf-084) Assign rooms for cleaning | Housekeeping operations | Housekeeping Supervisor | Runtime-verified |
| 47 | [V1-WF-085](#v1-wf-085) Clean an assigned room | Housekeeping operations | Housekeeping Staff | Runtime-verified |
| 48 | [V1-WF-086](#v1-wf-086) Inspect a cleaned room | Housekeeping operations | Housekeeping Supervisor | Runtime-verified |
| 49 | [V1-WF-087](#v1-wf-087) Review housekeeping workload | Housekeeping operations | Housekeeping Supervisor | Route rendered at runtime; behavior source-inferred |
| 50 | [V1-WF-088](#v1-wf-088) Log a shift handover | Housekeeping operations | Housekeeping Staff | Runtime-verified |
| 51 | [V1-WF-089](#v1-wf-089) Log a lost and found item | Housekeeping operations | Housekeeping Staff | Source-inferred |
| 52 | [V1-WF-090](#v1-wf-090) Process a lost and found item | Housekeeping operations | Housekeeping Supervisor | Source-inferred |
| 53 | [V1-WF-091](#v1-wf-091) Add a consumable stock item | Housekeeping operations | Housekeeping Supervisor | Source-inferred |
| 54 | [V1-WF-092](#v1-wf-092) Submit a service request | Facility operations | Employee | Runtime-verified |
| 55 | [V1-WF-093](#v1-wf-093) Triage a service request | Facility operations | Facility Supervisor / Manager | Runtime-verified |
| 56 | [V1-WF-094](#v1-wf-094) Dispatch a work order | Facility operations | Facility Supervisor / Manager | Runtime-verified |
| 57 | [V1-WF-095](#v1-wf-095) Execute a work order | Facility operations | Facility Technician | Runtime-verified |
| 58 | [V1-WF-096](#v1-wf-096) Verify a work order | Facility operations | Facility Supervisor / Manager | Runtime-verified |
| 59 | [V1-WF-097](#v1-wf-097) Scan an asset and report an issue | Facility operations | Facility Technician | Runtime-verified |
| 60 | [V1-WF-098](#v1-wf-098) View assets | Facility operations | Facility Technician | Route rendered at runtime; behavior source-inferred |
| 61 | [V1-WF-099](#v1-wf-099) Add a preventive maintenance plan | Facility operations | Facility Supervisor / Manager | Source-inferred |
| 62 | [V1-WF-100](#v1-wf-100) Monitor SLA and technician workload | Facility operations | Facility Supervisor / Manager | Route rendered at runtime; behavior source-inferred |
| 63 | [V1-WF-101](#v1-wf-101) Schedule a meeting | Meeting operations | Meeting Organizer / Manager | Source-inferred |
| 64 | [V1-WF-102](#v1-wf-102) Record minutes and convert an action item | Meeting operations | Meeting Organizer / Manager | Runtime-verified |
| 65 | [V1-WF-103](#v1-wf-103) View a meeting as a participant | Meeting operations | Employee | Route rendered at runtime; behavior source-inferred |
| 66 | [V1-WF-104](#v1-wf-104) Decide an approval | Approvals | Approver / Verifier | Runtime-verified |
| 67 | [V1-WF-105](#v1-wf-105) Review decision history | Approvals | Approver / Verifier | Route rendered at runtime; behavior source-inferred |
| 68 | [V1-WF-106](#v1-wf-106) Review site workforce and attendance | Site oversight | Property / Site Manager | Runtime-verified |
| 69 | [V1-WF-107](#v1-wf-107) Reassign a site task | Site oversight | Property / Site Manager | Runtime-verified |
| 70 | [V1-WF-108](#v1-wf-108) Monitor site housekeeping and facility | Site oversight | Property / Site Manager | Route rendered at runtime; behavior source-inferred |
| 71 | [V1-WF-109](#v1-wf-109) Handle inbox notifications | Communications | Employee | Route rendered at runtime; behavior source-inferred |
| 72 | [V1-WF-110](#v1-wf-110) Publish an announcement | Communications | Company Admin | Runtime-verified |
| 73 | [V1-WF-111](#v1-wf-111) Read announcements | Communications | Employee | Route rendered at runtime; behavior source-inferred |
| 74 | [V1-WF-112](#v1-wf-112) Maintain notification templates | Communications | Company Admin | Source-inferred |
| 75 | [V1-WF-113](#v1-wf-113) Set notification preferences | Communications | Employee | Source-inferred |
| 76 | [V1-WF-114](#v1-wf-114) Review delivery logs | Communications | Company Admin | Route rendered at runtime; behavior source-inferred |
| 77 | [V1-WF-115](#v1-wf-115) Configure and enable an integration | Integrations | Integration Admin / Developer | Runtime-verified |
| 78 | [V1-WF-116](#v1-wf-116) Create an API client | Integrations | Integration Admin / Developer | Runtime-verified |
| 79 | [V1-WF-117](#v1-wf-117) Register a webhook | Integrations | Integration Admin / Developer | Runtime-verified |
| 80 | [V1-WF-118](#v1-wf-118) Add a field mapping | Integrations | Integration Admin / Developer | Source-inferred |
| 81 | [V1-WF-119](#v1-wf-119) Add a sync rule | Integrations | Integration Admin / Developer | Source-inferred |
| 82 | [V1-WF-120](#v1-wf-120) Retry an integration event | Integrations | Integration Admin / Developer | Source-inferred |
| 83 | [V1-WF-121](#v1-wf-121) Review API usage | Integrations | Integration Admin / Developer | Route rendered at runtime; behavior source-inferred |
| 84 | [V1-WF-122](#v1-wf-122) Review and export the audit trail | Security and audit | Security / Audit Admin | Route rendered at runtime; behavior source-inferred |
| 85 | [V1-WF-123](#v1-wf-123) Revoke a session | Security and audit | Security / Audit Admin | Runtime-verified |
| 86 | [V1-WF-124](#v1-wf-124) Wipe a device | Security and audit | Security / Audit Admin | Source-inferred |
| 87 | [V1-WF-125](#v1-wf-125) Review security events, conflicts, and denied actions | Security and audit | Security / Audit Admin | Route rendered at runtime; behavior source-inferred |
| 88 | [V1-WF-126](#v1-wf-126) Run and export reports | Reporting | Any demonstration actor | Route rendered at runtime; behavior source-inferred |
| 89 | [V1-WF-127](#v1-wf-127) Search across records | Shared | Any demonstration actor | Runtime-verified |
| 90 | [V1-WF-128](#v1-wf-128) Use Mobile View | Shared | Employee | Runtime-verified |
| 91 | [V1-WF-129](#v1-wf-129) Follow a guided test flow | Shared | Any demonstration actor | Source-inferred |
| 92 | [V1-WF-130](#v1-wf-130) Work offline and sync | Shared | Employee | Runtime-verified |
| 93 | [V1-WF-131](#v1-wf-131) Reset demonstration data | Shared | Any demonstration actor | Runtime-verified |

## Screen-level stage flows

<a id="v1-wf-039"></a>
### V1-WF-039 Open the application for the first time

Stage category: Entry · Workflow type: Primary

Open the application address  
-> The system seeds the Harborline Hospitality demonstration data into browser storage  
-> The system uses the default actor Company Admin  
-> The Company Admin dashboard appears behind the Welcome to WorkzenX dialog  
-> Click Start exploring  
-> The dialog closes and the Company Admin dashboard is usable  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | A browser with no stored WorkzenX data |
| Navigation path | Open the application address |
| Route | `/` |
| Buttons | Start exploring; Demo guide |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Company Admin is used when no valid actor is stored. |
| Validation rules | None |
| Preconditions | The application is served with VITE_USE_MOCK_API=true. |
| Permission requirements | None. There is no sign-in. |
| System response | The Welcome to WorkzenX dialog explains the Actor switcher, Test Flows, Mobile View, Dev / QA, and Reset Demo Data. |
| State transitions | No stored data -&gt; seeded workspace; welcome dialog unseen -&gt; seen |
| Record changes | workzenx.demo.db.v1 is written with schemaVersion 9 and workzenx.ui.welcome is set to seen. |
| Next screen | Company Admin dashboard (/) |
| Next responsible actor | Company Admin |
| Completion condition | The dashboard is visible and the guide is dismissed. |

- Alternative paths
  - Demo guide in the header reopens the same dialog.
- Exceptions and recovery
  - [V1-WF-132](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-132) Stored demonstration data is unreadable: The stored workzenx.demo.db.v1 value cannot be parsed or has a schemaVersion other than 9. -> The workspace opens with the original seeded data. -> Prevented: Earlier changes in that browser are discarded. -> Resolved by: Any demonstration actor -> Recovery: Continue from the seeded workspace -&gt; Recreate any needed records -> Resumes at: [V1-WF-039](#v1-wf-039)
  - [V1-WF-155](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-155) Mock API is disabled: The application is built with VITE_USE_MOCK_API=false. -> 403 Forbidden across the workspace. -> Prevented: No data is loaded. -> Resolved by: Any demonstration actor -> Recovery: Set VITE_USE_MOCK_API=true -&gt; Rebuild or restart the application -> Resumes at: [V1-WF-039](#v1-wf-039)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-035](#v1-ev-035), [V1-EV-036](#v1-ev-036), [V1-EV-020](#v1-ev-020), [V1-EV-021](#v1-ev-021), [V1-EV-088](#v1-ev-088), [V1-EV-086](#v1-ev-086), [V1-EV-118](#v1-ev-118), [V1-EV-095](#v1-ev-095)
- **Source files:** src/components/WelcomeGuide.tsx; src/context/AppContext.tsx; src/store/db.ts; src/data/seed.ts
- **Functional boundaries:** [V1-FB-001](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-001), [V1-FB-002](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-002), [V1-FB-049](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-049)

</details>

<details><summary>V1-FB-001 — Authentication and sign-in (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-06, ST-35, AC-12
- **V1 behavior:** V1 has no sign-in, credential, or sign-out. Identity is one of 14 fixed personas chosen in the header Actor selector.
- **Effect on the V1 journey:** Every actor is entered directly. There is no authenticated session to start or end.
- **Evidence:** [V1-EV-037](#v1-ev-037), [V1-EV-083](#v1-ev-083), [V1-EV-086](#v1-ev-086), [V1-EV-085](#v1-ev-085)

</details>

<details><summary>V1-FB-002 — Clean onboarding scenario (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-01
- **V1 behavior:** V1 always starts from the seeded Harborline Hospitality workspace. Reset Demo Data restores that same seed.
- **Effect on the V1 journey:** A new customer cannot begin from an empty workspace.
- **Evidence:** [V1-EV-060](#v1-ev-060), [V1-EV-118](#v1-ev-118), [V1-EV-095](#v1-ev-095)

</details>

<details><summary>V1-FB-049 — Preconfigured demonstration records (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** New-customer independence
- **V1 behavior:** The seeded Harborline company, sites, employees, users, roles, modules, rooms, assets, and SLA policies are present before any user action.
- **Effect on the V1 journey:** Their presence does not show that a new customer could create them independently.
- **Evidence:** [V1-EV-004](#v1-ev-004), [V1-EV-095](#v1-ev-095)

</details>

<a id="v1-wf-040"></a>
### V1-WF-040 Switch demonstration actor

Stage category: Entry · Workflow type: Primary

Click the Actor selector in the header  
-> Choose one of the 14 entries shown as "&lt;role&gt; · &lt;scope&gt;"  
-> The system shows "Switched to &lt;role&gt;"  
-> The sidebar, scope chip, and dashboard change to the chosen actor  
-> The application navigates to /  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | Any page in the workspace |
| Navigation path | Header &gt; Actor |
| Route | `Any route -> /` |
| Buttons | Actor selector |
| Form fields | Actor (required; one of 14 fixed personas) |
| Required and conditional inputs | Required: Actor. No conditional inputs. |
| Selection criteria | All 14 personas are always available. |
| Validation rules | An unknown stored actor falls back to Company Admin. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | The workspace reloads for the chosen persona and opens its dashboard. |
| State transitions | Previous actor -&gt; selected actor |
| Record changes | workzenx.demo.actor stores the selected actor id. Business records are unchanged. |
| Next screen | Selected actor dashboard (/) |
| Next responsible actor | Selected actor |
| Completion condition | The selected actor dashboard and menu are shown. |

- Alternative paths
  - Test Flows offers Switch to actor for each guided step.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access: The actor opens a route whose permission they do not hold. -> 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard. -> Prevented: The page is not rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again -> Resumes at: [V1-WF-040](#v1-wf-040)
  - [V1-WF-154](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-154) QA simulation is active: A Dev / QA switch such as 403 Forbidden or 409 Conflict is on. -> Simulated forbidden, empty, slow, or conflict behavior. -> Prevented: Normal operation is altered. -> Resolved by: Any demonstration actor -> Recovery: Click Dev / QA -&gt; Turn off the active switch -> Resumes at: [V1-WF-041](#v1-wf-041)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-037](#v1-ev-037), [V1-EV-080](#v1-ev-080), [V1-EV-085](#v1-ev-085), [V1-EV-086](#v1-ev-086), [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts
- **Functional boundaries:** [V1-FB-001](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-001), [V1-FB-007](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-007), [V1-FB-037](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-037)

</details>

<details><summary>V1-FB-001 — Authentication and sign-in (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-06, ST-35, AC-12
- **V1 behavior:** V1 has no sign-in, credential, or sign-out. Identity is one of 14 fixed personas chosen in the header Actor selector.
- **Effect on the V1 journey:** Every actor is entered directly. There is no authenticated session to start or end.
- **Evidence:** [V1-EV-037](#v1-ev-037), [V1-EV-083](#v1-ev-083), [V1-EV-086](#v1-ev-086), [V1-EV-085](#v1-ev-085)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-083](#v1-ev-083), [V1-EV-085](#v1-ev-085)

</details>

<details><summary>V1-FB-037 — Configuration authority grants (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-15
- **V1 behavior:** Each persona has a fixed permission set. Administrative authority is obtained by selecting the matching persona.
- **Effect on the V1 journey:** There is no grant step.
- **Evidence:** [V1-EV-083](#v1-ev-083)

</details>

<a id="v1-wf-041"></a>
### V1-WF-041 Use the actor dashboard

Stage category: Entry · Workflow type: Primary

Review the KPI cards for the current actor  
-> Read the trend against yesterday on each card  
-> Click a KPI card marked Open filtered list  
-> The matching list opens with the filter applied  
-> Return to the dashboard and open an item under Needs attention  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | Actor dashboard (/) |
| Navigation path | Sidebar &gt; Dashboard, Site dashboard, Team dashboard, or My Day |
| Route | `/` |
| Buttons | Open filtered list; Open clock (Employee) |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Cards and attention items are calculated from records in the actor scope. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | The destination route permission of the actor. |
| System response | A filtered list or record detail opens. |
| State transitions | None |
| Record changes | None |
| Next screen | Filtered list or record detail |
| Next responsible actor | Any demonstration actor |
| Completion condition | The selected list or record is open. |

- Alternative paths
  - Employee My Day also shows clock state, shift, and next meeting.
  - Integration Admin / Developer sees a Last sync note.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access: The actor opens a route whose permission they do not hold. -> 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard. -> Prevented: The page is not rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again -> Resumes at: [V1-WF-040](#v1-wf-040)
  - [V1-WF-134](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-134) Unknown address: The address does not match any V1 route or module. -> Page not found with "That address is not part of this workspace." -> Prevented: No page is rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Navigate with the sidebar -> Resumes at: [V1-WF-041](#v1-wf-041)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-024](#v1-ev-024), [V1-EV-105](#v1-ev-105), [V1-EV-120](#v1-ev-120)
- **Source files:** src/pages/DashboardPage.tsx; src/store/scope.ts
- **Functional boundaries:** [V1-FB-023](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-023)

</details>

<details><summary>V1-FB-023 — Global integration monitoring (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Platform administration
- **V1 behavior:** The System Super Admin menu item Global integration monitoring and the Integration failures card open /m/integrationEvents, which requires connect.event.view. The persona lacks that permission and sees 403 Forbidden.
- **Effect on the V1 journey:** Integration events are reachable only by Integration Admin / Developer.
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-084](#v1-ev-084), [V1-EV-082](#v1-ev-082), [V1-EV-097](#v1-ev-097)

</details>

<a id="v1-wf-042"></a>
### V1-WF-042 Return to the workspace

Stage category: Entry · Workflow type: Primary

Reopen the application address  
-> The system loads the stored demo data  
-> The system restores the last selected actor  
-> The welcome dialog stays closed  
-> The restored actor dashboard opens  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | A browser that has used WorkzenX before |
| Navigation path | Reopen the application address |
| Route | `/` |
| Buttons | None |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Stored actor and data from the same browser. |
| Validation rules | Data with a different schemaVersion or unreadable content is replaced by the seed. |
| Preconditions | The same browser previously opened WorkzenX. |
| Permission requirements | None |
| System response | Previous records, actor, theme, and Mobile View setting are restored. |
| State transitions | None |
| Record changes | None unless the stored data is invalid and reseeded. |
| Next screen | Restored actor dashboard (/) |
| Next responsible actor | Any demonstration actor |
| Completion condition | Earlier records and the last actor are present. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-132](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-132) Stored demonstration data is unreadable: The stored workzenx.demo.db.v1 value cannot be parsed or has a schemaVersion other than 9. -> The workspace opens with the original seeded data. -> Prevented: Earlier changes in that browser are discarded. -> Resolved by: Any demonstration actor -> Recovery: Continue from the seeded workspace -&gt; Recreate any needed records -> Resumes at: [V1-WF-039](#v1-wf-039)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-036](#v1-ev-036), [V1-EV-038](#v1-ev-038), [V1-EV-086](#v1-ev-086), [V1-EV-118](#v1-ev-118), [V1-EV-087](#v1-ev-087), [V1-EV-088](#v1-ev-088)
- **Source files:** src/context/AppContext.tsx; src/store/db.ts; src/context/UiContext.tsx; src/components/WelcomeGuide.tsx
- **Functional boundaries:** [V1-FB-038](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-038), [V1-FB-048](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-048)

</details>

<details><summary>V1-FB-038 — Returning user (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-38, AC-12
- **V1 behavior:** A returning browser restores the last selected actor, the stored demo data, and display preferences.
- **Effect on the V1 journey:** Continuity is per browser.
- **Evidence:** [V1-EV-036](#v1-ev-036), [V1-EV-038](#v1-ev-038), [V1-EV-086](#v1-ev-086), [V1-EV-118](#v1-ev-118), [V1-EV-087](#v1-ev-087)

</details>

<details><summary>V1-FB-048 — Resuming interrupted setup (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** RC-07
- **V1 behavior:** Each saved record is written to browser storage immediately. Unsaved form input is lost on navigation or reload.
- **Effect on the V1 journey:** Setup resumes from the last saved record.
- **Evidence:** [V1-EV-118](#v1-ev-118), [V1-EV-100](#v1-ev-100)

</details>

<a id="v1-wf-043"></a>
### V1-WF-043 Find and open a record in a list

Stage category: Shared · Workflow type: Primary

Open a module from the sidebar  
-> Type in "Search reference, title, or code" and submit the search  
-> Optionally click Advanced filters and choose module filters, a date range, or Department / team  
-> Click Open on a row  
-> Review the Overview, Activity, Attachments, Related records, and Workflow history tabs  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | Any module list |
| Navigation path | Sidebar &gt; module |
| Route | `/m/:moduleKey -> /m/:moduleKey/:id` |
| Buttons | Refresh; Advanced filters; Hide filters; Open; Print |
| Form fields | Search (optional); module filters (optional); date range (optional); Department / team (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Only records inside the actor data scope are listed. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | The list permission of the module. |
| System response | The list narrows to matching records and the record detail opens. |
| State transitions | None |
| Record changes | None |
| Next screen | Record detail (/m/:moduleKey/:id) |
| Next responsible actor | Any demonstration actor |
| Completion condition | The record detail is displayed. |

- Alternative paths
  - Close a filter tag to remove that filter.
  - Print opens the browser print dialog.
  - Technical metadata is shown to System Super Admin, Company Admin, Integration Admin / Developer, and Security / Audit Admin.
- Exceptions and recovery
  - [V1-WF-143](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-143) No records in the current view: A list, queue, or search has no matching records. -> An empty message such as "No records match this view." -> Prevented: Nothing is listed. -> Resolved by: Any demonstration actor -> Recovery: Clear the search or filters -&gt; Create a record when the create action is offered -> Resumes at: [V1-WF-043](#v1-wf-043)
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access: The actor opens a route whose permission they do not hold. -> 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard. -> Prevented: The page is not rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again -> Resumes at: [V1-WF-040](#v1-wf-040)
  - [V1-WF-135](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-135) Record is outside the actor data scope: The actor opens a record that belongs to another site, team, or employee. -> "This record is outside your data scope." -> Prevented: The record is not shown. -> Resolved by: Any demonstration actor -> Recovery: Return to the list -&gt; Switch to an actor whose scope includes the record -> Resumes at: [V1-WF-043](#v1-wf-043)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-018](#v1-ev-018), [V1-EV-080](#v1-ev-080), [V1-EV-101](#v1-ev-101), [V1-EV-102](#v1-ev-102), [V1-EV-097](#v1-ev-097), [V1-EV-120](#v1-ev-120)
- **Source files:** src/engines/SchemaList.tsx; src/engines/StandardDetailPage.tsx; src/metadata/lists.ts; src/store/scope.ts
- **Functional boundaries:** [V1-FB-030](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-030)

</details>

<details><summary>V1-FB-030 — Attachments (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Record evidence
- **V1 behavior:** Upload fields keep file names and sizes with the record. Add evidence on the Attachments tab of a record detail does not save the file.
- **Effect on the V1 journey:** Evidence is represented by metadata only.
- **Evidence:** [V1-EV-100](#v1-ev-100), [V1-EV-102](#v1-ev-102), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-044"></a>
### V1-WF-044 Edit an existing record

Stage category: Shared · Workflow type: Alternative

Click Edit on the record detail  
-> Change the editable fields  
-> Click Save changes  
-> The system shows "Changes saved" and returns to the detail page  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | Record detail page |
| Navigation path | Record detail &gt; Edit |
| Route | `/m/:moduleKey/:id/edit -> /m/:moduleKey/:id` |
| Buttons | Edit; Save changes; Cancel |
| Form fields | The module form fields. Status is never editable. Site code and Active are locked on sites; Login email is locked on users. |
| Required and conditional inputs | The same required and conditional inputs as the create form for that record type. |
| Selection criteria | Records inside the actor scope. |
| Validation rules | Form validation applies. A stale record version is refused with a conflict. |
| Preconditions | The module has an edit permission held by the actor. |
| Permission requirements | The edit permission of the module. |
| System response | "Changes saved" appears and the detail page reopens. |
| State transitions | Status unchanged |
| Record changes | The record is updated, its version increases, and an audit event is written. |
| Next screen | Record detail (/m/:moduleKey/:id) |
| Next responsible actor | Any demonstration actor |
| Completion condition | The edited values appear on the detail page. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page
  - [V1-WF-136](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-136) Action without permission: A service call is made without the required permission. -> "You do not have permission for this action." or "You do not have permission to create this record." -> Prevented: The change is refused and a denied action is recorded. -> Resolved by: Any demonstration actor -> Recovery: Switch to the actor who holds the permission -&gt; Repeat the action -> Resumes at: [V1-WF-040](#v1-wf-040)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-015](#v1-ev-015), [V1-EV-103](#v1-ev-103), [V1-EV-100](#v1-ev-100), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/engines/SchemaForm.tsx; src/store/api.ts

</details>

<a id="v1-wf-045"></a>
### V1-WF-045 Add and publish a catalog module

Stage category: Platform administration · Workflow type: Primary

Open Module catalog in the sidebar  
-> Click Add catalog module  
-> Complete the Catalog module form, including Module name, Description  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new DRAFT record  
-> Click Publish  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes PUBLISHED  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Module catalog &gt; Add catalog module |
| Route | `/m/catalogModules -> /m/catalogModules/new -> /m/catalogModules/:id` |
| Buttons | Add catalog module; Create; Cancel; Publish; Return to draft; Edit; Save changes |
| Form fields | Module name (required); Description (required; textarea); Category (optional; default Business module) |
| Required and conditional inputs | Required: Module name, Description. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Module name, Description. A missing value shows "&lt;field&gt; is required." |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | platform.catalog.manage; edits need platform.catalog.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; DRAFT. Publish: DRAFT -&gt; PUBLISHED; Return to draft: PUBLISHED -&gt; DRAFT (comment required). |
| Record changes | One catalogModules record is added with a generated reference, and an audit event catalogModules.create is written. |
| Next screen | Record detail (/m/catalogModules/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The catalog module is PUBLISHED. |

- Alternative paths
  - Return to draft moves it back to DRAFT and requires a comment.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-005](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-005)

</details>

<details><summary>V1-FB-005 — Module catalog publication (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-02
- **V1 behavior:** Catalog modules can be created and published or returned to draft. No other logic reads catalogModules.
- **Effect on the V1 journey:** Publication changes the catalog record only.
- **Evidence:** [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-046"></a>
### V1-WF-046 Create and activate a subscription plan

Stage category: Platform administration · Workflow type: Primary

Open Plans & subscriptions in the sidebar  
-> Click Create plan  
-> Complete the Plan form, including Plan name, Seats, Included modules  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new DRAFT record  
-> Click Activate plan  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Plans & subscriptions &gt; Create plan |
| Route | `/m/plans -> /m/plans/new -> /m/plans/:id` |
| Buttons | Create plan; Create; Cancel; Activate plan; Retire plan; Edit; Save changes |
| Form fields | Plan name (required); Seats (required; number); Monthly fee (optional; number); Included modules (required; Workforce / Attendance / Tasks / Housekeeping / Facility / Meetings / Connect / Security; multiSelect) |
| Required and conditional inputs | Required: Plan name, Seats, Included modules. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Plan name, Seats, Included modules. A missing value shows "&lt;field&gt; is required." Seats minimum 1. Monthly fee minimum 0. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | platform.plan.manage; edits need platform.plan.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; DRAFT. Activate plan: DRAFT or RETIRED -&gt; ACTIVE; Retire plan: ACTIVE -&gt; RETIRED (comment required). |
| Record changes | One plans record is added. Activation changes only that record. |
| Next screen | Record detail (/m/plans/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The plan is ACTIVE. |

- Alternative paths
  - Retire plan moves an ACTIVE plan to RETIRED and requires a comment.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-004](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-004)

</details>

<details><summary>V1-FB-004 — Customer entitlement configuration (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-03, ST-39
- **V1 behavior:** Plans list Included modules and each seeded module configuration carries an entitled flag. No screen grants or withdraws an entitlement, and plan records are not read by other logic.
- **Effect on the V1 journey:** Entitlement is displayed from seed data only.
- **Evidence:** [V1-EV-096](#v1-ev-096), [V1-EV-104](#v1-ev-104), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-047"></a>
### V1-WF-047 Provision a tenant

Stage category: Platform administration · Workflow type: Primary

Open Tenant / company provisioning in the sidebar  
-> Click Provision tenant  
-> Complete the Tenant form, including Company name, Contact email, Region, Plan  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new PROVISIONING record  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Tenant / company provisioning &gt; Provision tenant |
| Route | `/m/tenants -> /m/tenants/new -> /m/tenants/:id` |
| Buttons | Provision tenant; Create; Cancel; Activate tenant; Suspend tenant; Edit; Save changes |
| Form fields | Company name (required); Contact email (required; email); Region (required; South Asia / Middle East / Europe); Plan (required; from plans in any status) |
| Required and conditional inputs | Required: Company name, Contact email, Region, Plan. No conditional inputs. |
| Selection criteria | Plan: plans in any status. |
| Validation rules | Required: Company name, Contact email, Region, Plan. A missing value shows "&lt;field&gt; is required." Contact email must contain @. |
| Preconditions | At least one plan exists. |
| Permission requirements | platform.tenant.manage; edits need platform.tenant.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; PROVISIONING. Activate tenant: PROVISIONING or SUSPENDED -&gt; ACTIVE; Suspend tenant: ACTIVE -&gt; SUSPENDED (comment required). |
| Record changes | One tenants record with a new companyId is added. No company, user, or subscription is created. |
| Next screen | Record detail (/m/tenants/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | A tenant record exists in PROVISIONING. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-039](#v1-ev-039), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-003](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-003), [V1-FB-046](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-046)

</details>

<details><summary>V1-FB-003 — Tenant provisioning creates only a tenant record (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-03, ST-04, ST-05, AC-02
- **V1 behavior:** Provision tenant stores a tenants record with a new companyId and status PROVISIONING. Activate tenant changes its status. No company, administrator, subscription, or module configuration is created for it.
- **Effect on the V1 journey:** The new tenant cannot be entered or configured. All company work remains in the seeded Harborline company.
- **Evidence:** [V1-EV-039](#v1-ev-039), [V1-EV-040](#v1-ev-040), [V1-EV-119](#v1-ev-119), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099)

</details>

<details><summary>V1-FB-046 — Duplicate tenant and roster detection (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** EX-04
- **V1 behavior:** V1 does not check for a duplicate tenant name or a second roster entry for the same employee and date.
- **Effect on the V1 journey:** Duplicates can be saved. Site codes, employee numbers, and user emails are checked for uniqueness.
- **Evidence:** [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-048"></a>
### V1-WF-048 Activate a tenant

Stage category: Platform administration · Workflow type: Primary

Open Tenant / company provisioning in the sidebar  
-> Click Open on the record  
-> Click Activate tenant  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Tenant / company provisioning &gt; Open &gt; Activate tenant |
| Route | `/m/tenants -> /m/tenants/:id` |
| Buttons | Open; Activate tenant; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A record in PROVISIONING or SUSPENDED within the actor scope. |
| Validation rules | Allowed only from PROVISIONING or SUSPENDED. The record version must be current. |
| Preconditions | A record exists in PROVISIONING or SUSPENDED. |
| Permission requirements | platform.tenant.manage |
| System response | The action dialog closes and the detail page shows ACTIVE. |
| State transitions | PROVISIONING or SUSPENDED -&gt; ACTIVE |
| Record changes | The tenants record status, version, and workflow history are updated, and an audit event tenants.activate is written. |
| Next screen | Record detail (/m/tenants/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The tenant record shows ACTIVE. |

- Alternative paths
  - Suspend tenant moves ACTIVE to SUSPENDED and requires a comment. Activate tenant restores a SUSPENDED tenant.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-040](#v1-ev-040), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-003](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-003), [V1-FB-020](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-020)

</details>

<details><summary>V1-FB-003 — Tenant provisioning creates only a tenant record (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-03, ST-04, ST-05, AC-02
- **V1 behavior:** Provision tenant stores a tenants record with a new companyId and status PROVISIONING. Activate tenant changes its status. No company, administrator, subscription, or module configuration is created for it.
- **Effect on the V1 journey:** The new tenant cannot be entered or configured. All company work remains in the seeded Harborline company.
- **Evidence:** [V1-EV-039](#v1-ev-039), [V1-EV-040](#v1-ev-040), [V1-EV-119](#v1-ev-119), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099)

</details>

<details><summary>V1-FB-020 — User and tenant status enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** RC-03, RC-10
- **V1 behavior:** Suspending a user or tenant changes the record status. The matching persona still opens and operates.
- **Effect on the V1 journey:** Lifecycle status is recorded but does not restrict persona access.
- **Evidence:** [V1-EV-066](#v1-ev-066), [V1-EV-083](#v1-ev-083), [V1-EV-082](#v1-ev-082)

</details>

<a id="v1-wf-049"></a>
### V1-WF-049 Add and activate a platform user

Stage category: Platform administration · Workflow type: Primary

Open Platform users in the sidebar  
-> Click Add platform user  
-> Complete the Platform user form, including Login email, Display name, Platform roles  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new INVITED record  
-> Click Activate  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Platform users &gt; Add platform user |
| Route | `/m/platformUsers -> /m/platformUsers/new -> /m/platformUsers/:id` |
| Buttons | Add platform user; Create; Cancel; Send invite; Activate; Suspend; Reactivate; Edit; Save changes |
| Form fields | Login email (required; email); Display name (required); Platform roles (required; Platform support / Billing / System Super Admin; multiSelect); Send invite (optional; switch; default on) |
| Required and conditional inputs | Required: Login email, Display name, Platform roles. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Login email, Display name, Platform roles. A missing value shows "&lt;field&gt; is required." Login email must be unique among platform users. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | platform.user.manage; edits need platform.user.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; INVITED when Send invite is on, otherwise CREATED. Send invite: CREATED or INVITED -&gt; INVITED; Activate: INVITED -&gt; ACTIVE; Suspend: ACTIVE -&gt; SUSPENDED (comment required); Reactivate: SUSPENDED -&gt; ACTIVE. |
| Record changes | One platformUsers record is added with a generated reference, and an audit event platformUsers.create is written. |
| Next screen | Record detail (/m/platformUsers/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The platform user record is ACTIVE. |

- Alternative paths
  - A CREATED platform user needs Send invite before Activate.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-138](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-138) Duplicate identifier: A site code, employee number, work email, or login email is already used. -> A field error such as "Site code must be unique in this company." or "This email is already used." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Enter a different identifier -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-006](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-006), [V1-FB-007](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-007)

</details>

<details><summary>V1-FB-006 — User invitation and acceptance (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-32, ST-33, BZ-10
- **V1 behavior:** Create user with Send invite stores INVITED. The Company Admin then clicks Activate on the same record. No invitation message, link, or acceptance screen exists.
- **Effect on the V1 journey:** Activation is an administrative status change performed by the administrator.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-119](#v1-ev-119), [V1-EV-099](#v1-ev-099)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-083](#v1-ev-083), [V1-EV-085](#v1-ev-085)

</details>

<a id="v1-wf-050"></a>
### V1-WF-050 Create and enable a feature flag

Stage category: Platform administration · Workflow type: Primary

Open Feature flags in the sidebar  
-> Click Create flag  
-> Complete the Feature flag form, including Flag name, Description, Audience  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new DISABLED record  
-> Click Enable flag  
-> Enter a Comment  
-> Click OK  
-> The record status becomes ENABLED  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Feature flags &gt; Create flag |
| Route | `/m/featureFlags -> /m/featureFlags/new -> /m/featureFlags/:id` |
| Buttons | Create flag; Create; Cancel; Enable flag; Disable flag; Edit; Save changes |
| Form fields | Flag name (required); Description (required; textarea); Audience (required) |
| Required and conditional inputs | Required: Flag name, Description, Audience. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Flag name, Description, Audience. A missing value shows "&lt;field&gt; is required." |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | platform.flag.manage; edits need platform.flag.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; DISABLED. Enable flag: DISABLED -&gt; ENABLED (comment required); Disable flag: ENABLED -&gt; DISABLED (comment required). |
| Record changes | One featureFlags record is added with a generated reference, and an audit event featureFlags.create is written. |
| Next screen | Record detail (/m/featureFlags/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The flag is ENABLED. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-140](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-140) Required comment is missing: A workflow action that requires a comment is confirmed without one. -> "A comment is required for this action." or "A comment is required for this decision." -> Prevented: The status does not change. -> Resolved by: Any demonstration actor -> Recovery: Enter a Comment -&gt; Confirm the action again -> Resumes at: The same action

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-021](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-021)

</details>

<details><summary>V1-FB-021 — Feature flags (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Platform configuration
- **V1 behavior:** Feature flags can be created, enabled, and disabled. No other logic reads featureFlags.
- **Effect on the V1 journey:** Flag state has no operational effect.
- **Evidence:** [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-051"></a>
### V1-WF-051 Acknowledge a system health issue

Stage category: Platform administration · Workflow type: Primary

Open System health in the sidebar  
-> Click Open on the record  
-> Click Acknowledge  
-> Enter a Comment  
-> Click OK  
-> The record status becomes ACKNOWLEDGED  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; System health &gt; Open &gt; Acknowledge |
| Route | `/m/healthServices -> /m/healthServices/:id` |
| Buttons | Open; Acknowledge; OK; Cancel |
| Form fields | Comment (required) |
| Required and conditional inputs | Required: Comment. No conditional inputs. |
| Selection criteria | A record in DEGRADED or ERROR within the actor scope. |
| Validation rules | A comment is required. Allowed only from DEGRADED or ERROR. The record version must be current. |
| Preconditions | A record exists in DEGRADED or ERROR. |
| Permission requirements | platform.health.view |
| System response | The action dialog closes and the detail page shows ACKNOWLEDGED. |
| State transitions | DEGRADED or ERROR -&gt; ACKNOWLEDGED |
| Record changes | The healthServices record status, version, and workflow history are updated, and an audit event healthServices.acknowledge is written. |
| Next screen | Record detail (/m/healthServices/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The service shows ACKNOWLEDGED. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page
  - [V1-WF-140](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-140) Required comment is missing: A workflow action that requires a comment is confirmed without one. -> "A comment is required for this action." or "A comment is required for this decision." -> Prevented: The status does not change. -> Resolved by: Any demonstration actor -> Recovery: Enter a Comment -&gt; Confirm the action again -> Resumes at: The same action

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts

</details>

<a id="v1-wf-052"></a>
### V1-WF-052 Review subscriptions and platform audit

Stage category: Platform administration · Workflow type: Primary

On the dashboard click Active subscriptions  
-> Review the seeded subscriptions  
-> Open Security / audit in the sidebar  
-> Filter audit events with Advanced filters  
-> Click Export Audit (CSV)  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting point | Dashboard (/) |
| Navigation path | Dashboard &gt; Active subscriptions; Sidebar &gt; Security / audit |
| Route | `/m/subscriptions?status=ACTIVE; /m/auditEvents` |
| Buttons | Active subscriptions; Advanced filters; Export Audit (CSV); Open |
| Form fields | Audit filters: Actor, Action, Module, Target, Request ID, Site (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | All platform records. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | platform.plan.manage; audit.view; audit.export |
| System response | The lists are shown and "Audit export downloaded" appears. |
| State transitions | None |
| Record changes | None |
| Next screen | Audit (/m/auditEvents) |
| Next responsible actor | System Super Admin |
| Completion condition | Subscriptions and audit events have been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access: The actor opens a route whose permission they do not hold. -> 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard. -> Prevented: The page is not rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again -> Resumes at: [V1-WF-040](#v1-wf-040)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-105](#v1-ev-105), [V1-EV-103](#v1-ev-103), [V1-EV-126](#v1-ev-126), [V1-EV-097](#v1-ev-097)
- **Source files:** src/pages/DashboardPage.tsx; src/pages/ModulePages.tsx; src/store/security.ts; src/metadata/lists.ts
- **Functional boundaries:** [V1-FB-022](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-022), [V1-FB-023](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-023)

</details>

<details><summary>V1-FB-022 — Subscriptions (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Commercial configuration
- **V1 behavior:** Subscriptions are seeded read-only records reached from the Active subscriptions dashboard card.
- **Effect on the V1 journey:** A subscription cannot be created or changed.
- **Evidence:** [V1-EV-098](#v1-ev-098), [V1-EV-105](#v1-ev-105)

</details>

<details><summary>V1-FB-023 — Global integration monitoring (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Platform administration
- **V1 behavior:** The System Super Admin menu item Global integration monitoring and the Integration failures card open /m/integrationEvents, which requires connect.event.view. The persona lacks that permission and sees 403 Forbidden.
- **Effect on the V1 journey:** Integration events are reachable only by Integration Admin / Developer.
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-084](#v1-ev-084), [V1-EV-082](#v1-ev-082), [V1-EV-097](#v1-ev-097)

</details>

<a id="v1-wf-053"></a>
### V1-WF-053 Save the company profile

Stage category: Company administration · Workflow type: Primary

Open Company setup  
-> Review the prefilled Harborline Hospitality Group values  
-> Edit the company fields  
-> Click Save company  
-> The system shows "Company setup saved"  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Company setup |
| Route | `/company` |
| Buttons | Save company |
| Form fields | Legal name (required); Trade name (required); Registration number (optional); Timezone (required; Asia/Dhaka / Asia/Dubai / Europe/London / UTC); Currency (optional; BDT / USD / AED / GBP); Contact email (required; email); Contact phone (optional; phone); Address (optional; textarea) |
| Required and conditional inputs | Required: Legal name, Trade name, Timezone, Contact email. No conditional inputs. |
| Selection criteria | The single seeded company record. |
| Validation rules | Required: Legal name, Trade name, Timezone, Contact email. A missing value shows "&lt;field&gt; is required." Maximum characters: Legal name 160, Trade name 120. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | core.tenant.configure |
| System response | "Company setup saved" appears. |
| State transitions | None |
| Record changes | The seeded companies record is updated and an audit event companies.update is written. |
| Next screen | Company setup (/company) |
| Next responsible actor | Company Admin |
| Completion condition | The updated profile is stored. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-041](#v1-ev-041), [V1-EV-104](#v1-ev-104), [V1-EV-096](#v1-ev-096), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/CompanyPages.tsx; src/metadata/forms.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-035](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-035), [V1-FB-009](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-009)

</details>

<details><summary>V1-FB-035 — Company profile (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-07
- **V1 behavior:** Company setup edits the seeded Harborline company record. The saved values are not used elsewhere, and the scope chip shows a fixed company name.
- **Effect on the V1 journey:** The profile is stored for reference.
- **Evidence:** [V1-EV-041](#v1-ev-041), [V1-EV-104](#v1-ev-104), [V1-EV-120](#v1-ev-120)

</details>

<details><summary>V1-FB-009 — Businesses and multiple businesses (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-08, ST-38, AC-04, BZ-07
- **V1 behavior:** V1 has one seeded company with sites beneath it. There is no business entity or business switcher.
- **Effect on the V1 journey:** Multiple properties are represented as sites of the single company.
- **Evidence:** [V1-EV-095](#v1-ev-095), [V1-EV-104](#v1-ev-104)

</details>

<a id="v1-wf-054"></a>
### V1-WF-054 Create a site

Stage category: Company administration · Workflow type: Primary

Open Sites & location hierarchy in the sidebar  
-> Click Create site  
-> Complete the Site form, including Site code, Site name, Timezone  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Sites & location hierarchy &gt; Create site |
| Route | `/m/sites -> /m/sites/new -> /m/sites/:id` |
| Buttons | Create site; Create; Cancel; Deactivate site; Activate site; Edit; Save changes |
| Form fields | Site code (required); Site name (required); Timezone (required; Asia/Dhaka / Asia/Dubai / Europe/London / UTC); Currency (optional; BDT / USD / AED / GBP); Address (optional; textarea); Active (optional; switch; default on) |
| Required and conditional inputs | Required: Site code, Site name, Timezone. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Site code, Site name, Timezone. A missing value shows "&lt;field&gt; is required." Maximum characters: Site code 20, Site name 120. Site code is stored in uppercase and must be unique in the company. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | core.tenant.configure; edits need core.tenant.configure |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE when Active is on, otherwise INACTIVE. Deactivate site: ACTIVE -&gt; INACTIVE (comment required); Activate site: INACTIVE -&gt; ACTIVE. |
| Record changes | One sites record is added with a generated reference, and an audit event sites.create is written. |
| Next screen | Record detail (/m/sites/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The site exists and is ACTIVE. |

- Alternative paths
  - Deactivate site and Activate site change the site status from the detail page.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-138](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-138) Duplicate identifier: A site code, employee number, work email, or login email is already used. -> A field error such as "Site code must be unique in this company." or "This email is already used." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Enter a different identifier -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-042](#v1-ev-042), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts

</details>

<a id="v1-wf-055"></a>
### V1-WF-055 Add a location to a site

Stage category: Company administration · Workflow type: Primary

Open the site detail  
-> In Location hierarchy click Add location  
-> Enter Location name and choose Location type  
-> Optionally choose Parent location  
-> Click the Add location submit button  
-> The system shows "Location added" and the location appears in the hierarchy  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Site detail (/m/sites/:id) |
| Navigation path | Sidebar &gt; Sites & location hierarchy &gt; Open &gt; Location hierarchy &gt; Add location |
| Route | `/m/sites/:id` |
| Buttons | Add location; Close form; Cancel |
| Form fields | Site (required; from sites); Location name (required); Location type (required; Building / Floor / Zone / Room / Space); Parent location (optional; from locations) |
| Required and conditional inputs | Required: Site, Location name, Location type. No conditional inputs. |
| Selection criteria | Parent location lists locations of the selected site. The saved location is always attached to the open site. |
| Validation rules | Required: Site, Location name, Location type. A missing value shows "&lt;field&gt; is required." Maximum characters: Location name 120. The parent must exist. |
| Preconditions | A site exists. |
| Permission requirements | core.tenant.configure |
| System response | "Location added" appears and the hierarchy lists the new location. |
| State transitions | New location -&gt; ACTIVE |
| Record changes | One locations record linked to the site is added. |
| Next screen | Site detail (/m/sites/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The location is listed under the site. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-042](#v1-ev-042), [V1-EV-015](#v1-ev-015), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-015](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-015), [V1-FB-014](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-014)

</details>

<details><summary>V1-FB-015 — Building and floor hierarchy (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-09, ST-19
- **V1 behavior:** Each site detail page has a Location hierarchy card. Add location creates Building, Floor, Zone, Room, or Space entries with an optional parent.
- **Effect on the V1 journey:** Locations are used by service requests and meeting rooms.
- **Evidence:** [V1-EV-042](#v1-ev-042), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096)

</details>

<details><summary>V1-FB-014 — Rooms, assets, and SLA policies are seeded (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-22, ST-26
- **V1 behavior:** Rooms, assets, and SLA policies exist only as seeded records. There is no create or edit form for them. A location of type Room does not create a housekeeping room.
- **Effect on the V1 journey:** Housekeeping and facility work use the preconfigured rooms and assets.
- **Evidence:** [V1-EV-098](#v1-ev-098), [V1-EV-095](#v1-ev-095), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-056"></a>
### V1-WF-056 Review and toggle company modules

Stage category: Company administration · Workflow type: Primary

Open Module configuration  
-> Review Entitled, Activated, Membership, and Permission for each module  
-> Click Activate module on an inactive module  
-> Or click Deactivate module on an active module and confirm "Deactivate this module?" with Deactivate module  
-> The system shows "&lt;module&gt; is now &lt;status&gt;"  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Module configuration |
| Route | `/modules` |
| Buttons | Activate module; Deactivate module |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Eight seeded module configurations. Activation requires entitled. |
| Validation rules | A module that is not entitled is refused with "This module is not entitled on the current plan." |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | core.module.configure |
| System response | "&lt;module&gt; is now &lt;status&gt;" appears. |
| State transitions | INACTIVE -&gt; ACTIVE; ACTIVE -&gt; INACTIVE |
| Record changes | The moduleConfigs status and activated flag change and an audit event is written. |
| Next screen | Module configuration (/modules) |
| Next responsible actor | Company Admin |
| Completion condition | The module shows the new status. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-144](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-144) Module is not entitled: Activate module is used on a module whose entitled flag is off. -> "This module is not entitled on the current plan." -> Prevented: The module stays INACTIVE. -> Resolved by: Company Admin -> Recovery: Leave the module inactive; V1 has no screen to grant an entitlement -> Resumes at: [V1-WF-056](#v1-wf-056)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-045](#v1-ev-045), [V1-EV-065](#v1-ev-065), [V1-EV-104](#v1-ev-104), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/CompanyPages.tsx; src/store/api.ts
- **Functional boundaries:** [V1-FB-011](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-011), [V1-FB-004](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-004), [V1-FB-010](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-010), [V1-FB-012](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-012)

</details>

<details><summary>V1-FB-011 — Module activation enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-14, BZ-08, BZ-09
- **V1 behavior:** Activate module and Deactivate module change the moduleConfigs status. Navigation and operations do not read that status. After Attendance was deactivated, CLOCK IN still succeeded.
- **Effect on the V1 journey:** Module state is recorded and displayed but does not gate access.
- **Evidence:** [V1-EV-045](#v1-ev-045), [V1-EV-065](#v1-ev-065), [V1-EV-104](#v1-ev-104), [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-004 — Customer entitlement configuration (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-03, ST-39
- **V1 behavior:** Plans list Included modules and each seeded module configuration carries an entitled flag. No screen grants or withdraws an entitlement, and plan records are not read by other logic.
- **Effect on the V1 journey:** Entitlement is displayed from seed data only.
- **Evidence:** [V1-EV-096](#v1-ev-096), [V1-EV-104](#v1-ev-104), [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-010 — Workspace templates, systems, submodules, and dependencies (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-10, ST-11, ST-12, ST-13, ST-40, BZ-05, BZ-06
- **V1 behavior:** V1 has no workspace builder, template, management-system selection, submodule, or module dependency model.
- **Effect on the V1 journey:** The module set is the eight seeded module configurations.
- **Evidence:** [V1-EV-104](#v1-ev-104), [V1-EV-095](#v1-ev-095)

</details>

<details><summary>V1-FB-012 — Readiness checks and workspace activation (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-30, ST-31
- **V1 behavior:** V1 has no readiness evaluation or workspace activation step.
- **Effect on the V1 journey:** Operations are available immediately in the seeded workspace.
- **Evidence:** [V1-EV-081](#v1-ev-081), [V1-EV-082](#v1-ev-082)

</details>

<a id="v1-wf-057"></a>
### V1-WF-057 Create a role

Stage category: Company administration · Workflow type: Primary

Open Roles & permissions in the sidebar  
-> Click Create role  
-> Complete the Role form, including Role name, Permissions  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Roles & permissions &gt; Create role |
| Route | `/m/roles -> /m/roles/new -> /m/roles/:id` |
| Buttons | Create role; Create; Cancel; Deactivate role; Activate role; Edit; Save changes |
| Form fields | Role name (required); Description (optional; textarea); Permissions (required; Configure tenant / Create users / Manage roles / Manage employees / View employees / Execute tasks / Approve / View audit; multiSelect) |
| Required and conditional inputs | Required: Role name, Permissions. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Role name, Permissions. A missing value shows "&lt;field&gt; is required." Maximum characters: Role name 80. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | core.role.manage; edits need core.role.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate role: ACTIVE -&gt; INACTIVE (comment required); Activate role: INACTIVE -&gt; ACTIVE. |
| Record changes | One roles record is added with a generated reference, and an audit event roles.create is written. |
| Next screen | Record detail (/m/roles/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The role exists and is selectable on user forms. |

- Alternative paths
  - Deactivate role removes it from the Roles selection on user forms; Activate role restores it.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-068](#v1-ev-068), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-008](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-008)

</details>

<details><summary>V1-FB-008 — Role permissions and assignment (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-29, ST-34, BZ-11
- **V1 behavior:** Roles store a selection from eight fixed permission options and are attached to users. Access checks use only the fixed persona permission list. Stored user roles are read for approval-rule matching and role-targeted announcements.
- **Effect on the V1 journey:** Changing a role does not change what any persona can do.
- **Evidence:** [V1-EV-068](#v1-ev-068), [V1-EV-083](#v1-ev-083), [V1-EV-096](#v1-ev-096), [V1-EV-123](#v1-ev-123), [V1-EV-124](#v1-ev-124)

</details>

<a id="v1-wf-058"></a>
### V1-WF-058 Register an employee

Stage category: Employee onboarding · Workflow type: Primary

Open Employees in the sidebar  
-> Click Add employee  
-> Complete the Employee form, including Employee No., First name, Employment type  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new PENDING record  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Employees &gt; Add employee |
| Route | `/m/employees -> /m/employees/new -> /m/employees/:id` |
| Buttons | Add employee; Create; Cancel; Activate; Place on leave; Return from leave; Suspend; Reinstate; Terminate; Edit; Save changes |
| Form fields | Employee No. (required); First name (required); Last name (optional); Work email (optional; email); Work phone (optional; phone); Employment type (required; Full time / Part time / Contract / Casual / Intern / Vendor); Job title (optional); Hire date (optional; date); Termination date (optional; shown when Hire date is filled; date); Attendance required (optional; switch; default on); Primary site (optional; from sites); Department (optional; from departments); Team (optional; from teams); Manager (optional; from ACTIVE or ON_LEAVE employees) |
| Required and conditional inputs | Required: Employee No., First name, Employment type. Conditional: Termination date (shown when Hire date is filled). |
| Selection criteria | Primary site: sites; Department: departments filtered by Primary site; Team: teams filtered by Department; Manager: ACTIVE or ON_LEAVE employees. |
| Validation rules | Required: Employee No., First name, Employment type. A missing value shows "&lt;field&gt; is required." Maximum characters: Employee No. 60, First name 100, Last name 100. Employee No. is stored in uppercase and must be unique. Work email must be valid and unique. Termination date cannot precede hire date. Department must belong to the site and Team to the department. |
| Preconditions | Sites, departments, and teams are optional selections. |
| Permission requirements | workforce.employee.create; edits need workforce.employee.update |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; PENDING. Activate: PENDING -&gt; ACTIVE; Place on leave: ACTIVE -&gt; ON_LEAVE (comment required); Return from leave: ON_LEAVE -&gt; ACTIVE; Suspend: ACTIVE or ON_LEAVE -&gt; SUSPENDED (comment required); Reinstate: SUSPENDED -&gt; ACTIVE; Terminate: ACTIVE or ON_LEAVE or SUSPENDED or PENDING -&gt; TERMINATED (comment required). |
| Record changes | One employees record is added. No user account is created. |
| Next screen | Record detail (/m/employees/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The employee record exists in PENDING. |

- Alternative paths
  - HR / Workforce Admin can perform the same steps from Employees.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-138](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-138) Duplicate identifier: A site code, employee number, work email, or login email is already used. -> A field error such as "Site code must be unique in this company." or "This email is already used." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Enter a different identifier -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-043](#v1-ev-043), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-007](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-007)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-083](#v1-ev-083), [V1-EV-085](#v1-ev-085)

</details>

<a id="v1-wf-059"></a>
### V1-WF-059 Activate an employee

Stage category: Employee onboarding · Workflow type: Primary

Open Employees in the sidebar  
-> Click Open on the record  
-> Click Activate  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Employees &gt; Open &gt; Activate |
| Route | `/m/employees -> /m/employees/:id` |
| Buttons | Open; Activate; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A record in PENDING within the actor scope. |
| Validation rules | Allowed only from PENDING. The record version must be current. |
| Preconditions | A record exists in PENDING. |
| Permission requirements | workforce.employee.update |
| System response | The action dialog closes and the detail page shows ACTIVE. |
| State transitions | PENDING -&gt; ACTIVE |
| Record changes | The employees record status, version, and workflow history are updated, and an audit event employees.activate is written. |
| Next screen | Record detail (/m/employees/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The employee is ACTIVE and appears in employee selections. |

- Alternative paths
  - Place on leave, Return from leave, Suspend, Reinstate, and Terminate manage later states.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-043](#v1-ev-043), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts

</details>

<a id="v1-wf-060"></a>
### V1-WF-060 Create and invite a user

Stage category: Employee onboarding · Workflow type: Primary

Open Users in the sidebar  
-> Click Create user  
-> Complete the User access form, including Login email, Display name, Roles, Data scope  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new INVITED record  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Users &gt; Create user |
| Route | `/m/users -> /m/users/new -> /m/users/:id` |
| Buttons | Create user; Create; Cancel; Send invite; Activate; Suspend; Reactivate; Edit; Save changes |
| Form fields | Login email (required; email); Display name (required); Linked employee (optional; from ACTIVE or ON_LEAVE employees); Roles (required; from ACTIVE grantable roles; multiSelect); Data scope (required; Own / Team / Department / Site / Company); Scope targets (required when Data scope is Site or Team or Department; shown when Data scope is Site or Team or Department; from teams, departments, or sites matching Data scope; multiSelect); Send invite (optional; switch; default on) |
| Required and conditional inputs | Required: Login email, Display name, Roles, Data scope. Conditional: Scope targets (required when Data scope is Site or Team or Department); Scope targets (shown when Data scope is Site or Team or Department). |
| Selection criteria | Linked employee: ACTIVE or ON_LEAVE employees; Roles: ACTIVE grantable roles; Scope targets: teams, departments, or sites matching Data scope. |
| Validation rules | Required: Login email, Display name, Roles, Data scope. A missing value shows "&lt;field&gt; is required." Maximum characters: Display name 120. Scope targets is required when Data scope is Site or Team or Department. Login email must be unique. At least one role is required. Platform roles cannot be granted. |
| Preconditions | An active role exists. A linked employee is optional. |
| Permission requirements | core.user.create; edits need core.user.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; INVITED when Send invite is on, otherwise CREATED. Send invite: CREATED or INVITED -&gt; INVITED; Activate: INVITED -&gt; ACTIVE; Suspend: ACTIVE -&gt; SUSPENDED (comment required); Reactivate: SUSPENDED -&gt; ACTIVE. |
| Record changes | One users record is added with the selected roles and data scope. No message is sent. |
| Next screen | Record detail (/m/users/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The user record exists in INVITED. |

- Alternative paths
  - With Send invite off the user is CREATED; click Send invite on the detail page to move it to INVITED.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-138](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-138) Duplicate identifier: A site code, employee number, work email, or login email is already used. -> A field error such as "Site code must be unique in this company." or "This email is already used." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Enter a different identifier -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-006](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-006), [V1-FB-008](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-008), [V1-FB-007](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-007)

</details>

<details><summary>V1-FB-006 — User invitation and acceptance (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-32, ST-33, BZ-10
- **V1 behavior:** Create user with Send invite stores INVITED. The Company Admin then clicks Activate on the same record. No invitation message, link, or acceptance screen exists.
- **Effect on the V1 journey:** Activation is an administrative status change performed by the administrator.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-119](#v1-ev-119), [V1-EV-099](#v1-ev-099)

</details>

<details><summary>V1-FB-008 — Role permissions and assignment (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-29, ST-34, BZ-11
- **V1 behavior:** Roles store a selection from eight fixed permission options and are attached to users. Access checks use only the fixed persona permission list. Stored user roles are read for approval-rule matching and role-targeted announcements.
- **Effect on the V1 journey:** Changing a role does not change what any persona can do.
- **Evidence:** [V1-EV-068](#v1-ev-068), [V1-EV-083](#v1-ev-083), [V1-EV-096](#v1-ev-096), [V1-EV-123](#v1-ev-123), [V1-EV-124](#v1-ev-124)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-083](#v1-ev-083), [V1-EV-085](#v1-ev-085)

</details>

<a id="v1-wf-061"></a>
### V1-WF-061 Activate a user

Stage category: Employee onboarding · Workflow type: Primary

Open Users in the sidebar  
-> Click Open on the record  
-> Click Activate  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Users &gt; Open &gt; Activate |
| Route | `/m/users -> /m/users/:id` |
| Buttons | Open; Activate; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A record in INVITED within the actor scope. |
| Validation rules | Allowed only from INVITED. The record version must be current. |
| Preconditions | A record exists in INVITED. |
| Permission requirements | core.user.manage |
| System response | The action dialog closes and the detail page shows ACTIVE. |
| State transitions | INVITED -&gt; ACTIVE |
| Record changes | The users record status, version, and workflow history are updated, and an audit event users.activate is written. |
| Next screen | Record detail (/m/users/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The user record shows ACTIVE. |

- Alternative paths
  - Suspend moves ACTIVE to SUSPENDED and Reactivate restores ACTIVE.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-006](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-006), [V1-FB-007](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-007), [V1-FB-020](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-020)

</details>

<details><summary>V1-FB-006 — User invitation and acceptance (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-32, ST-33, BZ-10
- **V1 behavior:** Create user with Send invite stores INVITED. The Company Admin then clicks Activate on the same record. No invitation message, link, or acceptance screen exists.
- **Effect on the V1 journey:** Activation is an administrative status change performed by the administrator.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-119](#v1-ev-119), [V1-EV-099](#v1-ev-099)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](#v1-ev-044), [V1-EV-083](#v1-ev-083), [V1-EV-085](#v1-ev-085)

</details>

<details><summary>V1-FB-020 — User and tenant status enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** RC-03, RC-10
- **V1 behavior:** Suspending a user or tenant changes the record status. The matching persona still opens and operates.
- **Effect on the V1 journey:** Lifecycle status is recorded but does not restrict persona access.
- **Evidence:** [V1-EV-066](#v1-ev-066), [V1-EV-083](#v1-ev-083), [V1-EV-082](#v1-ev-082)

</details>

<a id="v1-wf-062"></a>
### V1-WF-062 Add an approval rule

Stage category: Company administration · Workflow type: Primary

Open Approval rules  
-> Enter Rule name  
-> Choose Module action and Approver role  
-> For Leave, set Longer than (days)  
-> Optionally choose Site  
-> Click Save rule  
-> The system shows "&lt;reference&gt; saved" and lists the rule  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Approval rules |
| Route | `/admin/approval-rules` |
| Buttons | Save rule; Disable; Enable |
| Form fields | Rule name (required); Module action (required; Attendance correction / Leave / Task verification; default Leave); Approver role (required); Longer than (days) (required and shown for Leave; default 3); Site (optional) |
| Required and conditional inputs | Required: Rule name, Module action, Approver role. No conditional inputs. |
| Selection criteria | Approver role lists all roles; Site lists all sites. |
| Validation rules | Rule name, Module action, and Approver role are required. Leave rules need a threshold of at least 1. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | approval.rule.manage |
| System response | "&lt;reference&gt; saved" appears. |
| State transitions | New rule -&gt; ACTIVE; ACTIVE &lt;-&gt; INACTIVE |
| Record changes | One approvalRules record is added. |
| Next screen | Approval rules (/admin/approval-rules) |
| Next responsible actor | Approver / Verifier |
| Completion condition | The rule is listed as ACTIVE. |

- Alternative paths
  - Disable and Enable toggle a listed rule.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-070](#v1-ev-070), [V1-EV-111](#v1-ev-111), [V1-EV-124](#v1-ev-124), [V1-EV-123](#v1-ev-123)
- **Source files:** src/pages/AdminBuilderPages.tsx; src/store/communications.ts; src/store/governance.ts
- **Functional boundaries:** [V1-FB-026](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-026)

</details>

<details><summary>V1-FB-026 — Approval rule routing (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Approval configuration
- **V1 behavior:** Approval rules are stored and consulted by the approval queue. The Approver persona holds *.approve, which always passes the rule check, and the queue includes pending items even when no rule matches.
- **Effect on the V1 journey:** Rules do not redirect work to another actor.
- **Evidence:** [V1-EV-070](#v1-ev-070), [V1-EV-123](#v1-ev-123), [V1-EV-124](#v1-ev-124)

</details>

<a id="v1-wf-063"></a>
### V1-WF-063 Build a checklist template

Stage category: Company administration · Workflow type: Primary

Open Checklist templates  
-> Enter Checklist name  
-> Choose Used by  
-> Enter each Item label and set Required  
-> Click Add item for more items  
-> Click Save checklist  
-> The system shows "&lt;reference&gt; saved" and lists the template  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Checklist templates |
| Route | `/admin/checklists` |
| Buttons | Add item; Save checklist; Edit |
| Form fields | Checklist name (required); Used by (required; Tasks / Housekeeping cleaning / Housekeeping inspection / Facility work orders; default Tasks); Item label (at least one); Required (switch; default on) |
| Required and conditional inputs | Required: Checklist name, Used by, Item label. No conditional inputs. |
| Selection criteria | Used by decides which operation uses the template. The newest template for a use is applied first. |
| Validation rules | Checklist name and at least one labeled item are required. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | checklist.template.manage |
| System response | "&lt;reference&gt; saved" appears. |
| State transitions | New template -&gt; ACTIVE |
| Record changes | One checklistTemplates record is added or updated. |
| Next screen | Checklist templates (/admin/checklists) |
| Next responsible actor | Team Leader, Housekeeping Supervisor, or Facility Supervisor |
| Completion condition | The template is applied to the next matching operation. |

- Alternative paths
  - Edit loads an existing template into the same form.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-073](#v1-ev-073), [V1-EV-111](#v1-ev-111), [V1-EV-124](#v1-ev-124)
- **Source files:** src/pages/AdminBuilderPages.tsx; src/store/communications.ts

</details>

<a id="v1-wf-064"></a>
### V1-WF-064 Review company integrations

Stage category: Company administration · Workflow type: Primary

Open Integrations  
-> Click Open on an integration  
-> Review the integration detail  
-> Click Retry sync  
-> Click OK  
-> The integration status is updated  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Integrations &gt; Open |
| Route | `/m/integrations -> /m/integrations/:id` |
| Buttons | Open; Print; Retry sync; OK |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Integrations in ERROR, WARNING, or HEALTHY. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | connect.integration.view |
| System response | The integration status is recalculated from its last connection test. |
| State transitions | Retry sync -&gt; HEALTHY, or ERROR when the last test failed |
| Record changes | The integration last sync time and result are updated. |
| Next screen | Integration detail (/m/integrations/:id) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The integration status has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-052](#v1-ev-052), [V1-EV-113](#v1-ev-113), [V1-EV-103](#v1-ev-103), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ConnectPages.tsx; src/pages/ModulePages.tsx; src/store/api.ts
- **Functional boundaries:** [V1-FB-028](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-028)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](#v1-ev-125)

</details>

<a id="v1-wf-065"></a>
### V1-WF-065 View the company audit log

Stage category: Company administration · Workflow type: Primary

Open Audit  
-> Search or filter the audit events  
-> Click Open on an event  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Audit |
| Route | `/m/auditEvents` |
| Buttons | Refresh; Advanced filters; Open |
| Form fields | Audit filters (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Audit events of the company. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | audit.view |
| System response | The company audit events are shown. Export is not offered to this actor. |
| State transitions | None |
| Record changes | None |
| Next screen | Audit event detail (/m/auditEvents/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The audit event has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-103](#v1-ev-103), [V1-EV-120](#v1-ev-120)
- **Source files:** src/pages/ModulePages.tsx; src/store/scope.ts

</details>

<a id="v1-wf-066"></a>
### V1-WF-066 Add a department

Stage category: Workforce configuration · Workflow type: Primary

Open Departments in the sidebar  
-> Click Add department  
-> Complete the Department form, including Department name, Department code, Site  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Departments &gt; Add department |
| Route | `/m/departments -> /m/departments/new -> /m/departments/:id` |
| Buttons | Add department; Create; Cancel; Deactivate; Activate; Edit; Save changes |
| Form fields | Department name (required); Department code (required); Site (required; from sites); Department head (optional; from ACTIVE or ON_LEAVE employees); Description (optional; textarea) |
| Required and conditional inputs | Required: Department name, Department code, Site. No conditional inputs. |
| Selection criteria | Site: sites; Department head: ACTIVE or ON_LEAVE employees. |
| Validation rules | Required: Department name, Department code, Site. A missing value shows "&lt;field&gt; is required." Maximum characters: Department name 120, Department code 20. |
| Preconditions | A site exists. |
| Permission requirements | workforce.department.manage; edits need workforce.department.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate: ACTIVE -&gt; INACTIVE (comment required); Activate: INACTIVE -&gt; ACTIVE. |
| Record changes | One departments record is added with a generated reference, and an audit event departments.create is written. |
| Next screen | Record detail (/m/departments/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The department is ACTIVE. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-069](#v1-ev-069), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-016](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-016)

</details>

<details><summary>V1-FB-016 — Workforce structure configuration (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-17, ST-28, AC-06, AC-07, BZ-12
- **V1 behavior:** HR / Workforce Admin creates departments, teams, employees, shifts, rosters, attendance policies, and leave through dedicated screens.
- **Effect on the V1 journey:** Workforce configuration is available inside the seeded company.
- **Evidence:** [V1-EV-043](#v1-ev-043), [V1-EV-069](#v1-ev-069), [V1-EV-076](#v1-ev-076), [V1-EV-098](#v1-ev-098), [V1-EV-106](#v1-ev-106)

</details>

<a id="v1-wf-067"></a>
### V1-WF-067 Add a team

Stage category: Workforce configuration · Workflow type: Primary

Open Teams in the sidebar  
-> Click Add team  
-> Complete the Team form, including Team name, Team code, Site, Department  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Teams &gt; Add team |
| Route | `/m/teams -> /m/teams/new -> /m/teams/:id` |
| Buttons | Add team; Create; Cancel; Deactivate; Activate; Edit; Save changes |
| Form fields | Team name (required); Team code (required); Site (required; from sites); Department (required; from departments); Team leader (optional; from ACTIVE or ON_LEAVE employees) |
| Required and conditional inputs | Required: Team name, Team code, Site, Department. No conditional inputs. |
| Selection criteria | Site: sites; Department: departments filtered by Site; Team leader: ACTIVE or ON_LEAVE employees. |
| Validation rules | Required: Team name, Team code, Site, Department. A missing value shows "&lt;field&gt; is required." Maximum characters: Team name 120, Team code 20. |
| Preconditions | A site and a department exist. |
| Permission requirements | workforce.team.manage; edits need workforce.team.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate: ACTIVE -&gt; INACTIVE (comment required); Activate: INACTIVE -&gt; ACTIVE. |
| Record changes | One teams record is added with a generated reference, and an audit event teams.create is written. |
| Next screen | Record detail (/m/teams/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The team is ACTIVE. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-069](#v1-ev-069), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts

</details>

<a id="v1-wf-068"></a>
### V1-WF-068 Add a shift template

Stage category: Workforce configuration · Workflow type: Primary

Open Shifts & rosters in the sidebar  
-> Click Add shift  
-> Complete the Shift template form, including Shift name, Shift code, Site, Start time, End time  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Shifts & rosters &gt; Add shift |
| Route | `/shifts -> /m/shifts/new -> /m/shifts/:id` |
| Buttons | Add shift; Create; Cancel; Deactivate; Activate; Edit; Save changes |
| Form fields | Shift name (required); Shift code (required); Site (required; from sites); Start time (required); End time (required); Break minutes (optional; number; default 60) |
| Required and conditional inputs | Required: Shift name, Shift code, Site, Start time, End time. No conditional inputs. |
| Selection criteria | Site: sites. |
| Validation rules | Required: Shift name, Shift code, Site, Start time, End time. A missing value shows "&lt;field&gt; is required." Maximum characters: Shift name 80, Shift code 20. Break minutes minimum 0. Start and end times are entered as HH:MM text. |
| Preconditions | A site exists. |
| Permission requirements | workforce.shift.manage; edits need workforce.shift.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate: ACTIVE -&gt; INACTIVE (comment required); Activate: INACTIVE -&gt; ACTIVE. |
| Record changes | One shifts record is added with a generated reference, and an audit event shifts.create is written. |
| Next screen | Record detail (/m/shifts/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The shift is ACTIVE and selectable on rosters. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-106](#v1-ev-106)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts; src/pages/WorkforcePages.tsx
- **Functional boundaries:** [V1-FB-042](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-042)

</details>

<details><summary>V1-FB-042 — Shift and stock configuration values (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Configuration
- **V1 behavior:** Shift break minutes and consumable reorder point are stored but not used by calculations.
- **Effect on the V1 journey:** Shift start and end times are used for attendance.
- **Evidence:** [V1-EV-121](#v1-ev-121), [V1-EV-122](#v1-ev-122)

</details>

<a id="v1-wf-069"></a>
### V1-WF-069 Add an attendance policy

Stage category: Workforce configuration · Workflow type: Primary

Open Attendance policies in the sidebar  
-> Click Add policy  
-> Complete the Attendance policy form, including Policy name  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Attendance policies &gt; Add policy |
| Route | `/m/attendancePolicies -> /m/attendancePolicies/new -> /m/attendancePolicies/:id` |
| Buttons | Add policy; Create; Cancel; Deactivate; Activate; Edit; Save changes |
| Form fields | Policy name (required); Site (optional; from sites); Grace minutes (optional; number; default 15); Geofence required (optional; switch; default on); Missing checkout after hours (optional; number; default 0) |
| Required and conditional inputs | Required: Policy name. No conditional inputs. |
| Selection criteria | Site: sites. |
| Validation rules | Required: Policy name. A missing value shows "&lt;field&gt; is required." Grace minutes minimum 0. Missing checkout after hours minimum 0. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | attendance.policy.manage; edits need attendance.policy.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. Deactivate: ACTIVE -&gt; INACTIVE (comment required); Activate: INACTIVE -&gt; ACTIVE. |
| Record changes | One attendancePolicies record is added at the front of the list. The first ACTIVE policy matching the site supplies Grace minutes. |
| Next screen | Record detail (/m/attendancePolicies/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The policy is ACTIVE. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-121](#v1-ev-121)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts; src/store/attendance.ts
- **Functional boundaries:** [V1-FB-017](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-017)

</details>

<details><summary>V1-FB-017 — Attendance policy effect (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-16, BZ-01
- **V1 behavior:** Grace minutes is used when attendance is recalculated. Geofence required and Missing checkout after hours are stored but not read. Missing checkout is derived from the shift end time.
- **Effect on the V1 journey:** Only the grace period changes attendance outcomes.
- **Evidence:** [V1-EV-121](#v1-ev-121), [V1-EV-096](#v1-ev-096)

</details>

<a id="v1-wf-070"></a>
### V1-WF-070 Add a roster entry

Stage category: Workforce configuration · Workflow type: Primary

Open Shifts & rosters in the sidebar  
-> Click Add roster  
-> Complete the Roster entry form, including Employee, Shift, Work date  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new SCHEDULED record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Shifts & rosters &gt; Add roster |
| Route | `/shifts -> /m/rosters/new -> /m/rosters/:id` |
| Buttons | Add roster; Create; Cancel; Cancel roster; Edit; Save changes |
| Form fields | Employee (required; from ACTIVE or ON_LEAVE employees); Shift (required; from ACTIVE shifts); Work date (required; date); Notes (optional; textarea) |
| Required and conditional inputs | Required: Employee, Shift, Work date. No conditional inputs. |
| Selection criteria | Employee: ACTIVE or ON_LEAVE employees; Shift: ACTIVE shifts. |
| Validation rules | Required: Employee, Shift, Work date. A missing value shows "&lt;field&gt; is required." |
| Preconditions | An active employee and an active shift exist. |
| Permission requirements | workforce.roster.manage; edits need workforce.roster.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; SCHEDULED. Cancel roster: SCHEDULED -&gt; CANCELLED (comment required). |
| Record changes | One rosters record is added with a generated reference, and an audit event rosters.create is written. |
| Next screen | Record detail (/m/rosters/:id) |
| Next responsible actor | Employee |
| Completion condition | The roster entry is SCHEDULED and appears on the employee schedule. |

- Alternative paths
  - Cancel roster moves the entry to CANCELLED and requires a comment.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-076](#v1-ev-076), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-106](#v1-ev-106)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts; src/pages/WorkforcePages.tsx
- **Functional boundaries:** [V1-FB-046](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-046)

</details>

<details><summary>V1-FB-046 — Duplicate tenant and roster detection (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** EX-04
- **V1 behavior:** V1 does not check for a duplicate tenant name or a second roster entry for the same employee and date.
- **Effect on the V1 journey:** Duplicates can be saved. Site codes, employee numbers, and user emails are checked for uniqueness.
- **Evidence:** [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-071"></a>
### V1-WF-071 Clock in and out

Stage category: Workforce operations · Workflow type: Primary

Open Clock in/out  
-> Choose Work site  
-> Review the mock location  
-> Click CLOCK IN  
-> The system shows "CLOCK IN recorded" and offers BREAK START and CLOCK OUT  
-> Optionally click BREAK START and then BREAK END  
-> Click CLOCK OUT  
-> The system shows "Today’s attendance is closed."  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; Clock in/out, or Open clock on My Day |
| Route | `/clock` |
| Buttons | CLOCK IN; BREAK START; BREAK END; CLOCK OUT |
| Form fields | Work site (defaults to the actor first site) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Sites assigned to the actor. |
| Validation rules | Refused when the employee has Attendance required off. Only the next valid action is offered. |
| Preconditions | The Employee persona is linked to an employee with Attendance required on. |
| Permission requirements | attendance.clock.execute |
| System response | "&lt;action&gt; recorded" appears and Today’s events lists the event. |
| State transitions | NOT_STARTED -&gt; CLOCKED_IN -&gt; ON_BREAK -&gt; CLOCKED_IN -&gt; CLOCKED_OUT |
| Record changes | An attendanceEvents record is added for each action and the day attendanceRecords entry is recalculated as PRESENT, LATE, MISSING_CHECKOUT, or ON_LEAVE. |
| Next screen | Clock in / out (/clock) |
| Next responsible actor | Employee |
| Completion condition | The day attendance is closed after CLOCK OUT. |

- Alternative paths
  - Mobile View Quick Action &gt; Clock in / out opens the same page.
- Exceptions and recovery
  - [V1-WF-145](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-145) Clock action refused: Attendance required is off for the employee, or the action does not match the clock state. -> "Attendance is not required for this employee." or a conflict message. -> Prevented: No attendance event is recorded. -> Resolved by: HR / Workforce Admin -> Recovery: Open the employee as HR or Company Admin -&gt; Click Edit and turn on Attendance required -&gt; Click Save changes -&gt; Return to the Employee clock page -> Resumes at: [V1-WF-071](#v1-wf-071)
  - [V1-WF-153](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-153) Queued offline action conflicts: A record changed while an offline action was queued. -> "Synced &lt;n&gt;. 1 conflict and 0 failed actions stayed in the queue." or the matching plural form -> Prevented: The conflicting action is not applied. -> Resolved by: Any demonstration actor -> Recovery: Click Sync Now to retry -&gt; Use Reset Demo Data to clear the queue -> Resumes at: [V1-WF-131](#v1-wf-131)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-047](#v1-ev-047), [V1-EV-106](#v1-ev-106), [V1-EV-119](#v1-ev-119), [V1-EV-121](#v1-ev-121)
- **Source files:** src/pages/WorkforcePages.tsx; src/store/api.ts; src/store/attendance.ts
- **Functional boundaries:** [V1-FB-018](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-018)

</details>

<details><summary>V1-FB-018 — Clock-in availability (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-37, AC-09
- **V1 behavior:** Only the Employee persona holds attendance.clock.execute. Location is a fixed mock coordinate for the selected site.
- **Effect on the V1 journey:** Other personas cannot clock in.
- **Evidence:** [V1-EV-047](#v1-ev-047), [V1-EV-083](#v1-ev-083), [V1-EV-106](#v1-ev-106), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-072"></a>
### V1-WF-072 View my schedule

Stage category: Workforce operations · Workflow type: Primary

Open My schedule  
-> Review Upcoming roster  
-> Review Leave  
-> !B:Click Request leave, which opens 403 Forbidden  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; My schedule |
| Route | `/schedule` |
| Buttons | Request leave |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Roster and leave records of the current employee. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | /schedule is open to any actor; /m/leaveRequests requires leave.manage. |
| System response | The schedule is shown. Request leave leads to 403 Forbidden. |
| State transitions | None |
| Record changes | None |
| Next screen | My schedule (/schedule) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The employee has reviewed the schedule. |

- Alternative paths
  - HR records leave for the employee with Add leave.
- Exceptions and recovery
  - [V1-WF-146](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-146) Employee cannot request leave: The Employee clicks Request leave on My schedule. -> 403 Forbidden. -> Prevented: No leave request is created. -> Resolved by: HR / Workforce Admin -> Recovery: Click Back to My Dashboard -&gt; Switch to HR / Workforce Admin -&gt; Use Add leave for the employee -> Resumes at: [V1-WF-075](#v1-wf-075)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-046](#v1-ev-046), [V1-EV-106](#v1-ev-106), [V1-EV-082](#v1-ev-082)
- **Source files:** src/pages/WorkforcePages.tsx; src/auth/access.ts
- **Functional boundaries:** [V1-FB-019](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-019)

</details>

<details><summary>V1-FB-019 — Employee leave request (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-14.5
- **V1 behavior:** My schedule shows Request leave and links to existing leave. Both routes under /m/leaveRequests require leave.manage, so the Employee persona sees 403 Forbidden. HR can add leave for an employee.
- **Effect on the V1 journey:** Employee-initiated leave is blocked; HR-entered leave works.
- **Evidence:** [V1-EV-046](#v1-ev-046), [V1-EV-082](#v1-ev-082), [V1-EV-106](#v1-ev-106), [V1-EV-103](#v1-ev-103)

</details>

<a id="v1-wf-073"></a>
### V1-WF-073 Request an attendance correction

Stage category: Workforce operations · Workflow type: Primary

Open My attendance  
-> Click Request correction, or Correct on a specific row  
-> Confirm Work date and Event  
-> Enter Requested time  
-> Enter Reason  
-> Click Submit correction  
-> The system shows "&lt;reference&gt; sent to HR" and returns to My attendance  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; My attendance &gt; Request correction |
| Route | `/attendance -> /attendance/correct -> /attendance` |
| Buttons | Request correction; Correct; Submit correction; Cancel |
| Form fields | Work date (required; date); Event (required; Clock in / Break start / Break end / Clock out); Original time (optional; datetime); Requested time (required; datetime); Reason (required; textarea) |
| Required and conditional inputs | Required: Work date, Event, Requested time, Reason. No conditional inputs. |
| Selection criteria | The form is prefilled from the chosen row, or from the latest LATE or MISSING_CHECKOUT record. |
| Validation rules | Required: Work date, Event, Requested time, Reason. A missing value shows "&lt;field&gt; is required." |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | attendance.correction.create |
| System response | "&lt;reference&gt; sent to HR" appears. |
| State transitions | New correction -&gt; PENDING |
| Record changes | One attendanceCorrections record is added and HR department members are notified. |
| Next screen | My attendance (/attendance) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The correction is listed as PENDING under My correction requests. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-048](#v1-ev-048), [V1-EV-106](#v1-ev-106), [V1-EV-096](#v1-ev-096), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/WorkforcePages.tsx; src/metadata/forms.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-034](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-034)

</details>

<details><summary>V1-FB-034 — Fixed notification recipients (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Operational handoffs
- **V1 behavior:** New leave notifies emp-03, new service requests notify emp-09, and corrections notify members of dept-hr. These recipients are fixed in code.
- **Effect on the V1 journey:** Handoff notifications reach the seeded HR and facility personas.
- **Evidence:** [V1-EV-119](#v1-ev-119), [V1-EV-122](#v1-ev-122)

</details>

<a id="v1-wf-074"></a>
### V1-WF-074 Review an attendance correction

Stage category: Workforce operations · Workflow type: Primary

Open Attendance corrections  
-> Click Open on a PENDING correction  
-> Compare the Original and Requested cards  
-> Adjust Approved value if needed  
-> Optionally enter a Comment  
-> Click Approve  
-> The system shows "Correction approved and attendance recalculated" and returns to the queue  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Attendance corrections &gt; Open |
| Route | `/corrections -> /corrections/:id -> /corrections` |
| Buttons | Open; Back; Approve; Reject; Reject request |
| Form fields | Approved value (required; defaults to the requested time); Comment (required for Reject) |
| Required and conditional inputs | Required: Approved value. Conditional: Comment (required for Reject). |
| Selection criteria | PENDING corrections in scope. |
| Validation rules | Approve needs an approved timestamp. Reject requires a comment. |
| Preconditions | A PENDING attendance correction exists. |
| Permission requirements | attendance.correction.approve |
| System response | The correction status changes and the employee is notified. |
| State transitions | PENDING -&gt; APPROVED or REJECTED |
| Record changes | On approval the matching attendance event is changed or added and the attendance record is recalculated. |
| Next screen | Attendance corrections (/corrections) |
| Next responsible actor | Employee |
| Completion condition | The correction is APPROVED or REJECTED. |

- Alternative paths
  - Reject opens "Reject this request?" and Reject request stores REJECTED.
  - Approver / Verifier can decide the same correction from My approvals.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page
  - [V1-WF-140](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-140) Required comment is missing: A workflow action that requires a comment is confirmed without one. -> "A comment is required for this action." or "A comment is required for this decision." -> Prevented: The status does not change. -> Resolved by: Any demonstration actor -> Recovery: Enter a Comment -&gt; Confirm the action again -> Resumes at: The same action

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-048](#v1-ev-048), [V1-EV-006](#v1-ev-006), [V1-EV-106](#v1-ev-106), [V1-EV-119](#v1-ev-119), [V1-EV-121](#v1-ev-121)
- **Source files:** src/pages/WorkforcePages.tsx; src/store/api.ts; src/store/attendance.ts

</details>

<a id="v1-wf-075"></a>
### V1-WF-075 Record leave for an employee

Stage category: Workforce operations · Workflow type: Primary

Open Leave in the sidebar  
-> Click Add leave  
-> Complete the Leave request form, including Employee, Leave type, Start date, End date, Reason  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new PENDING record  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Leave &gt; Add leave |
| Route | `/m/leaveRequests -> /m/leaveRequests/new -> /m/leaveRequests/:id` |
| Buttons | Add leave; Create; Cancel; Approve leave; Reject leave; Edit; Save changes |
| Form fields | Employee (required; from ACTIVE or ON_LEAVE employees); Leave type (required; Annual / Sick / Casual / Unpaid); Start date (required; date); End date (required; date); Reason (required; textarea) |
| Required and conditional inputs | Required: Employee, Leave type, Start date, End date, Reason. No conditional inputs. |
| Selection criteria | Employee: ACTIVE or ON_LEAVE employees. Employee defaults to the HR actor own employee record. |
| Validation rules | Required: Employee, Leave type, Start date, End date, Reason. A missing value shows "&lt;field&gt; is required." End date cannot precede start date. |
| Preconditions | An active employee exists. |
| Permission requirements | leave.manage; edits need leave.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; PENDING. Approve leave: PENDING -&gt; APPROVED; Reject leave: PENDING -&gt; REJECTED (comment required); Cancel request: PENDING -&gt; CANCELLED (comment required). |
| Record changes | One leaveRequests record is added with a generated reference, and an audit event leaveRequests.create is written. |
| Next screen | Record detail (/m/leaveRequests/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The leave request is PENDING. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-139](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-139) End before start: An end or due value is earlier than the start value. -> A field error such as "End date cannot precede start date." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the dates -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-019](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-019), [V1-FB-034](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-034)

</details>

<details><summary>V1-FB-019 — Employee leave request (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-14.5
- **V1 behavior:** My schedule shows Request leave and links to existing leave. Both routes under /m/leaveRequests require leave.manage, so the Employee persona sees 403 Forbidden. HR can add leave for an employee.
- **Effect on the V1 journey:** Employee-initiated leave is blocked; HR-entered leave works.
- **Evidence:** [V1-EV-046](#v1-ev-046), [V1-EV-082](#v1-ev-082), [V1-EV-106](#v1-ev-106), [V1-EV-103](#v1-ev-103)

</details>

<details><summary>V1-FB-034 — Fixed notification recipients (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Operational handoffs
- **V1 behavior:** New leave notifies emp-03, new service requests notify emp-09, and corrections notify members of dept-hr. These recipients are fixed in code.
- **Effect on the V1 journey:** Handoff notifications reach the seeded HR and facility personas.
- **Evidence:** [V1-EV-119](#v1-ev-119), [V1-EV-122](#v1-ev-122)

</details>

<a id="v1-wf-076"></a>
### V1-WF-076 Approve a leave request

Stage category: Workforce operations · Workflow type: Primary

Open Leave in the sidebar  
-> Click Open on the record  
-> Click Approve leave  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes APPROVED  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Leave &gt; Open &gt; Approve leave |
| Route | `/m/leaveRequests -> /m/leaveRequests/:id` |
| Buttons | Open; Approve leave; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A record in PENDING within the actor scope. |
| Validation rules | Allowed only from PENDING. The record version must be current. |
| Preconditions | A record exists in PENDING. |
| Permission requirements | leave.approve |
| System response | The action dialog closes and the detail page shows APPROVED. |
| State transitions | PENDING -&gt; APPROVED |
| Record changes | The leave request is updated and today attendance is recalculated. If the leave covers today, an ACTIVE employee becomes ON_LEAVE. |
| Next screen | Record detail (/m/leaveRequests/:id) |
| Next responsible actor | Employee |
| Completion condition | The leave request is APPROVED. |

- Alternative paths
  - Reject leave requires a comment and stores REJECTED.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-062](#v1-ev-062), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts

</details>

<a id="v1-wf-077"></a>
### V1-WF-077 View my profile

Stage category: Workforce operations · Workflow type: Primary

Open Profile  
-> Review the read-only employee details  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; Profile |
| Route | `/profile` |
| Buttons | None |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | The employee linked to the actor. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | Open to any actor linked to an employee. |
| System response | Employee details are shown read-only. |
| State transitions | None |
| Record changes | None |
| Next screen | Profile (/profile) |
| Next responsible actor | Employee |
| Completion condition | The profile has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-106](#v1-ev-106)
- **Source files:** src/pages/WorkforcePages.tsx
- **Functional boundaries:** [V1-FB-039](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-039)

</details>

<details><summary>V1-FB-039 — Self-service profile editing (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** Employee self-service
- **V1 behavior:** Profile and Me are read-only views.
- **Effect on the V1 journey:** Employee details are changed by Company Admin or HR.
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-106](#v1-ev-106), [V1-EV-117](#v1-ev-117)

</details>

<a id="v1-wf-078"></a>
### V1-WF-078 Review team attendance

Stage category: Task operations · Workflow type: Primary

Open Team attendance  
-> Review date, employee, clock in, clock out, and status  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting point | Team dashboard (/) |
| Navigation path | Sidebar &gt; Team attendance |
| Route | `/team-attendance` |
| Buttons | None |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Attendance records in the team scope. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | Team Leader persona with attendance.record.view. |
| System response | A read-only table is shown. |
| State transitions | None |
| Record changes | None |
| Next screen | Team attendance (/team-attendance) |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | Team attendance has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-143](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-143) No records in the current view: A list, queue, or search has no matching records. -> An empty message such as "No records match this view." -> Prevented: Nothing is listed. -> Resolved by: Any demonstration actor -> Recovery: Clear the search or filters -&gt; Create a record when the create action is offered -> Resumes at: [V1-WF-043](#v1-wf-043)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-106](#v1-ev-106)
- **Source files:** src/pages/WorkforcePages.tsx

</details>

<a id="v1-wf-079"></a>
### V1-WF-079 Assign a task

Stage category: Task operations · Workflow type: Primary

Open Task assignment in the sidebar  
-> Click Create task  
-> Enter Task title, choose Assignees, and set Priority and Due  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new OPEN record  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting point | Team dashboard (/) |
| Navigation path | Sidebar &gt; Task assignment &gt; Create task |
| Route | `/m/tasks -> /m/tasks/new -> /m/tasks/:id` |
| Buttons | Create task; Create; Cancel; Verify / Pass; Rework; Edit; Save changes |
| Form fields | Task title (required); Description (optional; textarea); Site (optional; from sites); Department (optional; from departments); Priority (required; Low / Medium / High / Critical; default Medium); Assignees (optional; from ACTIVE or ON_LEAVE employees; multiSelect); Start (optional; datetime); Due (optional; datetime); Requires verification (optional; switch; default off); Checklist template (optional; from ACTIVE task checklists); Checklist (optional; checklist); Attachments (optional; upload) |
| Required and conditional inputs | Required: Task title, Priority. No conditional inputs. |
| Selection criteria | Site: sites; Department: departments filtered by Site; Assignees: ACTIVE or ON_LEAVE employees; Checklist template: ACTIVE task checklists. Site and Department default to the actor values; Requires verification defaults on for the Team Leader. Without a chosen checklist the first ACTIVE task checklist is used. |
| Validation rules | Required: Task title, Priority. A missing value shows "&lt;field&gt; is required." Maximum characters: Task title 220. Due must be on or after Start. The Team Leader can assign only members of their team or department. |
| Preconditions | An active employee exists in the team or department. |
| Permission requirements | tasks.task.create; edits need tasks.task.create |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; OPEN. Start: OPEN or OVERDUE -&gt; IN_PROGRESS; Complete: IN_PROGRESS -&gt; DONE; Verify / Pass: PENDING_VERIFICATION -&gt; DONE; Rework: PENDING_VERIFICATION -&gt; IN_PROGRESS (comment required). |
| Record changes | One tasks record is added and each assignee is notified using template TPL-01. |
| Next screen | Record detail (/m/tasks/:id) |
| Next responsible actor | Employee |
| Completion condition | The task is OPEN and assigned. |

- Alternative paths
  - An Employee can create a task from My tasks; the assignee defaults to that employee.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-139](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-139) End before start: An end or due value is earlier than the start value. -> A field error such as "End date cannot precede start date." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the dates -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-053](#v1-ev-053), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-033](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-033)

</details>

<details><summary>V1-FB-033 — Task execution by other personas (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Operational workflows
- **V1 behavior:** Only the Employee persona holds tasks.task.execute. Tasks assigned to other employees remain visible to them but cannot be started by their persona.
- **Effect on the V1 journey:** Task execution is demonstrated through the Employee persona.
- **Evidence:** [V1-EV-053](#v1-ev-053), [V1-EV-083](#v1-ev-083), [V1-EV-099](#v1-ev-099)

</details>

<a id="v1-wf-080"></a>
### V1-WF-080 Execute a task

Stage category: Task operations · Workflow type: Primary

Open My tasks  
-> Click Open on the assigned task  
-> Click Start and confirm with OK  
-> The task becomes IN_PROGRESS  
-> Click Submit for verification when verification is required, otherwise Complete  
-> Tick the required Checklist items  
-> Click OK  
-> The task becomes PENDING_VERIFICATION or DONE  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; My tasks &gt; Open |
| Route | `/m/tasks -> /m/tasks/:id` |
| Buttons | Open; Start; Submit for verification; Complete; OK |
| Form fields | Checklist items (required items must be ticked); Comment (optional) |
| Required and conditional inputs | Required: checklist items marked required. No other conditional inputs. |
| Selection criteria | Tasks assigned to the employee. |
| Validation rules | Required checklist items must be ticked. Only an assignee can execute in OWN scope. |
| Preconditions | An OPEN task is assigned to the employee. |
| Permission requirements | tasks.task.execute |
| System response | The task status changes. |
| State transitions | OPEN or OVERDUE -&gt; IN_PROGRESS -&gt; PENDING_VERIFICATION or DONE |
| Record changes | The task record and its workflow history are updated. The task owner is notified when verification is needed. |
| Next screen | Task detail (/m/tasks/:id) |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | The task is PENDING_VERIFICATION or DONE. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-141](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-141) Required checklist items are incomplete: A task, cleaning, or work order is submitted with required checklist items unticked. -> "Complete every required checklist item before this action." -> Prevented: The submission is refused. -> Resolved by: Any demonstration actor -> Recovery: Tick every required item -&gt; Submit again -> Resumes at: The same record
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-053](#v1-ev-053), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-033](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-033)

</details>

<details><summary>V1-FB-033 — Task execution by other personas (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Operational workflows
- **V1 behavior:** Only the Employee persona holds tasks.task.execute. Tasks assigned to other employees remain visible to them but cannot be started by their persona.
- **Effect on the V1 journey:** Task execution is demonstrated through the Employee persona.
- **Evidence:** [V1-EV-053](#v1-ev-053), [V1-EV-083](#v1-ev-083), [V1-EV-099](#v1-ev-099)

</details>

<a id="v1-wf-081"></a>
### V1-WF-081 Verify a completed task

Stage category: Task operations · Workflow type: Primary

Open Task verification  
-> Click Review on the task  
-> Click Verify / Pass  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes DONE  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting point | Team dashboard (/) |
| Navigation path | Sidebar &gt; Task verification &gt; Review |
| Route | `/verification -> /m/tasks/:id` |
| Buttons | Review; Verify / Pass; Rework; OK |
| Form fields | Comment (required for Rework) |
| Required and conditional inputs | No unconditionally required inputs. Conditional: Comment (required for Rework). |
| Selection criteria | Tasks in PENDING_VERIFICATION within the team scope. |
| Validation rules | Rework requires a comment. |
| Preconditions | A task is PENDING_VERIFICATION. |
| Permission requirements | tasks.task.verify |
| System response | The task status changes. |
| State transitions | PENDING_VERIFICATION -&gt; DONE or IN_PROGRESS |
| Record changes | The task record is updated. Rework notifies the assignees. |
| Next screen | Task detail (/m/tasks/:id) |
| Next responsible actor | Employee |
| Completion condition | The task is DONE. |

- Alternative paths
  - Rework returns the task to IN_PROGRESS for the assignee.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page
  - [V1-WF-140](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-140) Required comment is missing: A workflow action that requires a comment is confirmed without one. -> "A comment is required for this action." or "A comment is required for this decision." -> Prevented: The status does not change. -> Resolved by: Any demonstration actor -> Recovery: Enter a Comment -&gt; Confirm the action again -> Resumes at: The same action

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-053](#v1-ev-053), [V1-EV-106](#v1-ev-106), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/WorkforcePages.tsx; src/metadata/workflows.ts; src/store/api.ts

</details>

<a id="v1-wf-082"></a>
### V1-WF-082 Review team workload

Stage category: Task operations · Workflow type: Primary

Open Workload  
-> Review Open tasks, Overdue, and Awaiting verification for each employee  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting point | Team dashboard (/) |
| Navigation path | Sidebar &gt; Workload |
| Route | `/workload` |
| Buttons | None |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Employees in the team scope. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | Team Leader persona only. |
| System response | The workload table is shown. |
| State transitions | None |
| Record changes | None |
| Next screen | Team workload (/workload) |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | Workload has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-106](#v1-ev-106)
- **Source files:** src/pages/WorkforcePages.tsx

</details>

<a id="v1-wf-083"></a>
### V1-WF-083 View approvals as a manager

Stage category: Approvals · Workflow type: Primary

Open Approvals  
-> Click Open on an approval  
-> Review the record  
-> !B:No Approve or Reject action is available to this actor  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting point | Team dashboard (/) |
| Navigation path | Sidebar &gt; Approvals &gt; Open |
| Route | `/m/approvals -> /m/approvals/:id` |
| Buttons | Open; Print |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Approvals in the actor scope. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | approval.view; decisions require *.approve. |
| System response | The approval detail is shown read-only. |
| State transitions | None |
| Record changes | None |
| Next screen | Approval detail (/m/approvals/:id) |
| Next responsible actor | Approver / Verifier |
| Completion condition | The approval has been viewed. |

- Alternative paths
  - The Approver / Verifier persona decides approvals.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-050](#v1-ev-050), [V1-EV-083](#v1-ev-083), [V1-EV-099](#v1-ev-099), [V1-EV-102](#v1-ev-102)
- **Source files:** src/auth/actors.ts; src/metadata/workflows.ts; src/engines/StandardDetailPage.tsx
- **Functional boundaries:** [V1-FB-024](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-024)

</details>

<details><summary>V1-FB-024 — Site manager and team leader approvals (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Approval workflows
- **V1 behavior:** Approvals lists approval records for Property / Site Manager and Team Leader. Approve and Reject require *.approve, so the detail page offers only Print. The Review link for corrections on Attendance exceptions opens a forbidden route.
- **Effect on the V1 journey:** These actors can view approvals but cannot decide them.
- **Evidence:** [V1-EV-049](#v1-ev-049), [V1-EV-050](#v1-ev-050), [V1-EV-083](#v1-ev-083), [V1-EV-099](#v1-ev-099), [V1-EV-110](#v1-ev-110)

</details>

<a id="v1-wf-084"></a>
### V1-WF-084 Assign rooms for cleaning

Stage category: Housekeeping operations · Workflow type: Primary

Open Room board  
-> Click Assign rooms  
-> Choose one or more Rooms  
-> Confirm Service date, Service type, Housekeeper, and Priority  
-> Click Assign  
-> The system shows "&lt;n&gt; room assignment created" and the room moves to ASSIGNED  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Room board &gt; Assign rooms |
| Route | `/hk/board` |
| Buttons | Assign rooms; Assign; Cancel |
| Form fields | Service date (required; default today); Rooms (required; multiSelect); Service type (required; Checkout clean / Stayover / Deep clean / Turndown; default Checkout clean); Housekeeper (default Mina Akter); Team (optional); Priority (required; default High); Expected start (optional); Instructions (optional) |
| Required and conditional inputs | Required: Service date, Rooms, Service type, Priority. Conditional: a Housekeeper or a Team is required. |
| Selection criteria | Only DIRTY rooms at the site without an open assignment today. Housekeeper lists employees in scope. |
| Validation rules | Service date, Rooms, Service type, and Priority are required. A housekeeper or a team is required, and the housekeeper must be ACTIVE. |
| Preconditions | A DIRTY room exists. |
| Permission requirements | housekeeping.assignment.assign |
| System response | "&lt;n&gt; room assignment created" appears. |
| State transitions | New assignment -&gt; ASSIGNED; room DIRTY -&gt; ASSIGNED |
| Record changes | One housekeepingAssignments record per room is added with the cleaning and inspection checklists, and the housekeeper is notified. |
| Next screen | Room board (/hk/board) |
| Next responsible actor | Housekeeping Staff |
| Completion condition | Each selected room has an ASSIGNED assignment. |

- Alternative paths
  - The Assign rooms sidebar item opens the same board.
- Exceptions and recovery
  - [V1-WF-147](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-147) No rooms available to assign: No DIRTY room without an open assignment remains. -> "No eligible dirty rooms remain for today." -> Prevented: No assignment can be created. -> Resolved by: Housekeeping Supervisor -> Recovery: Finish the open assignments -&gt; Use Reset Demo Data to restore the seeded dirty rooms -> Resumes at: [V1-WF-131](#v1-wf-131)
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-054](#v1-ev-054), [V1-EV-107](#v1-ev-107), [V1-EV-122](#v1-ev-122)
- **Source files:** src/pages/OperationsPages.tsx; src/store/operations.ts
- **Functional boundaries:** [V1-FB-014](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-014), [V1-FB-045](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-045)

</details>

<details><summary>V1-FB-014 — Rooms, assets, and SLA policies are seeded (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-22, ST-26
- **V1 behavior:** Rooms, assets, and SLA policies exist only as seeded records. There is no create or edit form for them. A location of type Room does not create a housekeeping room.
- **Effect on the V1 journey:** Housekeeping and facility work use the preconfigured rooms and assets.
- **Evidence:** [V1-EV-098](#v1-ev-098), [V1-EV-095](#v1-ev-095), [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-045 — Room turnover (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Housekeeping operations
- **V1 behavior:** Assign rooms offers only DIRTY rooms. No action returns a READY room to DIRTY.
- **Effect on the V1 journey:** Once the seeded dirty rooms are cleaned, new assignments require Reset Demo Data.
- **Evidence:** [V1-EV-054](#v1-ev-054), [V1-EV-107](#v1-ev-107), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-085"></a>
### V1-WF-085 Clean an assigned room

Stage category: Housekeeping operations · Workflow type: Primary

Open Today’s rooms  
-> Click Open on a room under To accept  
-> Click Accept  
-> Click Start  
-> Complete the Checklist in Cleaning record  
-> Optionally record Linen usage, Amenity usage, Minibar notes, Evidence, and Cleaning notes  
-> Optionally click Save progress  
-> Click Submit inspection  
-> The system shows "&lt;reference&gt; submitted for inspection" and returns to Today’s rooms  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Staff |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Today’s rooms &gt; Open |
| Route | `/hk/rooms -> /hk/rooms/:id -> /hk/rooms` |
| Buttons | Open; Accept; Start; Save progress; Cancel; Submit inspection |
| Form fields | Checklist; Linen usage (Linen item, Quantity); Amenity usage (Amenity, Quantity); Minibar notes; Issue found (switch); Issue category and Issue details (shown and required when Issue found is on); Evidence (upload); Cleaning notes |
| Required and conditional inputs | Required: checklist items marked required. Conditional: Issue category and Issue details are shown and required when Issue found is on. |
| Selection criteria | Assignments of the current staff member. |
| Validation rules | Required checklist items must be complete before submission. Quantities must be 0 or more. |
| Preconditions | A room is assigned to the staff member. |
| Permission requirements | housekeeping.cleaning.execute |
| System response | The assignment status changes. |
| State transitions | ASSIGNED -&gt; ACCEPTED -&gt; IN_PROGRESS -&gt; PENDING_INSPECTION; room -&gt; CLEANING -&gt; PENDING_INSPECTION |
| Record changes | The assignment stores the cleaning record. Consumables whose name matches a usage item are reduced. Issue found adds a NEW service request. |
| Next screen | Today’s rooms (/hk/rooms) |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | The assignment is PENDING_INSPECTION. |

- Alternative paths
  - Turning on Issue found creates a facility service request on submission.
- Exceptions and recovery
  - [V1-WF-141](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-141) Required checklist items are incomplete: A task, cleaning, or work order is submitted with required checklist items unticked. -> "Complete every required checklist item before this action." -> Prevented: The submission is refused. -> Resolved by: Any demonstration actor -> Recovery: Tick every required item -&gt; Submit again -> Resumes at: The same record
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-153](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-153) Queued offline action conflicts: A record changed while an offline action was queued. -> "Synced &lt;n&gt;. 1 conflict and 0 failed actions stayed in the queue." or the matching plural form -> Prevented: The conflicting action is not applied. -> Resolved by: Any demonstration actor -> Recovery: Click Sync Now to retry -&gt; Use Reset Demo Data to clear the queue -> Resumes at: [V1-WF-131](#v1-wf-131)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-054](#v1-ev-054), [V1-EV-007](#v1-ev-007), [V1-EV-107](#v1-ev-107), [V1-EV-122](#v1-ev-122), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/OperationsPages.tsx; src/store/operations.ts; src/store/api.ts

</details>

<a id="v1-wf-086"></a>
### V1-WF-086 Inspect a cleaned room

Stage category: Housekeeping operations · Workflow type: Primary

Open Inspection queue  
-> Click Inspect on the room  
-> Choose Result  
-> Optionally enter Score and complete the Inspection checklist  
-> Enter Inspection notes when needed  
-> Click Save inspection  
-> On Pass the system shows "Room is ready" and returns to the queue  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Inspection queue &gt; Inspect |
| Route | `/hk/inspect -> /hk/inspect/:id -> /hk/inspect` |
| Buttons | Inspect; Save inspection; Cancel |
| Form fields | Result (required; Pass / Fail / Rework; default Pass); Score (optional; 0 to 100); Inspection checklist; Inspection notes (required for Fail or Rework); Evidence (upload) |
| Required and conditional inputs | Required: Result. Conditional: Inspection notes (required for Fail or Rework). |
| Selection criteria | Assignments in PENDING_INSPECTION. |
| Validation rules | Fail and Rework require notes. Score must be between 0 and 100. |
| Preconditions | An assignment is PENDING_INSPECTION. |
| Permission requirements | housekeeping.inspection.verify |
| System response | "Room is ready" or "Room returned to the housekeeper" appears. |
| State transitions | PENDING_INSPECTION -&gt; READY or REWORK; the room follows |
| Record changes | The assignment and room records are updated and the housekeeper is notified using TPL-02. |
| Next screen | Inspection queue (/hk/inspect) |
| Next responsible actor | Housekeeping Staff |
| Completion condition | The room is READY. |

- Alternative paths
  - Fail or Rework returns the room to the housekeeper, who clicks Start again.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-054](#v1-ev-054), [V1-EV-107](#v1-ev-107), [V1-EV-122](#v1-ev-122)
- **Source files:** src/pages/OperationsPages.tsx; src/store/operations.ts

</details>

<a id="v1-wf-087"></a>
### V1-WF-087 Review housekeeping workload

Stage category: Housekeeping operations · Workflow type: Primary

Open Workload  
-> Review Open rooms, In progress, and Rework for each housekeeper  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Workload |
| Route | `/hk/workload` |
| Buttons | None |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Employees in the housekeeping department. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | housekeeping.assignment.view |
| System response | The Staff workload table is shown. |
| State transitions | None |
| Record changes | None |
| Next screen | Staff workload (/hk/workload) |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | Workload has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-107](#v1-ev-107)
- **Source files:** src/pages/OperationsPages.tsx

</details>

<a id="v1-wf-088"></a>
### V1-WF-088 Log a shift handover

Stage category: Housekeeping operations · Workflow type: Primary

Open Shift handover  
-> Confirm Shift date  
-> Enter Handover notes  
-> Optionally enter Pending work  
-> Click Save handover  
-> The system shows "&lt;reference&gt; saved" and the handover appears under Recent handovers  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Staff |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Shift handover |
| Route | `/hk/handover` |
| Buttons | Save handover |
| Form fields | Shift date (required; date); Handover notes (required; textarea); Pending work (optional; textarea) |
| Required and conditional inputs | Required: Shift date, Handover notes. No conditional inputs. |
| Selection criteria | Shift date defaults to today. |
| Validation rules | Required: Shift date, Handover notes. A missing value shows "&lt;field&gt; is required." |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | housekeeping.handover.manage |
| System response | "&lt;reference&gt; saved" appears. |
| State transitions | New handover -&gt; LOGGED |
| Record changes | One handovers record is added for the actor department. |
| Next screen | Shift handover (/hk/handover) |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | The handover is listed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-077](#v1-ev-077), [V1-EV-107](#v1-ev-107), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/OperationsPages.tsx; src/store/api.ts

</details>

<a id="v1-wf-089"></a>
### V1-WF-089 Log a lost and found item

Stage category: Housekeeping operations · Workflow type: Primary

Open Lost & found in the sidebar  
-> Click Log found item  
-> Complete the Lost and found item form, including Room, Found time, Category, Description, Found by, Storage location  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new FOUND record  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Staff |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Lost & found &gt; Log found item |
| Route | `/m/lostFound -> /m/lostFound/new -> /m/lostFound/:id` |
| Buttons | Log found item; Create; Cancel |
| Form fields | Room (required; from rooms); Found time (required; datetime); Category (required; Accessory / Electronics / Clothing / Document / Other); Description (required; textarea); Found by (required; read-only); Storage location (required); Photo (optional; upload) |
| Required and conditional inputs | Required: Room, Found time, Category, Description, Found by, Storage location. No conditional inputs. |
| Selection criteria | Room: rooms. Found by is filled with the actor name. |
| Validation rules | Required: Room, Found time, Category, Description, Found by, Storage location. A missing value shows "&lt;field&gt; is required." The room must belong to the actor site. |
| Preconditions | A seeded room exists. |
| Permission requirements | housekeeping.lost_found.create; edits need housekeeping.lost_found.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; FOUND. Mark stored: FOUND -&gt; STORED; Mark claimed: STORED -&gt; CLAIMED; Return item: CLAIMED or STORED -&gt; RETURNED; Dispose: FOUND or STORED or CLAIMED -&gt; DISPOSED (comment required). |
| Record changes | One lostFound record is added with a generated reference, and an audit event lostFound.create is written. |
| Next screen | Record detail (/m/lostFound/:id) |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | The item is recorded as FOUND. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts

</details>

<a id="v1-wf-090"></a>
### V1-WF-090 Process a lost and found item

Stage category: Housekeeping operations · Workflow type: Primary

Open Lost & found in the sidebar  
-> Click Open on the record  
-> Click Mark stored  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes STORED  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Lost & found &gt; Open &gt; Mark stored |
| Route | `/m/lostFound -> /m/lostFound/:id` |
| Buttons | Open; Mark stored; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A record in FOUND within the actor scope. |
| Validation rules | Allowed only from FOUND. The record version must be current. |
| Preconditions | A record exists in FOUND. |
| Permission requirements | housekeeping.lost_found.manage |
| System response | The action dialog closes and the detail page shows STORED. |
| State transitions | FOUND -&gt; STORED |
| Record changes | The lostFound record status, version, and workflow history are updated, and an audit event lostFound.store is written. |
| Next screen | Record detail (/m/lostFound/:id) |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | The item is STORED. |

- Alternative paths
  - Mark claimed, Return item, and Dispose continue the item lifecycle.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts

</details>

<a id="v1-wf-091"></a>
### V1-WF-091 Add a consumable stock item

Stage category: Housekeeping operations · Workflow type: Primary

Open Consumables / linen in the sidebar  
-> Click Add stock item  
-> Complete the Consumable or linen form, including Item, Category, Quantity, Unit  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new ACTIVE record  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Consumables / linen &gt; Add stock item |
| Route | `/m/consumables -> /m/consumables/new -> /m/consumables/:id` |
| Buttons | Add stock item; Create; Cancel; Edit; Save changes |
| Form fields | Item (required); Category (required; Linen / Amenity); Quantity (required; number); Unit (required); Reorder point (optional; number) |
| Required and conditional inputs | Required: Item, Category, Quantity, Unit. No conditional inputs. |
| Selection criteria | Fixed option lists only; no record selections. |
| Validation rules | Required: Item, Category, Quantity, Unit. A missing value shows "&lt;field&gt; is required." Quantity minimum 0. Reorder point minimum 0. Quantity and Reorder point cannot be negative. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | housekeeping.consumable.manage; edits need housekeeping.consumable.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; ACTIVE. |
| Record changes | One consumables record is added for the supervisor site. Cleaning usage with the same item name reduces its quantity. |
| Next screen | Record detail (/m/consumables/:id) |
| Next responsible actor | Housekeeping Staff |
| Completion condition | The stock item is ACTIVE. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-042](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-042)

</details>

<details><summary>V1-FB-042 — Shift and stock configuration values (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Configuration
- **V1 behavior:** Shift break minutes and consumable reorder point are stored but not used by calculations.
- **Effect on the V1 journey:** Shift start and end times are used for attendance.
- **Evidence:** [V1-EV-121](#v1-ev-121), [V1-EV-122](#v1-ev-122)

</details>

<a id="v1-wf-092"></a>
### V1-WF-092 Submit a service request

Stage category: Facility operations · Workflow type: Primary

Open Requests in the sidebar  
-> Click Create request  
-> Complete the Service request form, including Category, Issue, Details, Site, Location, Priority  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new NEW record  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; Requests &gt; Create request |
| Route | `/m/serviceRequests -> /m/serviceRequests/new -> /m/serviceRequests/:id` |
| Buttons | Create request; Create; Cancel |
| Form fields | Category (required; Electrical / Plumbing / HVAC / Cleaning / General); Issue (required); Details (required; textarea); Site (required; from sites); Location (required; from locations); Asset (optional; from assets); Priority (required; Low / Medium / High / Critical; default Medium); Preferred contact (optional); Evidence (optional; upload) |
| Required and conditional inputs | Required: Category, Issue, Details, Site, Location, Priority. No conditional inputs. |
| Selection criteria | Site: sites; Location: locations filtered by Site; Asset: assets filtered by Location. Site defaults to the requester site. |
| Validation rules | Required: Category, Issue, Details, Site, Location, Priority. A missing value shows "&lt;field&gt; is required." Maximum characters: Issue 220. Location and Asset must belong to the selected site. |
| Preconditions | A site and a location exist. |
| Permission requirements | facility.request.create |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; NEW. Mark triaged: NEW or APPROVED -&gt; TRIAGED; Reject: NEW or TRIAGED or APPROVED -&gt; REJECTED (comment required); Convert to work order: NEW or TRIAGED or APPROVED -&gt; CONVERTED. |
| Record changes | One serviceRequests record is added with an SLA due time based on priority, and the facility supervisor is notified. |
| Next screen | Record detail (/m/serviceRequests/:id) |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | The service request is NEW. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-061](#v1-ev-061), [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-034](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-034)

</details>

<details><summary>V1-FB-034 — Fixed notification recipients (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Operational handoffs
- **V1 behavior:** New leave notifies emp-03, new service requests notify emp-09, and corrections notify members of dept-hr. These recipients are fixed in code.
- **Effect on the V1 journey:** Handoff notifications reach the seeded HR and facility personas.
- **Evidence:** [V1-EV-119](#v1-ev-119), [V1-EV-122](#v1-ev-122)

</details>

<a id="v1-wf-093"></a>
### V1-WF-093 Triage a service request

Stage category: Facility operations · Workflow type: Primary

Open Service request triage  
-> Click Triage on the request  
-> Confirm Confirmed category and Priority  
-> Review SLA policy and Team  
-> Keep Decision as Convert to work order  
-> Click Apply decision  
-> The system shows "&lt;reference&gt; converted to a work order" and opens the Dispatch board  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Service request triage &gt; Triage |
| Route | `/fac/triage -> /fac/triage/:id -> /fac/dispatch` |
| Buttons | Triage; Apply decision; Cancel; Reject request |
| Form fields | Confirmed category (required); Priority (required); SLA policy (optional; default by priority); Team (optional; default Facilities HVAC); Decision (required; Approve / Reject / Convert to work order; default Convert to work order); Reason (required for Reject) |
| Required and conditional inputs | Required: Confirmed category, Priority, Decision. Conditional: Reason (required for Reject). |
| Selection criteria | NEW, TRIAGED, or APPROVED service requests. |
| Validation rules | Category, priority, and decision are required. Reject requires a reason. |
| Preconditions | A NEW, TRIAGED, or APPROVED service request exists. |
| Permission requirements | facility.request.manage |
| System response | A work order is created and the Dispatch board opens. |
| State transitions | Service request -&gt; CONVERTED; new work order -&gt; OPEN |
| Record changes | One workOrders record is added with the work-order checklist and the SLA due time from the selected policy. |
| Next screen | Dispatch board (/fac/dispatch) |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | The request has a linked work order. |

- Alternative paths
  - Approve marks the request TRIAGED and returns to the triage queue.
  - Reject asks "Reject this request?" and Reject request stores REJECTED.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-055](#v1-ev-055), [V1-EV-008](#v1-ev-008), [V1-EV-107](#v1-ev-107), [V1-EV-122](#v1-ev-122), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/OperationsPages.tsx; src/store/operations.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-014](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-014)

</details>

<details><summary>V1-FB-014 — Rooms, assets, and SLA policies are seeded (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-22, ST-26
- **V1 behavior:** Rooms, assets, and SLA policies exist only as seeded records. There is no create or edit form for them. A location of type Room does not create a housekeeping room.
- **Effect on the V1 journey:** Housekeeping and facility work use the preconfigured rooms and assets.
- **Evidence:** [V1-EV-098](#v1-ev-098), [V1-EV-095](#v1-ev-095), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-094"></a>
### V1-WF-094 Dispatch a work order

Stage category: Facility operations · Workflow type: Primary

Open Dispatch board  
-> Click Open on an OPEN work order  
-> Confirm Technician and Team  
-> Optionally set Planned start and Planned end  
-> Click Assign  
-> The system shows "&lt;reference&gt; assigned"  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting point | Dispatch board (/fac/dispatch) |
| Navigation path | Sidebar &gt; Dispatch board &gt; Open |
| Route | `/fac/dispatch -> /fac/dispatch/:id` |
| Buttons | Open; Assign |
| Form fields | Technician (default Tanvir Ahmed); Team (default Facilities HVAC); Planned start (optional); Planned end (optional) |
| Required and conditional inputs | Required: a Technician or a Team. No other conditional inputs. |
| Selection criteria | OPEN or ASSIGNED work orders; ACTIVE employees. |
| Validation rules | A technician or a team is required. The technician must be ACTIVE. Planned end must be on or after Planned start. |
| Preconditions | An OPEN work order exists. |
| Permission requirements | facility.work_order.assign |
| System response | "&lt;reference&gt; assigned" appears. |
| State transitions | OPEN -&gt; ASSIGNED |
| Record changes | The work order stores the assignee and the technician is notified using TPL-03. |
| Next screen | Dispatch work order (/fac/dispatch/:id) |
| Next responsible actor | Facility Technician |
| Completion condition | The work order is ASSIGNED. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-139](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-139) End before start: An end or due value is earlier than the start value. -> A field error such as "End date cannot precede start date." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the dates -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-055](#v1-ev-055), [V1-EV-107](#v1-ev-107), [V1-EV-122](#v1-ev-122)
- **Source files:** src/pages/OperationsPages.tsx; src/store/operations.ts

</details>

<a id="v1-wf-095"></a>
### V1-WF-095 Execute a work order

Stage category: Facility operations · Workflow type: Primary

Open My work orders  
-> Click Open on the assigned work order  
-> Click Accept  
-> Click Arrive  
-> Click Start  
-> Optionally click Start timer and Stop timer  
-> Complete the Checklist and enter Resolution  
-> Optionally record Parts, Photos, and Meter reading  
-> Optionally click Save progress  
-> Click Submit complete  
-> The work order becomes PENDING_VERIFICATION and My work orders opens  

| Item | Detail |
| --- | --- |
| Actor | Facility Technician |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; My work orders &gt; Open |
| Route | `/fac/work -> /fac/work/:id -> /fac/work` |
| Buttons | Open; Accept; Arrive; Start; Hold; Resume; Start timer; Stop timer; Save progress; Submit complete |
| Form fields | Checklist; Parts (Item, Quantity, Unit, Cost); Resolution (required for Submit complete); Hold reason (required for Hold); Photos (upload); Meter reading (optional) |
| Required and conditional inputs | Required: checklist items marked required. Conditional: Resolution is required for Submit complete; Hold reason is required for Hold. |
| Selection criteria | Work orders assigned to the technician. |
| Validation rules | Resolution and required checklist items are needed to submit. Part quantity must be greater than 0. Meter reading cannot go backwards. |
| Preconditions | A work order is assigned to the technician. |
| Permission requirements | facility.work_order.execute |
| System response | "&lt;reference&gt; is now &lt;status&gt;" appears after each action. |
| State transitions | ASSIGNED -&gt; ACCEPTED -&gt; ARRIVED -&gt; IN_PROGRESS -&gt; PENDING_VERIFICATION |
| Record changes | The work order stores execution details and time logs. A meter reading updates the asset. |
| Next screen | My work orders (/fac/work) |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | The work order is PENDING_VERIFICATION. |

- Alternative paths
  - Hold pauses the work order as ON_HOLD and Resume returns it to IN_PROGRESS.
- Exceptions and recovery
  - [V1-WF-141](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-141) Required checklist items are incomplete: A task, cleaning, or work order is submitted with required checklist items unticked. -> "Complete every required checklist item before this action." -> Prevented: The submission is refused. -> Resolved by: Any demonstration actor -> Recovery: Tick every required item -&gt; Submit again -> Resumes at: The same record
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-153](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-153) Queued offline action conflicts: A record changed while an offline action was queued. -> "Synced &lt;n&gt;. 1 conflict and 0 failed actions stayed in the queue." or the matching plural form -> Prevented: The conflicting action is not applied. -> Resolved by: Any demonstration actor -> Recovery: Click Sync Now to retry -&gt; Use Reset Demo Data to clear the queue -> Resumes at: [V1-WF-131](#v1-wf-131)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-055](#v1-ev-055), [V1-EV-075](#v1-ev-075), [V1-EV-008](#v1-ev-008), [V1-EV-107](#v1-ev-107), [V1-EV-122](#v1-ev-122)
- **Source files:** src/pages/OperationsPages.tsx; src/store/operations.ts

</details>

<a id="v1-wf-096"></a>
### V1-WF-096 Verify a work order

Stage category: Facility operations · Workflow type: Primary

Open Verification  
-> Click Verify on the work order  
-> Review the resolution  
-> Choose Verification result  
-> Enter Verification notes when needed  
-> Click Save verification  
-> On Pass the system shows "&lt;reference&gt; closed" and returns to the queue  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Verification &gt; Verify |
| Route | `/fac/verify -> /fac/verify/:id -> /fac/verify` |
| Buttons | Verify; Save verification; Cancel |
| Form fields | Verification result (required; Pass / Rework; default Pass); Verification notes (required for Rework) |
| Required and conditional inputs | Required: Verification result. Conditional: Verification notes (required for Rework). |
| Selection criteria | Work orders in PENDING_VERIFICATION. |
| Validation rules | Rework requires notes. |
| Preconditions | A work order is PENDING_VERIFICATION. |
| Permission requirements | facility.work_order.verify |
| System response | "&lt;reference&gt; closed" or "&lt;reference&gt; returned for rework" appears. |
| State transitions | PENDING_VERIFICATION -&gt; CLOSED or IN_PROGRESS; linked service request -&gt; RESOLVED on Pass |
| Record changes | The work order and linked service request are updated. |
| Next screen | Pending verification (/fac/verify) |
| Next responsible actor | Employee |
| Completion condition | The work order is CLOSED. |

- Alternative paths
  - Rework returns the work order to IN_PROGRESS.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-055](#v1-ev-055), [V1-EV-107](#v1-ev-107), [V1-EV-122](#v1-ev-122), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/OperationsPages.tsx; src/store/operations.ts; src/store/api.ts

</details>

<a id="v1-wf-097"></a>
### V1-WF-097 Scan an asset and report an issue

Stage category: Facility operations · Workflow type: Primary

Open Scan asset  
-> Click Simulate QR scan, or enter a code in Manual asset code and click Look up  
-> Review Related work orders and Maintenance history  
-> Type in Describe the issue  
-> Click Report issue  
-> The system shows "&lt;reference&gt; sent to facility triage"  

| Item | Detail |
| --- | --- |
| Actor | Facility Technician |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Scan asset |
| Route | `/fac/scan` |
| Buttons | Simulate QR scan; Look up; Report issue |
| Form fields | Manual asset code (required for Look up); Describe the issue (required for Report issue) |
| Required and conditional inputs | No unconditionally required inputs. Conditional: Manual asset code (required for Look up); Describe the issue (required for Report issue). |
| Selection criteria | Seeded assets by public code or reference, such as QR-CH-01, QR-LF-02, or QR-GN-01. |
| Validation rules | The code must match an asset at the actor site. The issue description is required. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | assets.asset.view; facility.request.create |
| System response | "&lt;reference&gt; sent to facility triage" appears. |
| State transitions | New service request -&gt; NEW |
| Record changes | One HIGH priority serviceRequests record linked to the asset is added and the facility supervisor is notified. |
| Next screen | Scan asset (/fac/scan) |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | The issue is recorded as a service request. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-148](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-148) Asset code not found: The entered asset code matches no asset. -> "No asset matches that code." -> Prevented: No asset is shown. -> Resolved by: Facility Technician -> Recovery: Enter a valid code such as QR-CH-01 -&gt; Click Look up -> Resumes at: [V1-WF-097](#v1-wf-097)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-072](#v1-ev-072), [V1-EV-107](#v1-ev-107), [V1-EV-122](#v1-ev-122)
- **Source files:** src/pages/OperationsPages.tsx; src/store/operations.ts
- **Functional boundaries:** [V1-FB-014](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-014), [V1-FB-034](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-034)

</details>

<details><summary>V1-FB-014 — Rooms, assets, and SLA policies are seeded (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-22, ST-26
- **V1 behavior:** Rooms, assets, and SLA policies exist only as seeded records. There is no create or edit form for them. A location of type Room does not create a housekeeping room.
- **Effect on the V1 journey:** Housekeeping and facility work use the preconfigured rooms and assets.
- **Evidence:** [V1-EV-098](#v1-ev-098), [V1-EV-095](#v1-ev-095), [V1-EV-119](#v1-ev-119)

</details>

<details><summary>V1-FB-034 — Fixed notification recipients (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Operational handoffs
- **V1 behavior:** New leave notifies emp-03, new service requests notify emp-09, and corrections notify members of dept-hr. These recipients are fixed in code.
- **Effect on the V1 journey:** Handoff notifications reach the seeded HR and facility personas.
- **Evidence:** [V1-EV-119](#v1-ev-119), [V1-EV-122](#v1-ev-122)

</details>

<a id="v1-wf-098"></a>
### V1-WF-098 View assets

Stage category: Facility operations · Workflow type: Primary

Open Assets  
-> Click Open on an asset  
-> Review the asset detail  

| Item | Detail |
| --- | --- |
| Actor | Facility Technician |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Assets &gt; Open |
| Route | `/m/assets -> /m/assets/:id` |
| Buttons | Open; Print |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Seeded assets at the actor site. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | assets.asset.view |
| System response | The asset detail is shown read-only. |
| State transitions | None |
| Record changes | None |
| Next screen | Asset detail (/m/assets/:id) |
| Next responsible actor | Facility Technician |
| Completion condition | The asset has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-097](#v1-ev-097), [V1-EV-120](#v1-ev-120)
- **Source files:** src/metadata/lists.ts; src/store/scope.ts
- **Functional boundaries:** [V1-FB-014](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-014)

</details>

<details><summary>V1-FB-014 — Rooms, assets, and SLA policies are seeded (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-22, ST-26
- **V1 behavior:** Rooms, assets, and SLA policies exist only as seeded records. There is no create or edit form for them. A location of type Room does not create a housekeeping room.
- **Effect on the V1 journey:** Housekeeping and facility work use the preconfigured rooms and assets.
- **Evidence:** [V1-EV-098](#v1-ev-098), [V1-EV-095](#v1-ev-095), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-099"></a>
### V1-WF-099 Add a preventive maintenance plan

Stage category: Facility operations · Workflow type: Primary

Open Preventive maintenance in the sidebar  
-> Click Add PM plan  
-> Complete the Preventive maintenance plan form, including Plan, Asset, Frequency, Next due  
-> Click Create  
-> The system shows "&lt;reference&gt; saved" and opens the new SCHEDULED record  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Preventive maintenance &gt; Add PM plan |
| Route | `/m/pmPlans -> /m/pmPlans/new -> /m/pmPlans/:id` |
| Buttons | Add PM plan; Create; Cancel; Mark completed; Reschedule; Edit; Save changes |
| Form fields | Plan (required); Asset (required; from assets); Frequency (required; Weekly / Monthly / Quarterly); Next due (required; datetime) |
| Required and conditional inputs | Required: Plan, Asset, Frequency, Next due. No conditional inputs. |
| Selection criteria | Asset: assets. |
| Validation rules | Required: Plan, Asset, Frequency, Next due. A missing value shows "&lt;field&gt; is required." |
| Preconditions | An asset exists. |
| Permission requirements | facility.pm.manage; edits need facility.pm.manage |
| System response | "&lt;reference&gt; saved" appears and the new record detail page opens. |
| State transitions | New record -&gt; SCHEDULED. Mark completed: DUE or OVERDUE or SCHEDULED -&gt; COMPLETED; Reschedule: COMPLETED or DUE or OVERDUE -&gt; SCHEDULED. |
| Record changes | One pmPlans record is added with a generated reference, and an audit event pmPlans.create is written. |
| Next screen | Record detail (/m/pmPlans/:id) |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | The plan is SCHEDULED. |

- Alternative paths
  - Mark completed and Reschedule change the plan status.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-103](#v1-ev-103), [V1-EV-096](#v1-ev-096), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-032](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-032)

</details>

<details><summary>V1-FB-032 — Preventive maintenance scheduling (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Facility operations
- **V1 behavior:** PM plans store frequency and next due date. Mark completed and Reschedule change status only; no work order is generated and the due date is not advanced.
- **Effect on the V1 journey:** Maintenance planning is a tracked list.
- **Evidence:** [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-100"></a>
### V1-WF-100 Monitor SLA and technician workload

Stage category: Facility operations · Workflow type: Primary

Open SLA monitor to see open items past their SLA  
-> Open Technician workload to see Open work, On hold, and Pending verification per technician  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; SLA monitor; Technician workload |
| Route | `/fac/sla; /fac/workload` |
| Buttons | None |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Facility records in scope. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | facility.work_order.view |
| System response | Read-only monitoring pages are shown. |
| State transitions | None |
| Record changes | None |
| Next screen | Technician workload (/fac/workload) |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | Facility status has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-143](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-143) No records in the current view: A list, queue, or search has no matching records. -> An empty message such as "No records match this view." -> Prevented: Nothing is listed. -> Resolved by: Any demonstration actor -> Recovery: Clear the search or filters -&gt; Create a record when the create action is offered -> Resumes at: [V1-WF-043](#v1-wf-043)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-107](#v1-ev-107)
- **Source files:** src/pages/OperationsPages.tsx

</details>

<a id="v1-wf-101"></a>
### V1-WF-101 Schedule a meeting

Stage category: Meeting operations · Workflow type: Primary

Open Calendar and choose Day, Week, or Month  
-> Click Create meeting  
-> Enter Meeting title, Start, End, and Participants  
-> Optionally choose Meeting room  
-> The form checks the room for conflicts as values change  
-> Optionally add Agenda items  
-> Click Create meeting  
-> The system shows "&lt;reference&gt; scheduled" and opens the meeting  

| Item | Detail |
| --- | --- |
| Actor | Meeting Organizer / Manager |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Calendar &gt; Create meeting |
| Route | `/meetings -> /meetings/new -> /meetings/:id` |
| Buttons | Day; Week; Month; Previous; Today; Next; Create meeting; Cancel |
| Form fields | Meeting title (required); Description (optional; textarea); Start (required; datetime); End (required; datetime); Timezone (required; Asia/Dhaka / Asia/Dubai / Europe/London / UTC; default Asia/Dhaka); Participants (required; from ACTIVE or ON_LEAVE employees; multiSelect); Meeting room (optional; from ACTIVE Space, Room, Building, or Floor locations); Virtual URL (optional; url); Agenda (optional; repeatable); Attachments (optional; upload) |
| Required and conditional inputs | Required: Meeting title, Start, End, Timezone, Participants. No conditional inputs. |
| Selection criteria | Participants: ACTIVE or ON_LEAVE employees; Meeting room: ACTIVE Space, Room, Building, or Floor locations. Participants defaults to the organizer. |
| Validation rules | Required: Meeting title, Start, End, Timezone, Participants. A missing value shows "&lt;field&gt; is required." Maximum characters: Meeting title 220. End must be after Start. Virtual URL must start with http or https. An overlapping booking for the same room is refused. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | meetings.meeting.create |
| System response | "&lt;reference&gt; scheduled" appears and the meeting detail opens. |
| State transitions | New meeting -&gt; SCHEDULED. Mark completed: SCHEDULED -&gt; COMPLETED; Cancel meeting: SCHEDULED -&gt; CANCELLED (comment required). |
| Record changes | One meetings record is added and participants are notified. |
| Next screen | Meeting detail (/meetings/:id) |
| Next responsible actor | Meeting Organizer / Manager |
| Completion condition | The meeting is SCHEDULED. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-149](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-149) Meeting room conflict: The chosen room is already booked for an overlapping time. -> A Room conflict alert and "&lt;reference&gt; already books this room during that time." -> Prevented: The meeting is not created. -> Resolved by: Meeting Organizer / Manager -> Recovery: Choose another room or time -&gt; Click Create meeting again -> Resumes at: [V1-WF-101](#v1-wf-101)
  - [V1-WF-139](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-139) End before start: An end or due value is earlier than the start value. -> A field error such as "End date cannot precede start date." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the dates -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-013](#v1-ev-013), [V1-EV-108](#v1-ev-108), [V1-EV-123](#v1-ev-123), [V1-EV-096](#v1-ev-096), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/MeetingPages.tsx; src/store/governance.ts; src/metadata/forms.ts; src/store/api.ts

</details>

<a id="v1-wf-102"></a>
### V1-WF-102 Record minutes and convert an action item

Stage category: Meeting operations · Workflow type: Primary

Open the meeting  
-> Enter Minutes and click Save minutes  
-> Enter Action item title, choose Assignee, and pick a due date  
-> Click Add action item  
-> Click Convert to Task on the action item  
-> The system shows "&lt;task reference&gt; created" and the item shows Open task  

| Item | Detail |
| --- | --- |
| Actor | Meeting Organizer / Manager |
| Starting point | Meeting detail (/meetings/:id) |
| Navigation path | Sidebar &gt; Calendar &gt; meeting |
| Route | `/meetings/:id` |
| Buttons | Save minutes; Add action item; Convert to Task; Open task; Mark completed; Cancel meeting |
| Form fields | Minutes (required to save); Action item title (required); Assignee (required); Due date (required) |
| Required and conditional inputs | Required: Minutes, Action item title, Assignee, Due date. No conditional inputs. |
| Selection criteria | Assignee must be an ACTIVE employee. |
| Validation rules | Only the organizer sees these controls. An action item converts once. |
| Preconditions | The actor organized the meeting. |
| Permission requirements | meetings.meeting.create; tasks.task.create |
| System response | "Minutes saved", "Action item added", and "&lt;task reference&gt; created" appear. |
| State transitions | Action item OPEN -&gt; CONVERTED; new task -&gt; OPEN |
| Record changes | The meeting stores minutes and action items; one tasks record is added and the assignee is notified. |
| Next screen | Meeting detail (/meetings/:id) |
| Next responsible actor | Employee |
| Completion condition | The action item links to a task. |

- Alternative paths
  - Action items (/meetings/actions) lists every item across meetings with Open task for converted items.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-058](#v1-ev-058), [V1-EV-013](#v1-ev-013), [V1-EV-108](#v1-ev-108), [V1-EV-123](#v1-ev-123)
- **Source files:** src/pages/MeetingPages.tsx; src/store/governance.ts
- **Functional boundaries:** [V1-FB-033](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-033)

</details>

<details><summary>V1-FB-033 — Task execution by other personas (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Operational workflows
- **V1 behavior:** Only the Employee persona holds tasks.task.execute. Tasks assigned to other employees remain visible to them but cannot be started by their persona.
- **Effect on the V1 journey:** Task execution is demonstrated through the Employee persona.
- **Evidence:** [V1-EV-053](#v1-ev-053), [V1-EV-083](#v1-ev-083), [V1-EV-099](#v1-ev-099)

</details>

<a id="v1-wf-103"></a>
### V1-WF-103 View a meeting as a participant

Stage category: Meeting operations · Workflow type: Primary

Open Meetings  
-> Click Open on a meeting  
-> Read the Agenda, Minutes, and Action items  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; Meetings &gt; Open |
| Route | `/m/meetings -> /m/meetings/:id` |
| Buttons | Open; Print |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Meetings the actor participates in. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | meetings.meeting.view |
| System response | The meeting is shown read-only. |
| State transitions | None |
| Record changes | None |
| Next screen | Meeting detail (/m/meetings/:id) |
| Next responsible actor | Employee |
| Completion condition | The meeting has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-108](#v1-ev-108), [V1-EV-103](#v1-ev-103)
- **Source files:** src/pages/MeetingPages.tsx; src/pages/ModulePages.tsx

</details>

<a id="v1-wf-104"></a>
### V1-WF-104 Decide an approval

Stage category: Approvals · Workflow type: Primary

Open My approvals  
-> Optionally search or filter by module  
-> Click Review on an item  
-> Review the source summary  
-> Choose Approve or Reject  
-> Enter a Comment  
-> Optionally drop decision evidence  
-> Click Submit decision  
-> The system shows "&lt;reference&gt; approved" and opens Decision history  

| Item | Detail |
| --- | --- |
| Actor | Approver / Verifier |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; My approvals &gt; Review |
| Route | `/approvals -> /approvals/:id -> /approvals/history` |
| Buttons | Review; Open source preview; Approve; Reject; Submit decision; Back to queue; Reject request |
| Form fields | Decision (required; Approve / Reject); Comment (required for Reject and for configured approvals); decision evidence (optional upload) |
| Required and conditional inputs | Required: Decision. Conditional: Comment (required for Reject and for configured approvals). |
| Selection criteria | Configured approvals assigned to the approver plus pending corrections, leave, task verifications, and NEW service requests. |
| Validation rules | A comment is required for Reject and for configured approvals. Reject asks for confirmation. |
| Preconditions | A pending item exists in the queue. |
| Permission requirements | *.approve |
| System response | "&lt;reference&gt; &lt;status&gt;" appears and Decision history opens. |
| State transitions | PENDING -&gt; APPROVED or REJECTED |
| Record changes | An approvals decision is stored. Corrections, leave, tasks, and service requests are updated to match, and the requester is notified. |
| Next screen | Decision history (/approvals/history) |
| Next responsible actor | The requester of the source record |
| Completion condition | The item leaves the queue and appears in history. |

- Alternative paths
  - Rejecting a task verification returns the task to IN_PROGRESS.
  - Approving a service request sets it to APPROVED for later triage.
- Exceptions and recovery
  - [V1-WF-140](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-140) Required comment is missing: A workflow action that requires a comment is confirmed without one. -> "A comment is required for this action." or "A comment is required for this decision." -> Prevented: The status does not change. -> Resolved by: Any demonstration actor -> Recovery: Enter a Comment -&gt; Confirm the action again -> Resumes at: The same action
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access: The actor opens a route whose permission they do not hold. -> 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard. -> Prevented: The page is not rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again -> Resumes at: [V1-WF-040](#v1-wf-040)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-056](#v1-ev-056), [V1-EV-014](#v1-ev-014), [V1-EV-109](#v1-ev-109), [V1-EV-123](#v1-ev-123)
- **Source files:** src/pages/ApprovalPages.tsx; src/store/governance.ts
- **Functional boundaries:** [V1-FB-025](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-025), [V1-FB-026](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-026), [V1-FB-050](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-050)

</details>

<details><summary>V1-FB-025 — Approver source preview link (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-23
- **V1 behavior:** The approval decision page shows an inline summary of the source record. Open source preview for leave or a work order opens a route the Approver persona cannot access. The configured work-order approval APR-772 records the decision only and leaves the work order unchanged.
- **Effect on the V1 journey:** The decision itself can still be submitted.
- **Evidence:** [V1-EV-051](#v1-ev-051), [V1-EV-014](#v1-ev-014), [V1-EV-109](#v1-ev-109), [V1-EV-123](#v1-ev-123), [V1-EV-082](#v1-ev-082)

</details>

<details><summary>V1-FB-026 — Approval rule routing (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Approval configuration
- **V1 behavior:** Approval rules are stored and consulted by the approval queue. The Approver persona holds *.approve, which always passes the rule check, and the queue includes pending items even when no rule matches.
- **Effect on the V1 journey:** Rules do not redirect work to another actor.
- **Evidence:** [V1-EV-070](#v1-ev-070), [V1-EV-123](#v1-ev-123), [V1-EV-124](#v1-ev-124)

</details>

<details><summary>V1-FB-050 — Decision notification links (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-23
- **V1 behavior:** A decision notification links the requester to the approver preview path. For leave, an Employee opening that link sees 403 Forbidden.
- **Effect on the V1 journey:** The decision is still stored on the source record.
- **Evidence:** [V1-EV-123](#v1-ev-123), [V1-EV-082](#v1-ev-082)

</details>

<a id="v1-wf-105"></a>
### V1-WF-105 Review decision history

Stage category: Approvals · Workflow type: Primary

Open Decision history  
-> Search or filter by status and module  
-> Click Open record on a decision  

| Item | Detail |
| --- | --- |
| Actor | Approver / Verifier |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Decision history |
| Route | `/approvals/history` |
| Buttons | Open record |
| Form fields | Search decisions; status; module (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Decisions made by this approver. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | approval.view |
| System response | The decisions are listed. |
| State transitions | None |
| Record changes | None |
| Next screen | Source record |
| Next responsible actor | Approver / Verifier |
| Completion condition | The history has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access: The actor opens a route whose permission they do not hold. -> 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard. -> Prevented: The page is not rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again -> Resumes at: [V1-WF-040](#v1-wf-040)
  - [V1-WF-143](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-143) No records in the current view: A list, queue, or search has no matching records. -> An empty message such as "No records match this view." -> Prevented: Nothing is listed. -> Resolved by: Any demonstration actor -> Recovery: Clear the search or filters -&gt; Create a record when the create action is offered -> Resumes at: [V1-WF-043](#v1-wf-043)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-109](#v1-ev-109), [V1-EV-123](#v1-ev-123)
- **Source files:** src/pages/ApprovalPages.tsx; src/store/governance.ts
- **Functional boundaries:** [V1-FB-025](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-025)

</details>

<details><summary>V1-FB-025 — Approver source preview link (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-23
- **V1 behavior:** The approval decision page shows an inline summary of the source record. Open source preview for leave or a work order opens a route the Approver persona cannot access. The configured work-order approval APR-772 records the decision only and leaves the work order unchanged.
- **Effect on the V1 journey:** The decision itself can still be submitted.
- **Evidence:** [V1-EV-051](#v1-ev-051), [V1-EV-014](#v1-ev-014), [V1-EV-109](#v1-ev-109), [V1-EV-123](#v1-ev-123), [V1-EV-082](#v1-ev-082)

</details>

<a id="v1-wf-106"></a>
### V1-WF-106 Review site workforce and attendance

Stage category: Site oversight · Workflow type: Primary

Open Workforce overview and review each employee and today attendance  
-> Open Attendance exceptions and review Headcount, Present, Late, Absent, Missing checkout, and Pending corrections  
-> Click Employee or Attendance on an exception  
-> !B:Click Review on a pending correction, which opens 403 Forbidden  

| Item | Detail |
| --- | --- |
| Actor | Property / Site Manager |
| Starting point | Site dashboard (/) |
| Navigation path | Sidebar &gt; Workforce overview; Attendance exceptions |
| Route | `/site/workforce; /site/attendance` |
| Buttons | Employee; Attendance; Review |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Records of the manager site. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | site.dashboard.view |
| System response | Read-only oversight pages are shown. |
| State transitions | None |
| Record changes | None |
| Next screen | Attendance exceptions (/site/attendance) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | Site workforce and attendance have been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access: The actor opens a route whose permission they do not hold. -> 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard. -> Prevented: The page is not rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again -> Resumes at: [V1-WF-040](#v1-wf-040)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-049](#v1-ev-049), [V1-EV-110](#v1-ev-110), [V1-EV-120](#v1-ev-120)
- **Source files:** src/pages/SitePages.tsx; src/store/scope.ts
- **Functional boundaries:** [V1-FB-024](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-024)

</details>

<details><summary>V1-FB-024 — Site manager and team leader approvals (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Approval workflows
- **V1 behavior:** Approvals lists approval records for Property / Site Manager and Team Leader. Approve and Reject require *.approve, so the detail page offers only Print. The Review link for corrections on Attendance exceptions opens a forbidden route.
- **Effect on the V1 journey:** These actors can view approvals but cannot decide them.
- **Evidence:** [V1-EV-049](#v1-ev-049), [V1-EV-050](#v1-ev-050), [V1-EV-083](#v1-ev-083), [V1-EV-099](#v1-ev-099), [V1-EV-110](#v1-ev-110)

</details>

<a id="v1-wf-107"></a>
### V1-WF-107 Reassign a site task

Stage category: Site oversight · Workflow type: Primary

Open Task oversight  
-> Filter by task status  
-> Click Inspect on a task  
-> Choose an employee in Select employee  
-> Click Reassign  
-> The system shows "&lt;reference&gt; reassigned"  

| Item | Detail |
| --- | --- |
| Actor | Property / Site Manager |
| Starting point | Site dashboard (/) |
| Navigation path | Sidebar &gt; Task oversight &gt; Inspect |
| Route | `/site/tasks` |
| Buttons | Inspect; Reassign; Open task |
| Form fields | Task status filter (All tasks / Open tasks / Overdue / In progress / Pending verification / Completed); Select employee (required) |
| Required and conditional inputs | Required: Select employee. No conditional inputs. |
| Selection criteria | ACTIVE employees of the site. Reassign is disabled for DONE or CANCELLED tasks. |
| Validation rules | The assignee must be ACTIVE and belong to the site. |
| Preconditions | An open task exists at the site. |
| Permission requirements | tasks.task.create |
| System response | "&lt;reference&gt; reassigned" appears. |
| State transitions | Status unchanged |
| Record changes | The task assignee, team, and department are updated, and the new assignee is notified. |
| Next screen | Task oversight (/site/tasks) |
| Next responsible actor | Employee |
| Completion condition | The new assignee holds the task. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-071](#v1-ev-071), [V1-EV-110](#v1-ev-110), [V1-EV-123](#v1-ev-123)
- **Source files:** src/pages/SitePages.tsx; src/store/governance.ts
- **Functional boundaries:** [V1-FB-033](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-033)

</details>

<details><summary>V1-FB-033 — Task execution by other personas (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Operational workflows
- **V1 behavior:** Only the Employee persona holds tasks.task.execute. Tasks assigned to other employees remain visible to them but cannot be started by their persona.
- **Effect on the V1 journey:** Task execution is demonstrated through the Employee persona.
- **Evidence:** [V1-EV-053](#v1-ev-053), [V1-EV-083](#v1-ev-083), [V1-EV-099](#v1-ev-099)

</details>

<a id="v1-wf-108"></a>
### V1-WF-108 Monitor site housekeeping and facility

Stage category: Site oversight · Workflow type: Primary

Open Housekeeping readiness  
-> Click a status card to filter Room readiness  
-> Click Show all to clear the filter  
-> Open Facility SLA and review Open service requests, Critical work orders, SLA at-risk items, and Assets out of service  

| Item | Detail |
| --- | --- |
| Actor | Property / Site Manager |
| Starting point | Site dashboard (/) |
| Navigation path | Sidebar &gt; Housekeeping readiness; Facility SLA |
| Route | `/site/housekeeping; /site/facility` |
| Buttons | Status cards; Show all |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Rooms and facility records of the manager site. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | site.dashboard.view |
| System response | Read-only pages are shown. |
| State transitions | None |
| Record changes | None |
| Next screen | Facility SLA (/site/facility) |
| Next responsible actor | Property / Site Manager |
| Completion condition | Housekeeping and facility status have been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-110](#v1-ev-110)
- **Source files:** src/pages/SitePages.tsx

</details>

<a id="v1-wf-109"></a>
### V1-WF-109 Handle inbox notifications

Stage category: Communications · Workflow type: Primary

Open Inbox  
-> Click Open source to go to the related record  
-> Return to Inbox and click Mark read or Mark unread  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; Inbox |
| Route | `/inbox` |
| Buttons | Open source; Mark read; Mark unread |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Notifications addressed to the current user or employee. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | inbox.view |
| System response | The related record opens or the read state changes. |
| State transitions | UNREAD &lt;-&gt; READ |
| Record changes | The notification read state is updated. |
| Next screen | Related record or Inbox (/inbox) |
| Next responsible actor | Employee |
| Completion condition | The notification has been handled. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-143](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-143) No records in the current view: A list, queue, or search has no matching records. -> An empty message such as "No records match this view." -> Prevented: Nothing is listed. -> Resolved by: Any demonstration actor -> Recovery: Clear the search or filters -&gt; Create a record when the create action is offered -> Resumes at: [V1-WF-043](#v1-wf-043)
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access: The actor opens a route whose permission they do not hold. -> 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard. -> Prevented: The page is not rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again -> Resumes at: [V1-WF-040](#v1-wf-040)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-112](#v1-ev-112), [V1-EV-124](#v1-ev-124), [V1-EV-119](#v1-ev-119)
- **Source files:** src/pages/CommunicationsPages.tsx; src/store/communications.ts; src/store/api.ts

</details>

<a id="v1-wf-110"></a>
### V1-WF-110 Publish an announcement

Stage category: Communications · Workflow type: Primary

Open Announcements  
-> Enter Title and Message  
-> Choose Audience and, when needed, the Site, Department, or Role  
-> Click Save draft  
-> The system shows "&lt;reference&gt; saved as draft"  
-> Click Publish on the draft  
-> The system shows "&lt;reference&gt; published"  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Announcements |
| Route | `/communications/announcements` |
| Buttons | Save draft; Publish |
| Form fields | Title (required); Message (required); Audience (required; Everyone / One site / One department / One role; default Everyone); Site, Department, or Role (shown and required for that audience) |
| Required and conditional inputs | Required: Title, Message, Audience. Conditional: Site, Department, or Role (shown and required for that audience). |
| Selection criteria | Audience targets come from company sites, departments, and roles. Everyone notifies ACTIVE employees. |
| Validation rules | Title, Message, and the matching audience target are required. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | communications.announcement.manage |
| System response | "&lt;reference&gt; saved as draft" and "&lt;reference&gt; published" appear. |
| State transitions | New announcement -&gt; DRAFT -&gt; PUBLISHED |
| Record changes | One announcements record is added and notifications are created for the audience. |
| Next screen | Announcements (/communications/announcements) |
| Next responsible actor | Recipients in the audience |
| Completion condition | The announcement is PUBLISHED. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-063](#v1-ev-063), [V1-EV-112](#v1-ev-112), [V1-EV-124](#v1-ev-124)
- **Source files:** src/pages/CommunicationsPages.tsx; src/store/communications.ts

</details>

<a id="v1-wf-111"></a>
### V1-WF-111 Read announcements

Stage category: Communications · Workflow type: Primary

Open Announcements  
-> Read the published announcements for the actor audience  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; Announcements |
| Route | `/communications/announcements` |
| Buttons | None |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | PUBLISHED announcements matching the actor site, department, or roles. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | inbox.view |
| System response | Matching announcements are shown. |
| State transitions | None |
| Record changes | None |
| Next screen | Announcements (/communications/announcements) |
| Next responsible actor | Employee |
| Completion condition | Announcements have been read. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-143](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-143) No records in the current view: A list, queue, or search has no matching records. -> An empty message such as "No records match this view." -> Prevented: Nothing is listed. -> Resolved by: Any demonstration actor -> Recovery: Clear the search or filters -&gt; Create a record when the create action is offered -> Resumes at: [V1-WF-043](#v1-wf-043)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-112](#v1-ev-112), [V1-EV-124](#v1-ev-124)
- **Source files:** src/pages/CommunicationsPages.tsx; src/store/communications.ts

</details>

<a id="v1-wf-112"></a>
### V1-WF-112 Maintain notification templates

Stage category: Communications · Workflow type: Primary

Open Templates  
-> Click Edit on a seeded template or start a new one  
-> Enter Template name, Channel, Subject, and Body  
-> Click Preview with sample values  
-> Click Save template  
-> The system shows "&lt;reference&gt; saved"  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Templates |
| Route | `/communications/templates` |
| Buttons | Edit; Preview with sample values; Save template |
| Form fields | Template name (required); Channel (In-app / Email / Push; default In-app); Subject (optional); Body (required) |
| Required and conditional inputs | Required: Template name, Body. No conditional inputs. |
| Selection criteria | Placeholders: {{employee_name}}, {{room_no}}, {{sla_due}}, {{task_ref}}, {{work_order_ref}}, {{result}}. |
| Validation rules | Template name and Body are required. Unknown placeholders are refused. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | communications.template.manage |
| System response | "&lt;reference&gt; saved" appears. |
| State transitions | New template -&gt; ACTIVE |
| Record changes | A notificationTemplates record is added or updated. |
| Next screen | Notification templates (/communications/templates) |
| Next responsible actor | Company Admin |
| Completion condition | The template is stored. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-112](#v1-ev-112), [V1-EV-124](#v1-ev-124)
- **Source files:** src/pages/CommunicationsPages.tsx; src/store/communications.ts
- **Functional boundaries:** [V1-FB-043](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-043)

</details>

<details><summary>V1-FB-043 — New notification templates (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Communications
- **V1 behavior:** Only the three seeded templates (TPL-01, TPL-02, TPL-03) are referenced by operational events. Newly created templates are stored but not used.
- **Effect on the V1 journey:** Editing a seeded template changes the matching notification text.
- **Evidence:** [V1-EV-124](#v1-ev-124), [V1-EV-119](#v1-ev-119), [V1-EV-122](#v1-ev-122)

</details>

<a id="v1-wf-113"></a>
### V1-WF-113 Set notification preferences

Stage category: Communications · Workflow type: Primary

Open Preferences  
-> Check or clear In-app, Email, and Push  
-> Click Save preferences  
-> The system shows "Preferences saved"  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Sidebar &gt; Preferences |
| Route | `/communications/preferences` |
| Buttons | Save preferences |
| Form fields | In-app (checkbox; default on); Email (checkbox); Push (checkbox) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Preferences of the current user. |
| Validation rules | At least one channel must stay on. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | inbox.view |
| System response | "Preferences saved" appears. |
| State transitions | None |
| Record changes | The notificationPreferences record for the user is created or updated. |
| Next screen | Notification preferences (/communications/preferences) |
| Next responsible actor | Employee |
| Completion condition | The chosen channels are stored. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-112](#v1-ev-112), [V1-EV-124](#v1-ev-124)
- **Source files:** src/pages/CommunicationsPages.tsx; src/store/communications.ts
- **Functional boundaries:** [V1-FB-029](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-029)

</details>

<details><summary>V1-FB-029 — Email and push delivery (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Communications
- **V1 behavior:** Email and push preferences create DELIVERED delivery log rows. Nothing is sent outside the browser.
- **Effect on the V1 journey:** Only in-app inbox notifications are visible to recipients.
- **Evidence:** [V1-EV-124](#v1-ev-124)

</details>

<a id="v1-wf-114"></a>
### V1-WF-114 Review delivery logs

Stage category: Communications · Workflow type: Primary

Open Delivery logs  
-> Search by recipient, notification, or template  
-> Filter by channel  
-> Review each delivery  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Delivery logs |
| Route | `/communications/delivery` |
| Buttons | None |
| Form fields | Search (optional); channel filter (All channels / In-app / Email / Push) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Delivery logs of the company. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | communications.delivery.view |
| System response | The delivery log is shown. |
| State transitions | None |
| Record changes | None |
| Next screen | Delivery logs (/communications/delivery) |
| Next responsible actor | Company Admin |
| Completion condition | Deliveries have been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-112](#v1-ev-112)
- **Source files:** src/pages/CommunicationsPages.tsx
- **Functional boundaries:** [V1-FB-029](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-029)

</details>

<details><summary>V1-FB-029 — Email and push delivery (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Communications
- **V1 behavior:** Email and push preferences create DELIVERED delivery log rows. Nothing is sent outside the browser.
- **Effect on the V1 journey:** Only in-app inbox notifications are visible to recipients.
- **Evidence:** [V1-EV-124](#v1-ev-124)

</details>

<a id="v1-wf-115"></a>
### V1-WF-115 Configure and enable an integration

Stage category: Integrations · Workflow type: Primary

Open Connected apps  
-> Click Configure integration  
-> Choose a connector card  
-> Complete Integration name, Base URL, Credentials, and Scopes  
-> Click Save and continue  
-> The system shows "&lt;reference&gt; saved. Credentials are stored masked." and the wizard returns to Choose connector  
-> Return to Connected apps and click Open on the saved integration  
-> Click Test connection  
-> Click Enable and confirm with OK  
-> The integration becomes HEALTHY  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Connected apps &gt; Configure integration |
| Route | `/connect/apps -> /connect/apps/new -> /m/integrations/:id` |
| Buttons | Configure integration; Back; Save and continue; Open; Test connection; Enable; OK; Open wizard; Disable |
| Form fields | Integration name (required); System type (required); Connection method (required; PLUGIN / REST_API / WEBHOOK / SFTP / OAUTH); Base URL (required unless PLUGIN); Authentication (required); Credentials (required for a new integration); Scopes (required; multiSelect) |
| Required and conditional inputs | Required: Integration name, System type, Connection method, Authentication, Scopes. Conditional: Base URL (required unless PLUGIN); Credentials (required for a new integration). |
| Selection criteria | Connectors: PMS, HRMS, PAYROLL, ERP, BIOMETRIC, BMS_IOT, CUSTOM. Scopes: tasks.read, tasks.write, attendance.write, workforce.read, rooms.read, reservations.read, approvals.read, webhooks.manage. |
| Validation rules | Base URL must be HTTPS except for SFTP, and local or private hosts are refused. Enable requires a successful connection test. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | connect.integration.configure |
| System response | The integration is stored. The wizard resets after saving, so testing and enabling are completed on the detail page. |
| State transitions | New integration -&gt; DRAFT -&gt; WARNING after a successful test -&gt; HEALTHY after Enable |
| Record changes | One integrations record is added with masked credentials and later updated with the test result. |
| Next screen | Integration detail (/m/integrations/:id) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The integration is HEALTHY. |

- Alternative paths
  - The wizard defines later steps Test connection, Mappings, Test sync, and Activate, which are not reached after the reset.
  - Disable turns the integration off.
- Exceptions and recovery
  - [V1-WF-150](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-150) Integration wizard resets after saving: Save and continue stores the integration. -> The wizard returns to Choose connector. -> Prevented: The later wizard steps are not reached. -> Resolved by: Integration Admin / Developer -> Recovery: Open Connected apps -&gt; Click Open on the saved integration -&gt; Click Test connection -&gt; Click Enable and confirm with OK -> Resumes at: [V1-WF-115](#v1-wf-115)
  - [V1-WF-151](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-151) Connection test fails: The integration has no credentials or uses the seeded payroll credentials. -> "Connection failed. Check the base URL and credentials." or "Payroll bridge rejected the saved credentials." and the integration status ERROR. -> Prevented: Enable is refused with "Test the connection successfully before enabling the integration." -> Resolved by: Integration Admin / Developer -> Recovery: Click Open wizard -&gt; Enter new Credentials and click Save and continue -&gt; Return to the integration detail -&gt; Click Test connection -> Resumes at: [V1-WF-115](#v1-wf-115)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-057](#v1-ev-057), [V1-EV-113](#v1-ev-113), [V1-EV-125](#v1-ev-125), [V1-EV-086](#v1-ev-086)
- **Source files:** src/pages/ConnectPages.tsx; src/store/connect.ts; src/context/AppContext.tsx
- **Functional boundaries:** [V1-FB-027](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-027), [V1-FB-028](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-028)

</details>

<details><summary>V1-FB-027 — Page state resets after each save (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Interface behavior
- **V1 behavior:** Each data write refreshes the workspace cache and briefly replaces the page with a loading skeleton, which clears local page state. The integration wizard returns to its first step, and the one-time API client and webhook secret dialogs do not appear.
- **Effect on the V1 journey:** Records are saved, but follow-on steps held in page state are lost.
- **Evidence:** [V1-EV-057](#v1-ev-057), [V1-EV-074](#v1-ev-074), [V1-EV-078](#v1-ev-078), [V1-EV-086](#v1-ev-086), [V1-EV-085](#v1-ev-085), [V1-EV-113](#v1-ev-113)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](#v1-ev-125)

</details>

<a id="v1-wf-116"></a>
### V1-WF-116 Create an API client

Stage category: Integrations · Workflow type: Primary

Open API clients  
-> Enter Client name  
-> Choose Least-privilege scopes  
-> Click Create client  
-> The client is listed as ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; API clients |
| Route | `/connect/clients` |
| Buttons | Create client; Revoke; Revoke client |
| Form fields | Client name (required); Least-privilege scopes (required; multiSelect) |
| Required and conditional inputs | Required: Client name, Least-privilege scopes. No conditional inputs. |
| Selection criteria | The fixed API scopes. |
| Validation rules | Client name and at least one scope are required. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | connect.integration.configure |
| System response | The client appears in the list. The one-time secret dialog is not shown. |
| State transitions | New client -&gt; ACTIVE; ACTIVE -&gt; REVOKED |
| Record changes | One apiClients record is added without the plaintext secret. |
| Next screen | API clients (/connect/clients) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The client is ACTIVE. |

- Alternative paths
  - Revoke asks "Revoke this API client?" and Revoke client sets REVOKED.
- Exceptions and recovery
  - [V1-WF-152](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-152) One-time secret is not displayed: An API client or webhook is created. -> The record is saved but no secret dialog appears. -> Prevented: The secret cannot be copied. -> Resolved by: Integration Admin / Developer -> Recovery: Continue with the saved record; V1 does not use the secret elsewhere -> Resumes at: [V1-WF-116](#v1-wf-116)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-074](#v1-ev-074), [V1-EV-016](#v1-ev-016), [V1-EV-113](#v1-ev-113), [V1-EV-125](#v1-ev-125)
- **Source files:** src/pages/ConnectPages.tsx; src/store/connect.ts
- **Functional boundaries:** [V1-FB-027](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-027), [V1-FB-028](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-028)

</details>

<details><summary>V1-FB-027 — Page state resets after each save (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Interface behavior
- **V1 behavior:** Each data write refreshes the workspace cache and briefly replaces the page with a loading skeleton, which clears local page state. The integration wizard returns to its first step, and the one-time API client and webhook secret dialogs do not appear.
- **Effect on the V1 journey:** Records are saved, but follow-on steps held in page state are lost.
- **Evidence:** [V1-EV-057](#v1-ev-057), [V1-EV-074](#v1-ev-074), [V1-EV-078](#v1-ev-078), [V1-EV-086](#v1-ev-086), [V1-EV-085](#v1-ev-085), [V1-EV-113](#v1-ev-113)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](#v1-ev-125)

</details>

<a id="v1-wf-117"></a>
### V1-WF-117 Register a webhook

Stage category: Integrations · Workflow type: Primary

Open Webhooks  
-> Click Add webhook  
-> Enter Webhook URL and choose Subscribed events  
-> Click Create webhook  
-> The webhook is saved as ACTIVE  
-> Return to Webhooks to see it listed  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Webhooks &gt; Add webhook |
| Route | `/connect/webhooks -> /connect/webhooks/new` |
| Buttons | Add webhook; Create webhook; Cancel; Edit; Save webhook; Rotate signing secret |
| Form fields | Webhook URL (required; url); Subscribed events (required; task.completed / work_order.created / work_order.closed / attendance.corrected / meeting.scheduled; multiSelect); Active (optional; switch; default on); Retry policy (optional; Exponential / Linear / None; default Exponential) |
| Required and conditional inputs | Required: Webhook URL, Subscribed events. No conditional inputs. |
| Selection criteria | Fixed event types. |
| Validation rules | Required: Webhook URL, Subscribed events. A missing value shows "&lt;field&gt; is required." Webhook URL must be HTTPS and cannot use a local or private host. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | connect.webhook.manage |
| System response | The webhook is stored. The signing secret dialog is not shown and the form stays on the create page. |
| State transitions | New webhook -&gt; ACTIVE or INACTIVE |
| Record changes | One webhooks record is added. |
| Next screen | Webhooks (/connect/webhooks) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The webhook is ACTIVE. |

- Alternative paths
  - Open a webhook to Edit it or Rotate signing secret.
- Exceptions and recovery
  - [V1-WF-152](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-152) One-time secret is not displayed: An API client or webhook is created. -> The record is saved but no secret dialog appears. -> Prevented: The secret cannot be copied. -> Resolved by: Integration Admin / Developer -> Recovery: Continue with the saved record; V1 does not use the secret elsewhere -> Resumes at: [V1-WF-116](#v1-wf-116)
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-078](#v1-ev-078), [V1-EV-113](#v1-ev-113), [V1-EV-125](#v1-ev-125)
- **Source files:** src/pages/ConnectPages.tsx; src/store/connect.ts
- **Functional boundaries:** [V1-FB-027](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-027), [V1-FB-028](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-028)

</details>

<details><summary>V1-FB-027 — Page state resets after each save (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Interface behavior
- **V1 behavior:** Each data write refreshes the workspace cache and briefly replaces the page with a loading skeleton, which clears local page state. The integration wizard returns to its first step, and the one-time API client and webhook secret dialogs do not appear.
- **Effect on the V1 journey:** Records are saved, but follow-on steps held in page state are lost.
- **Evidence:** [V1-EV-057](#v1-ev-057), [V1-EV-074](#v1-ev-074), [V1-EV-078](#v1-ev-078), [V1-EV-086](#v1-ev-086), [V1-EV-085](#v1-ev-085), [V1-EV-113](#v1-ev-113)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](#v1-ev-125)

</details>

<a id="v1-wf-118"></a>
### V1-WF-118 Add a field mapping

Stage category: Integrations · Workflow type: Primary

Open Mappings  
-> Choose an integration  
-> Enter Source field and Target field  
-> Choose a transform  
-> Click Add mapping  
-> The mapping appears in the table  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Mappings |
| Route | `/connect/mappings` |
| Buttons | Add mapping |
| Form fields | Integration (required); Source field (required); Target field (required); Transform (DIRECT / UPPERCASE / LOWERCASE / TRIM) |
| Required and conditional inputs | Required: Integration, Source field, Target field. No conditional inputs. |
| Selection criteria | Existing integrations. |
| Validation rules | Integration, source field, and target field are required. |
| Preconditions | An integration exists. |
| Permission requirements | connect.integration.configure |
| System response | The mapping is listed. |
| State transitions | New mapping -&gt; ACTIVE |
| Record changes | One fieldMappings record is added. |
| Next screen | Mappings (/connect/mappings) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The mapping is stored. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-113](#v1-ev-113), [V1-EV-125](#v1-ev-125)
- **Source files:** src/pages/ConnectPages.tsx; src/store/connect.ts
- **Functional boundaries:** [V1-FB-028](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-028), [V1-FB-027](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-027)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](#v1-ev-125)

</details>

<details><summary>V1-FB-027 — Page state resets after each save (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Interface behavior
- **V1 behavior:** Each data write refreshes the workspace cache and briefly replaces the page with a loading skeleton, which clears local page state. The integration wizard returns to its first step, and the one-time API client and webhook secret dialogs do not appear.
- **Effect on the V1 journey:** Records are saved, but follow-on steps held in page state are lost.
- **Evidence:** [V1-EV-057](#v1-ev-057), [V1-EV-074](#v1-ev-074), [V1-EV-078](#v1-ev-078), [V1-EV-086](#v1-ev-086), [V1-EV-085](#v1-ev-085), [V1-EV-113](#v1-ev-113)

</details>

<a id="v1-wf-119"></a>
### V1-WF-119 Add a sync rule

Stage category: Integrations · Workflow type: Primary

Open Sync rules  
-> Enter Rule name  
-> Choose the integration, direction, and schedule  
-> Click Save rule  
-> The rule appears in the table  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Sync rules |
| Route | `/connect/rules` |
| Buttons | Save rule; Disable; Enable |
| Form fields | Rule name (required); Integration (required); Direction (Inbound / Outbound); Schedule (Every 5 minutes / Every 15 minutes / Hourly / Daily at 02:00) |
| Required and conditional inputs | Required: Rule name, Integration. No conditional inputs. |
| Selection criteria | Existing integrations. |
| Validation rules | Integration and rule name are required. |
| Preconditions | An integration exists. |
| Permission requirements | connect.integration.configure |
| System response | The rule is listed. |
| State transitions | New rule -&gt; ACTIVE; ACTIVE &lt;-&gt; INACTIVE |
| Record changes | One syncRules record is added. |
| Next screen | Sync rules (/connect/rules) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The rule is stored. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-137](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-137) Missing or invalid form input: A form is submitted with a missing required field or an invalid value. -> "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields." -> Prevented: The record is not saved. -> Resolved by: Any demonstration actor -> Recovery: Correct the highlighted fields -&gt; Submit the form again -> Resumes at: The same form

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-113](#v1-ev-113), [V1-EV-125](#v1-ev-125)
- **Source files:** src/pages/ConnectPages.tsx; src/store/connect.ts
- **Functional boundaries:** [V1-FB-028](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-028)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](#v1-ev-125)

</details>

<a id="v1-wf-120"></a>
### V1-WF-120 Retry an integration event

Stage category: Integrations · Workflow type: Primary

Open Event logs in the sidebar  
-> Click Open on the record  
-> Click Retry Event  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes DELIVERED  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Event logs &gt; Open &gt; Retry Event |
| Route | `/connect/events -> /m/integrationEvents/:id` |
| Buttons | Open; Retry Event; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A record in FAILED or DEAD_LETTER within the actor scope. |
| Validation rules | Allowed only from FAILED or DEAD_LETTER. The record version must be current. |
| Preconditions | A record exists in FAILED or DEAD_LETTER. |
| Permission requirements | connect.event.view |
| System response | The event status and attempt count are updated. |
| State transitions | FAILED or DEAD_LETTER -&gt; DELIVERED, or RETRYING when the connector is unhealthy |
| Record changes | The integrationEvents record status, version, and workflow history are updated, and an audit event integrationEvents.retry is written. |
| Next screen | Record detail (/m/integrationEvents/:id) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The event is DELIVERED. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-113](#v1-ev-113)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts; src/pages/ConnectPages.tsx
- **Functional boundaries:** [V1-FB-028](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-028)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](#v1-ev-125)

</details>

<a id="v1-wf-121"></a>
### V1-WF-121 Review API usage

Stage category: Integrations · Workflow type: Primary

Open API usage  
-> Review Calls today per API client and the number of integration events today  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; API usage |
| Route | `/connect/usage` |
| Buttons | None |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | API clients of the company. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | connect.integration.view |
| System response | The usage table is shown. |
| State transitions | None |
| Record changes | None |
| Next screen | API usage (/connect/usage) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | Usage has been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-113](#v1-ev-113)
- **Source files:** src/pages/ConnectPages.tsx
- **Functional boundaries:** [V1-FB-028](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-028)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](#v1-ev-125)

</details>

<a id="v1-wf-122"></a>
### V1-WF-122 Review and export the audit trail

Stage category: Security and audit · Workflow type: Primary

Open Audit trail  
-> Search or open Advanced filters  
-> Filter by Actor, Action, Module, Target, Request ID, Site, or date range  
-> Click Export Audit (CSV)  
-> The system shows "Audit export downloaded"  

| Item | Detail |
| --- | --- |
| Actor | Security / Audit Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Audit trail |
| Route | `/security/audit` |
| Buttons | Refresh; Advanced filters; Export Audit (CSV); Open |
| Form fields | Actor, Action, Module, Target, Request ID, Site, and date range (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Audit events in scope. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | audit.view; audit.export |
| System response | workzenx-audit.csv downloads. |
| State transitions | None |
| Record changes | None |
| Next screen | Audit trail (/security/audit) |
| Next responsible actor | Security / Audit Admin |
| Completion condition | The audit CSV is downloaded. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-116](#v1-ev-116), [V1-EV-126](#v1-ev-126)
- **Source files:** src/pages/SecurityPages.tsx; src/store/security.ts

</details>

<a id="v1-wf-123"></a>
### V1-WF-123 Revoke a session

Stage category: Security and audit · Workflow type: Primary

Open Sessions in the sidebar  
-> Click Open on the record  
-> Click Revoke Session  
-> Confirm "Revoke Session?" with Revoke Session  
-> Enter a Comment  
-> Click OK  
-> Confirm the irreversible action with Revoke Session  
-> The record status becomes REVOKED  

| Item | Detail |
| --- | --- |
| Actor | Security / Audit Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Sessions &gt; Open &gt; Revoke Session |
| Route | `/m/sessions -> /m/sessions/:id` |
| Buttons | Open; Revoke Session; OK; Cancel |
| Form fields | Comment (required) |
| Required and conditional inputs | Required: Comment. No conditional inputs. |
| Selection criteria | A record in ACTIVE within the actor scope. |
| Validation rules | A comment is required. Allowed only from ACTIVE. The record version must be current. |
| Preconditions | A record exists in ACTIVE. |
| Permission requirements | security.view |
| System response | The action dialog closes and the detail page shows REVOKED. |
| State transitions | ACTIVE -&gt; REVOKED |
| Record changes | The sessions record status, version, and workflow history are updated, and an audit event sessions.revoke is written. |
| Next screen | Record detail (/m/sessions/:id) |
| Next responsible actor | Security / Audit Admin |
| Completion condition | The session shows REVOKED. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page
  - [V1-WF-140](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-140) Required comment is missing: A workflow action that requires a comment is confirmed without one. -> "A comment is required for this action." or "A comment is required for this decision." -> Prevented: The status does not change. -> Resolved by: Any demonstration actor -> Recovery: Enter a Comment -&gt; Confirm the action again -> Resumes at: The same action

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-064](#v1-ev-064), [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-031](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-031), [V1-FB-020](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-020)

</details>

<details><summary>V1-FB-031 — Security events, conflicts, and denied actions (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Security administration
- **V1 behavior:** Security events and sync conflicts are seeded read-only records. Denied actions are appended when a service-level permission check fails. Revoke Session and Wipe Device change record status only.
- **Effect on the V1 journey:** No resolution action exists for security events or conflicts.
- **Evidence:** [V1-EV-064](#v1-ev-064), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-126](#v1-ev-126)

</details>

<details><summary>V1-FB-020 — User and tenant status enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** RC-03, RC-10
- **V1 behavior:** Suspending a user or tenant changes the record status. The matching persona still opens and operates.
- **Effect on the V1 journey:** Lifecycle status is recorded but does not restrict persona access.
- **Evidence:** [V1-EV-066](#v1-ev-066), [V1-EV-083](#v1-ev-083), [V1-EV-082](#v1-ev-082)

</details>

<a id="v1-wf-124"></a>
### V1-WF-124 Wipe a device

Stage category: Security and audit · Workflow type: Primary

Open Devices in the sidebar  
-> Click Open on the record  
-> Click Wipe Device  
-> Confirm "Wipe Device?" with Wipe Device  
-> Enter a Comment  
-> Click OK  
-> Confirm the irreversible action with Wipe Device  
-> The record status becomes WIPED  

| Item | Detail |
| --- | --- |
| Actor | Security / Audit Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Devices &gt; Open &gt; Wipe Device |
| Route | `/m/devices -> /m/devices/:id` |
| Buttons | Open; Wipe Device; OK; Cancel |
| Form fields | Comment (required) |
| Required and conditional inputs | Required: Comment. No conditional inputs. |
| Selection criteria | A record in ACTIVE or WARNING within the actor scope. |
| Validation rules | A comment is required. Allowed only from ACTIVE or WARNING. The record version must be current. |
| Preconditions | A record exists in ACTIVE or WARNING. |
| Permission requirements | security.view |
| System response | The action dialog closes and the detail page shows WIPED. |
| State transitions | ACTIVE or WARNING -&gt; WIPED |
| Record changes | The devices record status, version, and workflow history are updated, and an audit event devices.wipe is written. |
| Next screen | Record detail (/m/devices/:id) |
| Next responsible actor | Security / Audit Admin |
| Completion condition | The device shows WIPED. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-142](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-142) Record changed before saving: The record version changed after it was opened, or the action is no longer valid for its status. -> The dialog "Record changed—refresh before retry" with Refresh. -> Prevented: The write is refused. -> Resolved by: Any demonstration actor -> Recovery: Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid -> Resumes at: The reloaded page
  - [V1-WF-140](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-140) Required comment is missing: A workflow action that requires a comment is confirmed without one. -> "A comment is required for this action." or "A comment is required for this decision." -> Prevented: The status does not change. -> Resolved by: Any demonstration actor -> Recovery: Enter a Comment -&gt; Confirm the action again -> Resumes at: The same action

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-102](#v1-ev-102), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-031](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-031)

</details>

<details><summary>V1-FB-031 — Security events, conflicts, and denied actions (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Security administration
- **V1 behavior:** Security events and sync conflicts are seeded read-only records. Denied actions are appended when a service-level permission check fails. Revoke Session and Wipe Device change record status only.
- **Effect on the V1 journey:** No resolution action exists for security events or conflicts.
- **Evidence:** [V1-EV-064](#v1-ev-064), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-126](#v1-ev-126)

</details>

<a id="v1-wf-125"></a>
### V1-WF-125 Review security events, conflicts, and denied actions

Stage category: Security and audit · Workflow type: Primary

Open Security events and inspect an event  
-> Open Mobile sync conflicts and inspect a conflict  
-> Open Denied actions and review refused operations  

| Item | Detail |
| --- | --- |
| Actor | Security / Audit Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Security events; Mobile sync conflicts; Denied actions |
| Route | `/m/securityEvents; /m/syncConflicts; /m/deniedActions` |
| Buttons | Open; Print |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Security records in scope. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | security.view |
| System response | Read-only records are shown. |
| State transitions | None |
| Record changes | None |
| Next screen | Denied actions (/m/deniedActions) |
| Next responsible actor | Security / Audit Admin |
| Completion condition | Security records have been reviewed. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-097](#v1-ev-097), [V1-EV-119](#v1-ev-119)
- **Source files:** src/metadata/lists.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-031](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-031)

</details>

<details><summary>V1-FB-031 — Security events, conflicts, and denied actions (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Security administration
- **V1 behavior:** Security events and sync conflicts are seeded read-only records. Denied actions are appended when a service-level permission check fails. Revoke Session and Wipe Device change record status only.
- **Effect on the V1 journey:** No resolution action exists for security events or conflicts.
- **Evidence:** [V1-EV-064](#v1-ev-064), [V1-EV-099](#v1-ev-099), [V1-EV-119](#v1-ev-119), [V1-EV-126](#v1-ev-126)

</details>

<a id="v1-wf-126"></a>
### V1-WF-126 Run and export reports

Stage category: Reporting · Workflow type: Primary

Open Reports  
-> Choose a date range (defaults to the last 7 days)  
-> Optionally choose a site or department  
-> Review Workforce and attendance, Housekeeping, Facility and assets, and Tasks and meetings  
-> Click Export CSV or Print / Save PDF  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | Any actor dashboard (/) |
| Navigation path | Sidebar &gt; Reports |
| Route | `/reports` |
| Buttons | Export CSV; Print / Save PDF |
| Form fields | Date range; site (default All sites in scope); department (default All departments in scope) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Records in the actor scope. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | Open to every actor. |
| System response | "Report CSV downloaded" appears or the print dialog opens. |
| State transitions | None |
| Record changes | None |
| Next screen | Reports (/reports) |
| Next responsible actor | Any demonstration actor |
| Completion condition | The report is reviewed or exported. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-143](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-143) No records in the current view: A list, queue, or search has no matching records. -> An empty message such as "No records match this view." -> Prevented: Nothing is listed. -> Resolved by: Any demonstration actor -> Recovery: Clear the search or filters -&gt; Create a record when the create action is offered -> Resumes at: [V1-WF-043](#v1-wf-043)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Route rendered at runtime; behavior source-inferred
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-114](#v1-ev-114), [V1-EV-115](#v1-ev-115)
- **Source files:** src/pages/ReportsSuitePage.tsx; src/reports/model.ts

</details>

<a id="v1-wf-127"></a>
### V1-WF-127 Search across records

Stage category: Shared · Workflow type: Primary

Click Search records or press Ctrl+K  
-> Type a reference, title, or status  
-> Choose a result  
-> The matching record opens  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | Any page |
| Navigation path | Header &gt; Search records, or Ctrl+K |
| Route | `Current route -> matching record` |
| Buttons | Search records |
| Form fields | Search query |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | Up to 20 matches among employees, sites, locations, tasks, rooms, assets, service requests, work orders, meetings, and audit events in scope. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | The destination route permission. |
| System response | The selected record opens. |
| State transitions | None |
| Record changes | None |
| Next screen | Matching record |
| Next responsible actor | Any demonstration actor |
| Completion condition | The selected record is open. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - [V1-WF-133](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-133) Page is outside the actor access: The actor opens a route whose permission they do not hold. -> 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard. -> Prevented: The page is not rendered. -> Resolved by: Any demonstration actor -> Recovery: Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again -> Resumes at: [V1-WF-040](#v1-wf-040)
  - [V1-WF-143](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-143) No records in the current view: A list, queue, or search has no matching records. -> An empty message such as "No records match this view." -> Prevented: Nothing is listed. -> Resolved by: Any demonstration actor -> Recovery: Clear the search or filters -&gt; Create a record when the create action is offered -> Resumes at: [V1-WF-043](#v1-wf-043)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-079](#v1-ev-079), [V1-EV-090](#v1-ev-090), [V1-EV-128](#v1-ev-128)
- **Source files:** src/components/GlobalSearch.tsx; src/services/api/index.ts
- **Functional boundaries:** [V1-FB-041](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-041)

</details>

<details><summary>V1-FB-041 — Global search destinations (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Navigation
- **V1 behavior:** Global search returns records the actor can read at service level. The destination route can require a stricter permission: site and location results open /m/sites/:id, which only Company Admin can open, and an Employee asset result opens /m/assets/:id.
- **Effect on the V1 journey:** Some results lead to 403 Forbidden.
- **Evidence:** [V1-EV-128](#v1-ev-128), [V1-EV-082](#v1-ev-082), [V1-EV-119](#v1-ev-119)

</details>

<a id="v1-wf-128"></a>
### V1-WF-128 Use Mobile View

Stage category: Shared · Workflow type: Alternative

Turn on Mobile View in the header  
-> Use the bottom tabs My Day, Work, Quick Action, Inbox, and Me  
-> Open Quick Action and choose an action  
-> Open Me to review the profile summary  
-> Turn off Mobile View to return to the desktop layout  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | My Day (/) |
| Navigation path | Header &gt; Mobile View |
| Route | `Current route in the phone layout` |
| Buttons | Mobile View; My Day; Work; Quick Action; Inbox; Me; Actions |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Employee quick actions: Clock in / out, Request attendance correction, New service request. Housekeeping Staff: Open today’s rooms, Log lost and found, Shift handover. Facility Technician: Scan asset, My work orders, Open assigned assets. |
| Validation rules | Other actors see a notice that Mobile View is for the three field actors. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | One of the three field personas. |
| System response | The workspace renders in a phone layout. |
| State transitions | Desktop -&gt; Mobile View |
| Record changes | workzenx.ui.mobile stores the setting. |
| Next screen | Phone layout of the current route |
| Next responsible actor | Employee |
| Completion condition | The field actor works in the phone layout. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-059](#v1-ev-059), [V1-EV-085](#v1-ev-085), [V1-EV-093](#v1-ev-093), [V1-EV-117](#v1-ev-117)
- **Source files:** src/layout/AppShell.tsx; src/components/MobileActionSheet.tsx; src/pages/MobileMePage.tsx
- **Functional boundaries:** [V1-FB-039](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-039)

</details>

<details><summary>V1-FB-039 — Self-service profile editing (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** Employee self-service
- **V1 behavior:** Profile and Me are read-only views.
- **Effect on the V1 journey:** Employee details are changed by Company Admin or HR.
- **Evidence:** [V1-EV-080](#v1-ev-080), [V1-EV-106](#v1-ev-106), [V1-EV-117](#v1-ev-117)

</details>

<a id="v1-wf-129"></a>
### V1-WF-129 Follow a guided test flow

Stage category: Shared · Workflow type: Alternative

Click Test Flows  
-> Choose one of the five loops  
-> Click Switch to actor on a step  
-> Perform the step  
-> Reopen Test Flows to see whether the step is Auto checked  
-> Optionally click Check or Clear check  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | Any page |
| Navigation path | Header &gt; Test Flows |
| Route | `Current route -> step route` |
| Buttons | Test Flows; Switch to actor; Open screen; Check; Clear check |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Loops: Attendance correction loop, Housekeeping inspection and issue loop, Facility work order loop, Meeting to task loop, Unified approval and audit loop. |
| Validation rules | None |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | Switch to actor changes the actor and opens the step screen. Open screen opens it as the current actor. |
| State transitions | Open -&gt; Auto checked or Checked |
| Record changes | sessionStorage workzenx.demo.flowBaseline and workzenx.demo.flowChecks. |
| Next screen | The step screen |
| Next responsible actor | Any demonstration actor |
| Completion condition | Each step is marked complete. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-091](#v1-ev-091), [V1-EV-094](#v1-ev-094)
- **Source files:** src/components/TestFlowsDrawer.tsx; src/demo/flows.ts

</details>

<a id="v1-wf-130"></a>
### V1-WF-130 Work offline and sync

Stage category: Shared · Workflow type: Alternative

Click Dev / QA  
-> Turn on Offline Mode  
-> Perform a clock, cleaning submission, or work-order action  
-> The system shows "&lt;action&gt; queued. Pending Sync."  
-> Turn off Offline Mode  
-> Queued actions are synced automatically  
-> The system shows "Synced &lt;n&gt; queued action."  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting point | Any field page |
| Navigation path | Footer &gt; Dev / QA &gt; Offline Mode |
| Route | `/clock` |
| Buttons | Dev / QA; Offline Mode; Sync Now |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | Clock, cleaning submission, and work-order actions. |
| Validation rules | A queued action whose record changed stays in the queue as a conflict. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | The permission of the queued action. |
| System response | The pending count rises offline and falls after sync. |
| State transitions | Queued -&gt; applied |
| Record changes | workzenx.offline.queue holds pending actions until applied. |
| Next screen | The same page |
| Next responsible actor | Employee |
| Completion condition | The queue is empty. |

- Alternative paths
  - Sync Now retries actions that remain queued.
- Exceptions and recovery
  - [V1-WF-153](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-153) Queued offline action conflicts: A record changed while an offline action was queued. -> "Synced &lt;n&gt;. 1 conflict and 0 failed actions stayed in the queue." or the matching plural form -> Prevented: The conflicting action is not applied. -> Resolved by: Any demonstration actor -> Recovery: Click Sync Now to retry -&gt; Use Reset Demo Data to clear the queue -> Resumes at: [V1-WF-131](#v1-wf-131)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-010](#v1-ev-010), [V1-EV-012](#v1-ev-012), [V1-EV-067](#v1-ev-067), [V1-EV-009](#v1-ev-009), [V1-EV-127](#v1-ev-127), [V1-EV-089](#v1-ev-089)
- **Source files:** src/store/offline.ts; src/components/QaToolbar.tsx
- **Functional boundaries:** [V1-FB-044](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-044)

</details>

<details><summary>V1-FB-044 — Offline conflicts (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Offline operation
- **V1 behavior:** A queued action that conflicts stays in the offline queue. There is no control to discard a single queued action; Reset Demo Data clears the queue.
- **Effect on the V1 journey:** The pending count remains until the queue is cleared.
- **Evidence:** [V1-EV-011](#v1-ev-011), [V1-EV-127](#v1-ev-127), [V1-EV-089](#v1-ev-089)

</details>

<a id="v1-wf-131"></a>
### V1-WF-131 Reset demonstration data

Stage category: Shared · Workflow type: Recovery

Click Reset Demo Data  
-> Confirm "Reset demo data?" with Reset demo data  
-> The system shows "Demo data restored" and opens the dashboard  

| Item | Detail |
| --- | --- |
| Actor | Any demonstration actor |
| Starting point | Any page |
| Navigation path | Header &gt; Reset Demo Data |
| Route | `Current route -> /` |
| Buttons | Reset Demo Data; Reset demo data; Cancel |
| Form fields | None |
| Required and conditional inputs | None |
| Selection criteria | None |
| Validation rules | Confirmation is required. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | "Demo data restored" appears. |
| State transitions | Modified data -&gt; seed |
| Record changes | workzenx.demo.db.v1 is reseeded; the offline queue and test flow session are cleared; the actor is kept. |
| Next screen | Dashboard (/) |
| Next responsible actor | Any demonstration actor |
| Completion condition | Seeded records are restored. |

- Alternative paths
  - None documented for this stage.
- Exceptions and recovery
  - No stage-specific exception was identified.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-060](#v1-ev-060), [V1-EV-085](#v1-ev-085), [V1-EV-086](#v1-ev-086), [V1-EV-118](#v1-ev-118)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/store/db.ts
- **Functional boundaries:** [V1-FB-002](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-fb-002)

</details>

<details><summary>V1-FB-002 — Clean onboarding scenario (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-01
- **V1 behavior:** V1 always starts from the seeded Harborline Hospitality workspace. Reset Demo Data restores that same seed.
- **Effect on the V1 journey:** A new customer cannot begin from an empty workspace.
- **Evidence:** [V1-EV-060](#v1-ev-060), [V1-EV-118](#v1-ev-118), [V1-EV-095](#v1-ev-095)

</details>

## Worked examples

Each example follows records observed during targeted V1 runtime checks in isolated browser storage.

<a id="v1-wx-001"></a>
### V1-WX-001 A platform operator provisions and activates a tenant

Journey: [V1-WF-018](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-018)

Switch to System Super Admin  
-> Open Tenant / company provisioning and click Provision tenant  
-> Submit the empty form and see four required-field messages  
-> Fill Company name, Contact email, Region, and Plan and click Create  
-> TEN-1005 is saved as PROVISIONING  
-> Click Activate tenant and OK  
-> TEN-1005 becomes ACTIVE; no company or user is added  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-037](#v1-ev-037), [V1-EV-039](#v1-ev-039), [V1-EV-040](#v1-ev-040)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts; src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="v1-wx-002"></a>
### V1-WX-002 A company administrator adds a site, an employee, and a user

Journey: [V1-WF-021](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-021)

Open Sites & location hierarchy and click Create site  
-> A duplicate site code is refused  
-> Site PRB is saved as ACTIVE  
-> Add location creates LOC-19  
-> Add employee HL-900, saved as PENDING, then click Activate  
-> Create user USR-17, saved as INVITED, then click Activate  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-042](#v1-ev-042), [V1-EV-043](#v1-ev-043), [V1-EV-044](#v1-ev-044)
- **Source files:** src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="v1-wx-003"></a>
### V1-WX-003 An employee clocks in and corrects attendance

Journey: [V1-WF-023](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-023)

Switch to Employee  
-> Open Clock in/out and click CLOCK IN  
-> BREAK START and CLOCK OUT become available  
-> From My attendance, click Request correction and Submit correction to create COR-2  
-> Switch to HR / Workforce Admin and open COR-2  
-> Click Approve  
-> COR-2 is APPROVED and attendance is recalculated  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-047](#v1-ev-047), [V1-EV-048](#v1-ev-048)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts; src/pages/WorkforcePages.tsx; src/metadata/forms.ts; src/store/api.ts; src/store/attendance.ts; src/pages/CommunicationsPages.tsx; src/store/communications.ts

</details>

<a id="v1-wx-004"></a>
### V1-WX-004 A team leader assigns and verifies a task

Journey: [V1-WF-025](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-025)

Team Leader creates TSK-2407 with Requires verification on  
-> Employee clicks Start and then Submit for verification  
-> Team Leader clicks Verify / Pass  
-> TSK-2407 is DONE  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-053](#v1-ev-053)
- **Source files:** src/pages/AdminBuilderPages.tsx; src/store/communications.ts; src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts; src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts; src/engines/StandardDetailPage.tsx; src/pages/WorkforcePages.tsx

</details>

<a id="v1-wx-005"></a>
### V1-WX-005 Housekeeping cleans and inspects a room

Journey: [V1-WF-026](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-026)

Housekeeping Supervisor assigns a dirty room to the Housekeeping Staff persona  
-> Housekeeping Staff accepts, starts, and submits HK-804-7  
-> Housekeeping Supervisor chooses Pass and clicks Save inspection  
-> The room is READY  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-054](#v1-ev-054)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts; src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts; src/pages/OperationsPages.tsx; src/store/operations.ts

</details>

<a id="v1-wx-006"></a>
### V1-WX-006 Facility resolves a service request

Journey: [V1-WF-027](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-027)

Facility Supervisor triages SR-1182 with Convert to work order  
-> WO-6279 is assigned to the technician  
-> Facility Technician uses Accept, Arrive, Start, and Submit complete  
-> Facility Supervisor chooses Pass and clicks Save verification  
-> WO-6279 is CLOSED and SR-1182 is RESOLVED  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-055](#v1-ev-055)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts; src/pages/ModulePages.tsx; src/metadata/forms.ts; src/metadata/workflows.ts; src/store/api.ts; src/pages/OperationsPages.tsx; src/store/operations.ts

</details>

<a id="v1-wx-007"></a>
### V1-WX-007 An integration administrator finishes a connection

Journey: [V1-WF-037](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-037)

Choose a connector and click Save and continue  
-> INT-13 is saved and the wizard returns to Choose connector  
-> Open INT-13 from Connected apps  
-> Click Test connection  
-> Click Enable and OK  
-> INT-13 is HEALTHY  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-057](#v1-ev-057)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts; src/pages/ConnectPages.tsx; src/store/connect.ts

</details>

<a id="strengths"></a>
## V1 strengths

Capabilities that V1 implements well and that are worth preserving.

- **Consistent metadata-driven screens.** Lists, forms, detail pages, and workflow actions share one engine, so every record type behaves the same way. Evidence: [V1-EV-100](#v1-ev-100), [V1-EV-101](#v1-ev-101), [V1-EV-102](#v1-ev-102)
- **Fourteen role-specific workspaces.** Each persona has its own menu, dashboard, data scope, and action set. Evidence: [V1-EV-083](#v1-ev-083), [V1-EV-084](#v1-ev-084), [V1-EV-105](#v1-ev-105)
- **Closed-loop operations.** Housekeeping, facility, task, attendance correction, and meeting workflows pass work between actors and update linked records. Evidence: [V1-EV-122](#v1-ev-122), [V1-EV-123](#v1-ev-123), [V1-EV-119](#v1-ev-119)
- **Workflow-only status changes.** Status cannot be edited on a form. Actions require permission, a valid starting state, and comments where configured. Evidence: [V1-EV-119](#v1-ev-119), [V1-EV-099](#v1-ev-099)
- **Concurrency and idempotency handling.** Updates check expectedVersion, and clock, cleaning, and work-order actions use idempotency keys. Evidence: [V1-EV-119](#v1-ev-119), [V1-EV-118](#v1-ev-118), [V1-EV-129](#v1-ev-129)
- **Automatic audit trail.** Creates, updates, and workflow actions write audit events, which can be filtered and exported. Evidence: [V1-EV-119](#v1-ev-119), [V1-EV-126](#v1-ev-126)
- **Offline queue.** Field actions can be queued offline and replayed once. Evidence: [V1-EV-127](#v1-ev-127)
- **Field mobile layout.** Employee, Housekeeping Staff, and Facility Technician have a phone layout with quick actions. Evidence: [V1-EV-085](#v1-ev-085), [V1-EV-093](#v1-ev-093)
- **Scoped reporting and search.** Reports and global search follow the current actor's data scope. Evidence: [V1-EV-114](#v1-ev-114), [V1-EV-115](#v1-ev-115), [V1-EV-090](#v1-ev-090)
- **Guided demonstration and QA tools.** Test Flows, the demo guide, and the Dev / QA toolbar support walkthroughs and state checks. Evidence: [V1-EV-094](#v1-ev-094), [V1-EV-088](#v1-ev-088), [V1-EV-089](#v1-ev-089)

<a id="evidence"></a>
## Sources and evidence

The full register is in [V1_SOURCE_AND_EVIDENCE_REGISTER.csv](V1_SOURCE_AND_EVIDENCE_REGISTER.csv).

| ID | Type | Evidence | Location |
| --- | --- | --- | --- |
| <a id="v1-ev-001"></a>V1-EV-001 | Archive | Original V1 archive identity | workzenx_review_original.zip |
| <a id="v1-ev-002"></a>V1-EV-002 | Package configuration | V1 package configuration and version | package.json; .env; src/store/db.ts |
| <a id="v1-ev-003"></a>V1-EV-003 | Original documentation | V1 README | README.md |
| <a id="v1-ev-004"></a>V1-EV-004 | Original documentation | V1 five-minute demo script | docs/DEMO_SCRIPT.md |
| <a id="v1-ev-005"></a>V1-EV-005 | Original documentation | V1 Laravel API contract | docs/API_CONTRACT.md |
| <a id="v1-ev-006"></a>V1-EV-006 | Original automated test | approves an employee attendance correction and appends the audit log | src/test/workflows.test.ts |
| <a id="v1-ev-007"></a>V1-EV-007 | Original automated test | runs the housekeeping loop through a service request, rework, and ready | src/test/workflows.test.ts |
| <a id="v1-ev-008"></a>V1-EV-008 | Original automated test | converts a service request to a work order and closes it after verification | src/test/workflows.test.ts |
| <a id="v1-ev-009"></a>V1-EV-009 | Original automated test | queues a clock action and replays it once | src/test/offline.test.ts |
| <a id="v1-ev-010"></a>V1-EV-010 | Original automated test | keeps a cleaning submit queued until sync and does not duplicate the service request | src/test/offline.test.ts |
| <a id="v1-ev-011"></a>V1-EV-011 | Original automated test | keeps a queued action when the record version changed before sync | src/test/offline.test.ts |
| <a id="v1-ev-012"></a>V1-EV-012 | Original automated test | queues a work-order hold and replays it once | src/test/offline.test.ts |
| <a id="v1-ev-013"></a>V1-EV-013 | Original automated test | blocks a double-booked room and converts a meeting action item into a task | src/test/workflows.test.ts |
| <a id="v1-ev-014"></a>V1-EV-014 | Original automated test | lets the assigned approver open the leave and work-order sources on the queue | src/test/workflows.test.ts |
| <a id="v1-ev-015"></a>V1-EV-015 | Original automated test | blocks cyclic managers, cyclic locations, and inverted dates | src/test/hardening.test.tsx |
| <a id="v1-ev-016"></a>V1-EV-016 | Original automated test | keeps a new API client secret out of stored records | src/test/hardening.test.tsx |
| <a id="v1-ev-017"></a>V1-EV-017 | Original automated test | shows a 403 page when an employee opens the audit route | src/test/hardening.test.tsx |
| <a id="v1-ev-018"></a>V1-EV-018 | Original automated test | maps operational statuses to the shared badge colors | src/test/status.test.ts |
| <a id="v1-ev-019"></a>V1-EV-019 | Original automated test | renders system_super_admin without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-020"></a>V1-EV-020 | Original automated test | shows the welcome guide on first visit and keeps it dismissed | src/test/polish.test.tsx |
| <a id="v1-ev-021"></a>V1-EV-021 | Original automated test | renders company_admin without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-022"></a>V1-EV-022 | Original automated test | renders site_manager without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-023"></a>V1-EV-023 | Original automated test | renders hr_admin without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-024"></a>V1-EV-024 | Original automated test | opens the pending approvals list from the dashboard card | src/test/polish.test.tsx |
| <a id="v1-ev-025"></a>V1-EV-025 | Original automated test | renders employee without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-026"></a>V1-EV-026 | Original automated test | renders team_leader without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-027"></a>V1-EV-027 | Original automated test | renders housekeeping_staff without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-028"></a>V1-EV-028 | Original automated test | renders housekeeping_supervisor without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-029"></a>V1-EV-029 | Original automated test | renders facility_technician without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-030"></a>V1-EV-030 | Original automated test | renders facility_supervisor without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-031"></a>V1-EV-031 | Original automated test | renders meeting_organizer without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-032"></a>V1-EV-032 | Original automated test | renders approver without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-033"></a>V1-EV-033 | Original automated test | renders integration_admin without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-034"></a>V1-EV-034 | Original automated test | renders security_admin without a runtime error | src/test/actors.test.tsx |
| <a id="v1-ev-035"></a>V1-EV-035 | Targeted runtime check | First visit | Isolated V1 production build |
| <a id="v1-ev-036"></a>V1-EV-036 | Targeted runtime check | Reload after dismissing guide | Isolated V1 production build |
| <a id="v1-ev-037"></a>V1-EV-037 | Targeted runtime check | Switch actor | Isolated V1 production build |
| <a id="v1-ev-038"></a>V1-EV-038 | Targeted runtime check | Returning visit keeps actor | Isolated V1 production build |
| <a id="v1-ev-039"></a>V1-EV-039 | Targeted runtime check | Provision tenant | Isolated V1 production build |
| <a id="v1-ev-040"></a>V1-EV-040 | Targeted runtime check | Activate tenant | Isolated V1 production build |
| <a id="v1-ev-041"></a>V1-EV-041 | Targeted runtime check | Save company | Isolated V1 production build |
| <a id="v1-ev-042"></a>V1-EV-042 | Targeted runtime check | Create site and location | Isolated V1 production build |
| <a id="v1-ev-043"></a>V1-EV-043 | Targeted runtime check | Add and activate employee | Isolated V1 production build |
| <a id="v1-ev-044"></a>V1-EV-044 | Targeted runtime check | Create and activate user | Isolated V1 production build |
| <a id="v1-ev-045"></a>V1-EV-045 | Targeted runtime check | Deactivate module then employee clock | Isolated V1 production build |
| <a id="v1-ev-046"></a>V1-EV-046 | Targeted runtime check | Employee Request leave | Isolated V1 production build |
| <a id="v1-ev-047"></a>V1-EV-047 | Targeted runtime check | Clock cycle | Isolated V1 production build |
| <a id="v1-ev-048"></a>V1-EV-048 | Targeted runtime check | Correction submit and HR approve | Isolated V1 production build |
| <a id="v1-ev-049"></a>V1-EV-049 | Targeted runtime check | Site manager correction Review | Isolated V1 production build |
| <a id="v1-ev-050"></a>V1-EV-050 | Targeted runtime check | Site manager approval detail | Isolated V1 production build |
| <a id="v1-ev-051"></a>V1-EV-051 | Targeted runtime check | Approver leave source preview | Isolated V1 production build |
| <a id="v1-ev-052"></a>V1-EV-052 | Targeted runtime check | Company admin integration detail | Isolated V1 production build |
| <a id="v1-ev-053"></a>V1-EV-053 | Targeted runtime check | Task assign, execute, verify | Isolated V1 production build |
| <a id="v1-ev-054"></a>V1-EV-054 | Targeted runtime check | Housekeeping loop | Isolated V1 production build |
| <a id="v1-ev-055"></a>V1-EV-055 | Targeted runtime check | Facility loop | Isolated V1 production build |
| <a id="v1-ev-056"></a>V1-EV-056 | Targeted runtime check | Approver decision | Isolated V1 production build |
| <a id="v1-ev-057"></a>V1-EV-057 | Targeted runtime check | Integration wizard | Isolated V1 production build |
| <a id="v1-ev-058"></a>V1-EV-058 | Targeted runtime check | Meeting minutes and action item | Isolated V1 production build |
| <a id="v1-ev-059"></a>V1-EV-059 | Targeted runtime check | Mobile View employee | Isolated V1 production build |
| <a id="v1-ev-060"></a>V1-EV-060 | Targeted runtime check | Reset Demo Data | Isolated V1 production build |
| <a id="v1-ev-061"></a>V1-EV-061 | Targeted runtime check | Employee service request | Isolated V1 production build |
| <a id="v1-ev-062"></a>V1-EV-062 | Targeted runtime check | HR approve leave | Isolated V1 production build |
| <a id="v1-ev-063"></a>V1-EV-063 | Targeted runtime check | Announcement draft and publish | Isolated V1 production build |
| <a id="v1-ev-064"></a>V1-EV-064 | Targeted runtime check | Revoke session | Isolated V1 production build |
| <a id="v1-ev-065"></a>V1-EV-065 | Targeted runtime check | Attendance module off then clock in | Isolated V1 production build |
| <a id="v1-ev-066"></a>V1-EV-066 | Targeted runtime check | Suspended user persona still opens | Isolated V1 production build |
| <a id="v1-ev-067"></a>V1-EV-067 | Targeted runtime check | Offline clock queue and sync | Isolated V1 production build |
| <a id="v1-ev-068"></a>V1-EV-068 | Targeted runtime check | Create role | Isolated V1 production build |
| <a id="v1-ev-069"></a>V1-EV-069 | Targeted runtime check | Create department and team | Isolated V1 production build |
| <a id="v1-ev-070"></a>V1-EV-070 | Targeted runtime check | Save approval rule | Isolated V1 production build |
| <a id="v1-ev-071"></a>V1-EV-071 | Targeted runtime check | Site manager reassign task | Isolated V1 production build |
| <a id="v1-ev-072"></a>V1-EV-072 | Targeted runtime check | Scan asset and report issue | Isolated V1 production build |
| <a id="v1-ev-073"></a>V1-EV-073 | Targeted runtime check | Save checklist template | Isolated V1 production build |
| <a id="v1-ev-074"></a>V1-EV-074 | Targeted runtime check | Create API client | Isolated V1 production build |
| <a id="v1-ev-075"></a>V1-EV-075 | Targeted runtime check | Work timer save | Isolated V1 production build |
| <a id="v1-ev-076"></a>V1-EV-076 | Targeted runtime check | Add roster | Isolated V1 production build |
| <a id="v1-ev-077"></a>V1-EV-077 | Targeted runtime check | Save handover | Isolated V1 production build |
| <a id="v1-ev-078"></a>V1-EV-078 | Targeted runtime check | Create webhook | Isolated V1 production build |
| <a id="v1-ev-079"></a>V1-EV-079 | Targeted runtime check | Global search | Isolated V1 production build |
| <a id="v1-ev-080"></a>V1-EV-080 | Targeted runtime check | Actor menu route crawl | Isolated V1 production build |
| <a id="v1-ev-081"></a>V1-EV-081 | Source code | Route table | src/App.tsx |
| <a id="v1-ev-082"></a>V1-EV-082 | Source code | Route access rules | src/auth/access.ts |
| <a id="v1-ev-083"></a>V1-EV-083 | Source code | Fixed actors and permissions | src/auth/actors.ts |
| <a id="v1-ev-084"></a>V1-EV-084 | Source code | Per-actor sidebar menus | src/nav/menus.ts |
| <a id="v1-ev-085"></a>V1-EV-085 | Source code | Application shell, header, and mobile layout | src/layout/AppShell.tsx |
| <a id="v1-ev-086"></a>V1-EV-086 | Source code | Actor state and workspace cache refresh | src/context/AppContext.tsx |
| <a id="v1-ev-087"></a>V1-EV-087 | Source code | Theme and Mobile View preferences | src/context/UiContext.tsx |
| <a id="v1-ev-088"></a>V1-EV-088 | Source code | First-visit guide | src/components/WelcomeGuide.tsx |
| <a id="v1-ev-089"></a>V1-EV-089 | Source code | Dev / QA toolbar and conflict dialog | src/components/QaToolbar.tsx |
| <a id="v1-ev-090"></a>V1-EV-090 | Source code | Global record search | src/components/GlobalSearch.tsx |
| <a id="v1-ev-091"></a>V1-EV-091 | Source code | Test Flows drawer | src/components/TestFlowsDrawer.tsx |
| <a id="v1-ev-092"></a>V1-EV-092 | Source code | 403 and 404 views | src/components/ForbiddenView.tsx |
| <a id="v1-ev-093"></a>V1-EV-093 | Source code | Mobile action sheet | src/components/MobileActionSheet.tsx |
| <a id="v1-ev-094"></a>V1-EV-094 | Source code | Guided test flow definitions | src/demo/flows.ts |
| <a id="v1-ev-095"></a>V1-EV-095 | Source code | Seeded demonstration data | src/data/seed.ts |
| <a id="v1-ev-096"></a>V1-EV-096 | Source code | Form field definitions | src/metadata/forms.ts |
| <a id="v1-ev-097"></a>V1-EV-097 | Source code | List definitions | src/metadata/lists.ts |
| <a id="v1-ev-098"></a>V1-EV-098 | Source code | Module configuration map | src/metadata/modules.ts |
| <a id="v1-ev-099"></a>V1-EV-099 | Source code | Workflow action definitions | src/metadata/workflows.ts |
| <a id="v1-ev-100"></a>V1-EV-100 | Source code | Schema-driven form engine | src/engines/SchemaForm.tsx |
| <a id="v1-ev-101"></a>V1-EV-101 | Source code | Schema-driven list engine | src/engines/SchemaList.tsx |
| <a id="v1-ev-102"></a>V1-EV-102 | Source code | Standard record detail and workflow actions | src/engines/StandardDetailPage.tsx |
| <a id="v1-ev-103"></a>V1-EV-103 | Source code | Generic module routes and location hierarchy | src/pages/ModulePages.tsx |
| <a id="v1-ev-104"></a>V1-EV-104 | Source code | Company setup and module configuration | src/pages/CompanyPages.tsx |
| <a id="v1-ev-105"></a>V1-EV-105 | Source code | Per-actor dashboards | src/pages/DashboardPage.tsx |
| <a id="v1-ev-106"></a>V1-EV-106 | Source code | Workforce and attendance pages | src/pages/WorkforcePages.tsx |
| <a id="v1-ev-107"></a>V1-EV-107 | Source code | Housekeeping and facility pages | src/pages/OperationsPages.tsx |
| <a id="v1-ev-108"></a>V1-EV-108 | Source code | Meeting pages | src/pages/MeetingPages.tsx |
| <a id="v1-ev-109"></a>V1-EV-109 | Source code | Approval queue pages | src/pages/ApprovalPages.tsx |
| <a id="v1-ev-110"></a>V1-EV-110 | Source code | Site manager pages | src/pages/SitePages.tsx |
| <a id="v1-ev-111"></a>V1-EV-111 | Source code | Approval rule and checklist builders | src/pages/AdminBuilderPages.tsx |
| <a id="v1-ev-112"></a>V1-EV-112 | Source code | Communication pages | src/pages/CommunicationsPages.tsx |
| <a id="v1-ev-113"></a>V1-EV-113 | Source code | Integration pages | src/pages/ConnectPages.tsx |
| <a id="v1-ev-114"></a>V1-EV-114 | Source code | Reports page | src/pages/ReportsSuitePage.tsx |
| <a id="v1-ev-115"></a>V1-EV-115 | Source code | Report calculations | src/reports/model.ts |
| <a id="v1-ev-116"></a>V1-EV-116 | Source code | Audit trail page | src/pages/SecurityPages.tsx |
| <a id="v1-ev-117"></a>V1-EV-117 | Source code | Mobile Me page | src/pages/MobileMePage.tsx |
| <a id="v1-ev-118"></a>V1-EV-118 | Source code | localStorage persistence | src/store/db.ts |
| <a id="v1-ev-119"></a>V1-EV-119 | Source code | Record API, validation, and transitions | src/store/api.ts |
| <a id="v1-ev-120"></a>V1-EV-120 | Source code | Data scope rules | src/store/scope.ts |
| <a id="v1-ev-121"></a>V1-EV-121 | Source code | Attendance calculation | src/store/attendance.ts |
| <a id="v1-ev-122"></a>V1-EV-122 | Source code | Housekeeping and facility operations | src/store/operations.ts |
| <a id="v1-ev-123"></a>V1-EV-123 | Source code | Meetings, reassignment, and approvals | src/store/governance.ts |
| <a id="v1-ev-124"></a>V1-EV-124 | Source code | Notifications and admin builders | src/store/communications.ts |
| <a id="v1-ev-125"></a>V1-EV-125 | Source code | Integration operations | src/store/connect.ts |
| <a id="v1-ev-126"></a>V1-EV-126 | Source code | Audit export and security operations | src/store/security.ts |
| <a id="v1-ev-127"></a>V1-EV-127 | Source code | Offline queue | src/store/offline.ts |
| <a id="v1-ev-128"></a>V1-EV-128 | Source code | Service adapter | src/services/api/index.ts |
| <a id="v1-ev-129"></a>V1-EV-129 | Source code | API call wrapper and QA modes | src/services/api/client.ts |
| <a id="v1-ev-130"></a>V1-EV-130 | Source code | Workspace cache | src/services/api/cache.ts |
| <a id="v1-ev-131"></a>V1-EV-131 | Source code | Laravel HTTP helper | src/services/api/http.ts |
| <a id="v1-ev-132"></a>V1-EV-132 | Source code | QA mode state | src/services/api/modes.ts |
