# WorkzenX Onboarding Flow Diagrams

Mermaid diagrams for the onboarding workflows. Red nodes contain a blocked transition. Dashed amber nodes are intended continuations that are not currently verified.

Related documents: [MASTER_END_TO_END_ONBOARDING_FLOW](MASTER_END_TO_END_ONBOARDING_FLOW.md) · [ACTOR_WISE_ONBOARDING_FLOWS](ACTOR_WISE_ONBOARDING_FLOWS.md) · [BUSINESS_CONFIGURATION_FLOWS](BUSINESS_CONFIGURATION_FLOWS.md) · [EXCEPTION_AND_RECOVERY_FLOWS](EXCEPTION_AND_RECOVERY_FLOWS.md) · [Interactive guide](WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Coverage register](ONBOARDING_COVERAGE_AND_GAPS.csv)

Reading guide: arrows (->) show the order of actions. **[HANDOFF]** marks a transfer of responsibility. **[BLOCKED]** marks a transition the current application cannot complete. **[INTENDED, NOT CURRENTLY VERIFIED]** marks a continuation taken from the requirements. **[OUTSIDE SIMULATION]** marks behavior deliberately excluded. Verification status and known issues are in the collapsible technical notes.

<a id="index"></a>
## Diagram index

| Diagram | Title | Workflow |
| --- | --- | --- |
| [DG-01](#dg-01) | Master onboarding flow | [MF-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#mf-01) |
| [DG-02](#dg-02) | Cross-actor handoffs | [MF-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#mf-01) |
| [DG-03](#dg-03) | Business path selection | [BZ-02](BUSINESS_CONFIGURATION_FLOWS.md#bz-02) |
| [DG-04](#dg-04) | Module dependencies | [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) |
| [DG-05](#dg-05) | Workspace lifecycle | [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) |
| [DG-06](#dg-06) | Tenant lifecycle | [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05) |
| [DG-07](#dg-07) | Operational user lifecycle | [BZ-10](BUSINESS_CONFIGURATION_FLOWS.md#bz-10) |
| [DG-08](#dg-08) | Operational access decision | [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) |
| [DG-09](#dg-09) | Sign-in routing | [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38) |
| [DG-10](#dg-10) | Persona switching versus authenticated onboarding | [AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20) |
| [DG-11](#dg-11) | Exception and recovery pattern | [RC-05](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-05) |
| [DG-12](#dg-12) | Platform Superadmin | [AC-01](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-01) |
| [DG-13](#dg-13) | First Customer Administrator | [AC-02](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-02) |
| [DG-14](#dg-14) | Company Administrator | [AC-03](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-03) |
| [DG-15](#dg-15) | Business Administrator | [AC-04](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-04) |
| [DG-16](#dg-16) | Hotel Configuration Administrator | [AC-05](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-05) |
| [DG-17](#dg-17) | HR and Workforce Administrator | [AC-06](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-06) |
| [DG-18](#dg-18) | Attendance administrator | [AC-07](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-07) |
| [DG-19](#dg-19) | Reservation clerk | [AC-08](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-08) |
| [DG-20](#dg-20) | Attendance clerk | [AC-09](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-09) |
| [DG-21](#dg-21) | Front desk and housekeeping operational roles | [AC-10](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-10) |
| [DG-22](#dg-22) | Custom-role user | [AC-11](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-11) |
| [DG-23](#dg-23) | Returning authenticated user | [AC-12](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-12) |
| [DG-24](#dg-24) | Account pending a role | [AC-13](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-13) |
| [DG-25](#dg-25) | Employee (Harborline persona) | [AC-14](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-14) |
| [DG-26](#dg-26) | Team Leader / Department Manager | [AC-15](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-15) |
| [DG-27](#dg-27) | Property / Site Manager | [AC-16](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-16) |
| [DG-28](#dg-28) | Housekeeping Staff | [AC-17](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-17) |
| [DG-29](#dg-29) | Housekeeping Supervisor | [AC-18](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-18) |
| [DG-30](#dg-30) | Facility Technician | [AC-19](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-19) |
| [DG-31](#dg-31) | Demonstration persona switching | [AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20) |
| [DG-32](#dg-32) | Facility Supervisor / Manager | [AC-21](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-21) |
| [DG-33](#dg-33) | Meeting Organizer / Manager | [AC-22](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-22) |
| [DG-34](#dg-34) | Approver / Verifier | [AC-23](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-23) |
| [DG-35](#dg-35) | Integration Admin / Developer | [AC-24](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-24) |
| [DG-36](#dg-36) | Security / Audit Admin | [AC-25](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-25) |
| [DG-37](#dg-37) | System Super Admin (Harborline persona) | [AC-26](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-26) |
| [DG-38](#dg-38) | Attendance-only business | [BZ-01](BUSINESS_CONFIGURATION_FLOWS.md#bz-01) |
| [DG-39](#dg-39) | Hotel Management | [BZ-02](BUSINESS_CONFIGURATION_FLOWS.md#bz-02) |
| [DG-40](#dg-40) | Hotel Management without Attendance | [BZ-03](BUSINESS_CONFIGURATION_FLOWS.md#bz-03) |
| [DG-41](#dg-41) | Hotel Management with Attendance | [BZ-04](BUSINESS_CONFIGURATION_FLOWS.md#bz-04) |
| [DG-42](#dg-42) | Blank workspace configuration | [BZ-05](BUSINESS_CONFIGURATION_FLOWS.md#bz-05) |
| [DG-43](#dg-43) | Template-based workspace configuration | [BZ-06](BUSINESS_CONFIGURATION_FLOWS.md#bz-06) |
| [DG-44](#dg-44) | Multiple businesses under one tenant | [BZ-07](BUSINESS_CONFIGURATION_FLOWS.md#bz-07) |
| [DG-45](#dg-45) | Adding a module to an existing business | [BZ-08](BUSINESS_CONFIGURATION_FLOWS.md#bz-08) |
| [DG-46](#dg-46) | Deactivating and reactivating modules | [BZ-09](BUSINESS_CONFIGURATION_FLOWS.md#bz-09) |
| [DG-47](#dg-47) | Operational employee invitation | [BZ-10](BUSINESS_CONFIGURATION_FLOWS.md#bz-10) |
| [DG-48](#dg-48) | Custom-role assignment | [BZ-11](BUSINESS_CONFIGURATION_FLOWS.md#bz-11) |
| [DG-49](#dg-49) | Human resources module on a new tenant | [BZ-12](BUSINESS_CONFIGURATION_FLOWS.md#bz-12) |

<a id="dg-01"></a>
## DG-01 Master onboarding flow

Workflow: [MF-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#mf-01). The consolidated lifecycle with decision points and handoffs.

```mermaid
flowchart TD
  subgraph P1["Platform provisioning"]
    ST_01["ST-01 Entry"] --> ST_02["ST-02 Publish catalog"] --> ST_03["ST-03 Register customer and entitlement"]
  end
  ST_03 -->|handoff| ST_04["ST-04 Accept first-administrator invitation"]
  ST_04 -->|handoff| ST_05["ST-05 Activate tenant"]
  ST_05 -->|handoff| ST_06["ST-06 First administrator signs in"]
  subgraph P2["Organization setup"]
    ST_07["ST-07 Company profile"] --> ST_08["ST-08 Create business"] --> ST_09["ST-09 Site and locations"]
  end
  ST_06 --> ST_07
  ST_09 --> ST_10{"ST-10 Template or blank?"}
  ST_10 -->|Apply template| ST_11["ST-11 Select systems"]
  ST_10 -->|Start blank| ST_11
  ST_11 --> ST_12["ST-12 Modules and submodules"] --> ST_13{"ST-13 Dependencies resolved?"}
  ST_13 -->|No| ST_12
  ST_13 -->|Save draft| ST_14["ST-14 Activate modules"] --> ST_15["ST-15 Configuration authority"]
  ST_15 --> PATH{"Which modules?"}
  PATH -->|Attendance| ATT["ST-16 Attendance policy"] --> EMP["ST-17 Minimum employee"]:::blocked
  PATH -->|Hotel| HOT["ST-18 to ST-28 Hotel configuration"]
  EMP -.-> ST_29["ST-29 Operational role"]
  HOT --> ST_29
  ST_29 --> ST_30{"ST-30 Readiness passes?"}
  ST_30 -->|No, fix record| PATH
  ST_30 -->|Mark ready| ST_31["ST-31 Activate workspace"]
  ST_31 --> ST_32["ST-32 Invite operational user"]
  ST_32 -->|handoff| ST_33["ST-33 Accept operational invitation"]
  ST_33 -->|handoff| ST_34["ST-34 Assign role"]
  ST_34 -->|handoff| ST_35["ST-35 Operational sign-in"]
  ST_35 --> ROLE{"Effective role?"}
  ROLE -->|reservations.manage| ST_36["ST-36 Reservation workspace"]
  ROLE -->|attendance.clock.execute| ST_37["ST-37 Clock in"]
  ST_36 --> DONE(["Operational onboarding complete"])
  ST_37 --> DONE
  DONE --> ST_38["ST-38 Subsequent login and business switching"]
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-02"></a>
## DG-02 Cross-actor handoffs

Workflow: [MF-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#mf-01). Responsibility transfers between onboarding actors.

```mermaid
sequenceDiagram
  participant PA as Platform Superadmin
  participant FA as First Customer Administrator
  participant HC as Hotel Configuration Administrator
  participant OP as Operational employee
  PA->>FA: HO-01 Customer registered and first-administrator invitation issued.
  FA->>PA: HO-02 First administrator accepted, tenant can be activated.
  PA->>FA: HO-03 Tenant is ACTIVE, company setup can proceed.
  FA->>HC: HO-04 Hotel configuration authority is granted. During first setup this is the same person.
  HC->>FA: HO-05 Hotel configuration is in place, operational roles and readiness follow.
  FA->>OP: HO-06 Operational invitation is sent.
  OP->>FA: HO-07 Operational account is ACTIVE and awaits role assignment.
  FA->>OP: HO-08 Role grant is effective, the employee can sign in and work.
  FA->>PA: HO-09 A missing entitlement must be granted by the platform.
  PA->>FA: HO-10 The newly entitled module can be added and activated.
  OP->>FA: HO-11 An inactive module must be reactivated by the administrator.
```

<a id="dg-03"></a>
## DG-03 Business path selection

Workflow: [BZ-02](BUSINESS_CONFIGURATION_FLOWS.md#bz-02)

```mermaid
flowchart TD
  A["ST-08 Create business"] --> B{"ST-10 Workspace start"}
  B -->|Start blank| C["BZ-05 Blank workspace"]
  B -->|Apply template| T["BZ-06 Template-based"]
  C --> S{"ST-11 Systems selected"}
  T --> S
  S -->|Attendance only| BZ_01["BZ-01 Attendance-only"]:::blocked
  S -->|Hotel| BZ_02["BZ-02 Hotel Management"]
  BZ_02 --> BZ_03["BZ-03 Without Attendance"]
  S -->|Hotel and Attendance| BZ_04["BZ-04 Hotel with Attendance"]
  S -->|Human resources| BZ_12["BZ-12 Human resources"]:::blocked
  BZ_01 -.-> ST_37["ST-37 Clock in"]
  BZ_03 --> ST_36["ST-36 Reservation workspace"]
  BZ_04 --> ST_36
  BZ_04 --> ST_37
  ST_36 --> L["Active workspace"]
  ST_37 --> L
  L --> BZ_07["BZ-07 Another business"]
  L --> BZ_08["BZ-08 Add a module"]
  L --> BZ_09["BZ-09 Deactivate or reactivate"]
  L --> BZ_10["BZ-10 Invite another employee"]
  L --> BZ_11["BZ-11 Custom role"]
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-04"></a>
## DG-04 Module dependencies

Workflow: [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14). An arrow points from a prerequisite module to the module that needs it.

```mermaid
flowchart LR
  MOD_001["MOD-001 Hotel property management"]
  MOD_002["MOD-002 Room management"]
  MOD_003["MOD-003 Reservation management"]
  MOD_004["MOD-004 Front desk and night audit"]
  MOD_005["MOD-005 Guest folio and billing"]
  MOD_006["MOD-006 Housekeeping management"]
  MOD_029["MOD-029 Human resources"]
  MOD_031["MOD-031 Attendance"]
  SUB_0046["SUB-0046 Clock events"]
  SUB_0047["SUB-0047 Attendance corrections"]
  MOD_048["MOD-048 Identity and access"]
  MOD_049["MOD-049 Organization structure"]
  MOD_050["MOD-050 Sites and locations"]
  MOD_052["MOD-052 Notifications"]
  MOD_053["MOD-053 Audit history"]
  MOD_057["MOD-057 Document storage"]
  MOD_049 --> MOD_001
  MOD_050 --> MOD_001
  MOD_001 --> MOD_002
  MOD_050 --> MOD_002
  MOD_001 --> MOD_003
  MOD_002 --> MOD_003
  MOD_002 --> MOD_004
  MOD_003 --> MOD_004
  MOD_004 --> MOD_005
  MOD_001 --> MOD_006
  MOD_048 --> MOD_029
  MOD_049 --> MOD_029
  MOD_048 --> MOD_031
  MOD_049 --> MOD_031
  MOD_050 --> MOD_031
  MOD_057 --> MOD_031
  MOD_031 --> SUB_0046
  MOD_031 --> SUB_0047
```

<a id="dg-05"></a>
## DG-05 Workspace lifecycle

Workflow: [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31)

```mermaid
stateDiagram-v2
  [*] --> NOT_STARTED: ST-08 Create business
  NOT_STARTED --> CONFIGURING: ST-10 Template or blank
  CONFIGURING --> READY: ST-30 Mark ready
  READY --> ACTIVE: ST-31 Activate workspace
  READY --> READY: EX-43 Stale readiness
```

<a id="dg-06"></a>
## DG-06 Tenant lifecycle

Workflow: [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05)

```mermaid
stateDiagram-v2
  [*] --> PROVISIONING: ST-03 Register customer
  PROVISIONING --> ACTIVE: ST-05 Activate tenant
  ACTIVE --> SUSPENDED: Suspend
  SUSPENDED --> ACTIVE: RC-03 Restore
```

<a id="dg-07"></a>
## DG-07 Operational user lifecycle

Workflow: [BZ-10](BUSINESS_CONFIGURATION_FLOWS.md#bz-10). PENDING_ROLE and EFFECTIVE are both ACTIVE accounts, distinguished by grantEffective.

```mermaid
stateDiagram-v2
  [*] --> CREATED: Create user
  CREATED --> INVITED: Send invitation
  INVITED --> CREATED: Cancel invitation
  INVITED --> EXPIRED: Apply expiry fixture
  INVITED --> REVOKED: Revoke invitation
  EXPIRED --> INVITED: Resend
  REVOKED --> INVITED: Resend
  INVITED --> PENDING_ROLE: ST-33 Accept invitation
  PENDING_ROLE --> EFFECTIVE: ST-34 Assign role
  EFFECTIVE --> SUSPENDED: Suspend
  SUSPENDED --> EFFECTIVE: Restore
```

<a id="dg-08"></a>
## DG-08 Operational access decision

Workflow: [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

```mermaid
flowchart TD
  A["Operational command"] --> B{"Account active?"}
  B -->|No| EX_50["EX-50"]
  B -->|Yes| C{"Tenant active?"}
  C -->|No| EX_14["EX-14"]
  C -->|Yes| E{"Membership active?"}
  E -->|No| EX_51["EX-51"]
  E -->|Yes| F{"Workspace active?"}
  F -->|No| EX_55["EX-55"]
  F -->|Yes| G{"Permission held?"}
  G -->|No| EX_52["EX-52"]
  G -->|Yes| H{"Module entitled?"}
  H -->|No| EX_21["EX-21"]
  H -->|Yes| I{"Module and submodule active?"}
  I -->|No| EX_53["EX-53"]
  I -->|Yes| OK(["Command allowed"])
```

<a id="dg-09"></a>
## DG-09 Sign-in routing

Workflow: [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38)

```mermaid
flowchart TD
  A["/sign-in"] --> B{"First administrator credentials valid?"}
  B -->|Yes| C["/onboarding/ready"]
  B -->|No| E{"Operational credentials valid?"}
  E -->|No| EX_12["EX-12 Invalid login"]
  E -->|Yes| F{"Role grant effective?"}
  F -->|No| G["/ Home with pending notice"]
  F -->|Yes| H["/reservations"]
  H --> I{"reservations.manage?"}
  I -->|Yes| ST_36["ST-36 Reservation workspace"]
  I -->|No| X["403 Forbidden"]:::blocked
  X --> Y["Back to My Dashboard"]
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-10"></a>
## DG-10 Persona switching versus authenticated onboarding

Workflow: [AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20)

```mermaid
flowchart LR
  subgraph S1["AC-20 Demonstration persona switching"]
    a1["Actor selector"] --> a2["Persona dashboard"] --> a3["Persona operation"]
  end
  subgraph S2["Simulated authenticated onboarding"]
    b1["ST-32 Invitation"] --> b2["ST-33 Acceptance"] --> b3["ST-34 Role assignment"] --> b4["ST-35 Sign-in"] --> b5["ST-36 or ST-37 Operation"]
  end
```

<a id="dg-11"></a>
## DG-11 Exception and recovery pattern

Workflow: [RC-05](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-05)

```mermaid
flowchart LR
  a["Trigger"] --> b["What the user sees"] --> c["Action prevented"] --> d["Responsible actor"] --> e["Recovery action"] --> f["Journey resumes"]
```

<a id="dg-12"></a>
## DG-12 Platform Superadmin

Workflow: [AC-01](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-01). Stage sequence for AC-01.

```mermaid
flowchart TD
  AC_01_1["ST-01 Discovery and entry<br/>Platform Superadmin"]
  AC_01_2["ST-02 Publish the module catalog<br/>Platform Superadmin"]
  AC_01_1 --> AC_01_2
  AC_01_3["ST-03 Register the customer and record the initial entitlement<br/>Platform Superadmin"]
  AC_01_2 --> AC_01_3
  AC_01_4["AC-01.4 Wait for first-administrator acceptance<br/>Platform Superadmin"]
  AC_01_3 --> AC_01_4
  AC_01_5["ST-05 Activate the tenant<br/>Platform Superadmin"]
  AC_01_4 --> AC_01_5
  AC_01_6["ST-39 Grant an additional entitlement<br/>Platform Superadmin"]
  AC_01_5 --> AC_01_6
  AC_01_7["ST-40 Publish a workspace template<br/>Platform Superadmin"]
  AC_01_6 --> AC_01_7
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-13"></a>
## DG-13 First Customer Administrator

Workflow: [AC-02](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-02). Stage sequence for AC-02.

```mermaid
flowchart TD
  AC_02_1["ST-04 Accept the first-administrator invitation<br/>First Customer Administrator"]
  AC_02_2["ST-06 First administrator signs in<br/>First Customer Administrator"]
  AC_02_1 --> AC_02_2
  AC_02_3["ST-07 Save the company profile<br/>First Customer Administrator"]
  AC_02_2 --> AC_02_3
  AC_02_4["ST-08 Create the business<br/>First Customer Administrator"]
  AC_02_3 --> AC_02_4
  AC_02_5["ST-09 Create a site and locations<br/>First Customer Administrator"]
  AC_02_4 --> AC_02_5
  AC_02_6["ST-10 Choose a workspace template or start blank<br/>First Customer Administrator"]
  AC_02_5 --> AC_02_6
  AC_02_7["ST-11 Select management systems<br/>First Customer Administrator"]
  AC_02_6 --> AC_02_7
  AC_02_8["ST-12 Select modules and submodules<br/>First Customer Administrator"]
  AC_02_7 --> AC_02_8
  AC_02_9["ST-13 Resolve dependencies and save the draft<br/>First Customer Administrator"]
  AC_02_8 --> AC_02_9
  AC_02_10["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  AC_02_9 --> AC_02_10
  AC_02_11["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  AC_02_10 --> AC_02_11
  AC_02_12["AC-02.12 Complete the industry-specific setup<br/>First Customer Administrator"]
  AC_02_11 --> AC_02_12
  AC_02_13["ST-29 Create an operational role<br/>First Customer Administrator"]
  AC_02_12 --> AC_02_13
  AC_02_14["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]
  AC_02_13 --> AC_02_14
  AC_02_15["ST-31 Activate the workspace<br/>First Customer Administrator"]
  AC_02_14 --> AC_02_15
  AC_02_16["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  AC_02_15 --> AC_02_16
  AC_02_17["ST-34 Assign the operational role<br/>First Customer Administrator"]
  AC_02_16 --> AC_02_17
  AC_02_18["ST-38 Subsequent login and business switching<br/>Returning authenticated user"]
  AC_02_17 --> AC_02_18
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-14"></a>
## DG-14 Company Administrator

Workflow: [AC-03](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-03). Stage sequence for AC-03.

```mermaid
flowchart TD
  AC_03_1["AC-03.1 Enter as the demonstration persona<br/>Company Admin"]
  AC_03_2["AC-03.2 Update the company profile<br/>Company Admin"]
  AC_03_1 --> AC_03_2
  AC_03_3["AC-03.3 Create a site<br/>Company Admin"]
  AC_03_2 --> AC_03_3
  AC_03_4["AC-03.4 Register an employee<br/>Company Admin"]
  AC_03_3 --> AC_03_4
  AC_03_5["AC-03.5 Create and activate a user<br/>Company Admin"]:::blocked
  AC_03_4 --> AC_03_5
  AC_03_6["ST-29 Create an operational role<br/>First Customer Administrator"]
  AC_03_5 --> AC_03_6
  AC_03_7["AC-03.7 Switch a module on or off<br/>Company Admin"]
  AC_03_6 --> AC_03_7
  AC_03_8["AC-03.8 Add an approval rule<br/>Company Admin"]
  AC_03_7 --> AC_03_8
  AC_03_9["AC-03.9 Build a checklist template<br/>Company Admin"]
  AC_03_8 --> AC_03_9
  AC_03_10["AC-03.10 Publish an announcement<br/>Company Admin"]
  AC_03_9 --> AC_03_10
  AC_03_11["AC-03.11 Export a report<br/>Company Admin"]
  AC_03_10 --> AC_03_11
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-15"></a>
## DG-15 Business Administrator

Workflow: [AC-04](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-04). Stage sequence for AC-04.

```mermaid
flowchart TD
  AC_04_1["AC-04.1 Work as administrator of one business<br/>First Customer Administrator"]:::blocked
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-16"></a>
## DG-16 Hotel Configuration Administrator

Workflow: [AC-05](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-05). Stage sequence for AC-05.

```mermaid
flowchart TD
  AC_05_1["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  AC_05_2["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  AC_05_1 --> AC_05_2
  AC_05_3["ST-18 Create and activate the hotel property<br/>Hotel Configuration Administrator"]
  AC_05_2 --> AC_05_3
  AC_05_4["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  AC_05_3 --> AC_05_4
  AC_05_5["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  AC_05_4 --> AC_05_5
  AC_05_6["ST-19 Create hotel buildings and floors<br/>Hotel Configuration Administrator"]
  AC_05_5 --> AC_05_6
  AC_05_7["ST-20 Create accommodation types<br/>Hotel Configuration Administrator"]
  AC_05_6 --> AC_05_7
  AC_05_8["ST-21 Create room types and capacity<br/>Hotel Configuration Administrator"]
  AC_05_7 --> AC_05_8
  AC_05_9["ST-22 Create rooms and amenities<br/>Hotel Configuration Administrator"]
  AC_05_8 --> AC_05_9
  AC_05_10["ST-23 Create and activate a rate plan<br/>Hotel Configuration Administrator"]
  AC_05_9 --> AC_05_10
  AC_05_11["ST-24 Set availability and restrictions<br/>Hotel Configuration Administrator"]
  AC_05_10 --> AC_05_11
  AC_05_12["ST-25 Save reservation, group, and property policies<br/>Hotel Configuration Administrator"]
  AC_05_11 --> AC_05_12
  AC_05_13["ST-26 Configure housekeeping<br/>Hotel Configuration Administrator"]
  AC_05_12 --> AC_05_13
  AC_05_14["ST-27 Create charge types<br/>Hotel Configuration Administrator"]
  AC_05_13 --> AC_05_14
  AC_05_15["ST-28 Register people and housekeeping eligibility<br/>First Customer Administrator"]
  AC_05_14 --> AC_05_15
  AC_05_16["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]
  AC_05_15 --> AC_05_16
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-17"></a>
## DG-17 HR and Workforce Administrator

Workflow: [AC-06](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-06). Stage sequence for AC-06.

```mermaid
flowchart TD
  AC_06_1["AC-06.1 Intended HR onboarding on a new tenant<br/>First Customer Administrator"]:::blocked
  AC_06_2["AC-06.2 Enter as the demonstration persona<br/>HR / Workforce Admin"]
  AC_06_1 --> AC_06_2
  AC_06_3["AC-06.3 Create a department<br/>HR / Workforce Admin"]
  AC_06_2 --> AC_06_3
  AC_06_4["AC-06.4 Create a team<br/>HR / Workforce Admin"]
  AC_06_3 --> AC_06_4
  AC_06_5["AC-06.5 Register and activate an employee<br/>HR / Workforce Admin"]
  AC_06_4 --> AC_06_5
  AC_06_6["AC-06.6 Create a shift and roster<br/>HR / Workforce Admin"]
  AC_06_5 --> AC_06_6
  AC_06_7["AC-06.7 Add an attendance policy<br/>HR / Workforce Admin"]
  AC_06_6 --> AC_06_7
  AC_06_8["AC-06.8 Review an attendance correction<br/>HR / Workforce Admin"]
  AC_06_7 --> AC_06_8
  AC_06_9["AC-06.9 Record and approve leave<br/>HR / Workforce Admin"]
  AC_06_8 --> AC_06_9
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-18"></a>
## DG-18 Attendance administrator

Workflow: [AC-07](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-07). Stage sequence for AC-07.

```mermaid
flowchart TD
  AC_07_1["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  AC_07_2["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  AC_07_1 --> AC_07_2
  AC_07_3["ST-16 Configure the attendance policy<br/>First Customer Administrator"]
  AC_07_2 --> AC_07_3
  AC_07_4["ST-17 Register the minimum attendance employee<br/>First Customer Administrator"]:::blocked
  AC_07_3 --> AC_07_4
  AC_07_5["ST-29 Create an operational role<br/>First Customer Administrator"]
  AC_07_4 --> AC_07_5
  AC_07_6["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]:::intended
  AC_07_5 -.-> AC_07_6
  AC_07_7["ST-31 Activate the workspace<br/>First Customer Administrator"]:::intended
  AC_07_6 -.-> AC_07_7
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-19"></a>
## DG-19 Reservation clerk

Workflow: [AC-08](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-08). Stage sequence for AC-08.

```mermaid
flowchart TD
  AC_08_1["ST-33 Accept the operational invitation<br/>Operational employee"]
  AC_08_2["ST-34 Assign the operational role<br/>First Customer Administrator"]
  AC_08_1 --> AC_08_2
  AC_08_3["ST-35 Operational employee signs in<br/>Operational employee"]
  AC_08_2 --> AC_08_3
  AC_08_4["ST-36 Open the reservation workspace<br/>Operational employee"]
  AC_08_3 --> AC_08_4
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-20"></a>
## DG-20 Attendance clerk

Workflow: [AC-09](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-09). Stage sequence for AC-09.

```mermaid
flowchart TD
  AC_09_1["ST-33 Accept the operational invitation<br/>Operational employee"]
  AC_09_2["ST-34 Assign the operational role<br/>First Customer Administrator"]
  AC_09_1 --> AC_09_2
  AC_09_3["ST-35 Operational employee signs in<br/>Operational employee"]:::blocked
  AC_09_2 --> AC_09_3
  AC_09_4["ST-37 Clock in<br/>Operational employee"]
  AC_09_3 --> AC_09_4
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-21"></a>
## DG-21 Front desk and housekeeping operational roles

Workflow: [AC-10](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-10). Stage sequence for AC-10.

```mermaid
flowchart TD
  AC_10_1["ST-29 Create an operational role<br/>First Customer Administrator"]
  AC_10_2["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  AC_10_1 --> AC_10_2
  AC_10_3["ST-33 Accept the operational invitation<br/>Operational employee"]
  AC_10_2 --> AC_10_3
  AC_10_4["ST-34 Assign the operational role<br/>First Customer Administrator"]
  AC_10_3 --> AC_10_4
  AC_10_5["AC-10.5 Reach the operational workspace<br/>Operational employee"]:::blocked
  AC_10_4 --> AC_10_5
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-22"></a>
## DG-22 Custom-role user

Workflow: [AC-11](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-11). Stage sequence for AC-11.

```mermaid
flowchart TD
  AC_11_1["ST-29 Create an operational role<br/>First Customer Administrator"]
  AC_11_2["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  AC_11_1 --> AC_11_2
  AC_11_3["ST-33 Accept the operational invitation<br/>Operational employee"]
  AC_11_2 --> AC_11_3
  AC_11_4["ST-34 Assign the operational role<br/>First Customer Administrator"]
  AC_11_3 --> AC_11_4
  AC_11_5["ST-35 Operational employee signs in<br/>Operational employee"]:::blocked
  AC_11_4 --> AC_11_5
  AC_11_6["AC-11.6 Perform the permitted action<br/>Custom-role user"]:::blocked
  AC_11_5 --> AC_11_6
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-23"></a>
## DG-23 Returning authenticated user

Workflow: [AC-12](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-12). Stage sequence for AC-12.

```mermaid
flowchart TD
  AC_12_1["ST-38 Subsequent login and business switching<br/>Returning authenticated user"]
  AC_12_2["AC-12.2 Resume work<br/>Returning authenticated user"]
  AC_12_1 --> AC_12_2
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-24"></a>
## DG-24 Account pending a role

Workflow: [AC-13](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-13). Stage sequence for AC-13.

```mermaid
flowchart TD
  AC_13_1["ST-33 Accept the operational invitation<br/>Operational employee"]
  AC_13_2["AC-13.2 Sign in before role assignment<br/>Account pending a role"]
  AC_13_1 --> AC_13_2
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-25"></a>
## DG-25 Employee (Harborline persona)

Workflow: [AC-14](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-14). Stage sequence for AC-14.

```mermaid
flowchart TD
  AC_14_1["AC-14.1 Enter as the demonstration persona<br/>Employee"]
  AC_14_2["ST-37 Clock in<br/>Operational employee"]
  AC_14_1 --> AC_14_2
  AC_14_3["AC-14.3 Request an attendance correction<br/>Employee"]
  AC_14_2 --> AC_14_3
  AC_14_4["AC-14.4 Complete an assigned task<br/>Employee"]
  AC_14_3 --> AC_14_4
  AC_14_5["AC-14.5 Request leave<br/>Employee"]:::blocked
  AC_14_4 --> AC_14_5
  AC_14_6["AC-14.6 Create a service request<br/>Employee"]:::blocked
  AC_14_5 --> AC_14_6
  AC_14_7["AC-14.7 Read an inbox notification<br/>Employee"]
  AC_14_6 --> AC_14_7
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-26"></a>
## DG-26 Team Leader / Department Manager

Workflow: [AC-15](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-15). Stage sequence for AC-15.

```mermaid
flowchart TD
  AC_15_1["AC-15.1 Enter as the demonstration persona<br/>Team Leader / Department Manager"]
  AC_15_2["AC-15.2 Review team attendance<br/>Team Leader / Department Manager"]
  AC_15_1 --> AC_15_2
  AC_15_3["AC-15.3 Assign a task<br/>Team Leader / Department Manager"]
  AC_15_2 --> AC_15_3
  AC_15_4["AC-15.4 Verify completed work<br/>Team Leader / Department Manager"]
  AC_15_3 --> AC_15_4
  AC_15_5["AC-15.5 Check team workload<br/>Team Leader / Department Manager"]
  AC_15_4 --> AC_15_5
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-27"></a>
## DG-27 Property / Site Manager

Workflow: [AC-16](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-16). Stage sequence for AC-16.

```mermaid
flowchart TD
  AC_16_1["AC-16.1 Enter as the demonstration persona<br/>Property / Site Manager"]
  AC_16_2["AC-16.2 Review site workforce and attendance<br/>Property / Site Manager"]:::blocked
  AC_16_1 --> AC_16_2
  AC_16_3["AC-16.3 Reassign a task<br/>Property / Site Manager"]
  AC_16_2 --> AC_16_3
  AC_16_4["AC-16.4 Monitor housekeeping and facility<br/>Property / Site Manager"]
  AC_16_3 --> AC_16_4
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-28"></a>
## DG-28 Housekeeping Staff

Workflow: [AC-17](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-17). Stage sequence for AC-17.

```mermaid
flowchart TD
  AC_17_1["AC-17.1 Enter as the demonstration persona<br/>Housekeeping Staff"]
  AC_17_2["AC-17.2 Clean an assigned room<br/>Housekeeping Staff"]
  AC_17_1 --> AC_17_2
  AC_17_3["AC-17.3 Log a found item<br/>Housekeeping Staff"]
  AC_17_2 --> AC_17_3
  AC_17_4["AC-17.4 Save a shift handover<br/>Housekeeping Staff"]
  AC_17_3 --> AC_17_4
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-29"></a>
## DG-29 Housekeeping Supervisor

Workflow: [AC-18](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-18). Stage sequence for AC-18.

```mermaid
flowchart TD
  AC_18_1["AC-18.1 Enter as the demonstration persona<br/>Housekeeping Supervisor"]
  AC_18_2["AC-18.2 Assign rooms<br/>Housekeeping Supervisor"]
  AC_18_1 --> AC_18_2
  AC_18_3["AC-18.3 Inspect a cleaned room<br/>Housekeeping Supervisor"]
  AC_18_2 --> AC_18_3
  AC_18_4["AC-18.4 Add a consumable<br/>Housekeeping Supervisor"]
  AC_18_3 --> AC_18_4
  AC_18_5["AC-18.5 Store and release a found item<br/>Housekeeping Supervisor"]
  AC_18_4 --> AC_18_5
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-30"></a>
## DG-30 Facility Technician

Workflow: [AC-19](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-19). Stage sequence for AC-19.

```mermaid
flowchart TD
  AC_19_1["AC-19.1 Enter as the demonstration persona<br/>Facility Technician"]
  AC_19_2["AC-19.2 Execute a work order<br/>Facility Technician"]
  AC_19_1 --> AC_19_2
  AC_19_3["AC-19.3 Report an asset issue<br/>Facility Technician"]
  AC_19_2 --> AC_19_3
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-31"></a>
## DG-31 Demonstration persona switching

Workflow: [AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20). Stage sequence for AC-20.

```mermaid
flowchart TD
  AC_20_1["AC-20.1 Enter as the demonstration persona<br/>Company Admin"]
  AC_20_2["AC-20.2 Move between personas to follow a handoff<br/>Reviewer"]
  AC_20_1 --> AC_20_2
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-32"></a>
## DG-32 Facility Supervisor / Manager

Workflow: [AC-21](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-21). Stage sequence for AC-21.

```mermaid
flowchart TD
  AC_21_1["AC-21.1 Enter as the demonstration persona<br/>Facility Supervisor / Manager"]
  AC_21_2["AC-21.2 Triage a service request<br/>Facility Supervisor / Manager"]
  AC_21_1 --> AC_21_2
  AC_21_3["AC-21.3 Dispatch a work order<br/>Facility Supervisor / Manager"]
  AC_21_2 --> AC_21_3
  AC_21_4["AC-21.4 Verify completed work<br/>Facility Supervisor / Manager"]
  AC_21_3 --> AC_21_4
  AC_21_5["AC-21.5 Add a preventive maintenance plan<br/>Facility Supervisor / Manager"]
  AC_21_4 --> AC_21_5
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-33"></a>
## DG-33 Meeting Organizer / Manager

Workflow: [AC-22](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-22). Stage sequence for AC-22.

```mermaid
flowchart TD
  AC_22_1["AC-22.1 Enter as the demonstration persona<br/>Meeting Organizer / Manager"]
  AC_22_2["AC-22.2 Create a meeting<br/>Meeting Organizer / Manager"]:::blocked
  AC_22_1 --> AC_22_2
  AC_22_3["AC-22.3 Record minutes and convert an action item<br/>Meeting Organizer / Manager"]
  AC_22_2 --> AC_22_3
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-34"></a>
## DG-34 Approver / Verifier

Workflow: [AC-23](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-23). Stage sequence for AC-23.

```mermaid
flowchart TD
  AC_23_1["AC-23.1 Enter as the demonstration persona<br/>Approver / Verifier"]
  AC_23_2["AC-23.2 Decide an approval<br/>Approver / Verifier"]
  AC_23_1 --> AC_23_2
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-35"></a>
## DG-35 Integration Admin / Developer

Workflow: [AC-24](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-24). Stage sequence for AC-24.

```mermaid
flowchart TD
  AC_24_1["AC-24.1 Enter as the demonstration persona<br/>Integration Admin / Developer"]
  AC_24_2["AC-24.2 Configure and activate an integration<br/>Integration Admin / Developer"]
  AC_24_1 --> AC_24_2
  AC_24_3["AC-24.3 Create and revoke an API client<br/>Integration Admin / Developer"]
  AC_24_2 --> AC_24_3
  AC_24_4["AC-24.4 Create a webhook<br/>Integration Admin / Developer"]
  AC_24_3 --> AC_24_4
  AC_24_5["AC-24.5 Retry a failed event<br/>Integration Admin / Developer"]
  AC_24_4 --> AC_24_5
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-36"></a>
## DG-36 Security / Audit Admin

Workflow: [AC-25](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-25). Stage sequence for AC-25.

```mermaid
flowchart TD
  AC_25_1["AC-25.1 Enter as the demonstration persona<br/>Security / Audit Admin"]
  AC_25_2["AC-25.2 Export the audit trail<br/>Security / Audit Admin"]
  AC_25_1 --> AC_25_2
  AC_25_3["AC-25.3 Revoke a session<br/>Security / Audit Admin"]
  AC_25_2 --> AC_25_3
  AC_25_4["AC-25.4 Wipe a device<br/>Security / Audit Admin"]
  AC_25_3 --> AC_25_4
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-37"></a>
## DG-37 System Super Admin (Harborline persona)

Workflow: [AC-26](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-26). Stage sequence for AC-26.

```mermaid
flowchart TD
  AC_26_1["AC-26.1 Enter as the demonstration persona<br/>System Super Admin"]
  AC_26_2["AC-26.2 Suspend and restore a tenant<br/>System Super Admin"]
  AC_26_1 --> AC_26_2
  AC_26_3["AC-26.3 Create a plan<br/>System Super Admin"]
  AC_26_2 --> AC_26_3
  AC_26_4["AC-26.4 Add a platform user<br/>System Super Admin"]:::blocked
  AC_26_3 --> AC_26_4
  AC_26_5["AC-26.5 Create a feature flag<br/>System Super Admin"]
  AC_26_4 --> AC_26_5
  AC_26_6["AC-26.6 Open global integration monitoring<br/>System Super Admin"]:::blocked
  AC_26_5 --> AC_26_6
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-38"></a>
## DG-38 Attendance-only business

Workflow: [BZ-01](BUSINESS_CONFIGURATION_FLOWS.md#bz-01). Stage sequence for BZ-01.

```mermaid
flowchart TD
  BZ_01_1["ST-01 Discovery and entry<br/>Platform Superadmin"]
  BZ_01_2["ST-02 Publish the module catalog<br/>Platform Superadmin"]
  BZ_01_1 --> BZ_01_2
  BZ_01_3["ST-03 Register the customer and record the initial entitlement<br/>Platform Superadmin"]
  BZ_01_2 --> BZ_01_3
  BZ_01_4["ST-04 Accept the first-administrator invitation<br/>First Customer Administrator"]
  BZ_01_3 --> BZ_01_4
  BZ_01_5["ST-05 Activate the tenant<br/>Platform Superadmin"]
  BZ_01_4 --> BZ_01_5
  BZ_01_6["ST-06 First administrator signs in<br/>First Customer Administrator"]
  BZ_01_5 --> BZ_01_6
  BZ_01_7["ST-07 Save the company profile<br/>First Customer Administrator"]
  BZ_01_6 --> BZ_01_7
  BZ_01_8["ST-08 Create the business<br/>First Customer Administrator"]
  BZ_01_7 --> BZ_01_8
  BZ_01_9["ST-09 Create a site and locations<br/>First Customer Administrator"]
  BZ_01_8 --> BZ_01_9
  BZ_01_10["ST-10 Choose a workspace template or start blank<br/>First Customer Administrator"]
  BZ_01_9 --> BZ_01_10
  BZ_01_11["ST-11 Select management systems<br/>First Customer Administrator"]
  BZ_01_10 --> BZ_01_11
  BZ_01_12["ST-12 Select modules and submodules<br/>First Customer Administrator"]
  BZ_01_11 --> BZ_01_12
  BZ_01_13["ST-13 Resolve dependencies and save the draft<br/>First Customer Administrator"]
  BZ_01_12 --> BZ_01_13
  BZ_01_14["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_01_13 --> BZ_01_14
  BZ_01_15["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_01_14 --> BZ_01_15
  BZ_01_16["ST-16 Configure the attendance policy<br/>First Customer Administrator"]
  BZ_01_15 --> BZ_01_16
  BZ_01_17["ST-17 Register the minimum attendance employee<br/>First Customer Administrator"]:::blocked
  BZ_01_16 --> BZ_01_17
  BZ_01_18["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_01_17 --> BZ_01_18
  BZ_01_19["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]:::intended
  BZ_01_18 -.-> BZ_01_19
  BZ_01_20["ST-31 Activate the workspace<br/>First Customer Administrator"]:::intended
  BZ_01_19 -.-> BZ_01_20
  BZ_01_21["ST-32 Create and invite an operational user<br/>First Customer Administrator"]:::intended
  BZ_01_20 -.-> BZ_01_21
  BZ_01_22["ST-33 Accept the operational invitation<br/>Operational employee"]:::intended
  BZ_01_21 -.-> BZ_01_22
  BZ_01_23["ST-34 Assign the operational role<br/>First Customer Administrator"]:::intended
  BZ_01_22 -.-> BZ_01_23
  BZ_01_24["ST-35 Operational employee signs in<br/>Operational employee"]:::intended
  BZ_01_23 -.-> BZ_01_24
  BZ_01_25["ST-37 Clock in<br/>Operational employee"]:::intended
  BZ_01_24 -.-> BZ_01_25
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-39"></a>
## DG-39 Hotel Management

Workflow: [BZ-02](BUSINESS_CONFIGURATION_FLOWS.md#bz-02). Stage sequence for BZ-02.

```mermaid
flowchart TD
  BZ_02_1["ST-01 Discovery and entry<br/>Platform Superadmin"]
  BZ_02_2["ST-02 Publish the module catalog<br/>Platform Superadmin"]
  BZ_02_1 --> BZ_02_2
  BZ_02_3["ST-03 Register the customer and record the initial entitlement<br/>Platform Superadmin"]
  BZ_02_2 --> BZ_02_3
  BZ_02_4["ST-04 Accept the first-administrator invitation<br/>First Customer Administrator"]
  BZ_02_3 --> BZ_02_4
  BZ_02_5["ST-05 Activate the tenant<br/>Platform Superadmin"]
  BZ_02_4 --> BZ_02_5
  BZ_02_6["ST-06 First administrator signs in<br/>First Customer Administrator"]
  BZ_02_5 --> BZ_02_6
  BZ_02_7["ST-07 Save the company profile<br/>First Customer Administrator"]
  BZ_02_6 --> BZ_02_7
  BZ_02_8["ST-08 Create the business<br/>First Customer Administrator"]
  BZ_02_7 --> BZ_02_8
  BZ_02_9["ST-09 Create a site and locations<br/>First Customer Administrator"]
  BZ_02_8 --> BZ_02_9
  BZ_02_10["ST-10 Choose a workspace template or start blank<br/>First Customer Administrator"]
  BZ_02_9 --> BZ_02_10
  BZ_02_11["ST-11 Select management systems<br/>First Customer Administrator"]
  BZ_02_10 --> BZ_02_11
  BZ_02_12["ST-12 Select modules and submodules<br/>First Customer Administrator"]
  BZ_02_11 --> BZ_02_12
  BZ_02_13["ST-13 Resolve dependencies and save the draft<br/>First Customer Administrator"]
  BZ_02_12 --> BZ_02_13
  BZ_02_14["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_02_13 --> BZ_02_14
  BZ_02_15["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_02_14 --> BZ_02_15
  BZ_02_16["ST-18 Create and activate the hotel property<br/>Hotel Configuration Administrator"]
  BZ_02_15 --> BZ_02_16
  BZ_02_17["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_02_16 --> BZ_02_17
  BZ_02_18["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_02_17 --> BZ_02_18
  BZ_02_19["ST-19 Create hotel buildings and floors<br/>Hotel Configuration Administrator"]
  BZ_02_18 --> BZ_02_19
  BZ_02_20["ST-20 Create accommodation types<br/>Hotel Configuration Administrator"]
  BZ_02_19 --> BZ_02_20
  BZ_02_21["ST-21 Create room types and capacity<br/>Hotel Configuration Administrator"]
  BZ_02_20 --> BZ_02_21
  BZ_02_22["ST-22 Create rooms and amenities<br/>Hotel Configuration Administrator"]
  BZ_02_21 --> BZ_02_22
  BZ_02_23["ST-23 Create and activate a rate plan<br/>Hotel Configuration Administrator"]
  BZ_02_22 --> BZ_02_23
  BZ_02_24["ST-24 Set availability and restrictions<br/>Hotel Configuration Administrator"]
  BZ_02_23 --> BZ_02_24
  BZ_02_25["ST-25 Save reservation, group, and property policies<br/>Hotel Configuration Administrator"]
  BZ_02_24 --> BZ_02_25
  BZ_02_26["ST-26 Configure housekeeping<br/>Hotel Configuration Administrator"]
  BZ_02_25 --> BZ_02_26
  BZ_02_27["ST-27 Create charge types<br/>Hotel Configuration Administrator"]
  BZ_02_26 --> BZ_02_27
  BZ_02_28["ST-28 Register people and housekeeping eligibility<br/>First Customer Administrator"]
  BZ_02_27 --> BZ_02_28
  BZ_02_29["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_02_28 --> BZ_02_29
  BZ_02_30["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]
  BZ_02_29 --> BZ_02_30
  BZ_02_31["ST-31 Activate the workspace<br/>First Customer Administrator"]
  BZ_02_30 --> BZ_02_31
  BZ_02_32["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  BZ_02_31 --> BZ_02_32
  BZ_02_33["ST-33 Accept the operational invitation<br/>Operational employee"]
  BZ_02_32 --> BZ_02_33
  BZ_02_34["ST-34 Assign the operational role<br/>First Customer Administrator"]
  BZ_02_33 --> BZ_02_34
  BZ_02_35["ST-35 Operational employee signs in<br/>Operational employee"]
  BZ_02_34 --> BZ_02_35
  BZ_02_36["ST-36 Open the reservation workspace<br/>Operational employee"]
  BZ_02_35 --> BZ_02_36
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-40"></a>
## DG-40 Hotel Management without Attendance

Workflow: [BZ-03](BUSINESS_CONFIGURATION_FLOWS.md#bz-03). Stage sequence for BZ-03.

```mermaid
flowchart TD
  BZ_03_1["BZ-03.1 Enter the hotel configuration<br/>First Customer Administrator"]
  BZ_03_2["ST-10 Choose a workspace template or start blank<br/>First Customer Administrator"]
  BZ_03_1 --> BZ_03_2
  BZ_03_3["ST-11 Select management systems<br/>First Customer Administrator"]
  BZ_03_2 --> BZ_03_3
  BZ_03_4["ST-12 Select modules and submodules<br/>First Customer Administrator"]
  BZ_03_3 --> BZ_03_4
  BZ_03_5["ST-13 Resolve dependencies and save the draft<br/>First Customer Administrator"]
  BZ_03_4 --> BZ_03_5
  BZ_03_6["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_03_5 --> BZ_03_6
  BZ_03_7["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_03_6 --> BZ_03_7
  BZ_03_8["ST-18 Create and activate the hotel property<br/>Hotel Configuration Administrator"]
  BZ_03_7 --> BZ_03_8
  BZ_03_9["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_03_8 --> BZ_03_9
  BZ_03_10["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_03_9 --> BZ_03_10
  BZ_03_11["ST-19 Create hotel buildings and floors<br/>Hotel Configuration Administrator"]
  BZ_03_10 --> BZ_03_11
  BZ_03_12["ST-20 Create accommodation types<br/>Hotel Configuration Administrator"]
  BZ_03_11 --> BZ_03_12
  BZ_03_13["ST-21 Create room types and capacity<br/>Hotel Configuration Administrator"]
  BZ_03_12 --> BZ_03_13
  BZ_03_14["ST-22 Create rooms and amenities<br/>Hotel Configuration Administrator"]
  BZ_03_13 --> BZ_03_14
  BZ_03_15["ST-23 Create and activate a rate plan<br/>Hotel Configuration Administrator"]
  BZ_03_14 --> BZ_03_15
  BZ_03_16["ST-24 Set availability and restrictions<br/>Hotel Configuration Administrator"]
  BZ_03_15 --> BZ_03_16
  BZ_03_17["ST-25 Save reservation, group, and property policies<br/>Hotel Configuration Administrator"]
  BZ_03_16 --> BZ_03_17
  BZ_03_18["ST-26 Configure housekeeping<br/>Hotel Configuration Administrator"]
  BZ_03_17 --> BZ_03_18
  BZ_03_19["ST-27 Create charge types<br/>Hotel Configuration Administrator"]
  BZ_03_18 --> BZ_03_19
  BZ_03_20["ST-28 Register people and housekeeping eligibility<br/>First Customer Administrator"]
  BZ_03_19 --> BZ_03_20
  BZ_03_21["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_03_20 --> BZ_03_21
  BZ_03_22["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]
  BZ_03_21 --> BZ_03_22
  BZ_03_23["ST-31 Activate the workspace<br/>First Customer Administrator"]
  BZ_03_22 --> BZ_03_23
  BZ_03_24["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  BZ_03_23 --> BZ_03_24
  BZ_03_25["ST-33 Accept the operational invitation<br/>Operational employee"]
  BZ_03_24 --> BZ_03_25
  BZ_03_26["ST-34 Assign the operational role<br/>First Customer Administrator"]
  BZ_03_25 --> BZ_03_26
  BZ_03_27["ST-35 Operational employee signs in<br/>Operational employee"]
  BZ_03_26 --> BZ_03_27
  BZ_03_28["ST-36 Open the reservation workspace<br/>Operational employee"]
  BZ_03_27 --> BZ_03_28
  BZ_03_29["BZ-03.29 Confirm attendance is not part of the business<br/>First Customer Administrator"]
  BZ_03_28 --> BZ_03_29
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-41"></a>
## DG-41 Hotel Management with Attendance

Workflow: [BZ-04](BUSINESS_CONFIGURATION_FLOWS.md#bz-04). Stage sequence for BZ-04.

```mermaid
flowchart TD
  BZ_04_1["ST-01 Discovery and entry<br/>Platform Superadmin"]
  BZ_04_2["ST-02 Publish the module catalog<br/>Platform Superadmin"]
  BZ_04_1 --> BZ_04_2
  BZ_04_3["ST-03 Register the customer and record the initial entitlement<br/>Platform Superadmin"]
  BZ_04_2 --> BZ_04_3
  BZ_04_4["ST-04 Accept the first-administrator invitation<br/>First Customer Administrator"]
  BZ_04_3 --> BZ_04_4
  BZ_04_5["ST-05 Activate the tenant<br/>Platform Superadmin"]
  BZ_04_4 --> BZ_04_5
  BZ_04_6["ST-06 First administrator signs in<br/>First Customer Administrator"]
  BZ_04_5 --> BZ_04_6
  BZ_04_7["ST-07 Save the company profile<br/>First Customer Administrator"]
  BZ_04_6 --> BZ_04_7
  BZ_04_8["ST-08 Create the business<br/>First Customer Administrator"]
  BZ_04_7 --> BZ_04_8
  BZ_04_9["ST-09 Create a site and locations<br/>First Customer Administrator"]
  BZ_04_8 --> BZ_04_9
  BZ_04_10["ST-10 Choose a workspace template or start blank<br/>First Customer Administrator"]
  BZ_04_9 --> BZ_04_10
  BZ_04_11["ST-11 Select management systems<br/>First Customer Administrator"]
  BZ_04_10 --> BZ_04_11
  BZ_04_12["ST-12 Select modules and submodules<br/>First Customer Administrator"]
  BZ_04_11 --> BZ_04_12
  BZ_04_13["ST-13 Resolve dependencies and save the draft<br/>First Customer Administrator"]
  BZ_04_12 --> BZ_04_13
  BZ_04_14["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_04_13 --> BZ_04_14
  BZ_04_15["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_04_14 --> BZ_04_15
  BZ_04_16["ST-18 Create and activate the hotel property<br/>Hotel Configuration Administrator"]
  BZ_04_15 --> BZ_04_16
  BZ_04_17["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_04_16 --> BZ_04_17
  BZ_04_18["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_04_17 --> BZ_04_18
  BZ_04_19["ST-19 Create hotel buildings and floors<br/>Hotel Configuration Administrator"]
  BZ_04_18 --> BZ_04_19
  BZ_04_20["ST-20 Create accommodation types<br/>Hotel Configuration Administrator"]
  BZ_04_19 --> BZ_04_20
  BZ_04_21["ST-21 Create room types and capacity<br/>Hotel Configuration Administrator"]
  BZ_04_20 --> BZ_04_21
  BZ_04_22["ST-22 Create rooms and amenities<br/>Hotel Configuration Administrator"]
  BZ_04_21 --> BZ_04_22
  BZ_04_23["ST-23 Create and activate a rate plan<br/>Hotel Configuration Administrator"]
  BZ_04_22 --> BZ_04_23
  BZ_04_24["ST-24 Set availability and restrictions<br/>Hotel Configuration Administrator"]
  BZ_04_23 --> BZ_04_24
  BZ_04_25["ST-25 Save reservation, group, and property policies<br/>Hotel Configuration Administrator"]
  BZ_04_24 --> BZ_04_25
  BZ_04_26["ST-26 Configure housekeeping<br/>Hotel Configuration Administrator"]
  BZ_04_25 --> BZ_04_26
  BZ_04_27["ST-27 Create charge types<br/>Hotel Configuration Administrator"]
  BZ_04_26 --> BZ_04_27
  BZ_04_28["ST-28 Register people and housekeeping eligibility<br/>First Customer Administrator"]
  BZ_04_27 --> BZ_04_28
  BZ_04_29["ST-16 Configure the attendance policy<br/>First Customer Administrator"]
  BZ_04_28 --> BZ_04_29
  BZ_04_30["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_04_29 --> BZ_04_30
  BZ_04_31["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]
  BZ_04_30 --> BZ_04_31
  BZ_04_32["ST-31 Activate the workspace<br/>First Customer Administrator"]
  BZ_04_31 --> BZ_04_32
  BZ_04_33["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  BZ_04_32 --> BZ_04_33
  BZ_04_34["ST-33 Accept the operational invitation<br/>Operational employee"]
  BZ_04_33 --> BZ_04_34
  BZ_04_35["ST-34 Assign the operational role<br/>First Customer Administrator"]
  BZ_04_34 --> BZ_04_35
  BZ_04_36["ST-35 Operational employee signs in<br/>Operational employee"]:::blocked
  BZ_04_35 --> BZ_04_36
  BZ_04_37["ST-36 Open the reservation workspace<br/>Operational employee"]
  BZ_04_36 --> BZ_04_37
  BZ_04_38["ST-37 Clock in<br/>Operational employee"]
  BZ_04_37 --> BZ_04_38
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-42"></a>
## DG-42 Blank workspace configuration

Workflow: [BZ-05](BUSINESS_CONFIGURATION_FLOWS.md#bz-05). Stage sequence for BZ-05.

```mermaid
flowchart TD
  BZ_05_1["BZ-05.1 Start a blank workspace<br/>First Customer Administrator"]
  BZ_05_2["ST-11 Select management systems<br/>First Customer Administrator"]
  BZ_05_1 --> BZ_05_2
  BZ_05_3["ST-12 Select modules and submodules<br/>First Customer Administrator"]
  BZ_05_2 --> BZ_05_3
  BZ_05_4["ST-13 Resolve dependencies and save the draft<br/>First Customer Administrator"]
  BZ_05_3 --> BZ_05_4
  BZ_05_5["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_05_4 --> BZ_05_5
  BZ_05_6["BZ-05.6 Continue with the selected business path<br/>First Customer Administrator"]:::blocked
  BZ_05_5 --> BZ_05_6
  BZ_05_7["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_05_6 --> BZ_05_7
  BZ_05_8["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_05_7 --> BZ_05_8
  BZ_05_9["ST-18 Create and activate the hotel property<br/>Hotel Configuration Administrator"]
  BZ_05_8 --> BZ_05_9
  BZ_05_10["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_05_9 --> BZ_05_10
  BZ_05_11["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_05_10 --> BZ_05_11
  BZ_05_12["ST-19 Create hotel buildings and floors<br/>Hotel Configuration Administrator"]
  BZ_05_11 --> BZ_05_12
  BZ_05_13["ST-20 Create accommodation types<br/>Hotel Configuration Administrator"]
  BZ_05_12 --> BZ_05_13
  BZ_05_14["ST-21 Create room types and capacity<br/>Hotel Configuration Administrator"]
  BZ_05_13 --> BZ_05_14
  BZ_05_15["ST-22 Create rooms and amenities<br/>Hotel Configuration Administrator"]
  BZ_05_14 --> BZ_05_15
  BZ_05_16["ST-23 Create and activate a rate plan<br/>Hotel Configuration Administrator"]
  BZ_05_15 --> BZ_05_16
  BZ_05_17["ST-24 Set availability and restrictions<br/>Hotel Configuration Administrator"]
  BZ_05_16 --> BZ_05_17
  BZ_05_18["ST-25 Save reservation, group, and property policies<br/>Hotel Configuration Administrator"]
  BZ_05_17 --> BZ_05_18
  BZ_05_19["ST-26 Configure housekeeping<br/>Hotel Configuration Administrator"]
  BZ_05_18 --> BZ_05_19
  BZ_05_20["ST-27 Create charge types<br/>Hotel Configuration Administrator"]
  BZ_05_19 --> BZ_05_20
  BZ_05_21["ST-28 Register people and housekeeping eligibility<br/>First Customer Administrator"]
  BZ_05_20 --> BZ_05_21
  BZ_05_22["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_05_21 --> BZ_05_22
  BZ_05_23["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]
  BZ_05_22 --> BZ_05_23
  BZ_05_24["ST-31 Activate the workspace<br/>First Customer Administrator"]
  BZ_05_23 --> BZ_05_24
  BZ_05_25["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  BZ_05_24 --> BZ_05_25
  BZ_05_26["ST-33 Accept the operational invitation<br/>Operational employee"]
  BZ_05_25 --> BZ_05_26
  BZ_05_27["ST-34 Assign the operational role<br/>First Customer Administrator"]
  BZ_05_26 --> BZ_05_27
  BZ_05_28["ST-35 Operational employee signs in<br/>Operational employee"]
  BZ_05_27 --> BZ_05_28
  BZ_05_29["ST-36 Open the reservation workspace<br/>Operational employee"]
  BZ_05_28 --> BZ_05_29
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-43"></a>
## DG-43 Template-based workspace configuration

Workflow: [BZ-06](BUSINESS_CONFIGURATION_FLOWS.md#bz-06). Stage sequence for BZ-06.

```mermaid
flowchart TD
  BZ_06_1["ST-40 Publish a workspace template<br/>Platform Superadmin"]
  BZ_06_2["ST-10 Choose a workspace template or start blank<br/>First Customer Administrator"]
  BZ_06_1 --> BZ_06_2
  BZ_06_3["ST-11 Select management systems<br/>First Customer Administrator"]
  BZ_06_2 --> BZ_06_3
  BZ_06_4["ST-12 Select modules and submodules<br/>First Customer Administrator"]
  BZ_06_3 --> BZ_06_4
  BZ_06_5["ST-13 Resolve dependencies and save the draft<br/>First Customer Administrator"]
  BZ_06_4 --> BZ_06_5
  BZ_06_6["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_06_5 --> BZ_06_6
  BZ_06_7["BZ-06.7 Continue with the template's business path<br/>First Customer Administrator"]
  BZ_06_6 --> BZ_06_7
  BZ_06_8["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_06_7 --> BZ_06_8
  BZ_06_9["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_06_8 --> BZ_06_9
  BZ_06_10["ST-18 Create and activate the hotel property<br/>Hotel Configuration Administrator"]
  BZ_06_9 --> BZ_06_10
  BZ_06_11["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_06_10 --> BZ_06_11
  BZ_06_12["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_06_11 --> BZ_06_12
  BZ_06_13["ST-19 Create hotel buildings and floors<br/>Hotel Configuration Administrator"]
  BZ_06_12 --> BZ_06_13
  BZ_06_14["ST-20 Create accommodation types<br/>Hotel Configuration Administrator"]
  BZ_06_13 --> BZ_06_14
  BZ_06_15["ST-21 Create room types and capacity<br/>Hotel Configuration Administrator"]
  BZ_06_14 --> BZ_06_15
  BZ_06_16["ST-22 Create rooms and amenities<br/>Hotel Configuration Administrator"]
  BZ_06_15 --> BZ_06_16
  BZ_06_17["ST-23 Create and activate a rate plan<br/>Hotel Configuration Administrator"]
  BZ_06_16 --> BZ_06_17
  BZ_06_18["ST-24 Set availability and restrictions<br/>Hotel Configuration Administrator"]
  BZ_06_17 --> BZ_06_18
  BZ_06_19["ST-25 Save reservation, group, and property policies<br/>Hotel Configuration Administrator"]
  BZ_06_18 --> BZ_06_19
  BZ_06_20["ST-26 Configure housekeeping<br/>Hotel Configuration Administrator"]
  BZ_06_19 --> BZ_06_20
  BZ_06_21["ST-27 Create charge types<br/>Hotel Configuration Administrator"]
  BZ_06_20 --> BZ_06_21
  BZ_06_22["ST-28 Register people and housekeeping eligibility<br/>First Customer Administrator"]
  BZ_06_21 --> BZ_06_22
  BZ_06_23["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_06_22 --> BZ_06_23
  BZ_06_24["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]
  BZ_06_23 --> BZ_06_24
  BZ_06_25["ST-31 Activate the workspace<br/>First Customer Administrator"]
  BZ_06_24 --> BZ_06_25
  BZ_06_26["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  BZ_06_25 --> BZ_06_26
  BZ_06_27["ST-33 Accept the operational invitation<br/>Operational employee"]
  BZ_06_26 --> BZ_06_27
  BZ_06_28["ST-34 Assign the operational role<br/>First Customer Administrator"]
  BZ_06_27 --> BZ_06_28
  BZ_06_29["ST-35 Operational employee signs in<br/>Operational employee"]
  BZ_06_28 --> BZ_06_29
  BZ_06_30["ST-36 Open the reservation workspace<br/>Operational employee"]
  BZ_06_29 --> BZ_06_30
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-44"></a>
## DG-44 Multiple businesses under one tenant

Workflow: [BZ-07](BUSINESS_CONFIGURATION_FLOWS.md#bz-07). Stage sequence for BZ-07.

```mermaid
flowchart TD
  BZ_07_1["ST-08 Create the business<br/>First Customer Administrator"]
  BZ_07_2["ST-09 Create a site and locations<br/>First Customer Administrator"]
  BZ_07_1 --> BZ_07_2
  BZ_07_3["ST-10 Choose a workspace template or start blank<br/>First Customer Administrator"]
  BZ_07_2 --> BZ_07_3
  BZ_07_4["ST-11 Select management systems<br/>First Customer Administrator"]
  BZ_07_3 --> BZ_07_4
  BZ_07_5["ST-12 Select modules and submodules<br/>First Customer Administrator"]
  BZ_07_4 --> BZ_07_5
  BZ_07_6["ST-13 Resolve dependencies and save the draft<br/>First Customer Administrator"]
  BZ_07_5 --> BZ_07_6
  BZ_07_7["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_07_6 --> BZ_07_7
  BZ_07_8["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_07_7 --> BZ_07_8
  BZ_07_9["BZ-07.9 Configure the new business<br/>First Customer Administrator"]
  BZ_07_8 --> BZ_07_9
  BZ_07_10["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_07_9 --> BZ_07_10
  BZ_07_11["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]
  BZ_07_10 --> BZ_07_11
  BZ_07_12["ST-31 Activate the workspace<br/>First Customer Administrator"]
  BZ_07_11 --> BZ_07_12
  BZ_07_13["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  BZ_07_12 --> BZ_07_13
  BZ_07_14["ST-33 Accept the operational invitation<br/>Operational employee"]
  BZ_07_13 --> BZ_07_14
  BZ_07_15["ST-34 Assign the operational role<br/>First Customer Administrator"]
  BZ_07_14 --> BZ_07_15
  BZ_07_16["ST-35 Operational employee signs in<br/>Operational employee"]
  BZ_07_15 --> BZ_07_16
  BZ_07_17["ST-36 Open the reservation workspace<br/>Operational employee"]
  BZ_07_16 --> BZ_07_17
  BZ_07_18["ST-38 Subsequent login and business switching<br/>Returning authenticated user"]
  BZ_07_17 --> BZ_07_18
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-45"></a>
## DG-45 Adding a module to an existing business

Workflow: [BZ-08](BUSINESS_CONFIGURATION_FLOWS.md#bz-08). Stage sequence for BZ-08.

```mermaid
flowchart TD
  BZ_08_1["ST-39 Grant an additional entitlement<br/>Platform Superadmin"]
  BZ_08_2["BZ-08.2 Open the existing workspace configuration<br/>First Customer Administrator"]
  BZ_08_1 --> BZ_08_2
  BZ_08_3["ST-11 Select management systems<br/>First Customer Administrator"]
  BZ_08_2 --> BZ_08_3
  BZ_08_4["ST-12 Select modules and submodules<br/>First Customer Administrator"]
  BZ_08_3 --> BZ_08_4
  BZ_08_5["ST-13 Resolve dependencies and save the draft<br/>First Customer Administrator"]
  BZ_08_4 --> BZ_08_5
  BZ_08_6["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_08_5 --> BZ_08_6
  BZ_08_7["ST-15 Grant the administrator configuration authority<br/>First Customer Administrator"]
  BZ_08_6 --> BZ_08_7
  BZ_08_8["ST-16 Configure the attendance policy<br/>First Customer Administrator"]
  BZ_08_7 --> BZ_08_8
  BZ_08_9["BZ-08.9 Recheck readiness for the new module<br/>First Customer Administrator"]
  BZ_08_8 --> BZ_08_9
  BZ_08_10["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_08_9 --> BZ_08_10
  BZ_08_11["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  BZ_08_10 --> BZ_08_11
  BZ_08_12["ST-33 Accept the operational invitation<br/>Operational employee"]
  BZ_08_11 --> BZ_08_12
  BZ_08_13["ST-34 Assign the operational role<br/>First Customer Administrator"]
  BZ_08_12 --> BZ_08_13
  BZ_08_14["ST-35 Operational employee signs in<br/>Operational employee"]:::blocked
  BZ_08_13 --> BZ_08_14
  BZ_08_15["ST-37 Clock in<br/>Operational employee"]
  BZ_08_14 --> BZ_08_15
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-46"></a>
## DG-46 Deactivating and reactivating modules

Workflow: [BZ-09](BUSINESS_CONFIGURATION_FLOWS.md#bz-09). Stage sequence for BZ-09.

```mermaid
flowchart TD
  BZ_09_1["BZ-09.1 Deactivate a module or submodule<br/>First Customer Administrator"]
  BZ_09_2["BZ-09.2 Employee sees the stopped action<br/>Operational employee"]
  BZ_09_1 --> BZ_09_2
  BZ_09_3["BZ-09.3 Reactivate the module or submodule<br/>First Customer Administrator"]
  BZ_09_2 --> BZ_09_3
  BZ_09_4["ST-37 Clock in<br/>Operational employee"]
  BZ_09_3 --> BZ_09_4
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-47"></a>
## DG-47 Operational employee invitation

Workflow: [BZ-10](BUSINESS_CONFIGURATION_FLOWS.md#bz-10). Stage sequence for BZ-10.

```mermaid
flowchart TD
  BZ_10_1["ST-28 Register people and housekeeping eligibility<br/>First Customer Administrator"]
  BZ_10_2["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_10_1 --> BZ_10_2
  BZ_10_3["ST-30 Check readiness and mark ready<br/>First Customer Administrator"]
  BZ_10_2 --> BZ_10_3
  BZ_10_4["ST-31 Activate the workspace<br/>First Customer Administrator"]
  BZ_10_3 --> BZ_10_4
  BZ_10_5["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  BZ_10_4 --> BZ_10_5
  BZ_10_6["ST-33 Accept the operational invitation<br/>Operational employee"]
  BZ_10_5 --> BZ_10_6
  BZ_10_7["ST-34 Assign the operational role<br/>First Customer Administrator"]
  BZ_10_6 --> BZ_10_7
  BZ_10_8["ST-35 Operational employee signs in<br/>Operational employee"]
  BZ_10_7 --> BZ_10_8
  BZ_10_9["ST-36 Open the reservation workspace<br/>Operational employee"]
  BZ_10_8 --> BZ_10_9
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-48"></a>
## DG-48 Custom-role assignment

Workflow: [BZ-11](BUSINESS_CONFIGURATION_FLOWS.md#bz-11). Stage sequence for BZ-11.

```mermaid
flowchart TD
  BZ_11_1["ST-29 Create an operational role<br/>First Customer Administrator"]
  BZ_11_2["ST-32 Create and invite an operational user<br/>First Customer Administrator"]
  BZ_11_1 --> BZ_11_2
  BZ_11_3["ST-33 Accept the operational invitation<br/>Operational employee"]
  BZ_11_2 --> BZ_11_3
  BZ_11_4["ST-34 Assign the operational role<br/>First Customer Administrator"]
  BZ_11_3 --> BZ_11_4
  BZ_11_5["ST-35 Operational employee signs in<br/>Operational employee"]:::blocked
  BZ_11_4 --> BZ_11_5
  BZ_11_6["ST-36 Open the reservation workspace<br/>Operational employee"]
  BZ_11_5 --> BZ_11_6
  BZ_11_7["BZ-11.7 Use and adjust the custom role<br/>First Customer Administrator"]:::blocked
  BZ_11_6 --> BZ_11_7
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```

<a id="dg-49"></a>
## DG-49 Human resources module on a new tenant

Workflow: [BZ-12](BUSINESS_CONFIGURATION_FLOWS.md#bz-12). Stage sequence for BZ-12.

```mermaid
flowchart TD
  BZ_12_1["ST-11 Select management systems<br/>First Customer Administrator"]
  BZ_12_2["ST-14 Activate modules and submodules<br/>First Customer Administrator"]
  BZ_12_1 --> BZ_12_2
  BZ_12_3["BZ-12.3 Register employees with HR<br/>First Customer Administrator"]:::blocked
  BZ_12_2 --> BZ_12_3
  classDef blocked fill:#fde2e2,stroke:#c0392b,color:#7b1d14
  classDef intended fill:#fff4d6,stroke:#b7791f,stroke-dasharray:5 3,color:#6b4a0f
  classDef handoff fill:#e3eefc,stroke:#2b6cb0,color:#1a365d
  classDef outside fill:#eeeeee,stroke:#777,stroke-dasharray:2 2,color:#444
```
