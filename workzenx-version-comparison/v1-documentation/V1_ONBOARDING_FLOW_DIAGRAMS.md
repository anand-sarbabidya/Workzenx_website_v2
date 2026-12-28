# WorkzenX V1 Onboarding Flow Diagrams

Mermaid diagrams for the V1 workflows. Blue nodes mark a change of actor, dashed amber nodes are partly implemented, and red nodes are blocked.

Related documents: [V1_MASTER_END_TO_END_ONBOARDING_FLOW](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md) · [V1_ACTOR_WISE_ONBOARDING_FLOWS](V1_ACTOR_WISE_ONBOARDING_FLOWS.md) · [V1_BUSINESS_CONFIGURATION_FLOWS](V1_BUSINESS_CONFIGURATION_FLOWS.md) · [V1_EXCEPTION_AND_RECOVERY_FLOWS](V1_EXCEPTION_AND_RECOVERY_FLOWS.md) · [Interactive guide](V1_COMPLETE_ONBOARDING_GUIDE.html) · [Coverage register](V1_ONBOARDING_COVERAGE_AND_GAPS.csv) · [Evidence register](V1_SOURCE_AND_EVIDENCE_REGISTER.csv)

Reading guide: arrows (->) show the order of actions. **[HANDOFF]** marks a change of actor, which in V1 is made with the Actor selector. **[PARTIAL]** marks a stage that is only partly implemented. **[BLOCKED]** marks a stage that cannot be completed. Verification status, evidence basis, and evidence references are in the collapsible technical notes.

<a id="index"></a>
## Diagram index

