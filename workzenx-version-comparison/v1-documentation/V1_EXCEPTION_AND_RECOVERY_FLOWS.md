# WorkzenX V1 Exception and Recovery Flows

Each exception explains what triggers it, what the user sees, what is prevented, who resolves it, how to recover, and where the journey resumes.

Related documents: [V1_MASTER_END_TO_END_ONBOARDING_FLOW](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md) · [V1_ACTOR_WISE_ONBOARDING_FLOWS](V1_ACTOR_WISE_ONBOARDING_FLOWS.md) · [V1_BUSINESS_CONFIGURATION_FLOWS](V1_BUSINESS_CONFIGURATION_FLOWS.md) · [V1_ONBOARDING_FLOW_DIAGRAMS](V1_ONBOARDING_FLOW_DIAGRAMS.md) · [Interactive guide](V1_COMPLETE_ONBOARDING_GUIDE.html) · [Coverage register](V1_ONBOARDING_COVERAGE_AND_GAPS.csv) · [Evidence register](V1_SOURCE_AND_EVIDENCE_REGISTER.csv)

Reading guide: arrows (->) show the order of actions. **[HANDOFF]** marks a change of actor, which in V1 is made with the Actor selector. **[PARTIAL]** marks a stage that is only partly implemented. **[BLOCKED]** marks a stage that cannot be completed. Verification status, evidence basis, and evidence references are in the collapsible technical notes.

<a id="index"></a>
## Workflow index