| Diagram | Title | Workflow |
| --- | --- | --- |
| [V1-DG-001](#v1-dg-001) | Master onboarding and operational flow | [V1-WF-001](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-001) |
| [V1-DG-002](#v1-dg-002) | Cross-actor handoffs | [V1-WF-001](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-001) |
| [V1-DG-003](#v1-dg-003) | Operational path selection | [V1-WF-022](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-022) |
| [V1-DG-004](#v1-dg-004) | Configuration effects | [V1-WF-019](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-019) |
| [V1-DG-005](#v1-dg-005) | Tenant lifecycle | [V1-WF-048](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-048) |
| [V1-DG-006](#v1-dg-006) | User lifecycle | [V1-WF-061](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-061) |
| [V1-DG-007](#v1-dg-007) | Employee lifecycle | [V1-WF-059](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-059) |
| [V1-DG-008](#v1-dg-008) | Task lifecycle | [V1-WF-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-080) |
| [V1-DG-009](#v1-dg-009) | Housekeeping lifecycle | [V1-WF-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-085) |
| [V1-DG-010](#v1-dg-010) | Work order lifecycle | [V1-WF-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-095) |
| [V1-DG-011](#v1-dg-011) | Access and save decision | [V1-WF-043](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-043) |
| [V1-DG-012](#v1-dg-012) | Entry routing | [V1-WF-039](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-039) |
| [V1-DG-013](#v1-dg-013) | Demonstration entry and actor switching | [V1-WF-016](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-016) |
| [V1-DG-014](#v1-dg-014) | Exception and recovery pattern | [V1-WF-038](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-038) |
| [V1-DG-015](#v1-dg-015) | System Super Admin | [V1-WF-002](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-002) |
| [V1-DG-016](#v1-dg-016) | Company Admin | [V1-WF-003](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-003) |
| [V1-DG-017](#v1-dg-017) | HR / Workforce Admin | [V1-WF-004](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-004) |
| [V1-DG-018](#v1-dg-018) | Employee | [V1-WF-005](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-005) |
| [V1-DG-019](#v1-dg-019) | Team Leader / Department Manager | [V1-WF-006](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-006) |
| [V1-DG-020](#v1-dg-020) | Property / Site Manager | [V1-WF-007](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-007) |
| [V1-DG-021](#v1-dg-021) | Housekeeping Supervisor | [V1-WF-008](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-008) |
| [V1-DG-022](#v1-dg-022) | Housekeeping Staff | [V1-WF-009](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-009) |
| [V1-DG-023](#v1-dg-023) | Facility Supervisor / Manager | [V1-WF-010](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-010) |
| [V1-DG-024](#v1-dg-024) | Facility Technician | [V1-WF-011](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-011) |
| [V1-DG-025](#v1-dg-025) | Meeting Organizer / Manager | [V1-WF-012](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-012) |
| [V1-DG-026](#v1-dg-026) | Approver / Verifier | [V1-WF-013](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-013) |
| [V1-DG-027](#v1-dg-027) | Integration Admin / Developer | [V1-WF-014](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-014) |
| [V1-DG-028](#v1-dg-028) | Security / Audit Admin | [V1-WF-015](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-015) |
| [V1-DG-029](#v1-dg-029) | Demonstration actor switching | [V1-WF-016](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-016) |
| [V1-DG-030](#v1-dg-030) | Returning visitor | [V1-WF-017](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-017) |
| [V1-DG-031](#v1-dg-031) | Platform tenant and catalog configuration | [V1-WF-018](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-018) |
| [V1-DG-032](#v1-dg-032) | Company, site, and location configuration | [V1-WF-019](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-019) |
| [V1-DG-033](#v1-dg-033) | Module configuration | [V1-WF-020](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-020) |
| [V1-DG-034](#v1-dg-034) | Employee registration and user access | [V1-WF-021](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-021) |
| [V1-DG-035](#v1-dg-035) | Workforce and attendance configuration | [V1-WF-022](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-022) |
| [V1-DG-036](#v1-dg-036) | Attendance correction loop | [V1-WF-023](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-023) |
| [V1-DG-037](#v1-dg-037) | Leave recording and approval | [V1-WF-024](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-024) |
| [V1-DG-038](#v1-dg-038) | Task assignment and verification loop | [V1-WF-025](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-025) |
| [V1-DG-039](#v1-dg-039) | Housekeeping cleaning and inspection loop | [V1-WF-026](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-026) |
| [V1-DG-040](#v1-dg-040) | Facility service request and work order loop | [V1-WF-027](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-027) |
| [V1-DG-041](#v1-dg-041) | Meeting to task loop | [V1-WF-028](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-028) |
| [V1-DG-042](#v1-dg-042) | Approval configuration and decision | [V1-WF-029](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-029) |
| [V1-DG-043](#v1-dg-043) | Communications configuration | [V1-WF-030](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-030) |
| [V1-DG-044](#v1-dg-044) | Integration configuration | [V1-WF-031](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-031) |
| [V1-DG-045](#v1-dg-045) | Site oversight and reporting | [V1-WF-032](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-032) |

<a id="v1-dg-001"></a>
## V1-DG-001 Master onboarding and operational flow

Workflow: [V1-WF-001](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-001). The consolidated V1 journey. Each change of actor uses the Actor selector.

```mermaid
flowchart TD
  subgraph L0["Entry"]
    V1_WF_039["V1-WF-039 Open the application for the first time"]
  end
  subgraph L1["System Super Admin"]
    V1_WF_045["V1-WF-045 Add and publish a catalog module"]:::partial --> V1_WF_046["V1-WF-046 Create and activate a subscription plan"] --> V1_WF_047["V1-WF-047 Provision a tenant"]:::partial --> V1_WF_048["V1-WF-048 Activate a tenant"]:::partial
  end
  V1_WF_039 -->|switch actor| V1_WF_045
  subgraph L2["Company Admin"]
    V1_WF_053["V1-WF-053 Save the company profile"] --> V1_WF_054["V1-WF-054 Create a site"] --> V1_WF_055["V1-WF-055 Add a location to a site"] --> V1_WF_056["V1-WF-056 Review and toggle company modules"]:::partial --> V1_WF_057["V1-WF-057 Create a role"]:::partial --> V1_WF_058["V1-WF-058 Register an employee"] --> V1_WF_059["V1-WF-059 Activate an employee"] --> V1_WF_060["V1-WF-060 Create and invite a user"]:::partial --> V1_WF_061["V1-WF-061 Activate a user"]:::partial --> V1_WF_062["V1-WF-062 Add an approval rule"]:::partial --> V1_WF_063["V1-WF-063 Build a checklist template"]
  end
  V1_WF_048 -->|switch actor| V1_WF_053
  subgraph L3["HR / Workforce Admin"]
    V1_WF_066["V1-WF-066 Add a department"] --> V1_WF_067["V1-WF-067 Add a team"] --> V1_WF_068["V1-WF-068 Add a shift template"] --> V1_WF_069["V1-WF-069 Add an attendance policy"]:::partial --> V1_WF_070["V1-WF-070 Add a roster entry"]
  end
  V1_WF_063 -->|switch actor| V1_WF_066
  subgraph L4["Operations"]
    V1_WF_071["V1-WF-071 Clock in and out"] --> V1_WF_079["V1-WF-079 Assign a task"] --> V1_WF_080["V1-WF-080 Execute a task"] --> V1_WF_081["V1-WF-081 Verify a completed task"]
  end
  V1_WF_070 -->|switch actor| V1_WF_071
  subgraph L5["Return"]
    V1_WF_042["V1-WF-042 Return to the workspace"]
  end
  V1_WF_081 --> V1_WF_042
  V1_WF_048 -.-> NB["New tenant has no company workspace"]:::blocked
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-002"></a>
## V1-DG-002 Cross-actor handoffs

Workflow: [V1-WF-001](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-001). Responsibility transfers between V1 actors.

```mermaid
sequenceDiagram
  participant A0 as System Super Admin
  participant A1 as Company Admin
  participant A2 as HR / Workforce Admin
  participant A3 as Team Leader / Department Manager
  participant A4 as Employee
  participant A5 as Housekeeping Supervisor
  participant A6 as Housekeeping Staff
  participant A7 as Facility Supervisor / Manager
  participant A8 as Facility Technician
  participant A9 as Meeting Organizer / Manager
  participant A10 as Property / Site Manager
  participant A11 as Approver / Verifier
  participant A12 as Security / Audit Admin
  A0->>A1: V1-HO-001 After a tenant record is activated, the visitor switches to Company Admin. The company work remains in the seeded Harborline company.
  A1->>A2: V1-HO-002 Sites created by Company Admin become available for departments, teams, and shifts.
  A1->>A3: V1-HO-003 Checklist templates are applied to new tasks.
  A2->>A4: V1-HO-004 Roster entries appear on the employee schedule and drive lateness.
  A4->>A2: V1-HO-005 A submitted correction notifies HR and waits in Attendance corrections.
  A2->>A4: V1-HO-006 The decision notifies the employee.
  A3->>A4: V1-HO-007 An assigned task notifies the assignee and appears in My tasks.
  A4->>A3: V1-HO-008 A submitted task notifies its owner and appears in Task verification.
  A5->>A6: V1-HO-009 Assigned rooms appear in Today's rooms.
  A6->>A5: V1-HO-010 Submitted cleans appear in Inspection queue.
  A6->>A7: V1-HO-011 An issue found during cleaning opens a service request for triage.
  A4->>A7: V1-HO-012 A new service request notifies the facility supervisor.
  A7->>A8: V1-HO-013 A dispatched work order notifies the technician.
  A8->>A7: V1-HO-014 A completed work order appears in Verification.
  A8->>A7: V1-HO-015 An asset issue opens a service request for triage.
  A9->>A4: V1-HO-016 A converted action item becomes an assigned task.
  A10->>A4: V1-HO-017 A reassigned task moves to the new assignee.
  A2->>A11: V1-HO-018 Pending leave also appears in the approver queue.
  A1->>A4: V1-HO-019 A published announcement notifies its audience.
  A11->>A12: V1-HO-020 Decisions are written to the audit trail.
```

<a id="v1-dg-003"></a>
## V1-DG-003 Operational path selection

Workflow: [V1-WF-022](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-022). Operational loops available in the seeded company.

```mermaid
flowchart TD
  S["V1-WF-019 Company and site configuration"] --> P["V1-WF-021 Employee and user registration"]
  P --> W["V1-WF-022 Workforce configuration"]
  W --> Q{"Which operation?"}
  Q -->|Attendance| b_correction["V1-WF-023 Attendance correction loop"]
  Q -->|Tasks| b_tasks["V1-WF-025 Task assignment and verification loop"]
  Q -->|Housekeeping| b_hk["V1-WF-026 Housekeeping cleaning and inspection loop"]
  Q -->|Facility| b_fac["V1-WF-027 Facility service request and work order loop"]
  Q -->|Meetings| b_meet["V1-WF-028 Meeting to task loop"]
  Q -->|Approvals| b_appr["V1-WF-029 Approval configuration and decision"]
```

<a id="v1-dg-004"></a>
## V1-DG-004 Configuration effects

Workflow: [V1-WF-019](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-019). What each V1 configuration record influences.

```mermaid
flowchart LR
  C0["V1-WF-053 Company profile"] --> E0["Stored only"]
  C1["V1-WF-054 Sites"] --> E1["Departments, teams, shifts, tasks, service requests"]
  C2["V1-WF-055 Locations"] --> E2["Service requests and meeting rooms"]
  C3["V1-WF-056 Module configuration"] --> E3["Stored only"]
  C4["V1-WF-057 Roles"] --> E4["Approval-rule matching and role-targeted announcements"]
  C5["V1-WF-058 Employees"] --> E5["Assignees, rosters, leave, linked users"]
  C6["V1-WF-060 Users"] --> E6["Stored, persona access is fixed"]
  C7["V1-WF-062 Approval rules"] --> E7["Approval queue"]
  C8["V1-WF-063 Checklist templates"] --> E8["Tasks, housekeeping, work orders"]
  C9["V1-WF-066 Departments and teams"] --> E9["Employees, tasks, triage, dispatch"]
  C10["V1-WF-070 Shifts and rosters"] --> E10["Attendance lateness and My schedule"]
  C11["V1-WF-069 Attendance policy"] --> E11["Grace minutes in attendance calculation"]
  C12["V1-WF-112 Notification templates"] --> E12["Seeded TPL-01 to TPL-03 only"]
  C13["V1-WF-113 Notification preferences"] --> E13["Notification channels and delivery logs"]
  C14["V1-WF-091 Consumables"] --> E14["Reduced by cleaning usage"]
  C15["V1-WF-093 SLA policies"] --> E15["Seeded resolution hours used in triage"]
  C16["V1-WF-115 Integrations"] --> E16["Simulated connection test and sync"]
```

<a id="v1-dg-005"></a>
## V1-DG-005 Tenant lifecycle

Workflow: [V1-WF-048](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-048)

```mermaid
stateDiagram-v2
  [*] --> PROVISIONING
  PROVISIONING --> ACTIVE: Activate tenant
  SUSPENDED --> ACTIVE: Activate tenant
  ACTIVE --> SUSPENDED: Suspend tenant
```

<a id="v1-dg-006"></a>
## V1-DG-006 User lifecycle

Workflow: [V1-WF-061](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-061)

```mermaid
stateDiagram-v2
  [*] --> INVITED
  [*] --> CREATED: Send invite off
  CREATED --> INVITED: Send invite
  INVITED --> INVITED: Send invite
  INVITED --> ACTIVE: Activate
  ACTIVE --> SUSPENDED: Suspend
  SUSPENDED --> ACTIVE: Reactivate
```

<a id="v1-dg-007"></a>
## V1-DG-007 Employee lifecycle

Workflow: [V1-WF-059](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-059)

```mermaid
stateDiagram-v2
  [*] --> PENDING
  PENDING --> ACTIVE: Activate
  ACTIVE --> ON_LEAVE: Place on leave
  ON_LEAVE --> ACTIVE: Return from leave
  ACTIVE --> SUSPENDED: Suspend
  ON_LEAVE --> SUSPENDED: Suspend
  SUSPENDED --> ACTIVE: Reinstate
  ACTIVE --> TERMINATED: Terminate
  ON_LEAVE --> TERMINATED: Terminate
  SUSPENDED --> TERMINATED: Terminate
  PENDING --> TERMINATED: Terminate
```

<a id="v1-dg-008"></a>
## V1-DG-008 Task lifecycle

Workflow: [V1-WF-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-080)

```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> IN_PROGRESS
  IN_PROGRESS --> PENDING_VERIFICATION
  PENDING_VERIFICATION --> DONE
  IN_PROGRESS --> DONE: Complete
  PENDING_VERIFICATION --> IN_PROGRESS: Rework
```

<a id="v1-dg-009"></a>
## V1-DG-009 Housekeeping lifecycle

Workflow: [V1-WF-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-085)

```mermaid
stateDiagram-v2
  [*] --> ASSIGNED
  ASSIGNED --> ACCEPTED
  ACCEPTED --> IN_PROGRESS
  IN_PROGRESS --> PENDING_INSPECTION
  PENDING_INSPECTION --> READY
  PENDING_INSPECTION --> REWORK: Fail
  REWORK --> IN_PROGRESS: Start
```

<a id="v1-dg-010"></a>
## V1-DG-010 Work order lifecycle

Workflow: [V1-WF-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-095)

```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> ASSIGNED
  ASSIGNED --> ACCEPTED
  ACCEPTED --> ARRIVED
  ARRIVED --> IN_PROGRESS
  IN_PROGRESS --> PENDING_VERIFICATION
  PENDING_VERIFICATION --> CLOSED
  IN_PROGRESS --> ON_HOLD: Hold
  ON_HOLD --> IN_PROGRESS: Resume
  PENDING_VERIFICATION --> IN_PROGRESS: Rework
```

<a id="v1-dg-011"></a>
## V1-DG-011 Access and save decision

Workflow: [V1-WF-043](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-043). Checks applied by the V1 router and mock store.

```mermaid
flowchart TD
  S0["Open a page or run an action"]
  S0 --> Q0{"Known route?"}
  Q0 -->|No| X0["V1-WF-134 Unknown address"]:::blocked
  Q0 -->|Yes| Q1{"Persona holds the route permission?"}
  Q1 -->|No| X1["V1-WF-133 Page is outside the actor access"]:::blocked
  Q1 -->|Yes| Q2{"Record inside the persona data scope?"}
  Q2 -->|No| X2["V1-WF-135 Record is outside the actor data scope"]:::blocked
  Q2 -->|Yes| Q3{"Persona holds the action permission?"}
  Q3 -->|No| X3["V1-WF-136 Action without permission"]:::blocked
  Q3 -->|Yes| Q4{"Record version current?"}
  Q4 -->|No| X4["V1-WF-142 Record changed before saving"]:::blocked
  Q4 -->|Yes| Q5{"Input valid?"}
  Q5 -->|No| X5["V1-WF-137 Missing or invalid form input"]:::blocked
  Q5 -->|Yes| OK(["Action saved"])
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-012"></a>
## V1-DG-012 Entry routing

Workflow: [V1-WF-039](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-039). Every entry path ends on the dashboard of the active persona.

```mermaid
flowchart TD
  Q{"How is the workspace entered?"}
  Q -->|First visit| V1_WF_039["V1-WF-039 Company Admin with welcome guide"]
  V1_WF_039 --> DSH
  Q -->|Returning visit| V1_WF_042["V1-WF-042 Last selected actor restored"]
  V1_WF_042 --> DSH
  Q -->|Another actor| V1_WF_040["V1-WF-040 Choose from 14 personas"]
  V1_WF_040 --> DSH
  Q -->|Guided step| V1_WF_129["V1-WF-129 Test Flows Switch to actor"]
  V1_WF_129 --> DSH
  DSH["V1-WF-041 Actor dashboard"]
```

<a id="v1-dg-013"></a>
## V1-DG-013 Demonstration entry and actor switching

Workflow: [V1-WF-016](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-016)

```mermaid
flowchart LR
  a["V1-WF-039 First visit as Company Admin"] --> b["V1-WF-040 Actor selector"] --> c["V1-WF-041 Persona dashboard"] --> d["Persona operation"]
  d --> b
  d --> e["Reset Demo Data restores the seed"]
```

<a id="v1-dg-014"></a>
## V1-DG-014 Exception and recovery pattern

Workflow: [V1-WF-038](V1_EXCEPTION_AND_RECOVERY_FLOWS.md#v1-wf-038)

```mermaid
flowchart LR
  a["Trigger"] --> b["What the user sees"] --> c["Action prevented"] --> d["Responsible actor"] --> e["Recovery action"] --> f["Journey resumes"]
```

<a id="v1-dg-015"></a>
## V1-DG-015 System Super Admin

Workflow: [V1-WF-002](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-002). Stage sequence for V1-WF-002.

```mermaid
flowchart TD
  V1_WF_002_1["V1-WF-040 Enter as System Super Admin<br/>System Super Admin"]
  V1_WF_002_2["V1-WF-041 Use the System Super Admin dashboard<br/>System Super Admin"]
  V1_WF_002_1 --> V1_WF_002_2
  V1_WF_002_3["V1-WF-045 Add and publish a catalog module<br/>System Super Admin"]:::partial
  V1_WF_002_2 --> V1_WF_002_3
  V1_WF_002_4["V1-WF-046 Create and activate a subscription plan<br/>System Super Admin"]
  V1_WF_002_3 --> V1_WF_002_4
  V1_WF_002_5["V1-WF-047 Provision a tenant<br/>System Super Admin"]:::partial
  V1_WF_002_4 --> V1_WF_002_5
  V1_WF_002_6["V1-WF-048 Activate a tenant<br/>System Super Admin"]:::partial
  V1_WF_002_5 --> V1_WF_002_6
  V1_WF_002_7["V1-WF-049 Add and activate a platform user<br/>System Super Admin"]
  V1_WF_002_6 --> V1_WF_002_7
  V1_WF_002_8["V1-WF-050 Create and enable a feature flag<br/>System Super Admin"]
  V1_WF_002_7 --> V1_WF_002_8
  V1_WF_002_9["V1-WF-051 Acknowledge a system health issue<br/>System Super Admin"]
  V1_WF_002_8 --> V1_WF_002_9
  V1_WF_002_10["V1-WF-052 Review subscriptions and platform audit<br/>System Super Admin"]
  V1_WF_002_9 --> V1_WF_002_10
  V1_WF_002_11["V1-WF-126 Run and export reports<br/>System Super Admin"]
  V1_WF_002_10 --> V1_WF_002_11
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-016"></a>
## V1-DG-016 Company Admin

Workflow: [V1-WF-003](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-003). Stage sequence for V1-WF-003.

```mermaid
flowchart TD
  V1_WF_003_1["V1-WF-039 Open the application for the first time<br/>Company Admin"]
  V1_WF_003_2["V1-WF-041 Use the Company Admin dashboard<br/>Company Admin"]
  V1_WF_003_1 --> V1_WF_003_2
  V1_WF_003_3["V1-WF-053 Save the company profile<br/>Company Admin"]
  V1_WF_003_2 --> V1_WF_003_3
  V1_WF_003_4["V1-WF-054 Create a site<br/>Company Admin"]
  V1_WF_003_3 --> V1_WF_003_4
  V1_WF_003_5["V1-WF-055 Add a location to a site<br/>Company Admin"]
  V1_WF_003_4 --> V1_WF_003_5
  V1_WF_003_6["V1-WF-056 Review and toggle company modules<br/>Company Admin"]:::partial
  V1_WF_003_5 --> V1_WF_003_6
  V1_WF_003_7["V1-WF-057 Create a role<br/>Company Admin"]:::partial
  V1_WF_003_6 --> V1_WF_003_7
  V1_WF_003_8["V1-WF-058 Register an employee<br/>Company Admin"]
  V1_WF_003_7 --> V1_WF_003_8
  V1_WF_003_9["V1-WF-059 Activate an employee<br/>Company Admin"]
  V1_WF_003_8 --> V1_WF_003_9
  V1_WF_003_10["V1-WF-060 Create and invite a user<br/>Company Admin"]:::partial
  V1_WF_003_9 --> V1_WF_003_10
  V1_WF_003_11["V1-WF-061 Activate a user<br/>Company Admin"]:::partial
  V1_WF_003_10 --> V1_WF_003_11
  V1_WF_003_12["V1-WF-062 Add an approval rule<br/>Company Admin"]:::partial
  V1_WF_003_11 --> V1_WF_003_12
  V1_WF_003_13["V1-WF-063 Build a checklist template<br/>Company Admin"]
  V1_WF_003_12 --> V1_WF_003_13
  V1_WF_003_14["V1-WF-110 Publish an announcement<br/>Company Admin"]
  V1_WF_003_13 --> V1_WF_003_14
  V1_WF_003_15["V1-WF-112 Maintain notification templates<br/>Company Admin"]:::partial
  V1_WF_003_14 --> V1_WF_003_15
  V1_WF_003_16["V1-WF-114 Review delivery logs<br/>Company Admin"]
  V1_WF_003_15 --> V1_WF_003_16
  V1_WF_003_17["V1-WF-064 Review company integrations<br/>Company Admin"]
  V1_WF_003_16 --> V1_WF_003_17
  V1_WF_003_18["V1-WF-065 View the company audit log<br/>Company Admin"]
  V1_WF_003_17 --> V1_WF_003_18
  V1_WF_003_19["V1-WF-109 Handle inbox notifications<br/>Company Admin"]
  V1_WF_003_18 --> V1_WF_003_19
  V1_WF_003_20["V1-WF-126 Run and export reports<br/>Company Admin"]
  V1_WF_003_19 --> V1_WF_003_20
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-017"></a>
## V1-DG-017 HR / Workforce Admin

Workflow: [V1-WF-004](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-004). Stage sequence for V1-WF-004.

```mermaid
flowchart TD
  V1_WF_004_1["V1-WF-040 Enter as HR / Workforce Admin<br/>HR / Workforce Admin"]
  V1_WF_004_2["V1-WF-041 Use the HR / Workforce Admin dashboard<br/>HR / Workforce Admin"]
  V1_WF_004_1 --> V1_WF_004_2
  V1_WF_004_3["V1-WF-066 Add a department<br/>HR / Workforce Admin"]
  V1_WF_004_2 --> V1_WF_004_3
  V1_WF_004_4["V1-WF-067 Add a team<br/>HR / Workforce Admin"]
  V1_WF_004_3 --> V1_WF_004_4
  V1_WF_004_5["V1-WF-058 Register an employee<br/>HR / Workforce Admin"]
  V1_WF_004_4 --> V1_WF_004_5
  V1_WF_004_6["V1-WF-059 Activate an employee<br/>HR / Workforce Admin"]
  V1_WF_004_5 --> V1_WF_004_6
  V1_WF_004_7["V1-WF-068 Add a shift template<br/>HR / Workforce Admin"]
  V1_WF_004_6 --> V1_WF_004_7
  V1_WF_004_8["V1-WF-069 Add an attendance policy<br/>HR / Workforce Admin"]:::partial
  V1_WF_004_7 --> V1_WF_004_8
  V1_WF_004_9["V1-WF-070 Add a roster entry<br/>HR / Workforce Admin"]
  V1_WF_004_8 --> V1_WF_004_9
  V1_WF_004_10["V1-WF-074 Review an attendance correction<br/>HR / Workforce Admin"]
  V1_WF_004_9 --> V1_WF_004_10
  V1_WF_004_11["V1-WF-075 Record leave for an employee<br/>HR / Workforce Admin"]
  V1_WF_004_10 --> V1_WF_004_11
  V1_WF_004_12["V1-WF-076 Approve a leave request<br/>HR / Workforce Admin"]
  V1_WF_004_11 --> V1_WF_004_12
  V1_WF_004_13["V1-WF-109 Handle inbox notifications<br/>HR / Workforce Admin"]
  V1_WF_004_12 --> V1_WF_004_13
  V1_WF_004_14["V1-WF-126 Run and export reports<br/>HR / Workforce Admin"]
  V1_WF_004_13 --> V1_WF_004_14
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-018"></a>
## V1-DG-018 Employee

Workflow: [V1-WF-005](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-005). Stage sequence for V1-WF-005.

```mermaid
flowchart TD
  V1_WF_005_1["V1-WF-040 Enter as Employee<br/>Employee"]
  V1_WF_005_2["V1-WF-041 Use the Employee dashboard<br/>Employee"]
  V1_WF_005_1 --> V1_WF_005_2
  V1_WF_005_3["V1-WF-071 Clock in and out<br/>Employee"]
  V1_WF_005_2 --> V1_WF_005_3
  V1_WF_005_4["V1-WF-072 View my schedule<br/>Employee"]:::partial
  V1_WF_005_3 --> V1_WF_005_4
  V1_WF_005_5["V1-WF-073 Request an attendance correction<br/>Employee"]
  V1_WF_005_4 --> V1_WF_005_5
  V1_WF_005_6["V1-WF-080 Execute a task<br/>Employee"]
  V1_WF_005_5 --> V1_WF_005_6
  V1_WF_005_7["V1-WF-092 Submit a service request<br/>Employee"]
  V1_WF_005_6 --> V1_WF_005_7
  V1_WF_005_8["V1-WF-103 View a meeting as a participant<br/>Employee"]
  V1_WF_005_7 --> V1_WF_005_8
  V1_WF_005_9["V1-WF-109 Handle inbox notifications<br/>Employee"]
  V1_WF_005_8 --> V1_WF_005_9
  V1_WF_005_10["V1-WF-111 Read announcements<br/>Employee"]
  V1_WF_005_9 --> V1_WF_005_10
  V1_WF_005_11["V1-WF-113 Set notification preferences<br/>Employee"]
  V1_WF_005_10 --> V1_WF_005_11
  V1_WF_005_12["V1-WF-077 View my profile<br/>Employee"]
  V1_WF_005_11 --> V1_WF_005_12
  V1_WF_005_13["V1-WF-128 Use Mobile View<br/>Employee"]
  V1_WF_005_12 --> V1_WF_005_13
  V1_WF_005_14["V1-WF-126 Run and export reports<br/>Employee"]
  V1_WF_005_13 --> V1_WF_005_14
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-019"></a>
## V1-DG-019 Team Leader / Department Manager

Workflow: [V1-WF-006](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-006). Stage sequence for V1-WF-006.

```mermaid
flowchart TD
  V1_WF_006_1["V1-WF-040 Enter as Team Leader / Department Manager<br/>Team Leader / Department Manager"]
  V1_WF_006_2["V1-WF-041 Use the Team Leader / Department Manager dashboard<br/>Team Leader / Department Manager"]
  V1_WF_006_1 --> V1_WF_006_2
  V1_WF_006_3["V1-WF-078 Review team attendance<br/>Team Leader / Department Manager"]
  V1_WF_006_2 --> V1_WF_006_3
  V1_WF_006_4["V1-WF-079 Assign a task<br/>Team Leader / Department Manager"]
  V1_WF_006_3 --> V1_WF_006_4
  V1_WF_006_5["V1-WF-081 Verify a completed task<br/>Team Leader / Department Manager"]
  V1_WF_006_4 --> V1_WF_006_5
  V1_WF_006_6["V1-WF-082 Review team workload<br/>Team Leader / Department Manager"]
  V1_WF_006_5 --> V1_WF_006_6
  V1_WF_006_7["V1-WF-083 View approvals as a manager<br/>Team Leader / Department Manager"]:::partial
  V1_WF_006_6 --> V1_WF_006_7
  V1_WF_006_8["V1-WF-103 View a meeting as a participant<br/>Team Leader / Department Manager"]
  V1_WF_006_7 --> V1_WF_006_8
  V1_WF_006_9["V1-WF-109 Handle inbox notifications<br/>Team Leader / Department Manager"]
  V1_WF_006_8 --> V1_WF_006_9
  V1_WF_006_10["V1-WF-126 Run and export reports<br/>Team Leader / Department Manager"]
  V1_WF_006_9 --> V1_WF_006_10
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-020"></a>
## V1-DG-020 Property / Site Manager

Workflow: [V1-WF-007](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-007). Stage sequence for V1-WF-007.

```mermaid
flowchart TD
  V1_WF_007_1["V1-WF-040 Enter as Property / Site Manager<br/>Property / Site Manager"]
  V1_WF_007_2["V1-WF-041 Use the Property / Site Manager dashboard<br/>Property / Site Manager"]
  V1_WF_007_1 --> V1_WF_007_2
  V1_WF_007_3["V1-WF-106 Review site workforce and attendance<br/>Property / Site Manager"]:::partial
  V1_WF_007_2 --> V1_WF_007_3
  V1_WF_007_4["V1-WF-107 Reassign a site task<br/>Property / Site Manager"]
  V1_WF_007_3 --> V1_WF_007_4
  V1_WF_007_5["V1-WF-108 Monitor site housekeeping and facility<br/>Property / Site Manager"]
  V1_WF_007_4 --> V1_WF_007_5
  V1_WF_007_6["V1-WF-103 View a meeting as a participant<br/>Property / Site Manager"]
  V1_WF_007_5 --> V1_WF_007_6
  V1_WF_007_7["V1-WF-083 View approvals as a manager<br/>Property / Site Manager"]:::partial
  V1_WF_007_6 --> V1_WF_007_7
  V1_WF_007_8["V1-WF-109 Handle inbox notifications<br/>Property / Site Manager"]
  V1_WF_007_7 --> V1_WF_007_8
  V1_WF_007_9["V1-WF-126 Run and export reports<br/>Property / Site Manager"]
  V1_WF_007_8 --> V1_WF_007_9
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-021"></a>
## V1-DG-021 Housekeeping Supervisor

Workflow: [V1-WF-008](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-008). Stage sequence for V1-WF-008.

```mermaid
flowchart TD
  V1_WF_008_1["V1-WF-040 Enter as Housekeeping Supervisor<br/>Housekeeping Supervisor"]
  V1_WF_008_2["V1-WF-041 Use the Housekeeping Supervisor dashboard<br/>Housekeeping Supervisor"]
  V1_WF_008_1 --> V1_WF_008_2
  V1_WF_008_3["V1-WF-084 Assign rooms for cleaning<br/>Housekeeping Supervisor"]
  V1_WF_008_2 --> V1_WF_008_3
  V1_WF_008_4["V1-WF-086 Inspect a cleaned room<br/>Housekeeping Supervisor"]
  V1_WF_008_3 --> V1_WF_008_4
  V1_WF_008_5["V1-WF-087 Review housekeeping workload<br/>Housekeeping Supervisor"]
  V1_WF_008_4 --> V1_WF_008_5
  V1_WF_008_6["V1-WF-091 Add a consumable stock item<br/>Housekeeping Supervisor"]
  V1_WF_008_5 --> V1_WF_008_6
  V1_WF_008_7["V1-WF-089 Log a lost and found item<br/>Housekeeping Supervisor"]
  V1_WF_008_6 --> V1_WF_008_7
  V1_WF_008_8["V1-WF-090 Process a lost and found item<br/>Housekeeping Supervisor"]
  V1_WF_008_7 --> V1_WF_008_8
  V1_WF_008_9["V1-WF-088 Log a shift handover<br/>Housekeeping Supervisor"]
  V1_WF_008_8 --> V1_WF_008_9
  V1_WF_008_10["V1-WF-109 Handle inbox notifications<br/>Housekeeping Supervisor"]
  V1_WF_008_9 --> V1_WF_008_10
  V1_WF_008_11["V1-WF-126 Run and export reports<br/>Housekeeping Supervisor"]
  V1_WF_008_10 --> V1_WF_008_11
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-022"></a>
## V1-DG-022 Housekeeping Staff

Workflow: [V1-WF-009](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-009). Stage sequence for V1-WF-009.

```mermaid
flowchart TD
  V1_WF_009_1["V1-WF-040 Enter as Housekeeping Staff<br/>Housekeeping Staff"]
  V1_WF_009_2["V1-WF-041 Use the Housekeeping Staff dashboard<br/>Housekeeping Staff"]
  V1_WF_009_1 --> V1_WF_009_2
  V1_WF_009_3["V1-WF-085 Clean an assigned room<br/>Housekeeping Staff"]
  V1_WF_009_2 --> V1_WF_009_3
  V1_WF_009_4["V1-WF-089 Log a lost and found item<br/>Housekeeping Staff"]
  V1_WF_009_3 --> V1_WF_009_4
  V1_WF_009_5["V1-WF-088 Log a shift handover<br/>Housekeeping Staff"]
  V1_WF_009_4 --> V1_WF_009_5
  V1_WF_009_6["V1-WF-128 Use Mobile View<br/>Housekeeping Staff"]
  V1_WF_009_5 --> V1_WF_009_6
  V1_WF_009_7["V1-WF-109 Handle inbox notifications<br/>Housekeeping Staff"]
  V1_WF_009_6 --> V1_WF_009_7
  V1_WF_009_8["V1-WF-126 Run and export reports<br/>Housekeeping Staff"]
  V1_WF_009_7 --> V1_WF_009_8
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-023"></a>
## V1-DG-023 Facility Supervisor / Manager

Workflow: [V1-WF-010](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-010). Stage sequence for V1-WF-010.

```mermaid
flowchart TD
  V1_WF_010_1["V1-WF-040 Enter as Facility Supervisor / Manager<br/>Facility Supervisor / Manager"]
  V1_WF_010_2["V1-WF-041 Use the Facility Supervisor / Manager dashboard<br/>Facility Supervisor / Manager"]
  V1_WF_010_1 --> V1_WF_010_2
  V1_WF_010_3["V1-WF-093 Triage a service request<br/>Facility Supervisor / Manager"]
  V1_WF_010_2 --> V1_WF_010_3
  V1_WF_010_4["V1-WF-094 Dispatch a work order<br/>Facility Supervisor / Manager"]
  V1_WF_010_3 --> V1_WF_010_4
  V1_WF_010_5["V1-WF-096 Verify a work order<br/>Facility Supervisor / Manager"]
  V1_WF_010_4 --> V1_WF_010_5
  V1_WF_010_6["V1-WF-100 Monitor SLA and technician workload<br/>Facility Supervisor / Manager"]
  V1_WF_010_5 --> V1_WF_010_6
  V1_WF_010_7["V1-WF-098 View assets<br/>Facility Supervisor / Manager"]
  V1_WF_010_6 --> V1_WF_010_7
  V1_WF_010_8["V1-WF-099 Add a preventive maintenance plan<br/>Facility Supervisor / Manager"]:::partial
  V1_WF_010_7 --> V1_WF_010_8
  V1_WF_010_9["V1-WF-109 Handle inbox notifications<br/>Facility Supervisor / Manager"]
  V1_WF_010_8 --> V1_WF_010_9
  V1_WF_010_10["V1-WF-126 Run and export reports<br/>Facility Supervisor / Manager"]
  V1_WF_010_9 --> V1_WF_010_10
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-024"></a>
## V1-DG-024 Facility Technician

Workflow: [V1-WF-011](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-011). Stage sequence for V1-WF-011.

```mermaid
flowchart TD
  V1_WF_011_1["V1-WF-040 Enter as Facility Technician<br/>Facility Technician"]
  V1_WF_011_2["V1-WF-041 Use the Facility Technician dashboard<br/>Facility Technician"]
  V1_WF_011_1 --> V1_WF_011_2
  V1_WF_011_3["V1-WF-095 Execute a work order<br/>Facility Technician"]
  V1_WF_011_2 --> V1_WF_011_3
  V1_WF_011_4["V1-WF-097 Scan an asset and report an issue<br/>Facility Technician"]
  V1_WF_011_3 --> V1_WF_011_4
  V1_WF_011_5["V1-WF-098 View assets<br/>Facility Technician"]
  V1_WF_011_4 --> V1_WF_011_5
  V1_WF_011_6["V1-WF-128 Use Mobile View<br/>Facility Technician"]
  V1_WF_011_5 --> V1_WF_011_6
  V1_WF_011_7["V1-WF-109 Handle inbox notifications<br/>Facility Technician"]
  V1_WF_011_6 --> V1_WF_011_7
  V1_WF_011_8["V1-WF-126 Run and export reports<br/>Facility Technician"]
  V1_WF_011_7 --> V1_WF_011_8
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-025"></a>
## V1-DG-025 Meeting Organizer / Manager

Workflow: [V1-WF-012](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-012). Stage sequence for V1-WF-012.

```mermaid
flowchart TD
  V1_WF_012_1["V1-WF-040 Enter as Meeting Organizer / Manager<br/>Meeting Organizer / Manager"]
  V1_WF_012_2["V1-WF-041 Use the Meeting Organizer / Manager dashboard<br/>Meeting Organizer / Manager"]
  V1_WF_012_1 --> V1_WF_012_2
  V1_WF_012_3["V1-WF-101 Schedule a meeting<br/>Meeting Organizer / Manager"]
  V1_WF_012_2 --> V1_WF_012_3
  V1_WF_012_4["V1-WF-102 Record minutes and convert an action item<br/>Meeting Organizer / Manager"]
  V1_WF_012_3 --> V1_WF_012_4
  V1_WF_012_5["V1-WF-109 Handle inbox notifications<br/>Meeting Organizer / Manager"]
  V1_WF_012_4 --> V1_WF_012_5
  V1_WF_012_6["V1-WF-126 Run and export reports<br/>Meeting Organizer / Manager"]
  V1_WF_012_5 --> V1_WF_012_6
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-026"></a>
## V1-DG-026 Approver / Verifier

Workflow: [V1-WF-013](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-013). Stage sequence for V1-WF-013.

```mermaid
flowchart TD
  V1_WF_013_1["V1-WF-040 Enter as Approver / Verifier<br/>Approver / Verifier"]
  V1_WF_013_2["V1-WF-041 Use the Approver / Verifier dashboard<br/>Approver / Verifier"]
  V1_WF_013_1 --> V1_WF_013_2
  V1_WF_013_3["V1-WF-104 Decide an approval<br/>Approver / Verifier"]
  V1_WF_013_2 --> V1_WF_013_3
  V1_WF_013_4["V1-WF-105 Review decision history<br/>Approver / Verifier"]
  V1_WF_013_3 --> V1_WF_013_4
  V1_WF_013_5["V1-WF-109 Handle inbox notifications<br/>Approver / Verifier"]
  V1_WF_013_4 --> V1_WF_013_5
  V1_WF_013_6["V1-WF-126 Run and export reports<br/>Approver / Verifier"]
  V1_WF_013_5 --> V1_WF_013_6
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-027"></a>
## V1-DG-027 Integration Admin / Developer

Workflow: [V1-WF-014](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-014). Stage sequence for V1-WF-014.

```mermaid
flowchart TD
  V1_WF_014_1["V1-WF-040 Enter as Integration Admin / Developer<br/>Integration Admin / Developer"]
  V1_WF_014_2["V1-WF-041 Use the Integration Admin / Developer dashboard<br/>Integration Admin / Developer"]
  V1_WF_014_1 --> V1_WF_014_2
  V1_WF_014_3["V1-WF-115 Configure and enable an integration<br/>Integration Admin / Developer"]:::partial
  V1_WF_014_2 --> V1_WF_014_3
  V1_WF_014_4["V1-WF-116 Create an API client<br/>Integration Admin / Developer"]:::partial
  V1_WF_014_3 --> V1_WF_014_4
  V1_WF_014_5["V1-WF-117 Register a webhook<br/>Integration Admin / Developer"]:::partial
  V1_WF_014_4 --> V1_WF_014_5
  V1_WF_014_6["V1-WF-118 Add a field mapping<br/>Integration Admin / Developer"]:::partial
  V1_WF_014_5 --> V1_WF_014_6
  V1_WF_014_7["V1-WF-119 Add a sync rule<br/>Integration Admin / Developer"]:::partial
  V1_WF_014_6 --> V1_WF_014_7
  V1_WF_014_8["V1-WF-120 Retry an integration event<br/>Integration Admin / Developer"]
  V1_WF_014_7 --> V1_WF_014_8
  V1_WF_014_9["V1-WF-121 Review API usage<br/>Integration Admin / Developer"]
  V1_WF_014_8 --> V1_WF_014_9
  V1_WF_014_10["V1-WF-109 Handle inbox notifications<br/>Integration Admin / Developer"]
  V1_WF_014_9 --> V1_WF_014_10
  V1_WF_014_11["V1-WF-126 Run and export reports<br/>Integration Admin / Developer"]
  V1_WF_014_10 --> V1_WF_014_11
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-028"></a>
## V1-DG-028 Security / Audit Admin

Workflow: [V1-WF-015](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-015). Stage sequence for V1-WF-015.

```mermaid
flowchart TD
  V1_WF_015_1["V1-WF-040 Enter as Security / Audit Admin<br/>Security / Audit Admin"]
  V1_WF_015_2["V1-WF-041 Use the Security / Audit Admin dashboard<br/>Security / Audit Admin"]
  V1_WF_015_1 --> V1_WF_015_2
  V1_WF_015_3["V1-WF-122 Review and export the audit trail<br/>Security / Audit Admin"]
  V1_WF_015_2 --> V1_WF_015_3
  V1_WF_015_4["V1-WF-123 Revoke a session<br/>Security / Audit Admin"]
  V1_WF_015_3 --> V1_WF_015_4
  V1_WF_015_5["V1-WF-124 Wipe a device<br/>Security / Audit Admin"]
  V1_WF_015_4 --> V1_WF_015_5
  V1_WF_015_6["V1-WF-125 Review security events, conflicts, and denied actions<br/>Security / Audit Admin"]
  V1_WF_015_5 --> V1_WF_015_6
  V1_WF_015_7["V1-WF-109 Handle inbox notifications<br/>Security / Audit Admin"]
  V1_WF_015_6 --> V1_WF_015_7
  V1_WF_015_8["V1-WF-126 Run and export reports<br/>Security / Audit Admin"]
  V1_WF_015_7 --> V1_WF_015_8
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-029"></a>
## V1-DG-029 Demonstration actor switching

Workflow: [V1-WF-016](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-016). Stage sequence for V1-WF-016.

```mermaid
flowchart TD
  V1_WF_016_1["V1-WF-039 Open the application for the first time<br/>Company Admin"]
  V1_WF_016_2["V1-WF-040 Switch demonstration actor<br/>Any demonstration actor"]:::handoff
  V1_WF_016_1 --> V1_WF_016_2
  V1_WF_016_3["V1-WF-127 Search across records<br/>Any demonstration actor"]
  V1_WF_016_2 --> V1_WF_016_3
  V1_WF_016_4["V1-WF-043 Find and open a record in a list<br/>Any demonstration actor"]
  V1_WF_016_3 --> V1_WF_016_4
  V1_WF_016_5["V1-WF-044 Edit an existing record<br/>Any demonstration actor"]
  V1_WF_016_4 --> V1_WF_016_5
  V1_WF_016_6["V1-WF-129 Follow a guided test flow<br/>Any demonstration actor"]
  V1_WF_016_5 --> V1_WF_016_6
  V1_WF_016_7["V1-WF-130 Work offline and sync<br/>Employee"]:::handoff
  V1_WF_016_6 --> V1_WF_016_7
  V1_WF_016_8["V1-WF-131 Reset demonstration data<br/>Any demonstration actor"]:::handoff
  V1_WF_016_7 --> V1_WF_016_8
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-030"></a>
## V1-DG-030 Returning visitor

Workflow: [V1-WF-017](V1_ACTOR_WISE_ONBOARDING_FLOWS.md#v1-wf-017). Stage sequence for V1-WF-017.

```mermaid
flowchart TD
  V1_WF_017_1["V1-WF-042 Return to the workspace<br/>Any demonstration actor"]
  V1_WF_017_2["V1-WF-041 Use the actor dashboard<br/>Any demonstration actor"]
  V1_WF_017_1 --> V1_WF_017_2
  V1_WF_017_3["V1-WF-109 Handle inbox notifications<br/>Employee"]:::handoff
  V1_WF_017_2 --> V1_WF_017_3
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-031"></a>
## V1-DG-031 Platform tenant and catalog configuration

Workflow: [V1-WF-018](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-018). Stage sequence for V1-WF-018.

```mermaid
flowchart TD
  V1_WF_018_1["V1-WF-040 Enter as System Super Admin<br/>System Super Admin"]
  V1_WF_018_2["V1-WF-045 Add and publish a catalog module<br/>System Super Admin"]:::partial
  V1_WF_018_1 --> V1_WF_018_2
  V1_WF_018_3["V1-WF-046 Create and activate a subscription plan<br/>System Super Admin"]
  V1_WF_018_2 --> V1_WF_018_3
  V1_WF_018_4["V1-WF-047 Provision a tenant<br/>System Super Admin"]:::partial
  V1_WF_018_3 --> V1_WF_018_4
  V1_WF_018_5["V1-WF-048 Activate a tenant<br/>System Super Admin"]:::partial
  V1_WF_018_4 --> V1_WF_018_5
  V1_WF_018_6["V1-WF-049 Add and activate a platform user<br/>System Super Admin"]
  V1_WF_018_5 --> V1_WF_018_6
  V1_WF_018_7["V1-WF-050 Create and enable a feature flag<br/>System Super Admin"]
  V1_WF_018_6 --> V1_WF_018_7
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-032"></a>
## V1-DG-032 Company, site, and location configuration

Workflow: [V1-WF-019](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-019). Stage sequence for V1-WF-019.

```mermaid
flowchart TD
  V1_WF_019_1["V1-WF-053 Save the company profile<br/>Company Admin"]
  V1_WF_019_2["V1-WF-054 Create a site<br/>Company Admin"]
  V1_WF_019_1 --> V1_WF_019_2
  V1_WF_019_3["V1-WF-055 Add a location to a site<br/>Company Admin"]
  V1_WF_019_2 --> V1_WF_019_3
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-033"></a>
## V1-DG-033 Module configuration

Workflow: [V1-WF-020](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-020). Stage sequence for V1-WF-020.

```mermaid
flowchart TD
  V1_WF_020_1["V1-WF-056 Review and toggle company modules<br/>Company Admin"]:::partial
  V1_WF_020_2["V1-WF-040 Enter as Employee<br/>Employee"]:::handoff
  V1_WF_020_1 --> V1_WF_020_2
  V1_WF_020_3["V1-WF-071 Clock in and out<br/>Employee"]
  V1_WF_020_2 --> V1_WF_020_3
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-034"></a>
## V1-DG-034 Employee registration and user access

Workflow: [V1-WF-021](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-021). Stage sequence for V1-WF-021.

```mermaid
flowchart TD
  V1_WF_021_1["V1-WF-057 Create a role<br/>Company Admin"]:::partial
  V1_WF_021_2["V1-WF-058 Register an employee<br/>Company Admin"]
  V1_WF_021_1 --> V1_WF_021_2
  V1_WF_021_3["V1-WF-059 Activate an employee<br/>Company Admin"]
  V1_WF_021_2 --> V1_WF_021_3
  V1_WF_021_4["V1-WF-060 Create and invite a user<br/>Company Admin"]:::partial
  V1_WF_021_3 --> V1_WF_021_4
  V1_WF_021_5["V1-WF-061 Activate a user<br/>Company Admin"]:::partial
  V1_WF_021_4 --> V1_WF_021_5
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-035"></a>
## V1-DG-035 Workforce and attendance configuration

Workflow: [V1-WF-022](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-022). Stage sequence for V1-WF-022.

```mermaid
flowchart TD
  V1_WF_022_1["V1-WF-040 Enter as HR / Workforce Admin<br/>HR / Workforce Admin"]
  V1_WF_022_2["V1-WF-066 Add a department<br/>HR / Workforce Admin"]
  V1_WF_022_1 --> V1_WF_022_2
  V1_WF_022_3["V1-WF-067 Add a team<br/>HR / Workforce Admin"]
  V1_WF_022_2 --> V1_WF_022_3
  V1_WF_022_4["V1-WF-058 Register an employee<br/>HR / Workforce Admin"]
  V1_WF_022_3 --> V1_WF_022_4
  V1_WF_022_5["V1-WF-059 Activate an employee<br/>HR / Workforce Admin"]
  V1_WF_022_4 --> V1_WF_022_5
  V1_WF_022_6["V1-WF-068 Add a shift template<br/>HR / Workforce Admin"]
  V1_WF_022_5 --> V1_WF_022_6
  V1_WF_022_7["V1-WF-069 Add an attendance policy<br/>HR / Workforce Admin"]:::partial
  V1_WF_022_6 --> V1_WF_022_7
  V1_WF_022_8["V1-WF-070 Add a roster entry<br/>HR / Workforce Admin"]
  V1_WF_022_7 --> V1_WF_022_8
  V1_WF_022_9["V1-WF-040 Enter as Employee<br/>Employee"]:::handoff
  V1_WF_022_8 --> V1_WF_022_9
  V1_WF_022_10["V1-WF-072 View my schedule<br/>Employee"]:::partial
  V1_WF_022_9 --> V1_WF_022_10
  V1_WF_022_11["V1-WF-071 Clock in and out<br/>Employee"]
  V1_WF_022_10 --> V1_WF_022_11
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-036"></a>
## V1-DG-036 Attendance correction loop

Workflow: [V1-WF-023](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-023). Stage sequence for V1-WF-023.

```mermaid
flowchart TD
  V1_WF_023_1["V1-WF-040 Enter as Employee<br/>Employee"]
  V1_WF_023_2["V1-WF-073 Request an attendance correction<br/>Employee"]
  V1_WF_023_1 --> V1_WF_023_2
  V1_WF_023_3["V1-WF-040 Enter as HR / Workforce Admin<br/>HR / Workforce Admin"]:::handoff
  V1_WF_023_2 --> V1_WF_023_3
  V1_WF_023_4["V1-WF-074 Review an attendance correction<br/>HR / Workforce Admin"]
  V1_WF_023_3 --> V1_WF_023_4
  V1_WF_023_5["V1-WF-040 Enter as Employee<br/>Employee"]:::handoff
  V1_WF_023_4 --> V1_WF_023_5
  V1_WF_023_6["V1-WF-109 Handle inbox notifications<br/>Employee"]
  V1_WF_023_5 --> V1_WF_023_6
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-037"></a>
## V1-DG-037 Leave recording and approval

Workflow: [V1-WF-024](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-024). Stage sequence for V1-WF-024.

```mermaid
flowchart TD
  V1_WF_024_1["V1-WF-040 Enter as HR / Workforce Admin<br/>HR / Workforce Admin"]
  V1_WF_024_2["V1-WF-075 Record leave for an employee<br/>HR / Workforce Admin"]
  V1_WF_024_1 --> V1_WF_024_2
  V1_WF_024_3["V1-WF-076 Approve a leave request<br/>HR / Workforce Admin"]
  V1_WF_024_2 --> V1_WF_024_3
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-038"></a>
## V1-DG-038 Task assignment and verification loop

Workflow: [V1-WF-025](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-025). Stage sequence for V1-WF-025.

```mermaid
flowchart TD
  V1_WF_025_1["V1-WF-063 Build a checklist template<br/>Company Admin"]
  V1_WF_025_2["V1-WF-040 Enter as Team Leader / Department Manager<br/>Team Leader / Department Manager"]:::handoff
  V1_WF_025_1 --> V1_WF_025_2
  V1_WF_025_3["V1-WF-079 Assign a task<br/>Team Leader / Department Manager"]
  V1_WF_025_2 --> V1_WF_025_3
  V1_WF_025_4["V1-WF-040 Enter as Employee<br/>Employee"]:::handoff
  V1_WF_025_3 --> V1_WF_025_4
  V1_WF_025_5["V1-WF-080 Execute a task<br/>Employee"]
  V1_WF_025_4 --> V1_WF_025_5
  V1_WF_025_6["V1-WF-040 Enter as Team Leader / Department Manager<br/>Team Leader / Department Manager"]:::handoff
  V1_WF_025_5 --> V1_WF_025_6
  V1_WF_025_7["V1-WF-081 Verify a completed task<br/>Team Leader / Department Manager"]
  V1_WF_025_6 --> V1_WF_025_7
  V1_WF_025_8["V1-WF-082 Review team workload<br/>Team Leader / Department Manager"]
  V1_WF_025_7 --> V1_WF_025_8
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-039"></a>
## V1-DG-039 Housekeeping cleaning and inspection loop

Workflow: [V1-WF-026](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-026). Stage sequence for V1-WF-026.

```mermaid
flowchart TD
  V1_WF_026_1["V1-WF-040 Enter as Housekeeping Supervisor<br/>Housekeeping Supervisor"]
  V1_WF_026_2["V1-WF-091 Add a consumable stock item<br/>Housekeeping Supervisor"]
  V1_WF_026_1 --> V1_WF_026_2
  V1_WF_026_3["V1-WF-084 Assign rooms for cleaning<br/>Housekeeping Supervisor"]
  V1_WF_026_2 --> V1_WF_026_3
  V1_WF_026_4["V1-WF-040 Enter as Housekeeping Staff<br/>Housekeeping Staff"]:::handoff
  V1_WF_026_3 --> V1_WF_026_4
  V1_WF_026_5["V1-WF-085 Clean an assigned room<br/>Housekeeping Staff"]
  V1_WF_026_4 --> V1_WF_026_5
  V1_WF_026_6["V1-WF-040 Enter as Housekeeping Supervisor<br/>Housekeeping Supervisor"]:::handoff
  V1_WF_026_5 --> V1_WF_026_6
  V1_WF_026_7["V1-WF-086 Inspect a cleaned room<br/>Housekeeping Supervisor"]
  V1_WF_026_6 --> V1_WF_026_7
  V1_WF_026_8["V1-WF-087 Review housekeeping workload<br/>Housekeeping Supervisor"]
  V1_WF_026_7 --> V1_WF_026_8
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-040"></a>
## V1-DG-040 Facility service request and work order loop

Workflow: [V1-WF-027](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-027). Stage sequence for V1-WF-027.

```mermaid
flowchart TD
  V1_WF_027_1["V1-WF-040 Enter as Employee<br/>Employee"]
  V1_WF_027_2["V1-WF-092 Submit a service request<br/>Employee"]
  V1_WF_027_1 --> V1_WF_027_2
  V1_WF_027_3["V1-WF-040 Enter as Facility Supervisor / Manager<br/>Facility Supervisor / Manager"]:::handoff
  V1_WF_027_2 --> V1_WF_027_3
  V1_WF_027_4["V1-WF-093 Triage a service request<br/>Facility Supervisor / Manager"]
  V1_WF_027_3 --> V1_WF_027_4
  V1_WF_027_5["V1-WF-094 Dispatch a work order<br/>Facility Supervisor / Manager"]
  V1_WF_027_4 --> V1_WF_027_5
  V1_WF_027_6["V1-WF-040 Enter as Facility Technician<br/>Facility Technician"]:::handoff
  V1_WF_027_5 --> V1_WF_027_6
  V1_WF_027_7["V1-WF-095 Execute a work order<br/>Facility Technician"]
  V1_WF_027_6 --> V1_WF_027_7
  V1_WF_027_8["V1-WF-040 Enter as Facility Supervisor / Manager<br/>Facility Supervisor / Manager"]:::handoff
  V1_WF_027_7 --> V1_WF_027_8
  V1_WF_027_9["V1-WF-096 Verify a work order<br/>Facility Supervisor / Manager"]
  V1_WF_027_8 --> V1_WF_027_9
  V1_WF_027_10["V1-WF-100 Monitor SLA and technician workload<br/>Facility Supervisor / Manager"]
  V1_WF_027_9 --> V1_WF_027_10
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-041"></a>
## V1-DG-041 Meeting to task loop

Workflow: [V1-WF-028](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-028). Stage sequence for V1-WF-028.

```mermaid
flowchart TD
  V1_WF_028_1["V1-WF-040 Enter as Meeting Organizer / Manager<br/>Meeting Organizer / Manager"]
  V1_WF_028_2["V1-WF-101 Schedule a meeting<br/>Meeting Organizer / Manager"]
  V1_WF_028_1 --> V1_WF_028_2
  V1_WF_028_3["V1-WF-102 Record minutes and convert an action item<br/>Meeting Organizer / Manager"]
  V1_WF_028_2 --> V1_WF_028_3
  V1_WF_028_4["V1-WF-040 Enter as Employee<br/>Employee"]:::handoff
  V1_WF_028_3 --> V1_WF_028_4
  V1_WF_028_5["V1-WF-103 View a meeting as a participant<br/>Employee"]
  V1_WF_028_4 --> V1_WF_028_5
  V1_WF_028_6["V1-WF-080 Execute a task<br/>Employee"]
  V1_WF_028_5 --> V1_WF_028_6
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-042"></a>
## V1-DG-042 Approval configuration and decision

Workflow: [V1-WF-029](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-029). Stage sequence for V1-WF-029.

```mermaid
flowchart TD
  V1_WF_029_1["V1-WF-062 Add an approval rule<br/>Company Admin"]:::partial
  V1_WF_029_2["V1-WF-040 Enter as Approver / Verifier<br/>Approver / Verifier"]:::handoff
  V1_WF_029_1 --> V1_WF_029_2
  V1_WF_029_3["V1-WF-104 Decide an approval<br/>Approver / Verifier"]
  V1_WF_029_2 --> V1_WF_029_3
  V1_WF_029_4["V1-WF-105 Review decision history<br/>Approver / Verifier"]
  V1_WF_029_3 --> V1_WF_029_4
  V1_WF_029_5["V1-WF-040 Enter as Security / Audit Admin<br/>Security / Audit Admin"]:::handoff
  V1_WF_029_4 --> V1_WF_029_5
  V1_WF_029_6["V1-WF-122 Review and export the audit trail<br/>Security / Audit Admin"]
  V1_WF_029_5 --> V1_WF_029_6
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-043"></a>
## V1-DG-043 Communications configuration

Workflow: [V1-WF-030](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-030). Stage sequence for V1-WF-030.

```mermaid
flowchart TD
  V1_WF_030_1["V1-WF-112 Maintain notification templates<br/>Company Admin"]:::partial
  V1_WF_030_2["V1-WF-040 Enter as Employee<br/>Employee"]:::handoff
  V1_WF_030_1 --> V1_WF_030_2
  V1_WF_030_3["V1-WF-113 Set notification preferences<br/>Employee"]
  V1_WF_030_2 --> V1_WF_030_3
  V1_WF_030_4["V1-WF-040 Enter as Company Admin<br/>Company Admin"]:::handoff
  V1_WF_030_3 --> V1_WF_030_4
  V1_WF_030_5["V1-WF-110 Publish an announcement<br/>Company Admin"]
  V1_WF_030_4 --> V1_WF_030_5
  V1_WF_030_6["V1-WF-040 Enter as Employee<br/>Employee"]:::handoff
  V1_WF_030_5 --> V1_WF_030_6
  V1_WF_030_7["V1-WF-109 Handle inbox notifications<br/>Employee"]
  V1_WF_030_6 --> V1_WF_030_7
  V1_WF_030_8["V1-WF-111 Read announcements<br/>Employee"]
  V1_WF_030_7 --> V1_WF_030_8
  V1_WF_030_9["V1-WF-040 Enter as Company Admin<br/>Company Admin"]:::handoff
  V1_WF_030_8 --> V1_WF_030_9
  V1_WF_030_10["V1-WF-114 Review delivery logs<br/>Company Admin"]
  V1_WF_030_9 --> V1_WF_030_10
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-044"></a>
## V1-DG-044 Integration configuration

Workflow: [V1-WF-031](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-031). Stage sequence for V1-WF-031.

```mermaid
flowchart TD
  V1_WF_031_1["V1-WF-040 Enter as Integration Admin / Developer<br/>Integration Admin / Developer"]
  V1_WF_031_2["V1-WF-115 Configure and enable an integration<br/>Integration Admin / Developer"]:::partial
  V1_WF_031_1 --> V1_WF_031_2
  V1_WF_031_3["V1-WF-118 Add a field mapping<br/>Integration Admin / Developer"]:::partial
  V1_WF_031_2 --> V1_WF_031_3
  V1_WF_031_4["V1-WF-119 Add a sync rule<br/>Integration Admin / Developer"]:::partial
  V1_WF_031_3 --> V1_WF_031_4
  V1_WF_031_5["V1-WF-116 Create an API client<br/>Integration Admin / Developer"]:::partial
  V1_WF_031_4 --> V1_WF_031_5
  V1_WF_031_6["V1-WF-117 Register a webhook<br/>Integration Admin / Developer"]:::partial
  V1_WF_031_5 --> V1_WF_031_6
  V1_WF_031_7["V1-WF-120 Retry an integration event<br/>Integration Admin / Developer"]
  V1_WF_031_6 --> V1_WF_031_7
  V1_WF_031_8["V1-WF-121 Review API usage<br/>Integration Admin / Developer"]
  V1_WF_031_7 --> V1_WF_031_8
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```

<a id="v1-dg-045"></a>
## V1-DG-045 Site oversight and reporting

Workflow: [V1-WF-032](V1_BUSINESS_CONFIGURATION_FLOWS.md#v1-wf-032). Stage sequence for V1-WF-032.

```mermaid
flowchart TD
  V1_WF_032_1["V1-WF-040 Enter as Property / Site Manager<br/>Property / Site Manager"]
  V1_WF_032_2["V1-WF-106 Review site workforce and attendance<br/>Property / Site Manager"]:::partial
  V1_WF_032_1 --> V1_WF_032_2
  V1_WF_032_3["V1-WF-107 Reassign a site task<br/>Property / Site Manager"]
  V1_WF_032_2 --> V1_WF_032_3
  V1_WF_032_4["V1-WF-108 Monitor site housekeeping and facility<br/>Property / Site Manager"]
  V1_WF_032_3 --> V1_WF_032_4
  V1_WF_032_5["V1-WF-126 Run and export reports<br/>Property / Site Manager"]
  V1_WF_032_4 --> V1_WF_032_5
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef partial fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
```