### Recovery workflows

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-033](#v1-wf-033) | Restore a suspended tenant | Recovery | Partially implemented |
| [V1-WF-034](#v1-wf-034) | Restore a suspended user | Recovery | Implemented but not runtime-verified |
| [V1-WF-035](#v1-wf-035) | Reinstate a suspended employee | Recovery | Implemented but not runtime-verified |
| [V1-WF-036](#v1-wf-036) | Invite a user saved without an invitation | Recovery | Partially implemented |
| [V1-WF-037](#v1-wf-037) | Finish an integration after the wizard resets | Recovery | Partially implemented |
| [V1-WF-038](#v1-wf-038) | Restore the demonstration workspace | Recovery | Implemented but not runtime-verified |

### Session

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-132](#v1-wf-132) | Stored demonstration data is unreadable | Exception | Implemented but not runtime-verified |
| [V1-WF-155](#v1-wf-155) | Mock API is disabled | Exception | Blocked or incomplete |

### Access

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-133](#v1-wf-133) | Page is outside the actor access | Exception | Implemented and runtime-verified |
| [V1-WF-134](#v1-wf-134) | Unknown address | Exception | Implemented but not runtime-verified |
| [V1-WF-135](#v1-wf-135) | Record is outside the actor data scope | Exception | Implemented but not runtime-verified |
| [V1-WF-136](#v1-wf-136) | Action without permission | Exception | Implemented but not runtime-verified |

### Forms

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-137](#v1-wf-137) | Missing or invalid form input | Exception | Implemented and runtime-verified |
| [V1-WF-138](#v1-wf-138) | Duplicate identifier | Exception | Implemented and runtime-verified |
| [V1-WF-139](#v1-wf-139) | End before start | Exception | Implemented but not runtime-verified |

### Workflow

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-140](#v1-wf-140) | Required comment is missing | Exception | Implemented but not runtime-verified |
| [V1-WF-141](#v1-wf-141) | Required checklist items are incomplete | Exception | Implemented but not runtime-verified |
| [V1-WF-142](#v1-wf-142) | Record changed before saving | Recovery | Implemented but not runtime-verified |

### General

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-143](#v1-wf-143) | No records in the current view | Exception | Implemented but not runtime-verified |
| [V1-WF-153](#v1-wf-153) | Queued offline action conflicts | Recovery | Partially implemented |
| [V1-WF-154](#v1-wf-154) | QA simulation is active | Recovery | Implemented but not runtime-verified |

### Company

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-144](#v1-wf-144) | Module is not entitled | Exception | Blocked or incomplete |

### Attendance

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-145](#v1-wf-145) | Clock action refused | Exception | Implemented but not runtime-verified |
| [V1-WF-146](#v1-wf-146) | Employee cannot request leave | Exception | Blocked or incomplete |

### Housekeeping

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-147](#v1-wf-147) | No rooms available to assign | Exception | Partially implemented |

### Facility

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-148](#v1-wf-148) | Asset code not found | Exception | Implemented but not runtime-verified |

### Meetings

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-149](#v1-wf-149) | Meeting room conflict | Exception | Implemented but not runtime-verified |

### Integrations

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [V1-WF-150](#v1-wf-150) | Integration wizard resets after saving | Recovery | Partially implemented |
| [V1-WF-151](#v1-wf-151) | Connection test fails | Exception | Implemented but not runtime-verified |
| [V1-WF-152](#v1-wf-152) | One-time secret is not displayed | Exception | Partially implemented |

<a id="v1-wf-033"></a>
## V1-WF-033 Restore a suspended tenant

**Actor:** System Super Admin  
**Workflow type:** Recovery  

Return a SUSPENDED tenant record to ACTIVE.

**Sequence**

[V1-WF-033.1](#v1-wf-033-1) Enter as System Super Admin (System Super Admin)  
-> **[PARTIAL]** [V1-WF-033.2](#v1-wf-033-2) Reactivate a suspended tenant (System Super Admin)

<a id="v1-wf-033-1"></a>
### V1-WF-033.1 Enter as System Super Admin

Shared stage [V1-WF-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-040) · System Super Admin · `Any route -> /` · Entry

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
  - [V1-WF-133](#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-019](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-019), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-084)

</details>

<a id="v1-wf-033-2"></a>
### V1-WF-033.2 Reactivate a suspended tenant

Shared stage [V1-WF-048](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-048) · System Super Admin · `/m/tenants -> /m/tenants/:id` · Platform administration

**In this journey:** Use Activate tenant on the SUSPENDED record.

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
| Selection criteria | A SUSPENDED tenant. |
| Validation rules | Allowed only from PROVISIONING or SUSPENDED. The record version must be current. |
| Preconditions | A SUSPENDED tenant exists. |
| Permission requirements | platform.tenant.manage |
| System response | The action dialog closes and the detail page shows ACTIVE. |
| State transitions | SUSPENDED -&gt; ACTIVE |
| Record changes | The tenants record status, version, and workflow history are updated, and an audit event tenants.activate is written. |
| Next screen | Record detail (/m/tenants/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | The tenant record shows ACTIVE. |

- Alternative paths
  - Suspend tenant moves ACTIVE to SUSPENDED and requires a comment. Activate tenant restores a SUSPENDED tenant.
- Exceptions and recovery
  - [V1-WF-142](#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid

Verification: Partially implemented (Source-inferred for SUSPENDED; Activate tenant was runtime-verified from PROVISIONING). Evidence: [V1-EV-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-040), [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

**Completion:** The tenant is ACTIVE.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** 1 of 2 phases runtime-verified; the remainder are source-inferred
- **Evidence:** [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-019](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-019), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-084), [V1-EV-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-040), [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts; src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-001](#v1-fb-001), [V1-FB-007](#v1-fb-007), [V1-FB-037](#v1-fb-037), [V1-FB-003](#v1-fb-003), [V1-FB-020](#v1-fb-020)

</details>

<details><summary>V1-FB-001 — Authentication and sign-in (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-06, ST-35, AC-12
- **V1 behavior:** V1 has no sign-in, credential, or sign-out. Identity is one of 14 fixed personas chosen in the header Actor selector.
- **Effect on the V1 journey:** Every actor is entered directly. There is no authenticated session to start or end.
- **Evidence:** [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<details><summary>V1-FB-037 — Configuration authority grants (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-15
- **V1 behavior:** Each persona has a fixed permission set. Administrative authority is obtained by selecting the matching persona.
- **Effect on the V1 journey:** There is no grant step.
- **Evidence:** [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083)

</details>

<details><summary>V1-FB-003 — Tenant provisioning creates only a tenant record (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-03, ST-04, ST-05, AC-02
- **V1 behavior:** Provision tenant stores a tenants record with a new companyId and status PROVISIONING. Activate tenant changes its status. No company, administrator, subscription, or module configuration is created for it.
- **Effect on the V1 journey:** The new tenant cannot be entered or configured. All company work remains in the seeded Harborline company.
- **Evidence:** [V1-EV-039](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-039), [V1-EV-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-040), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-096](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-096), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099)

</details>

<details><summary>V1-FB-020 — User and tenant status enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** RC-03, RC-10
- **V1 behavior:** Suspending a user or tenant changes the record status. The matching persona still opens and operates.
- **Effect on the V1 journey:** Lifecycle status is recorded but does not restrict persona access.
- **Evidence:** [V1-EV-066](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-066), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082)

</details>

[Back to index](#index)

<a id="v1-wf-034"></a>
## V1-WF-034 Restore a suspended user

**Actor:** Company Admin  
**Workflow type:** Recovery  

Return a SUSPENDED user record to ACTIVE.

**Sequence**

[V1-WF-034.1](#v1-wf-034-1) Reactivate a user (Company Admin)

<a id="v1-wf-034-1"></a>
### V1-WF-034.1 Reactivate a user

Shared stage [V1-WF-061](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-061) · Company Admin · `/m/users -> /m/users/:id` · Employee onboarding

**In this journey:** Use Reactivate on the SUSPENDED record.

<details><summary>Show the screen-level actions</summary>

Open Users in the sidebar  
-> Click Open on the SUSPENDED user  
-> Click Reactivate  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Users &gt; Open &gt; Reactivate |
| Route | `/m/users -> /m/users/:id` |
| Buttons | Open; Reactivate; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A SUSPENDED user. |
| Validation rules | Allowed only from SUSPENDED. |
| Preconditions | A SUSPENDED user exists. |
| Permission requirements | core.user.manage |
| System response | The action dialog closes and the detail page shows ACTIVE. |
| State transitions | SUSPENDED -&gt; ACTIVE |
| Record changes | The users record status and workflow history are updated. |
| Next screen | Record detail (/m/users/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The user record shows ACTIVE. |

- Alternative paths
  - Suspend moves ACTIVE to SUSPENDED and Reactivate restores ACTIVE.
- Exceptions and recovery
  - [V1-WF-142](#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid

Verification: Implemented but not runtime-verified (Source-inferred). Evidence: [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

**Completion:** The user is ACTIVE.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** 0 of 1 phases runtime-verified; the remainder are source-inferred
- **Evidence:** [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-006](#v1-fb-006), [V1-FB-007](#v1-fb-007), [V1-FB-020](#v1-fb-020)

</details>

<details><summary>V1-FB-006 — User invitation and acceptance (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-32, ST-33, BZ-10
- **V1 behavior:** Create user with Send invite stores INVITED. The Company Admin then clicks Activate on the same record. No invitation message, link, or acceptance screen exists.
- **Effect on the V1 journey:** Activation is an administrative status change performed by the administrator.
- **Evidence:** [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<details><summary>V1-FB-020 — User and tenant status enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** RC-03, RC-10
- **V1 behavior:** Suspending a user or tenant changes the record status. The matching persona still opens and operates.
- **Effect on the V1 journey:** Lifecycle status is recorded but does not restrict persona access.
- **Evidence:** [V1-EV-066](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-066), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082)

</details>

[Back to index](#index)

<a id="v1-wf-035"></a>
## V1-WF-035 Reinstate a suspended employee

**Actor:** HR / Workforce Admin  
**Workflow type:** Recovery  

Return a SUSPENDED employee to ACTIVE.

**Sequence**

[V1-WF-035.1](#v1-wf-035-1) Enter as HR / Workforce Admin (HR / Workforce Admin)  
-> [V1-WF-035.2](#v1-wf-035-2) Reinstate an employee (HR / Workforce Admin)

<a id="v1-wf-035-1"></a>
### V1-WF-035.1 Enter as HR / Workforce Admin

Shared stage [V1-WF-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-040) · HR / Workforce Admin · `Any route -> /` · Entry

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
  - [V1-WF-133](#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-023](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-023), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-084)

</details>

<a id="v1-wf-035-2"></a>
### V1-WF-035.2 Reinstate an employee

Shared stage [V1-WF-059](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-059) · HR / Workforce Admin · `/m/employees -> /m/employees/:id` · Employee onboarding

**In this journey:** Use Reinstate on the SUSPENDED record.

<details><summary>Show the screen-level actions</summary>

Open Employees in the sidebar  
-> Click Open on the SUSPENDED employee  
-> Click Reinstate  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Employees &gt; Open &gt; Reinstate |
| Route | `/m/employees -> /m/employees/:id` |
| Buttons | Open; Reinstate; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A SUSPENDED employee. |
| Validation rules | Allowed only from SUSPENDED. |
| Preconditions | A SUSPENDED employee exists. |
| Permission requirements | workforce.employee.update |
| System response | The action dialog closes and the detail page shows ACTIVE. |
| State transitions | SUSPENDED -&gt; ACTIVE |
| Record changes | The employees record status and workflow history are updated. |
| Next screen | Record detail (/m/employees/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The employee is ACTIVE and appears in employee selections. |

- Alternative paths
  - Company Admin can perform the same steps from Employees.
- Exceptions and recovery
  - [V1-WF-142](#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid

Verification: Implemented but not runtime-verified (Source-inferred). Evidence: [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

**Completion:** The employee is ACTIVE.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** 1 of 2 phases runtime-verified; the remainder are source-inferred
- **Evidence:** [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-023](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-023), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-084), [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts; src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-001](#v1-fb-001), [V1-FB-007](#v1-fb-007), [V1-FB-037](#v1-fb-037)

</details>

<details><summary>V1-FB-001 — Authentication and sign-in (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-06, ST-35, AC-12
- **V1 behavior:** V1 has no sign-in, credential, or sign-out. Identity is one of 14 fixed personas chosen in the header Actor selector.
- **Effect on the V1 journey:** Every actor is entered directly. There is no authenticated session to start or end.
- **Evidence:** [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<details><summary>V1-FB-037 — Configuration authority grants (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-15
- **V1 behavior:** Each persona has a fixed permission set. Administrative authority is obtained by selecting the matching persona.
- **Effect on the V1 journey:** There is no grant step.
- **Evidence:** [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083)

</details>

[Back to index](#index)

<a id="v1-wf-036"></a>
## V1-WF-036 Invite a user saved without an invitation

**Actor:** Company Admin  
**Workflow type:** Recovery  

Move a CREATED user to INVITED and then ACTIVE.

**Sequence**

[V1-WF-036.1](#v1-wf-036-1) Send the invitation (Company Admin)  
-> **[PARTIAL]** [V1-WF-036.2](#v1-wf-036-2) Activate a user (Company Admin)

<a id="v1-wf-036-1"></a>
### V1-WF-036.1 Send the invitation

Shared stage [V1-WF-061](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-061) · Company Admin · `/m/users -> /m/users/:id` · Employee onboarding

**In this journey:** Use Send invite on the CREATED record.

<details><summary>Show the screen-level actions</summary>

Open Users in the sidebar  
-> Click Open on the CREATED user  
-> Click Send invite  
-> Optionally enter a Comment  
-> Click OK  
-> The record status becomes INVITED  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting point | Dashboard (/) |
| Navigation path | Sidebar &gt; Users &gt; Open &gt; Send invite |
| Route | `/m/users -> /m/users/:id` |
| Buttons | Open; Send invite; OK; Cancel |
| Form fields | Comment (optional) |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | A CREATED user. |
| Validation rules | Allowed from CREATED or INVITED. |
| Preconditions | A CREATED user exists. |
| Permission requirements | core.user.manage |
| System response | The user shows INVITED. |
| State transitions | CREATED -&gt; INVITED |
| Record changes | The users record status is updated. No message is sent. |
| Next screen | Record detail (/m/users/:id) |
| Next responsible actor | Company Admin |
| Completion condition | The user is INVITED. |

- Alternative paths
  - Suspend moves ACTIVE to SUSPENDED and Reactivate restores ACTIVE.
- Exceptions and recovery
  - [V1-WF-142](#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid

Verification: Implemented but not runtime-verified (Source-inferred). Evidence: [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-wf-036-2"></a>
### V1-WF-036.2 Activate a user

Shared stage [V1-WF-061](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-061) · Company Admin · `/m/users -> /m/users/:id` · Employee onboarding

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
  - [V1-WF-142](#v1-wf-142) Record changed before saving -> Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid

Verification: Partially implemented (Runtime-verified). Evidence: [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

**Completion:** The user is ACTIVE.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** 1 of 2 phases runtime-verified; the remainder are source-inferred
- **Evidence:** [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044)
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts; src/store/api.ts
- **Functional boundaries:** [V1-FB-006](#v1-fb-006), [V1-FB-007](#v1-fb-007), [V1-FB-020](#v1-fb-020)

</details>

<details><summary>V1-FB-006 — User invitation and acceptance (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-32, ST-33, BZ-10
- **V1 behavior:** Create user with Send invite stores INVITED. The Company Admin then clicks Activate on the same record. No invitation message, link, or acceptance screen exists.
- **Effect on the V1 journey:** Activation is an administrative status change performed by the administrator.
- **Evidence:** [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<details><summary>V1-FB-020 — User and tenant status enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** RC-03, RC-10
- **V1 behavior:** Suspending a user or tenant changes the record status. The matching persona still opens and operates.
- **Effect on the V1 journey:** Lifecycle status is recorded but does not restrict persona access.
- **Evidence:** [V1-EV-066](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-066), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082)

</details>

[Back to index](#index)

<a id="v1-wf-037"></a>
## V1-WF-037 Finish an integration after the wizard resets

**Actor:** Integration Admin / Developer  
**Workflow type:** Recovery  

Complete testing and enabling from the integration detail page.

**Sequence**

[V1-WF-037.1](#v1-wf-037-1) Enter as Integration Admin / Developer (Integration Admin / Developer)  
-> **[PARTIAL]** [V1-WF-037.2](#v1-wf-037-2) Configure and enable an integration (Integration Admin / Developer)

<a id="v1-wf-037-1"></a>
### V1-WF-037.1 Enter as Integration Admin / Developer

Shared stage [V1-WF-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-040) · Integration Admin / Developer · `Any route -> /` · Entry

<details><summary>Show the screen-level actions</summary>

Click the Actor selector in the header  
-> Choose "Integration Admin / Developer · COMPANY"  
-> The system shows "Switched to Integration Admin / Developer"  
-> The Integration Admin / Developer sidebar and dashboard open  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting point | Any page in the workspace |
| Navigation path | Header &gt; Actor |
| Route | `Any route -> /` |
| Buttons | Actor selector |
| Form fields | Actor (choose "Integration Admin / Developer · COMPANY") |
| Required and conditional inputs | No unconditionally required inputs. No conditional inputs. |
| Selection criteria | All 14 personas are always available. |
| Validation rules | An unknown stored actor falls back to Company Admin. |
| Preconditions | The demonstration workspace is loaded. |
| Permission requirements | None |
| System response | The workspace reloads for the chosen persona and opens its dashboard. |
| State transitions | Previous actor -&gt; selected actor |
| Record changes | workzenx.demo.actor stores the selected actor id. Business records are unchanged. |
| Next screen | Dashboard (/) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The Integration Admin / Developer dashboard is shown. |

- Alternative paths
  - Test Flows offers Switch to actor for each guided step.
- Exceptions and recovery
  - [V1-WF-133](#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-154](#v1-wf-154) QA simulation is active -> Click Dev / QA -&gt; Turn off the active switch

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-033](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-033), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-084)

</details>

<a id="v1-wf-037-2"></a>
### V1-WF-037.2 Configure and enable an integration

Shared stage [V1-WF-115](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-115) · Integration Admin / Developer · `/connect/apps -> /connect/apps/new -> /m/integrations/:id` · Integrations

<details><summary>Show the screen-level actions</summary>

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
  - [V1-WF-150](#v1-wf-150) Integration wizard resets after saving -> Open Connected apps -&gt; Click Open on the saved integration -&gt; Click Test connection -&gt; Click Enable and confirm with OK
  - [V1-WF-151](#v1-wf-151) Connection test fails -> Click Open wizard -&gt; Enter new Credentials and click Save and continue -&gt; Return to the integration detail -&gt; Click Test connection

Verification: Partially implemented (Runtime-verified). Evidence: [V1-EV-057](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-057), [V1-EV-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-113), [V1-EV-125](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-125), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086)

</details>

**Completion:** The integration is HEALTHY.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-033](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-033), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-084), [V1-EV-057](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-057), [V1-EV-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-113), [V1-EV-125](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-125)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/auth/actors.ts; src/nav/menus.ts; src/pages/ConnectPages.tsx; src/store/connect.ts
- **Functional boundaries:** [V1-FB-001](#v1-fb-001), [V1-FB-007](#v1-fb-007), [V1-FB-037](#v1-fb-037), [V1-FB-027](#v1-fb-027), [V1-FB-028](#v1-fb-028)

</details>

<details><summary>V1-FB-001 — Authentication and sign-in (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-06, ST-35, AC-12
- **V1 behavior:** V1 has no sign-in, credential, or sign-out. Identity is one of 14 fixed personas chosen in the header Actor selector.
- **Effect on the V1 journey:** Every actor is entered directly. There is no authenticated session to start or end.
- **Evidence:** [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<details><summary>V1-FB-037 — Configuration authority grants (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-15
- **V1 behavior:** Each persona has a fixed permission set. Administrative authority is obtained by selecting the matching persona.
- **Effect on the V1 journey:** There is no grant step.
- **Evidence:** [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083)

</details>

<details><summary>V1-FB-027 — Page state resets after each save (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Interface behavior
- **V1 behavior:** Each data write refreshes the workspace cache and briefly replaces the page with a loading skeleton, which clears local page state. The integration wizard returns to its first step, and the one-time API client and webhook secret dialogs do not appear.
- **Effect on the V1 journey:** Records are saved, but follow-on steps held in page state are lost.
- **Evidence:** [V1-EV-057](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-057), [V1-EV-074](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-074), [V1-EV-078](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-078), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-113)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-125)

</details>

[Back to index](#index)

<a id="v1-wf-038"></a>
## V1-WF-038 Restore the demonstration workspace

**Actor:** Any demonstration actor  
**Workflow type:** Recovery  

Return all records to the seed.

**Sequence**

[V1-WF-038.1](#v1-wf-038-1) Reset demonstration data (Any demonstration actor)  
-> [V1-WF-038.2](#v1-wf-038-2) Use the actor dashboard (Any demonstration actor)

<a id="v1-wf-038-1"></a>
### V1-WF-038.1 Reset demonstration data

Shared stage [V1-WF-131](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-131) · Any demonstration actor · `Current route -> /` · Shared

<details><summary>Show the screen-level actions</summary>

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

Verification: Implemented and runtime-verified (Runtime-verified). Evidence: [V1-EV-060](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-060), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-118](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-118)

</details>

<a id="v1-wf-038-2"></a>
### V1-WF-038.2 Use the actor dashboard

Shared stage [V1-WF-041](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-041) · Any demonstration actor · `/` · Entry

<details><summary>Show the screen-level actions</summary>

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
  - [V1-WF-133](#v1-wf-133) Page is outside the actor access -> Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again
  - [V1-WF-134](#v1-wf-134) Unknown address -> Click Back to My Dashboard -&gt; Navigate with the sidebar

Verification: Implemented but not runtime-verified (Route rendered at runtime; behavior source-inferred). Evidence: [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-024](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-024), [V1-EV-105](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-105), [V1-EV-120](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-120)

</details>

**Completion:** The seeded workspace is restored.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** 1 of 2 phases runtime-verified; the remainder are source-inferred
- **Evidence:** [V1-EV-060](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-060), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-118](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-118), [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-024](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-024), [V1-EV-105](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-105), [V1-EV-120](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-120)
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/store/db.ts; src/pages/DashboardPage.tsx; src/store/scope.ts
- **Functional boundaries:** [V1-FB-047](#v1-fb-047), [V1-FB-002](#v1-fb-002), [V1-FB-023](#v1-fb-023)

</details>

<details><summary>V1-FB-047 — Invitation expiry, readiness, and entitlement recovery (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** RC-01, RC-02, RC-04, RC-05, RC-06, RC-08, RC-09
- **V1 behavior:** V1 has no expiring invitations, readiness checks, entitlement grants, or sign-in sessions, so these recovery paths have no V1 counterpart.
- **Effect on the V1 journey:** Recovery in V1 uses record lifecycle actions, reloading the page, and Reset Demo Data.
- **Evidence:** [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<details><summary>V1-FB-002 — Clean onboarding scenario (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-01
- **V1 behavior:** V1 always starts from the seeded Harborline Hospitality workspace. Reset Demo Data restores that same seed.
- **Effect on the V1 journey:** A new customer cannot begin from an empty workspace.
- **Evidence:** [V1-EV-060](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-060), [V1-EV-118](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-118), [V1-EV-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-095)

</details>

<details><summary>V1-FB-023 — Global integration monitoring (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Platform administration
- **V1 behavior:** The System Super Admin menu item Global integration monitoring and the Integration failures card open /m/integrationEvents, which requires connect.event.view. The persona lacks that permission and sees 403 Forbidden.
- **Effect on the V1 journey:** Integration events are reachable only by Integration Admin / Developer.
- **Evidence:** [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-084), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-097](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-097)

</details>

[Back to index](#index)

## Session exceptions

<a id="v1-wf-132"></a>
### V1-WF-132 Stored demonstration data is unreadable

Workflow type: Exception · Stages: [V1-WF-039](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-039), [V1-WF-042](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-042)

**Trigger:** The stored workzenx.demo.db.v1 value cannot be parsed or has a schemaVersion other than 9.  
-> **User sees:** The workspace opens with the original seeded data.  
-> **Prevented:** Earlier changes in that browser are discarded.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Continue from the seeded workspace -&gt; Recreate any needed records  
-> **Resumes at:** [V1-WF-039](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-039)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-118](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-118)
- **Source files:** src/store/db.ts
- **Functional boundaries:** [V1-FB-002](#v1-fb-002)

</details>

<details><summary>V1-FB-002 — Clean onboarding scenario (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-01
- **V1 behavior:** V1 always starts from the seeded Harborline Hospitality workspace. Reset Demo Data restores that same seed.
- **Effect on the V1 journey:** A new customer cannot begin from an empty workspace.
- **Evidence:** [V1-EV-060](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-060), [V1-EV-118](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-118), [V1-EV-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-095)

</details>

<a id="v1-wf-155"></a>
### V1-WF-155 Mock API is disabled

Workflow type: Exception · Stages: [V1-WF-039](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-039)

**Trigger:** The application is built with VITE_USE_MOCK_API=false.  
-> **User sees:** 403 Forbidden across the workspace.  
-> **Prevented:** No data is loaded.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Set VITE_USE_MOCK_API=true -&gt; Rebuild or restart the application  
-> **Resumes at:** [V1-WF-039](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-039)

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-129](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-129), [V1-EV-130](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-130), [V1-EV-131](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-131)
- **Source files:** src/services/api/client.ts; src/services/api/cache.ts; src/services/api/http.ts
- **Functional boundaries:** [V1-FB-036](#v1-fb-036)

</details>

<details><summary>V1-FB-036 — Backend API mode (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Backend integration
- **V1 behavior:** docs/API_CONTRACT.md describes a Laravel mapping. When VITE_USE_MOCK_API=false, the call wrapper returns 403 before any request is sent, so the workspace shows 403 Forbidden.
- **Effect on the V1 journey:** V1 operates only with the mock API.
- **Evidence:** [V1-EV-005](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-005), [V1-EV-128](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-128), [V1-EV-129](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-129), [V1-EV-130](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-130)

</details>

## Access exceptions

<a id="v1-wf-133"></a>
### V1-WF-133 Page is outside the actor access

Workflow type: Exception · Stages: [V1-WF-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-040), [V1-WF-041](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-041), [V1-WF-043](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-043), [V1-WF-052](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-052), [V1-WF-104](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-104), [V1-WF-105](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-105), [V1-WF-106](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-106), [V1-WF-109](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-109), [V1-WF-127](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-127)

**Trigger:** The actor opens a route whose permission they do not hold.  
-> **User sees:** 403 Forbidden with "This page is outside the current actor’s access." and Back to My Dashboard.  
-> **Prevented:** The page is not rendered.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Click Back to My Dashboard -&gt; Switch to the actor who holds the permission -&gt; Open the page again  
-> **Resumes at:** [V1-WF-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-040)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-046](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-046), [V1-EV-017](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-017), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-092](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-092)
- **Source files:** src/auth/access.ts; src/components/ForbiddenView.tsx
- **Functional boundaries:** [V1-FB-023](#v1-fb-023), [V1-FB-041](#v1-fb-041), [V1-FB-024](#v1-fb-024), [V1-FB-025](#v1-fb-025)

</details>

<details><summary>V1-FB-023 — Global integration monitoring (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Platform administration
- **V1 behavior:** The System Super Admin menu item Global integration monitoring and the Integration failures card open /m/integrationEvents, which requires connect.event.view. The persona lacks that permission and sees 403 Forbidden.
- **Effect on the V1 journey:** Integration events are reachable only by Integration Admin / Developer.
- **Evidence:** [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-084), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-097](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-097)

</details>

<details><summary>V1-FB-041 — Global search destinations (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Navigation
- **V1 behavior:** Global search returns records the actor can read at service level. The destination route can require a stricter permission: site and location results open /m/sites/:id, which only Company Admin can open, and an Employee asset result opens /m/assets/:id.
- **Effect on the V1 journey:** Some results lead to 403 Forbidden.
- **Evidence:** [V1-EV-128](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-128), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<details><summary>V1-FB-024 — Site manager and team leader approvals (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Approval workflows
- **V1 behavior:** Approvals lists approval records for Property / Site Manager and Team Leader. Approve and Reject require *.approve, so the detail page offers only Print. The Review link for corrections on Attendance exceptions opens a forbidden route.
- **Effect on the V1 journey:** These actors can view approvals but cannot decide them.
- **Evidence:** [V1-EV-049](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-049), [V1-EV-050](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-050), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-110](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-110)

</details>

<details><summary>V1-FB-025 — Approver source preview link (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-23
- **V1 behavior:** The approval decision page shows an inline summary of the source record. Open source preview for leave or a work order opens a route the Approver persona cannot access. The configured work-order approval APR-772 records the decision only and leaves the work order unchanged.
- **Effect on the V1 journey:** The decision itself can still be submitted.
- **Evidence:** [V1-EV-051](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-051), [V1-EV-014](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-014), [V1-EV-109](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-109), [V1-EV-123](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-123), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082)

</details>

<a id="v1-wf-134"></a>
### V1-WF-134 Unknown address

Workflow type: Exception · Stages: [V1-WF-041](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-041)

**Trigger:** The address does not match any V1 route or module.  
-> **User sees:** Page not found with "That address is not part of this workspace."  
-> **Prevented:** No page is rendered.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Click Back to My Dashboard -&gt; Navigate with the sidebar  
-> **Resumes at:** [V1-WF-041](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-041)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-092](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-092)
- **Source files:** src/auth/access.ts; src/components/ForbiddenView.tsx

</details>

<a id="v1-wf-135"></a>
### V1-WF-135 Record is outside the actor data scope

Workflow type: Exception · Stages: [V1-WF-043](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-043)

**Trigger:** The actor opens a record that belongs to another site, team, or employee.  
-> **User sees:** "This record is outside your data scope."  
-> **Prevented:** The record is not shown.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Return to the list -&gt; Switch to an actor whose scope includes the record  
-> **Resumes at:** [V1-WF-043](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-043)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-120](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-120)
- **Source files:** src/store/api.ts; src/store/scope.ts

</details>

<a id="v1-wf-136"></a>
### V1-WF-136 Action without permission

Workflow type: Exception · Stages: [V1-WF-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-044)

**Trigger:** A service call is made without the required permission.  
-> **User sees:** "You do not have permission for this action." or "You do not have permission to create this record."  
-> **Prevented:** The change is refused and a denied action is recorded.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Switch to the actor who holds the permission -&gt; Repeat the action  
-> **Resumes at:** [V1-WF-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-040)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/store/api.ts
- **Functional boundaries:** [V1-FB-031](#v1-fb-031)

</details>

<details><summary>V1-FB-031 — Security events, conflicts, and denied actions (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Security administration
- **V1 behavior:** Security events and sync conflicts are seeded read-only records. Denied actions are appended when a service-level permission check fails. Revoke Session and Wipe Device change record status only.
- **Effect on the V1 journey:** No resolution action exists for security events or conflicts.
- **Evidence:** [V1-EV-064](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-064), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-126](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-126)

</details>

## Forms exceptions

<a id="v1-wf-137"></a>
### V1-WF-137 Missing or invalid form input

Workflow type: Exception · Stages: [V1-WF-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-044), [V1-WF-045](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-045), [V1-WF-046](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-046), [V1-WF-047](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-047), [V1-WF-049](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-049), [V1-WF-050](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-050), [V1-WF-053](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-053), [V1-WF-054](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-054), [V1-WF-055](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-055), [V1-WF-057](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-057), [V1-WF-058](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-058), [V1-WF-060](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-060), [V1-WF-062](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-062), [V1-WF-063](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-063), [V1-WF-066](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-066), [V1-WF-067](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-067), [V1-WF-068](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-068), [V1-WF-069](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-069), [V1-WF-070](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-070), [V1-WF-073](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-073), [V1-WF-075](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-075), [V1-WF-079](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-079), [V1-WF-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-084), [V1-WF-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-085), [V1-WF-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-086), [V1-WF-088](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-088), [V1-WF-089](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-089), [V1-WF-091](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-091), [V1-WF-092](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-092), [V1-WF-093](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-093), [V1-WF-094](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-094), [V1-WF-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-095), [V1-WF-096](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-096), [V1-WF-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-099), [V1-WF-101](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-101), [V1-WF-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-102), [V1-WF-110](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-110), [V1-WF-112](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-112), [V1-WF-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-113), [V1-WF-117](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-117), [V1-WF-118](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-118), [V1-WF-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-119)

**Trigger:** A form is submitted with a missing required field or an invalid value.  
-> **User sees:** "&lt;field&gt; is required." under the field, or "Please correct the highlighted fields."  
-> **Prevented:** The record is not saved.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Correct the highlighted fields -&gt; Submit the form again  
-> **Resumes at:** The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-039](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-039), [V1-EV-100](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-100), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/engines/SchemaForm.tsx; src/store/api.ts

</details>

<a id="v1-wf-138"></a>
### V1-WF-138 Duplicate identifier

Workflow type: Exception · Stages: [V1-WF-049](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-049), [V1-WF-054](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-054), [V1-WF-058](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-058), [V1-WF-060](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-060)

**Trigger:** A site code, employee number, work email, or login email is already used.  
-> **User sees:** A field error such as "Site code must be unique in this company." or "This email is already used."  
-> **Prevented:** The record is not saved.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Enter a different identifier -&gt; Submit the form again  
-> **Resumes at:** The same form

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-042](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-042), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/store/api.ts
- **Functional boundaries:** [V1-FB-046](#v1-fb-046)

</details>

<details><summary>V1-FB-046 — Duplicate tenant and roster detection (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** EX-04
- **V1 behavior:** V1 does not check for a duplicate tenant name or a second roster entry for the same employee and date.
- **Effect on the V1 journey:** Duplicates can be saved. Site codes, employee numbers, and user emails are checked for uniqueness.
- **Evidence:** [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-wf-139"></a>
### V1-WF-139 End before start

Workflow type: Exception · Stages: [V1-WF-075](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-075), [V1-WF-079](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-079), [V1-WF-094](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-094), [V1-WF-101](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-101)

**Trigger:** An end or due value is earlier than the start value.  
-> **User sees:** A field error such as "End date cannot precede start date."  
-> **Prevented:** The record is not saved.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Correct the dates -&gt; Submit the form again  
-> **Resumes at:** The same form

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-015](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-015), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/store/api.ts

</details>

## Workflow exceptions

<a id="v1-wf-140"></a>
### V1-WF-140 Required comment is missing

Workflow type: Exception · Stages: [V1-WF-050](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-050), [V1-WF-051](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-051), [V1-WF-074](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-074), [V1-WF-081](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-081), [V1-WF-104](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-104), [V1-WF-123](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-123), [V1-WF-124](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-124)

**Trigger:** A workflow action that requires a comment is confirmed without one.  
-> **User sees:** "A comment is required for this action." or "A comment is required for this decision."  
-> **Prevented:** The status does not change.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Enter a Comment -&gt; Confirm the action again  
-> **Resumes at:** The same action

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-109](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-109)
- **Source files:** src/store/api.ts; src/engines/StandardDetailPage.tsx; src/pages/ApprovalPages.tsx

</details>

<a id="v1-wf-141"></a>
### V1-WF-141 Required checklist items are incomplete

Workflow type: Exception · Stages: [V1-WF-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-080), [V1-WF-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-085), [V1-WF-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-095)

**Trigger:** A task, cleaning, or work order is submitted with required checklist items unticked.  
-> **User sees:** "Complete every required checklist item before this action."  
-> **Prevented:** The submission is refused.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Tick every required item -&gt; Submit again  
-> **Resumes at:** The same record

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-122](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-122)
- **Source files:** src/store/api.ts; src/store/operations.ts

</details>

<a id="v1-wf-142"></a>
### V1-WF-142 Record changed before saving

Workflow type: Recovery · Stages: [V1-WF-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-044), [V1-WF-048](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-048), [V1-WF-051](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-051), [V1-WF-059](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-059), [V1-WF-061](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-061), [V1-WF-074](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-074), [V1-WF-076](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-076), [V1-WF-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-080), [V1-WF-081](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-081), [V1-WF-090](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-090), [V1-WF-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-102), [V1-WF-107](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-107), [V1-WF-120](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-120), [V1-WF-123](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-123), [V1-WF-124](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-124)

**Trigger:** The record version changed after it was opened, or the action is no longer valid for its status.  
-> **User sees:** The dialog "Record changed—refresh before retry" with Refresh.  
-> **Prevented:** The write is refused.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Click Refresh -&gt; Review the current record -&gt; Repeat the action if it is still valid  
-> **Resumes at:** The reloaded page

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-089](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-089), [V1-EV-129](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-129), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/components/QaToolbar.tsx; src/services/api/client.ts; src/store/api.ts

</details>

## General exceptions

<a id="v1-wf-143"></a>
### V1-WF-143 No records in the current view

Workflow type: Exception · Stages: [V1-WF-043](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-043), [V1-WF-078](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-078), [V1-WF-100](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-100), [V1-WF-105](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-105), [V1-WF-109](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-109), [V1-WF-111](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-111), [V1-WF-126](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-126), [V1-WF-127](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-127)

**Trigger:** A list, queue, or search has no matching records.  
-> **User sees:** An empty message such as "No records match this view."  
-> **Prevented:** Nothing is listed.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Clear the search or filters -&gt; Create a record when the create action is offered  
-> **Resumes at:** [V1-WF-043](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-043)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-101](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-101), [V1-EV-090](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-090)
- **Source files:** src/engines/SchemaList.tsx; src/components/GlobalSearch.tsx

</details>

<a id="v1-wf-153"></a>
### V1-WF-153 Queued offline action conflicts

Workflow type: Recovery · Stages: [V1-WF-071](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-071), [V1-WF-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-085), [V1-WF-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-095), [V1-WF-130](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-130)

**Trigger:** A record changed while an offline action was queued.  
-> **User sees:** "Synced &lt;n&gt;. 1 conflict and 0 failed actions stayed in the queue." or the matching plural form  
-> **Prevented:** The conflicting action is not applied.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Click Sync Now to retry -&gt; Use Reset Demo Data to clear the queue  
-> **Resumes at:** [V1-WF-131](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-131)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-011](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-011), [V1-EV-127](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-127), [V1-EV-089](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-089)
- **Source files:** src/store/offline.ts; src/components/QaToolbar.tsx
- **Functional boundaries:** [V1-FB-044](#v1-fb-044)

</details>

<details><summary>V1-FB-044 — Offline conflicts (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Offline operation
- **V1 behavior:** A queued action that conflicts stays in the offline queue. There is no control to discard a single queued action; Reset Demo Data clears the queue.
- **Effect on the V1 journey:** The pending count remains until the queue is cleared.
- **Evidence:** [V1-EV-011](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-011), [V1-EV-127](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-127), [V1-EV-089](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-089)

</details>

<a id="v1-wf-154"></a>
### V1-WF-154 QA simulation is active

Workflow type: Recovery · Stages: [V1-WF-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-040)

**Trigger:** A Dev / QA switch such as 403 Forbidden or 409 Conflict is on.  
-> **User sees:** Simulated forbidden, empty, slow, or conflict behavior.  
-> **Prevented:** Normal operation is altered.  
-> **Resolved by:** Any demonstration actor  
-> **Recovery:** Click Dev / QA -&gt; Turn off the active switch  
-> **Resumes at:** [V1-WF-041](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-041)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-089](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-089), [V1-EV-129](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-129), [V1-EV-132](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-132)
- **Source files:** src/components/QaToolbar.tsx; src/services/api/client.ts; src/services/api/modes.ts

</details>

## Company exceptions

<a id="v1-wf-144"></a>
### V1-WF-144 Module is not entitled

Workflow type: Exception · Stages: [V1-WF-056](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-056)

**Trigger:** Activate module is used on a module whose entitled flag is off.  
-> **User sees:** "This module is not entitled on the current plan."  
-> **Prevented:** The module stays INACTIVE.  
-> **Resolved by:** Company Admin  
-> **Recovery:** Leave the module inactive; V1 has no screen to grant an entitlement  
-> **Resumes at:** [V1-WF-056](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-056)

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/store/api.ts
- **Functional boundaries:** [V1-FB-004](#v1-fb-004)

</details>

<details><summary>V1-FB-004 — Customer entitlement configuration (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-03, ST-39
- **V1 behavior:** Plans list Included modules and each seeded module configuration carries an entitled flag. No screen grants or withdraws an entitlement, and plan records are not read by other logic.
- **Effect on the V1 journey:** Entitlement is displayed from seed data only.
- **Evidence:** [V1-EV-096](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-096), [V1-EV-104](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-104), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

## Attendance exceptions

<a id="v1-wf-145"></a>
### V1-WF-145 Clock action refused

Workflow type: Exception · Stages: [V1-WF-071](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-071)

**Trigger:** Attendance required is off for the employee, or the action does not match the clock state.  
-> **User sees:** "Attendance is not required for this employee." or a conflict message.  
-> **Prevented:** No attendance event is recorded.  
-> **Resolved by:** HR / Workforce Admin  
-> **Recovery:** Open the employee as HR or Company Admin -&gt; Click Edit and turn on Attendance required -&gt; Click Save changes -&gt; Return to the Employee clock page  
-> **Resumes at:** [V1-WF-071](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-071)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/store/api.ts
- **Functional boundaries:** [V1-FB-018](#v1-fb-018)

</details>

<details><summary>V1-FB-018 — Clock-in availability (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-37, AC-09
- **V1 behavior:** Only the Employee persona holds attendance.clock.execute. Location is a fixed mock coordinate for the selected site.
- **Effect on the V1 journey:** Other personas cannot clock in.
- **Evidence:** [V1-EV-047](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-047), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-106](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-106), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-wf-146"></a>
### V1-WF-146 Employee cannot request leave

Workflow type: Exception · Stages: [V1-WF-072](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-072)

**Trigger:** The Employee clicks Request leave on My schedule.  
-> **User sees:** 403 Forbidden.  
-> **Prevented:** No leave request is created.  
-> **Resolved by:** HR / Workforce Admin  
-> **Recovery:** Click Back to My Dashboard -&gt; Switch to HR / Workforce Admin -&gt; Use Add leave for the employee  
-> **Resumes at:** [V1-WF-075](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-075)

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-046](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-046), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-106](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-106)
- **Source files:** src/auth/access.ts; src/pages/WorkforcePages.tsx
- **Functional boundaries:** [V1-FB-019](#v1-fb-019)

</details>

<details><summary>V1-FB-019 — Employee leave request (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-14.5
- **V1 behavior:** My schedule shows Request leave and links to existing leave. Both routes under /m/leaveRequests require leave.manage, so the Employee persona sees 403 Forbidden. HR can add leave for an employee.
- **Effect on the V1 journey:** Employee-initiated leave is blocked; HR-entered leave works.
- **Evidence:** [V1-EV-046](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-046), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-106](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-106), [V1-EV-103](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-103)

</details>

## Housekeeping exceptions

<a id="v1-wf-147"></a>
### V1-WF-147 No rooms available to assign

Workflow type: Exception · Stages: [V1-WF-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-084)

**Trigger:** No DIRTY room without an open assignment remains.  
-> **User sees:** "No eligible dirty rooms remain for today."  
-> **Prevented:** No assignment can be created.  
-> **Resolved by:** Housekeeping Supervisor  
-> **Recovery:** Finish the open assignments -&gt; Use Reset Demo Data to restore the seeded dirty rooms  
-> **Resumes at:** [V1-WF-131](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-131)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-107](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-107)
- **Source files:** src/pages/OperationsPages.tsx
- **Functional boundaries:** [V1-FB-045](#v1-fb-045)

</details>

<details><summary>V1-FB-045 — Room turnover (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Housekeeping operations
- **V1 behavior:** Assign rooms offers only DIRTY rooms. No action returns a READY room to DIRTY.
- **Effect on the V1 journey:** Once the seeded dirty rooms are cleaned, new assignments require Reset Demo Data.
- **Evidence:** [V1-EV-054](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-054), [V1-EV-107](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-107), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

## Facility exceptions

<a id="v1-wf-148"></a>
### V1-WF-148 Asset code not found

Workflow type: Exception · Stages: [V1-WF-097](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-097)

**Trigger:** The entered asset code matches no asset.  
-> **User sees:** "No asset matches that code."  
-> **Prevented:** No asset is shown.  
-> **Resolved by:** Facility Technician  
-> **Recovery:** Enter a valid code such as QR-CH-01 -&gt; Click Look up  
-> **Resumes at:** [V1-WF-097](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-097)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-122](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-122), [V1-EV-107](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-107)
- **Source files:** src/store/operations.ts; src/pages/OperationsPages.tsx

</details>

## Meetings exceptions

<a id="v1-wf-149"></a>
### V1-WF-149 Meeting room conflict

Workflow type: Exception · Stages: [V1-WF-101](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-101)

**Trigger:** The chosen room is already booked for an overlapping time.  
-> **User sees:** A Room conflict alert and "&lt;reference&gt; already books this room during that time."  
-> **Prevented:** The meeting is not created.  
-> **Resolved by:** Meeting Organizer / Manager  
-> **Recovery:** Choose another room or time -&gt; Click Create meeting again  
-> **Resumes at:** [V1-WF-101](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-101)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-013](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-013), [V1-EV-108](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-108), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/pages/MeetingPages.tsx; src/store/api.ts

</details>

## Integrations exceptions

<a id="v1-wf-150"></a>
### V1-WF-150 Integration wizard resets after saving

Workflow type: Recovery · Stages: [V1-WF-115](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-115)

**Trigger:** Save and continue stores the integration.  
-> **User sees:** The wizard returns to Choose connector.  
-> **Prevented:** The later wizard steps are not reached.  
-> **Resolved by:** Integration Admin / Developer  
-> **Recovery:** Open Connected apps -&gt; Click Open on the saved integration -&gt; Click Test connection -&gt; Click Enable and confirm with OK  
-> **Resumes at:** [V1-WF-115](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-115)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-057](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-057), [V1-EV-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-113), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086)
- **Source files:** src/pages/ConnectPages.tsx; src/context/AppContext.tsx
- **Functional boundaries:** [V1-FB-027](#v1-fb-027)

</details>

<details><summary>V1-FB-027 — Page state resets after each save (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Interface behavior
- **V1 behavior:** Each data write refreshes the workspace cache and briefly replaces the page with a loading skeleton, which clears local page state. The integration wizard returns to its first step, and the one-time API client and webhook secret dialogs do not appear.
- **Effect on the V1 journey:** Records are saved, but follow-on steps held in page state are lost.
- **Evidence:** [V1-EV-057](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-057), [V1-EV-074](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-074), [V1-EV-078](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-078), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-113)

</details>

<a id="v1-wf-151"></a>
### V1-WF-151 Connection test fails

Workflow type: Exception · Stages: [V1-WF-115](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-115)

**Trigger:** The integration has no credentials or uses the seeded payroll credentials.  
-> **User sees:** "Connection failed. Check the base URL and credentials." or "Payroll bridge rejected the saved credentials." and the integration status ERROR.  
-> **Prevented:** Enable is refused with "Test the connection successfully before enabling the integration."  
-> **Resolved by:** Integration Admin / Developer  
-> **Recovery:** Click Open wizard -&gt; Enter new Credentials and click Save and continue -&gt; Return to the integration detail -&gt; Click Test connection  
-> **Resumes at:** [V1-WF-115](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-115)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence basis:** Source-inferred
- **Evidence:** [V1-EV-125](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-125), [V1-EV-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-113), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)
- **Source files:** src/store/connect.ts; src/pages/ConnectPages.tsx; src/store/api.ts
- **Functional boundaries:** [V1-FB-028](#v1-fb-028)

</details>

<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-125)

</details>

<a id="v1-wf-152"></a>
### V1-WF-152 One-time secret is not displayed

Workflow type: Exception · Stages: [V1-WF-116](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-116), [V1-WF-117](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-117)

**Trigger:** An API client or webhook is created.  
-> **User sees:** The record is saved but no secret dialog appears.  
-> **Prevented:** The secret cannot be copied.  
-> **Resolved by:** Integration Admin / Developer  
-> **Recovery:** Continue with the saved record; V1 does not use the secret elsewhere  
-> **Resumes at:** [V1-WF-116](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-wf-116)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence basis:** Runtime-verified
- **Evidence:** [V1-EV-074](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-074), [V1-EV-078](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-078), [V1-EV-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-113), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086)
- **Source files:** src/pages/ConnectPages.tsx; src/context/AppContext.tsx
- **Functional boundaries:** [V1-FB-027](#v1-fb-027)

</details>

<details><summary>V1-FB-027 — Page state resets after each save (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Interface behavior
- **V1 behavior:** Each data write refreshes the workspace cache and briefly replaces the page with a loading skeleton, which clears local page state. The integration wizard returns to its first step, and the one-time API client and webhook secret dialogs do not appear.
- **Effect on the V1 journey:** Records are saved, but follow-on steps held in page state are lost.
- **Evidence:** [V1-EV-057](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-057), [V1-EV-074](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-074), [V1-EV-078](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-078), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-113)

</details>

<a id="boundaries"></a>
## Functional boundaries

These entries describe where V1 functionality ends. Each is classified objectively; a difference from V2 is not by itself a defect.

| Classification | Count |
| --- | --- |
| Not implemented in V1 | 9 |
| Partially implemented in V1 | 25 |
| Available through an alternative V1 mechanism | 6 |
| Demonstration-only behavior | 9 |
| Unable to establish from available evidence | 1 |

### Not implemented in V1

<a id="v1-fb-002"></a>
<details><summary>V1-FB-002 — Clean onboarding scenario (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-01
- **V1 behavior:** V1 always starts from the seeded Harborline Hospitality workspace. Reset Demo Data restores that same seed.
- **Effect on the V1 journey:** A new customer cannot begin from an empty workspace.
- **Evidence:** [V1-EV-060](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-060), [V1-EV-118](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-118), [V1-EV-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-095)

</details>

<a id="v1-fb-007"></a>
<details><summary>V1-FB-007 — Operating as a newly created user (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-35, AC-10, AC-11, AC-13
- **V1 behavior:** The Actor selector contains only the 14 fixed personas. A newly created user or employee cannot be selected.
- **Effect on the V1 journey:** Newly registered people exist as records and can be assigned work, but cannot be operated in the interface.
- **Evidence:** [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<a id="v1-fb-009"></a>
<details><summary>V1-FB-009 — Businesses and multiple businesses (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-08, ST-38, AC-04, BZ-07
- **V1 behavior:** V1 has one seeded company with sites beneath it. There is no business entity or business switcher.
- **Effect on the V1 journey:** Multiple properties are represented as sites of the single company.
- **Evidence:** [V1-EV-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-095), [V1-EV-104](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-104)

</details>

<a id="v1-fb-010"></a>
<details><summary>V1-FB-010 — Workspace templates, systems, submodules, and dependencies (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-10, ST-11, ST-12, ST-13, ST-40, BZ-05, BZ-06
- **V1 behavior:** V1 has no workspace builder, template, management-system selection, submodule, or module dependency model.
- **Effect on the V1 journey:** The module set is the eight seeded module configurations.
- **Evidence:** [V1-EV-104](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-104), [V1-EV-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-095)

</details>

<a id="v1-fb-012"></a>
<details><summary>V1-FB-012 — Readiness checks and workspace activation (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-30, ST-31
- **V1 behavior:** V1 has no readiness evaluation or workspace activation step.
- **Effect on the V1 journey:** Operations are available immediately in the seeded workspace.
- **Evidence:** [V1-EV-081](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-081), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082)

</details>

<a id="v1-fb-013"></a>
<details><summary>V1-FB-013 — Hotel property and reservation configuration (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** ST-18, ST-20, ST-21, ST-22, ST-23, ST-24, ST-25, ST-27, ST-36, AC-05, AC-08, BZ-02, BZ-03, BZ-04
- **V1 behavior:** V1 has no hotel property, accommodation type, room type, rate plan, availability, reservation policy, charge type, or reservation workspace.
- **Effect on the V1 journey:** Hospitality operations in V1 are workforce, housekeeping, facility, tasks, and meetings.
- **Evidence:** [V1-EV-081](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-081), [V1-EV-098](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-098)

</details>

<a id="v1-fb-039"></a>
<details><summary>V1-FB-039 — Self-service profile editing (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** Employee self-service
- **V1 behavior:** Profile and Me are read-only views.
- **Effect on the V1 journey:** Employee details are changed by Company Admin or HR.
- **Evidence:** [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-106](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-106), [V1-EV-117](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-117)

</details>

<a id="v1-fb-046"></a>
<details><summary>V1-FB-046 — Duplicate tenant and roster detection (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** EX-04
- **V1 behavior:** V1 does not check for a duplicate tenant name or a second roster entry for the same employee and date.
- **Effect on the V1 journey:** Duplicates can be saved. Site codes, employee numbers, and user emails are checked for uniqueness.
- **Evidence:** [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-047"></a>
<details><summary>V1-FB-047 — Invitation expiry, readiness, and entitlement recovery (Not implemented in V1)</summary>

- **Classification:** Not implemented in V1
- **Related V2 workflow reference:** RC-01, RC-02, RC-04, RC-05, RC-06, RC-08, RC-09
- **V1 behavior:** V1 has no expiring invitations, readiness checks, entitlement grants, or sign-in sessions, so these recovery paths have no V1 counterpart.
- **Effect on the V1 journey:** Recovery in V1 uses record lifecycle actions, reloading the page, and Reset Demo Data.
- **Evidence:** [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

### Partially implemented in V1

<a id="v1-fb-003"></a>
<details><summary>V1-FB-003 — Tenant provisioning creates only a tenant record (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-03, ST-04, ST-05, AC-02
- **V1 behavior:** Provision tenant stores a tenants record with a new companyId and status PROVISIONING. Activate tenant changes its status. No company, administrator, subscription, or module configuration is created for it.
- **Effect on the V1 journey:** The new tenant cannot be entered or configured. All company work remains in the seeded Harborline company.
- **Evidence:** [V1-EV-039](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-039), [V1-EV-040](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-040), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-096](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-096), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099)

</details>

<a id="v1-fb-005"></a>
<details><summary>V1-FB-005 — Module catalog publication (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-02
- **V1 behavior:** Catalog modules can be created and published or returned to draft. No other logic reads catalogModules.
- **Effect on the V1 journey:** Publication changes the catalog record only.
- **Evidence:** [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-006"></a>
<details><summary>V1-FB-006 — User invitation and acceptance (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-32, ST-33, BZ-10
- **V1 behavior:** Create user with Send invite stores INVITED. The Company Admin then clicks Activate on the same record. No invitation message, link, or acceptance screen exists.
- **Effect on the V1 journey:** Activation is an administrative status change performed by the administrator.
- **Evidence:** [V1-EV-044](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-044), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099)

</details>

<a id="v1-fb-008"></a>
<details><summary>V1-FB-008 — Role permissions and assignment (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-29, ST-34, BZ-11
- **V1 behavior:** Roles store a selection from eight fixed permission options and are attached to users. Access checks use only the fixed persona permission list. Stored user roles are read for approval-rule matching and role-targeted announcements.
- **Effect on the V1 journey:** Changing a role does not change what any persona can do.
- **Evidence:** [V1-EV-068](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-068), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-096](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-096), [V1-EV-123](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-123), [V1-EV-124](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-124)

</details>

<a id="v1-fb-011"></a>
<details><summary>V1-FB-011 — Module activation enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-14, BZ-08, BZ-09
- **V1 behavior:** Activate module and Deactivate module change the moduleConfigs status. Navigation and operations do not read that status. After Attendance was deactivated, CLOCK IN still succeeded.
- **Effect on the V1 journey:** Module state is recorded and displayed but does not gate access.
- **Evidence:** [V1-EV-045](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-045), [V1-EV-065](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-065), [V1-EV-104](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-104), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-017"></a>
<details><summary>V1-FB-017 — Attendance policy effect (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-16, BZ-01
- **V1 behavior:** Grace minutes is used when attendance is recalculated. Geofence required and Missing checkout after hours are stored but not read. Missing checkout is derived from the shift end time.
- **Effect on the V1 journey:** Only the grace period changes attendance outcomes.
- **Evidence:** [V1-EV-121](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-121), [V1-EV-096](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-096)

</details>

<a id="v1-fb-018"></a>
<details><summary>V1-FB-018 — Clock-in availability (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-37, AC-09
- **V1 behavior:** Only the Employee persona holds attendance.clock.execute. Location is a fixed mock coordinate for the selected site.
- **Effect on the V1 journey:** Other personas cannot clock in.
- **Evidence:** [V1-EV-047](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-047), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-106](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-106), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-019"></a>
<details><summary>V1-FB-019 — Employee leave request (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-14.5
- **V1 behavior:** My schedule shows Request leave and links to existing leave. Both routes under /m/leaveRequests require leave.manage, so the Employee persona sees 403 Forbidden. HR can add leave for an employee.
- **Effect on the V1 journey:** Employee-initiated leave is blocked; HR-entered leave works.
- **Evidence:** [V1-EV-046](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-046), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-106](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-106), [V1-EV-103](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-103)

</details>

<a id="v1-fb-020"></a>
<details><summary>V1-FB-020 — User and tenant status enforcement (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** RC-03, RC-10
- **V1 behavior:** Suspending a user or tenant changes the record status. The matching persona still opens and operates.
- **Effect on the V1 journey:** Lifecycle status is recorded but does not restrict persona access.
- **Evidence:** [V1-EV-066](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-066), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082)

</details>

<a id="v1-fb-023"></a>
<details><summary>V1-FB-023 — Global integration monitoring (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Platform administration
- **V1 behavior:** The System Super Admin menu item Global integration monitoring and the Integration failures card open /m/integrationEvents, which requires connect.event.view. The persona lacks that permission and sees 403 Forbidden.
- **Effect on the V1 journey:** Integration events are reachable only by Integration Admin / Developer.
- **Evidence:** [V1-EV-080](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-080), [V1-EV-084](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-084), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-097](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-097)

</details>

<a id="v1-fb-024"></a>
<details><summary>V1-FB-024 — Site manager and team leader approvals (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Approval workflows
- **V1 behavior:** Approvals lists approval records for Property / Site Manager and Team Leader. Approve and Reject require *.approve, so the detail page offers only Print. The Review link for corrections on Attendance exceptions opens a forbidden route.
- **Effect on the V1 journey:** These actors can view approvals but cannot decide them.
- **Evidence:** [V1-EV-049](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-049), [V1-EV-050](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-050), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-110](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-110)

</details>

<a id="v1-fb-025"></a>
<details><summary>V1-FB-025 — Approver source preview link (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-23
- **V1 behavior:** The approval decision page shows an inline summary of the source record. Open source preview for leave or a work order opens a route the Approver persona cannot access. The configured work-order approval APR-772 records the decision only and leaves the work order unchanged.
- **Effect on the V1 journey:** The decision itself can still be submitted.
- **Evidence:** [V1-EV-051](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-051), [V1-EV-014](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-014), [V1-EV-109](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-109), [V1-EV-123](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-123), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082)

</details>

<a id="v1-fb-026"></a>
<details><summary>V1-FB-026 — Approval rule routing (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Approval configuration
- **V1 behavior:** Approval rules are stored and consulted by the approval queue. The Approver persona holds *.approve, which always passes the rule check, and the queue includes pending items even when no rule matches.
- **Effect on the V1 journey:** Rules do not redirect work to another actor.
- **Evidence:** [V1-EV-070](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-070), [V1-EV-123](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-123), [V1-EV-124](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-124)

</details>

<a id="v1-fb-027"></a>
<details><summary>V1-FB-027 — Page state resets after each save (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Interface behavior
- **V1 behavior:** Each data write refreshes the workspace cache and briefly replaces the page with a loading skeleton, which clears local page state. The integration wizard returns to its first step, and the one-time API client and webhook secret dialogs do not appear.
- **Effect on the V1 journey:** Records are saved, but follow-on steps held in page state are lost.
- **Evidence:** [V1-EV-057](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-057), [V1-EV-074](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-074), [V1-EV-078](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-078), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085), [V1-EV-113](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-113)

</details>

<a id="v1-fb-030"></a>
<details><summary>V1-FB-030 — Attachments (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Record evidence
- **V1 behavior:** Upload fields keep file names and sizes with the record. Add evidence on the Attachments tab of a record detail does not save the file.
- **Effect on the V1 journey:** Evidence is represented by metadata only.
- **Evidence:** [V1-EV-100](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-100), [V1-EV-102](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-102), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-032"></a>
<details><summary>V1-FB-032 — Preventive maintenance scheduling (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Facility operations
- **V1 behavior:** PM plans store frequency and next due date. Mark completed and Reschedule change status only; no work order is generated and the due date is not advanced.
- **Effect on the V1 journey:** Maintenance planning is a tracked list.
- **Evidence:** [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-033"></a>
<details><summary>V1-FB-033 — Task execution by other personas (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Operational workflows
- **V1 behavior:** Only the Employee persona holds tasks.task.execute. Tasks assigned to other employees remain visible to them but cannot be started by their persona.
- **Effect on the V1 journey:** Task execution is demonstrated through the Employee persona.
- **Evidence:** [V1-EV-053](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-053), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099)

</details>

<a id="v1-fb-035"></a>
<details><summary>V1-FB-035 — Company profile (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** ST-07
- **V1 behavior:** Company setup edits the seeded Harborline company record. The saved values are not used elsewhere, and the scope chip shows a fixed company name.
- **Effect on the V1 journey:** The profile is stored for reference.
- **Evidence:** [V1-EV-041](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-041), [V1-EV-104](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-104), [V1-EV-120](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-120)

</details>

<a id="v1-fb-036"></a>
<details><summary>V1-FB-036 — Backend API mode (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Backend integration
- **V1 behavior:** docs/API_CONTRACT.md describes a Laravel mapping. When VITE_USE_MOCK_API=false, the call wrapper returns 403 before any request is sent, so the workspace shows 403 Forbidden.
- **Effect on the V1 journey:** V1 operates only with the mock API.
- **Evidence:** [V1-EV-005](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-005), [V1-EV-128](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-128), [V1-EV-129](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-129), [V1-EV-130](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-130)

</details>

<a id="v1-fb-041"></a>
<details><summary>V1-FB-041 — Global search destinations (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Navigation
- **V1 behavior:** Global search returns records the actor can read at service level. The destination route can require a stricter permission: site and location results open /m/sites/:id, which only Company Admin can open, and an Employee asset result opens /m/assets/:id.
- **Effect on the V1 journey:** Some results lead to 403 Forbidden.
- **Evidence:** [V1-EV-128](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-128), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-042"></a>
<details><summary>V1-FB-042 — Shift and stock configuration values (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Configuration
- **V1 behavior:** Shift break minutes and consumable reorder point are stored but not used by calculations.
- **Effect on the V1 journey:** Shift start and end times are used for attendance.
- **Evidence:** [V1-EV-121](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-121), [V1-EV-122](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-122)

</details>

<a id="v1-fb-043"></a>
<details><summary>V1-FB-043 — New notification templates (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Communications
- **V1 behavior:** Only the three seeded templates (TPL-01, TPL-02, TPL-03) are referenced by operational events. Newly created templates are stored but not used.
- **Effect on the V1 journey:** Editing a seeded template changes the matching notification text.
- **Evidence:** [V1-EV-124](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-124), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-122](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-122)

</details>

<a id="v1-fb-044"></a>
<details><summary>V1-FB-044 — Offline conflicts (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Offline operation
- **V1 behavior:** A queued action that conflicts stays in the offline queue. There is no control to discard a single queued action; Reset Demo Data clears the queue.
- **Effect on the V1 journey:** The pending count remains until the queue is cleared.
- **Evidence:** [V1-EV-011](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-011), [V1-EV-127](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-127), [V1-EV-089](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-089)

</details>

<a id="v1-fb-045"></a>
<details><summary>V1-FB-045 — Room turnover (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** Housekeeping operations
- **V1 behavior:** Assign rooms offers only DIRTY rooms. No action returns a READY room to DIRTY.
- **Effect on the V1 journey:** Once the seeded dirty rooms are cleaned, new assignments require Reset Demo Data.
- **Evidence:** [V1-EV-054](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-054), [V1-EV-107](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-107), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-050"></a>
<details><summary>V1-FB-050 — Decision notification links (Partially implemented in V1)</summary>

- **Classification:** Partially implemented in V1
- **Related V2 workflow reference:** AC-23
- **V1 behavior:** A decision notification links the requester to the approver preview path. For leave, an Employee opening that link sees 403 Forbidden.
- **Effect on the V1 journey:** The decision is still stored on the source record.
- **Evidence:** [V1-EV-123](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-123), [V1-EV-082](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-082)

</details>

### Available through an alternative V1 mechanism

<a id="v1-fb-001"></a>
<details><summary>V1-FB-001 — Authentication and sign-in (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-06, ST-35, AC-12
- **V1 behavior:** V1 has no sign-in, credential, or sign-out. Identity is one of 14 fixed personas chosen in the header Actor selector.
- **Effect on the V1 journey:** Every actor is entered directly. There is no authenticated session to start or end.
- **Evidence:** [V1-EV-037](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-037), [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-085](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-085)

</details>

<a id="v1-fb-015"></a>
<details><summary>V1-FB-015 — Building and floor hierarchy (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-09, ST-19
- **V1 behavior:** Each site detail page has a Location hierarchy card. Add location creates Building, Floor, Zone, Room, or Space entries with an optional parent.
- **Effect on the V1 journey:** Locations are used by service requests and meeting rooms.
- **Evidence:** [V1-EV-042](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-042), [V1-EV-103](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-103), [V1-EV-096](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-096)

</details>

<a id="v1-fb-016"></a>
<details><summary>V1-FB-016 — Workforce structure configuration (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-17, ST-28, AC-06, AC-07, BZ-12
- **V1 behavior:** HR / Workforce Admin creates departments, teams, employees, shifts, rosters, attendance policies, and leave through dedicated screens.
- **Effect on the V1 journey:** Workforce configuration is available inside the seeded company.
- **Evidence:** [V1-EV-043](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-043), [V1-EV-069](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-069), [V1-EV-076](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-076), [V1-EV-098](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-098), [V1-EV-106](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-106)

</details>

<a id="v1-fb-037"></a>
<details><summary>V1-FB-037 — Configuration authority grants (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-15
- **V1 behavior:** Each persona has a fixed permission set. Administrative authority is obtained by selecting the matching persona.
- **Effect on the V1 journey:** There is no grant step.
- **Evidence:** [V1-EV-083](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-083)

</details>

<a id="v1-fb-038"></a>
<details><summary>V1-FB-038 — Returning user (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** ST-38, AC-12
- **V1 behavior:** A returning browser restores the last selected actor, the stored demo data, and display preferences.
- **Effect on the V1 journey:** Continuity is per browser.
- **Evidence:** [V1-EV-036](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-036), [V1-EV-038](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-038), [V1-EV-086](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-086), [V1-EV-118](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-118), [V1-EV-087](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-087)

</details>

<a id="v1-fb-048"></a>
<details><summary>V1-FB-048 — Resuming interrupted setup (Available through an alternative V1 mechanism)</summary>

- **Classification:** Available through an alternative V1 mechanism
- **Related V2 workflow reference:** RC-07
- **V1 behavior:** Each saved record is written to browser storage immediately. Unsaved form input is lost on navigation or reload.
- **Effect on the V1 journey:** Setup resumes from the last saved record.
- **Evidence:** [V1-EV-118](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-118), [V1-EV-100](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-100)

</details>

### Demonstration-only behavior

<a id="v1-fb-004"></a>
<details><summary>V1-FB-004 — Customer entitlement configuration (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-03, ST-39
- **V1 behavior:** Plans list Included modules and each seeded module configuration carries an entitled flag. No screen grants or withdraws an entitlement, and plan records are not read by other logic.
- **Effect on the V1 journey:** Entitlement is displayed from seed data only.
- **Evidence:** [V1-EV-096](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-096), [V1-EV-104](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-104), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-014"></a>
<details><summary>V1-FB-014 — Rooms, assets, and SLA policies are seeded (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** ST-22, ST-26
- **V1 behavior:** Rooms, assets, and SLA policies exist only as seeded records. There is no create or edit form for them. A location of type Room does not create a housekeeping room.
- **Effect on the V1 journey:** Housekeeping and facility work use the preconfigured rooms and assets.
- **Evidence:** [V1-EV-098](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-098), [V1-EV-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-095), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-021"></a>
<details><summary>V1-FB-021 — Feature flags (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Platform configuration
- **V1 behavior:** Feature flags can be created, enabled, and disabled. No other logic reads featureFlags.
- **Effect on the V1 journey:** Flag state has no operational effect.
- **Evidence:** [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119)

</details>

<a id="v1-fb-022"></a>
<details><summary>V1-FB-022 — Subscriptions (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Commercial configuration
- **V1 behavior:** Subscriptions are seeded read-only records reached from the Active subscriptions dashboard card.
- **Effect on the V1 journey:** A subscription cannot be created or changed.
- **Evidence:** [V1-EV-098](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-098), [V1-EV-105](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-105)

</details>

<a id="v1-fb-028"></a>
<details><summary>V1-FB-028 — Integration execution (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Integration functionality
- **V1 behavior:** Connection tests and test syncs are simulated locally. Webhooks, mappings, and sync rules are stored but never dispatched or applied.
- **Effect on the V1 journey:** Integration configuration is recorded without external communication.
- **Evidence:** [V1-EV-125](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-125)

</details>

<a id="v1-fb-029"></a>
<details><summary>V1-FB-029 — Email and push delivery (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Communications
- **V1 behavior:** Email and push preferences create DELIVERED delivery log rows. Nothing is sent outside the browser.
- **Effect on the V1 journey:** Only in-app inbox notifications are visible to recipients.
- **Evidence:** [V1-EV-124](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-124)

</details>

<a id="v1-fb-031"></a>
<details><summary>V1-FB-031 — Security events, conflicts, and denied actions (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Security administration
- **V1 behavior:** Security events and sync conflicts are seeded read-only records. Denied actions are appended when a service-level permission check fails. Revoke Session and Wipe Device change record status only.
- **Effect on the V1 journey:** No resolution action exists for security events or conflicts.
- **Evidence:** [V1-EV-064](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-064), [V1-EV-099](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-099), [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-126](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-126)

</details>

<a id="v1-fb-034"></a>
<details><summary>V1-FB-034 — Fixed notification recipients (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** Operational handoffs
- **V1 behavior:** New leave notifies emp-03, new service requests notify emp-09, and corrections notify members of dept-hr. These recipients are fixed in code.
- **Effect on the V1 journey:** Handoff notifications reach the seeded HR and facility personas.
- **Evidence:** [V1-EV-119](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-119), [V1-EV-122](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-122)

</details>

<a id="v1-fb-049"></a>
<details><summary>V1-FB-049 — Preconfigured demonstration records (Demonstration-only behavior)</summary>

- **Classification:** Demonstration-only behavior
- **Related V2 workflow reference:** New-customer independence
- **V1 behavior:** The seeded Harborline company, sites, employees, users, roles, modules, rooms, assets, and SLA policies are present before any user action.
- **Effect on the V1 journey:** Their presence does not show that a new customer could create them independently.
- **Evidence:** [V1-EV-004](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-004), [V1-EV-095](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-095)

</details>

### Unable to establish from available evidence

<a id="v1-fb-040"></a>
<details><summary>V1-FB-040 — Intended production behavior (Unable to establish from available evidence)</summary>

- **Classification:** Unable to establish from available evidence
- **Related V2 workflow reference:** Production deployment
- **V1 behavior:** The archive contains only the frontend demonstration. Whether a production backend would enforce tenant, role, or module state cannot be established.
- **Effect on the V1 journey:** This documentation describes the demonstration as shipped.
- **Evidence:** [V1-EV-003](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-003), [V1-EV-005](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-005), [V1-EV-129](V1_MASTER_END_TO_END_ONBOARDING_FLOW.md#v1-ev-129)

</details>

## V1 strengths

- **Consistent metadata-driven screens.** Lists, forms, detail pages, and workflow actions share one engine, so every record type behaves the same way.
- **Fourteen role-specific workspaces.** Each persona has its own menu, dashboard, data scope, and action set.
- **Closed-loop operations.** Housekeeping, facility, task, attendance correction, and meeting workflows pass work between actors and update linked records.
- **Workflow-only status changes.** Status cannot be edited on a form. Actions require permission, a valid starting state, and comments where configured.
- **Concurrency and idempotency handling.** Updates check expectedVersion, and clock, cleaning, and work-order actions use idempotency keys.
- **Automatic audit trail.** Creates, updates, and workflow actions write audit events, which can be filtered and exported.
- **Offline queue.** Field actions can be queued offline and replayed once.
- **Field mobile layout.** Employee, Housekeeping Staff, and Facility Technician have a phone layout with quick actions.
- **Scoped reporting and search.** Reports and global search follow the current actor's data scope.
- **Guided demonstration and QA tools.** Test Flows, the demo guide, and the Dev / QA toolbar support walkthroughs and state checks.
