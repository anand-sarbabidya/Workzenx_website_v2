# WorkzenX Master End-to-End Onboarding Flow

This document describes how a WorkzenX customer moves from the first application visit to the first successful business operation. WorkzenX is a browser-based functional demonstration; all records are fictional and stored in the browser.

Related documents: [ACTOR_WISE_ONBOARDING_FLOWS](ACTOR_WISE_ONBOARDING_FLOWS.md) · [BUSINESS_CONFIGURATION_FLOWS](BUSINESS_CONFIGURATION_FLOWS.md) · [EXCEPTION_AND_RECOVERY_FLOWS](EXCEPTION_AND_RECOVERY_FLOWS.md) · [ONBOARDING_FLOW_DIAGRAMS](ONBOARDING_FLOW_DIAGRAMS.md) · [Interactive guide](WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Coverage register](ONBOARDING_COVERAGE_AND_GAPS.csv)

Reading guide: arrows (->) show the order of actions. **[HANDOFF]** marks a transfer of responsibility. **[BLOCKED]** marks a transition the current application cannot complete. **[INTENDED, NOT CURRENTLY VERIFIED]** marks a continuation taken from the requirements. **[OUTSIDE SIMULATION]** marks behavior deliberately excluded. Verification status and known issues are in the collapsible technical notes.

<a id="index"></a>
## Workflow index

### Master flow

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [MF-01](#mf-01) | Master end-to-end onboarding flow | Primary | Partially implemented |

### Actor journeys

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [AC-01](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-01) | Platform Superadmin | Primary | Implemented and runtime-verified |
| [AC-02](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-02) | First Customer Administrator | Primary | Partially implemented |
| [AC-03](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-03) | Company Administrator | Primary | Partially implemented |
| [AC-04](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-04) | Business Administrator | Alternative | Blocked or incomplete |
| [AC-05](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-05) | Hotel Configuration Administrator | Primary | Implemented and runtime-verified |
| [AC-06](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-06) | HR and Workforce Administrator | Primary | Partially implemented |
| [AC-07](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-07) | Attendance administrator | Primary | Blocked or incomplete |
| [AC-08](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-08) | Reservation clerk | Primary | Implemented and runtime-verified |
| [AC-09](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-09) | Attendance clerk | Primary | Partially implemented |
| [AC-10](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-10) | Front desk and housekeeping operational roles | Primary | Intentionally outside the simulation |
| [AC-11](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-11) | Custom-role user | Primary | Partially implemented |
| [AC-12](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-12) | Returning authenticated user | Primary | Partially implemented |
| [AC-13](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-13) | Account pending a role | Alternative | Implemented and runtime-verified |
| [AC-14](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-14) | Employee (Harborline persona) | Primary | Partially implemented |
| [AC-15](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-15) | Team Leader / Department Manager | Primary | Implemented but not runtime-verified |
| [AC-16](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-16) | Property / Site Manager | Primary | Implemented but not runtime-verified |
| [AC-17](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-17) | Housekeeping Staff | Primary | Implemented and runtime-verified |
| [AC-18](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-18) | Housekeeping Supervisor | Primary | Implemented and runtime-verified |
| [AC-19](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-19) | Facility Technician | Primary | Implemented and runtime-verified |
| [AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20) | Demonstration persona switching | Alternative | Implemented and runtime-verified |
| [AC-21](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-21) | Facility Supervisor / Manager | Primary | Implemented and runtime-verified |
| [AC-22](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-22) | Meeting Organizer / Manager | Primary | Partially implemented |
| [AC-23](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-23) | Approver / Verifier | Primary | Implemented and runtime-verified |
| [AC-24](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-24) | Integration Admin / Developer | Primary | Implemented and runtime-verified |
| [AC-25](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-25) | Security / Audit Admin | Primary | Implemented and runtime-verified |
| [AC-26](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-26) | System Super Admin (Harborline persona) | Primary | Partially implemented |

### Business journeys

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [BZ-01](BUSINESS_CONFIGURATION_FLOWS.md#bz-01) | Attendance-only business | Primary | Blocked or incomplete |
| [BZ-02](BUSINESS_CONFIGURATION_FLOWS.md#bz-02) | Hotel Management | Primary | Implemented and runtime-verified |
| [BZ-03](BUSINESS_CONFIGURATION_FLOWS.md#bz-03) | Hotel Management without Attendance | Primary | Implemented and runtime-verified |
| [BZ-04](BUSINESS_CONFIGURATION_FLOWS.md#bz-04) | Hotel Management with Attendance | Primary | Partially implemented |
| [BZ-05](BUSINESS_CONFIGURATION_FLOWS.md#bz-05) | Blank workspace configuration | Alternative | Partially implemented |
| [BZ-06](BUSINESS_CONFIGURATION_FLOWS.md#bz-06) | Template-based workspace configuration | Primary | Partially implemented |
| [BZ-07](BUSINESS_CONFIGURATION_FLOWS.md#bz-07) | Multiple businesses under one tenant | Primary | Partially implemented |
| [BZ-08](BUSINESS_CONFIGURATION_FLOWS.md#bz-08) | Adding a module to an existing business | Alternative | Partially implemented |
| [BZ-09](BUSINESS_CONFIGURATION_FLOWS.md#bz-09) | Deactivating and reactivating modules | Recovery | Implemented and runtime-verified |
| [BZ-10](BUSINESS_CONFIGURATION_FLOWS.md#bz-10) | Operational employee invitation | Primary | Implemented and runtime-verified |
| [BZ-11](BUSINESS_CONFIGURATION_FLOWS.md#bz-11) | Custom-role assignment | Primary | Partially implemented |
| [BZ-12](BUSINESS_CONFIGURATION_FLOWS.md#bz-12) | Human resources module on a new tenant | Alternative | Blocked or incomplete |

### Recovery workflows

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [RC-01](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-01) | Recover an expired or revoked first-administrator invitation | Recovery | Implemented and runtime-verified |
| [RC-02](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-02) | Recover an expired, revoked, or cancelled operational invitation | Recovery | Implemented and runtime-verified |
| [RC-03](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-03) | Restore a suspended tenant | Recovery | Implemented and runtime-verified |
| [RC-04](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-04) | Resolve a configuration exception | Recovery | Implemented and runtime-verified |
| [RC-05](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-05) | Fix a failed readiness check | Recovery | Implemented and runtime-verified |
| [RC-06](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-06) | Obtain a missing entitlement | Recovery | Partially implemented |
| [RC-07](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-07) | Resume interrupted onboarding | Recovery | Implemented and runtime-verified |
| [RC-08](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-08) | Restore operational access after a permission change | Recovery | Implemented and runtime-verified |
| [RC-09](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-09) | End a session and sign in again | Recovery | Blocked or incomplete |
| [RC-10](EXCEPTION_AND_RECOVERY_FLOWS.md#rc-10) | Restore a suspended operational account | Recovery | Blocked or incomplete |

### Worked examples

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [WX-01](#wx-01) | A platform administrator registers a new customer | Example | Implemented and runtime-verified |
| [WX-02](#wx-02) | The customer administrator establishes a hotel | Example | Implemented and runtime-verified |
| [WX-03](#wx-03) | The hotel administrator configures rooms, capacity, rates, and policies | Example | Implemented and runtime-verified |
| [WX-04](#wx-04) | A reservation clerk accepts an invitation and opens the workspace | Example | Implemented and runtime-verified |
| [WX-05](#wx-05) | An attendance employee signs in and clocks in | Example | Blocked or incomplete |
| [WX-06](#wx-06) | A business owner adds another business with different modules | Example | Partially implemented |
| [WX-07](#wx-07) | The Harbor hotel walkthrough | Example | Implemented but not runtime-verified |
| [WX-08](#wx-08) | A Harborline employee clocks in | Example | Implemented and runtime-verified |

### Shared stages

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [ST-01](#st-01) | Discovery and entry | Primary | Implemented and runtime-verified |
| [ST-02](#st-02) | Publish the module catalog | Primary | Implemented and runtime-verified |
| [ST-03](#st-03) | Register the customer and record the initial entitlement | Primary | Implemented and runtime-verified |
| [ST-04](#st-04) | Accept the first-administrator invitation | Primary | Implemented and runtime-verified |
| [ST-05](#st-05) | Activate the tenant | Primary | Implemented and runtime-verified |
| [ST-06](#st-06) | First administrator signs in | Primary | Implemented and runtime-verified |
| [ST-07](#st-07) | Save the company profile | Primary | Implemented and runtime-verified |
| [ST-08](#st-08) | Create the business | Primary | Implemented and runtime-verified |
| [ST-09](#st-09) | Create a site and locations | Primary | Implemented and runtime-verified |
| [ST-10](#st-10) | Choose a workspace template or start blank | Primary | Implemented and runtime-verified |
| [ST-11](#st-11) | Select management systems | Primary | Implemented and runtime-verified |
| [ST-12](#st-12) | Select modules and submodules | Primary | Implemented and runtime-verified |
| [ST-13](#st-13) | Resolve dependencies and save the draft | Primary | Implemented and runtime-verified |
| [ST-14](#st-14) | Activate modules and submodules | Primary | Implemented and runtime-verified |
| [ST-15](#st-15) | Grant the administrator configuration authority | Primary | Implemented and runtime-verified |
| [ST-16](#st-16) | Configure the attendance policy | Primary | Implemented but not runtime-verified |
| [ST-17](#st-17) | Register the minimum attendance employee | Primary | Blocked or incomplete |
| [ST-18](#st-18) | Create and activate the hotel property | Primary | Implemented and runtime-verified |
| [ST-19](#st-19) | Create hotel buildings and floors | Primary | Implemented and runtime-verified |
| [ST-20](#st-20) | Create accommodation types | Primary | Implemented and runtime-verified |
| [ST-21](#st-21) | Create room types and capacity | Primary | Implemented and runtime-verified |
| [ST-22](#st-22) | Create rooms and amenities | Primary | Implemented and runtime-verified |
| [ST-23](#st-23) | Create and activate a rate plan | Primary | Implemented and runtime-verified |
| [ST-24](#st-24) | Set availability and restrictions | Primary | Implemented and runtime-verified |
| [ST-25](#st-25) | Save reservation, group, and property policies | Primary | Implemented and runtime-verified |
| [ST-26](#st-26) | Configure housekeeping | Primary | Implemented and runtime-verified |
| [ST-27](#st-27) | Create charge types | Primary | Implemented and runtime-verified |
| [ST-28](#st-28) | Register people and housekeeping eligibility | Primary | Implemented and runtime-verified |
| [ST-29](#st-29) | Create an operational role | Primary | Implemented and runtime-verified |
| [ST-30](#st-30) | Check readiness and mark ready | Primary | Implemented and runtime-verified |
| [ST-31](#st-31) | Activate the workspace | Primary | Implemented and runtime-verified |
| [ST-32](#st-32) | Create and invite an operational user | Primary | Implemented and runtime-verified |
| [ST-33](#st-33) | Accept the operational invitation | Primary | Implemented and runtime-verified |
| [ST-34](#st-34) | Assign the operational role | Primary | Implemented and runtime-verified |
| [ST-35](#st-35) | Operational employee signs in | Primary | Partially implemented |
| [ST-36](#st-36) | Open the reservation workspace | Primary | Implemented and runtime-verified |
| [ST-37](#st-37) | Clock in | Primary | Implemented but not runtime-verified |
| [ST-38](#st-38) | Subsequent login and business switching | Primary | Partially implemented |
| [ST-39](#st-39) | Grant an additional entitlement | Alternative | Partially implemented |
| [ST-40](#st-40) | Publish a workspace template | Alternative | Implemented and runtime-verified |

### Exception workflows

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [EX-01](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-01) | Interrupted onboarding | Recovery | Implemented and runtime-verified |
| [EX-02](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-02) | Catalog module cannot be published | Exception | Implemented but not runtime-verified |
| [EX-03](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-03) | Missing required registration information | Exception | Implemented but not runtime-verified |
| [EX-04](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-04) | Duplicate customer | Exception | Implemented and runtime-verified |
| [EX-05](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-05) | Missing entitlement or shared services at registration | Exception | Implemented and runtime-verified |
| [EX-06](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-06) | Entitlement recording fails | Exception | Implemented and runtime-verified |
| [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) | Invalid or already used invitation | Exception | Implemented and runtime-verified |
| [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) | Expired invitation | Exception | Implemented and runtime-verified |
| [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) | Revoked or cancelled invitation | Exception | Implemented and runtime-verified |
| [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) | Mismatched demo credentials | Exception | Implemented but not runtime-verified |
| [EX-11](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-11) | Tenant activation before acceptance | Exception | Implemented and runtime-verified |
| [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) | Invalid login | Exception | Implemented and runtime-verified |
| [EX-13](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-13) | Company setup before tenant activation | Exception | Implemented and runtime-verified |
| [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) | Suspended or inactive tenant | Exception | Implemented and runtime-verified |
| [EX-15](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-15) | Business before company profile | Exception | Implemented but not runtime-verified |
| [EX-16](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-16) | Duplicate business name | Exception | Implemented but not runtime-verified |
| [EX-17](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-17) | Site cannot be created | Exception | Implemented but not runtime-verified |
| [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) | Invalid location parent | Exception | Implemented and runtime-verified |
| [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) | Existing draft replacement | Exception | Implemented and runtime-verified |
| [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) | Active workspace cannot be replaced | Exception | Implemented but not runtime-verified |
| [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) | Missing entitlement | Exception | Implemented and runtime-verified |
| [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) | Locked mandatory dependency | Exception | Implemented and runtime-verified |
| [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) | Missing mandatory dependency in the draft | Exception | Implemented and runtime-verified |
| [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) | Stale draft | Exception | Implemented and runtime-verified |
| [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) | Module activation blocked | Exception | Implemented and runtime-verified |
| [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) | Submodule before parent module | Exception | Implemented but not runtime-verified |
| [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) | Permission for an inactive module | Exception | Implemented and runtime-verified |
| [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) | Missing scope target | Exception | Implemented but not runtime-verified |
| [EX-29](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-29) | Attendance setup without grant | Exception | Implemented but not runtime-verified |
| [EX-30](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-30) | Attendance policy refused | Exception | Implemented but not runtime-verified |
| [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) | Duplicate employee identifier | Exception | Implemented but not runtime-verified |
| [EX-32](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-32) | Property setup without permission or module | Exception | Implemented and runtime-verified |
| [EX-33](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-33) | Invalid property | Exception | Implemented and runtime-verified |
| [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) | Duplicate hotel configuration code | Exception | Implemented and runtime-verified |
| [EX-35](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-35) | Invalid capacity | Exception | Implemented and runtime-verified |
| [EX-36](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-36) | Rate plan activation refused | Exception | Implemented and runtime-verified |
| [EX-37](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-37) | Package on a draft rate plan | Exception | Implemented and runtime-verified |
| [EX-38](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-38) | Rejected sell limit and configuration exception | Recovery | Implemented and runtime-verified |
| [EX-39](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-39) | Incomplete policy | Exception | Implemented and runtime-verified |
| [EX-40](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-40) | Invalid housekeeping checklist | Exception | Implemented and runtime-verified |
| [EX-41](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-41) | Ineligible housekeeping person | Exception | Implemented and runtime-verified |
| [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) | Incomplete workspace readiness | Recovery | Implemented and runtime-verified |
| [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) | Stale readiness | Exception | Blocked or incomplete |
| [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) | Invitation before workspace activation | Exception | Implemented and runtime-verified |
| [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) | Duplicate or incomplete operational user | Exception | Implemented but not runtime-verified |
| [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) | Invalid invitation role or scope | Exception | Implemented but not runtime-verified |
| [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) | Inactive employee accepts invitation | Exception | Implemented but not runtime-verified |
| [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) | Pending role assignment | Exception | Implemented and runtime-verified |
| [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) | Role assignment before acceptance | Exception | Implemented but not runtime-verified |
| [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) | Suspended account | Exception | Partially implemented |
| [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) | Missing business membership | Exception | Implemented and runtime-verified |
| [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) | Insufficient permissions | Exception | Implemented and runtime-verified |
| [EX-53](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-53) | Inactive module or submodule | Exception | Implemented and runtime-verified |
| [EX-54](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-54) | Invalid clock action | Exception | Implemented but not runtime-verified |
| [EX-55](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-55) | Inactive workspace | Exception | Implemented but not runtime-verified |
| [EX-56](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-56) | Business switching with unsaved edits | Alternative | Implemented but not runtime-verified |
| [EX-57](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-57) | Sign-out and subsequent login | Exception | Blocked or incomplete |
| [EX-58](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-58) | Returning user | Alternative | Partially implemented |
| [EX-59](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-59) | Entitlement withdrawal unavailable | Exception | Blocked or incomplete |
| [EX-60](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-60) | Module deactivation with active dependents | Exception | Implemented but not runtime-verified |
| [EX-61](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-61) | Offline clock action | Recovery | Implemented and runtime-verified |
| [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) | Concurrent record change | Recovery | Implemented but not runtime-verified |

## How access is controlled

Four separate controls must line up before anyone can operate a module.

| Control | Owner | Stage | Effect |
| --- | --- | --- | --- |
| Catalog publication | Platform Superadmin | [ST-02](#st-02) | Makes a module available for customers to be entitled to. |
| Tenant entitlement | Platform Superadmin | [ST-03](#st-03) | Records which modules the customer may use. It does not activate them. |
| Business module activation | First Customer Administrator | [ST-14](#st-14) | Turns a module on for one business. |
| Membership and role permission | First Customer Administrator | [ST-34](#st-34) | Decides which person can act in that business and what they may do. |

Two ways to enter the application exist. Simulated authenticated onboarding uses invitations, credentials, and role grants. Demonstration persona switching ([AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20)) changes the active Harborline persona without onboarding.

<a id="mf-01"></a>
## MF-01 Master end-to-end onboarding flow

The WorkzenX customer lifecycle starts when the Platform Superadmin prepares the module catalog and registers a customer. Operational onboarding finishes when an invited employee, holding an effective role in an active workspace, completes the first authorized business operation.

Diagram: [DG-01](ONBOARDING_FLOW_DIAGRAMS.md#dg-01)

**Where it starts:** the Platform Superadmin opens the application and prepares the module catalog ([ST-01](#st-01), [ST-02](#st-02)).  
**Where it ends:** an operational employee completes the first authorized business operation ([ST-36](#st-36) or [ST-37](#st-37)).

<a id="mf-01-1"></a>[ST-01](#st-01) Discovery and entry (Platform Superadmin)  
-> <a id="mf-01-2"></a>[ST-02](#st-02) Publish the module catalog (Platform Superadmin)  
-> <a id="mf-01-3"></a>[ST-03](#st-03) Register the customer and record the initial entitlement (Platform Superadmin)  
-> <a id="mf-01-4"></a>**[HANDOFF [HO-01](#ho-01)]** [ST-04](#st-04) Accept the first-administrator invitation (First Customer Administrator)  
-> <a id="mf-01-5"></a>**[HANDOFF [HO-02](#ho-02)]** [ST-05](#st-05) Activate the tenant (Platform Superadmin)  
-> <a id="mf-01-6"></a>**[HANDOFF [HO-03](#ho-03)]** [ST-06](#st-06) First administrator signs in (First Customer Administrator)  
-> <a id="mf-01-7"></a>[ST-07](#st-07) Save the company profile (First Customer Administrator)  
-> <a id="mf-01-8"></a>[ST-08](#st-08) Create the business (First Customer Administrator)  
-> <a id="mf-01-9"></a>[ST-09](#st-09) Create a site and locations (First Customer Administrator)  
-> <a id="mf-01-10"></a>[ST-10](#st-10) Choose a workspace template or start blank (First Customer Administrator)  
-> <a id="mf-01-11"></a>[ST-11](#st-11) Select management systems (First Customer Administrator)  
-> <a id="mf-01-12"></a>[ST-12](#st-12) Select modules and submodules (First Customer Administrator)  
-> <a id="mf-01-13"></a>[ST-13](#st-13) Resolve dependencies and save the draft (First Customer Administrator)  
-> <a id="mf-01-14"></a>[ST-14](#st-14) Activate modules and submodules (First Customer Administrator)  
-> <a id="mf-01-15"></a>[ST-15](#st-15) Grant the administrator configuration authority (First Customer Administrator)  
-> **[BLOCKED TRANSITION]** [MF-01.16](#mf-01-16) Industry-specific configuration (First Customer Administrator or Hotel Configuration Administrator)  
-> <a id="mf-01-17"></a>**[HANDOFF [HO-05](#ho-05)]** [ST-29](#st-29) Create an operational role (First Customer Administrator)  
-> <a id="mf-01-18"></a>[ST-30](#st-30) Check readiness and mark ready (First Customer Administrator)  
-> <a id="mf-01-19"></a>[ST-31](#st-31) Activate the workspace (First Customer Administrator)  
-> <a id="mf-01-20"></a>[ST-32](#st-32) Create and invite an operational user (First Customer Administrator)  
-> <a id="mf-01-21"></a>**[HANDOFF [HO-06](#ho-06)]** [ST-33](#st-33) Accept the operational invitation (Operational employee)  
-> <a id="mf-01-22"></a>**[HANDOFF [HO-07](#ho-07)]** [ST-34](#st-34) Assign the operational role (First Customer Administrator)  
-> <a id="mf-01-23"></a>**[HANDOFF [HO-08](#ho-08)]** **[BLOCKED TRANSITION]** [ST-35](#st-35) Operational employee signs in (Operational employee)  
-> [MF-01.24](#mf-01-24) First successful operational action (Operational employee)  
-> <a id="mf-01-25"></a>[ST-38](#st-38) Subsequent login and business switching (Returning authenticated user)

<a id="mf-01-16"></a>
### MF-01.16 Industry-specific configuration

Branching paths:

- Attendance path: [ST-16](#st-16) attendance policy and [ST-17](#st-17) minimum employee ([BZ-01](BUSINESS_CONFIGURATION_FLOWS.md#bz-01))
- **[BLOCKED]** The attendance-only path stops at [ST-17](#st-17) because the minimum employee stays Pending ([LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01))
- Hotel path: [ST-18](#st-18) property, [ST-19](#st-19) locations, [ST-20](#st-20) accommodation, [ST-21](#st-21) room types and capacity, [ST-22](#st-22) rooms and amenities, [ST-23](#st-23) rate plans, [ST-24](#st-24) availability, [ST-25](#st-25) policies, [ST-26](#st-26) housekeeping, [ST-27](#st-27) charge types, [ST-28](#st-28) people
- Combined path: hotel configuration followed by the attendance policy ([BZ-04](BUSINESS_CONFIGURATION_FLOWS.md#bz-04))

<a id="mf-01-24"></a>
### MF-01.24 First successful operational action

Branching paths:

- Reservation clerk: open the authorized reservation workspace ([ST-36](#st-36))
- Attendance clerk: record the first clock-in ([ST-37](#st-37))
- Operational onboarding is complete

**Completion:** An operational employee completes the first authorized business operation in an active workspace.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Hotel path verified end to end by CJ-00 to CJ-36; attendance-only path blocked at [ST-17](#st-17)
- **Source files:** src/store/onboarding.ts; src/store/organization.ts; src/store/workspace.ts; src/store/readiness.ts; src/store/invitations.ts
- **Known issues:** [LIM-22](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-22), [BUG-015](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-015), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [LIM-09](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-09), [LIM-27](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-27), [LIM-33](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-33), [BUG-011](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-011), [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013), [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006), [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-19](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-19), [LIM-26](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-26), [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [LIM-04](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-04), [LIM-36](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-36)

</details>

## Cross-actor handoffs

Diagram: [DG-02](ONBOARDING_FLOW_DIAGRAMS.md#dg-02)

| ID | From | To | Trigger | Next step | Meaning |
| --- | --- | --- | --- | --- | --- |
| <a id="ho-01"></a>HO-01 | Platform Superadmin | First Customer Administrator | [ST-03](#st-03) | [ST-04](#st-04) | Customer registered and first-administrator invitation issued. |
| <a id="ho-02"></a>HO-02 | First Customer Administrator | Platform Superadmin | [ST-04](#st-04) | [ST-05](#st-05) | First administrator accepted; tenant can be activated. |
| <a id="ho-03"></a>HO-03 | Platform Superadmin | First Customer Administrator | [ST-05](#st-05) | [ST-06](#st-06) | Tenant is ACTIVE; company setup can proceed. |
| <a id="ho-04"></a>HO-04 | First Customer Administrator | Hotel Configuration Administrator | [ST-15](#st-15) | [ST-18](#st-18) | Hotel configuration authority is granted. During first setup this is the same person. |
| <a id="ho-05"></a>HO-05 | Hotel Configuration Administrator | First Customer Administrator | [ST-27](#st-27) | [ST-29](#st-29) | Hotel configuration is in place; operational roles and readiness follow. |
| <a id="ho-06"></a>HO-06 | First Customer Administrator | Operational employee | [ST-32](#st-32) | [ST-33](#st-33) | Operational invitation is sent. |
| <a id="ho-07"></a>HO-07 | Operational employee | First Customer Administrator | [ST-33](#st-33) | [ST-34](#st-34) | Operational account is ACTIVE and awaits role assignment. |
| <a id="ho-08"></a>HO-08 | First Customer Administrator | Operational employee | [ST-34](#st-34) | [ST-35](#st-35) | Role grant is effective; the employee can sign in and work. |
| <a id="ho-09"></a>HO-09 | First Customer Administrator | Platform Superadmin | [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) | [ST-39](#st-39) | A missing entitlement must be granted by the platform. |
| <a id="ho-10"></a>HO-10 | Platform Superadmin | First Customer Administrator | [ST-39](#st-39) | [BZ-08](BUSINESS_CONFIGURATION_FLOWS.md#bz-08) | The newly entitled module can be added and activated. |
| <a id="ho-11"></a>HO-11 | Operational employee | First Customer Administrator | [EX-53](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-53) | [BZ-09](BUSINESS_CONFIGURATION_FLOWS.md#bz-09) | An inactive module must be reactivated by the administrator. |

## Stage order

The stages below follow the order the application enforces. The category column maps each stage to the requested onboarding categories.

| Order | Stage | Category | Actor |
| --- | --- | --- | --- |
| 1 | [ST-01](#st-01) Discovery and entry | 1. Discovery and entry | Platform Superadmin |
| 2 | [ST-02](#st-02) Publish the module catalog | 1. Discovery and entry | Platform Superadmin |
| 3 | [ST-03](#st-03) Register the customer and record the initial entitlement | 2. Customer registration and SaaS provisioning; 3. Commercial entitlement configuration | Platform Superadmin |
| 4 | [ST-04](#st-04) Accept the first-administrator invitation | 4. Invitation and account activation | First Customer Administrator |
| 5 | [ST-05](#st-05) Activate the tenant | 2. Customer registration and SaaS provisioning | Platform Superadmin |
| 6 | [ST-06](#st-06) First administrator signs in | 5. Authentication and login | First Customer Administrator |
| 7 | [ST-07](#st-07) Save the company profile | 6. Company and organizational setup | First Customer Administrator |
| 8 | [ST-08](#st-08) Create the business | 7. Business and location creation | First Customer Administrator |
| 9 | [ST-09](#st-09) Create a site and locations | 7. Business and location creation | First Customer Administrator |
| 10 | [ST-10](#st-10) Choose a workspace template or start blank | 8. Workspace template selection | First Customer Administrator |
| 11 | [ST-11](#st-11) Select management systems | 9. Management system selection | First Customer Administrator |
| 12 | [ST-12](#st-12) Select modules and submodules | 10. Module and submodule configuration | First Customer Administrator |
| 13 | [ST-13](#st-13) Resolve dependencies and save the draft | 11. Dependency resolution | First Customer Administrator |
| 14 | [ST-14](#st-14) Activate modules and submodules | 12. Module activation | First Customer Administrator |
| 15 | [ST-15](#st-15) Grant the administrator configuration authority | 15. Roles, permissions and data scope | First Customer Administrator |
| 16 | [ST-16](#st-16) Configure the attendance policy | 13. Industry-specific configuration | First Customer Administrator |
| 17 | [ST-17](#st-17) Register the minimum attendance employee | 14. Employee registration | First Customer Administrator |
| 18 | [ST-18](#st-18) Create and activate the hotel property | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 19 | [ST-19](#st-19) Create hotel buildings and floors | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 20 | [ST-20](#st-20) Create accommodation types | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 21 | [ST-21](#st-21) Create room types and capacity | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 22 | [ST-22](#st-22) Create rooms and amenities | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 23 | [ST-23](#st-23) Create and activate a rate plan | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 24 | [ST-24](#st-24) Set availability and restrictions | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 25 | [ST-25](#st-25) Save reservation, group, and property policies | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 26 | [ST-26](#st-26) Configure housekeeping | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 27 | [ST-27](#st-27) Create charge types | 13. Industry-specific configuration | Hotel Configuration Administrator |
| 28 | [ST-28](#st-28) Register people and housekeeping eligibility | 14. Employee registration | First Customer Administrator |
| 29 | [ST-29](#st-29) Create an operational role | 15. Roles, permissions and data scope | First Customer Administrator |
| 30 | [ST-30](#st-30) Check readiness and mark ready | 16. Operational readiness | First Customer Administrator |
| 31 | [ST-31](#st-31) Activate the workspace | 17. Workspace activation | First Customer Administrator |
| 32 | [ST-32](#st-32) Create and invite an operational user | 18. Operational employee onboarding | First Customer Administrator |
| 33 | [ST-33](#st-33) Accept the operational invitation | 18. Operational employee onboarding | Operational employee |
| 34 | [ST-34](#st-34) Assign the operational role | 18. Operational employee onboarding | First Customer Administrator |
| 35 | [ST-35](#st-35) Operational employee signs in | 19. First authorized dashboard | Operational employee |
| 36 | [ST-36](#st-36) Open the reservation workspace | 20. First successful operational action | Operational employee |
| 37 | [ST-37](#st-37) Clock in | 20. First successful operational action | Operational employee |
| 38 | [ST-38](#st-38) Subsequent login and business switching | 21. Subsequent login and business switching | Returning authenticated user |
| 39 | [ST-39](#st-39) Grant an additional entitlement | 3. Commercial entitlement configuration | Platform Superadmin |
| 40 | [ST-40](#st-40) Publish a workspace template | 8. Workspace template selection | Platform Superadmin |

## Screen-level stage flows

<a id="st-01"></a>
### ST-01 Discovery and entry

Stage category: 1. Discovery and entry · Workflow type: Primary

Open the WorkzenX application  
-> The Welcome to WorkzenX dialog appears on the first visit  
-> Click Start exploring to dismiss the dialog  
-> The Harborline demonstration opens as Company Admin  
-> Click Demo tools in the header  
-> Select Start clean onboarding  
-> Confirm Start clean onboarding in the Start clean onboarding? dialog  
-> The clean scenario loads with Amina Rahman as System Super Admin, seeded plans, and a draft module catalog  
-> Tenant portfolio opens at /m/tenants with No tenants in this view.  

| Item | Detail |
| --- | --- |
| Actor | Platform Superadmin |
| Starting screen | Application root |
| Navigation path | Open the application → Demo tools → Start clean onboarding |
| Route URL | `/` |
| Buttons | Start exploring; Demo tools; Start clean onboarding |
| Form fields | None. |
| Selection criteria | Start clean onboarding is the entry for a new customer lifecycle. |
| Validation rules | None. |
| Permissions and prerequisites | No sign-in is required to open the demonstration. |
| Resulting system action | The current scenario is stored aside and the clean scenario is loaded. Any signed-in session is cleared. |
| Status changes | Scenario becomes clean. Actor becomes system_super_admin named Amina Rahman. |
| Records created or updated | No customer records are created. The clean seed contains plans and a draft catalog. |
| Next screen | Tenant portfolio (/m/tenants) |
| Next responsible actor | Platform Superadmin |
| Completion condition | The empty Tenant portfolio is displayed. |

- Alternative paths
  - To explore an already operating company, stay in the Harborline demonstration and use the Actor switcher ([AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20)).
  - To begin at hotel configuration, choose Demo tools → Start Harbor hotel configuration → Start Harbor. Nadia Islam is signed in and Solution builder opens ([BZ-03](BUSINESS_CONFIGURATION_FLOWS.md#bz-03)).
- Exception and recovery paths
  - [EX-01](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-01) Interrupted onboarding: The user closes or reloads the browser during setup. -> Saved records and the stored session are restored. Unsaved form entries are lost. -> Prevented: Nothing is prevented. -> Resolved by: The same user -> Recovery: Reopen the application. Use Resume draft on Workspace setup to return to the saved builder step. -> Resumes at: The last saved stage

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-01; CJ-00; src/test/onboarding.test.ts
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx; src/components/WelcomeGuide.tsx
- **Known issues:** [LIM-22](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-22)

</details>

<details><summary>LIM-22 — Platform administrator has no sign-in</summary>

- **Current implemented behavior:** The platform administrator is reached through the Actor switcher or Start clean onboarding. The sign-in page accepts only first administrators and operational users.
- **Expected functional behavior:** Amina signs in on SCR-A05 and opens the platform dashboard.
- **Known defect or limitation:** The platform administrator's own authentication is not simulated.
- **Recommended correction:** Add platform-user sign-in when authentication is implemented.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/OnboardingPages.tsx, src/context/AppContext.tsx

</details>

<a id="st-02"></a>
### ST-02 Publish the module catalog

Stage category: 1. Discovery and entry · Workflow type: Primary

Select Module catalog in the sidebar  
-> Optionally filter Publication state to Draft  
-> Click Preview on a module row  
-> Review Module, Name, Publication state, Dependencies, and What publication does  
-> Click Publish  
-> Confirm Publish in the Publish &lt;module&gt;? dialog  
-> The message &lt;module&gt; published appears and the module state becomes PUBLISHED  
-> Repeat for every module and shared service the customer will receive  

| Item | Detail |
| --- | --- |
| Actor | Platform Superadmin |
| Starting screen | Tenant portfolio |
| Navigation path | Sidebar → Module catalog |
| Route URL | `/m/catalogModules` |
| Buttons | Preview; Publish; Close; Return to draft |
| Form fields | Publication state filter (optional). Return reason (required only for Return to draft). |
| Selection criteria | Publish the customer's business modules plus the shared services MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, and MOD-057. |
| Validation rules | Only a DRAFT module can be published. A stale version is refused. Return to draft requires a reason. |
| Permissions and prerequisites | platform.catalog.manage with SYSTEM scope. |
| Resulting system action | The module becomes selectable for customer entitlement. No tenant is created and nothing is activated. |
| Status changes | catalogModules DRAFT → PUBLISHED |
| Records created or updated | catalogModules updated; audit event recorded. |
| Next screen | Module catalog (/m/catalogModules) |
| Next responsible actor | Platform Superadmin |
| Completion condition | Every module needed for registration is PUBLISHED. |

- Exception and recovery paths
  - [EX-02](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-02) Catalog module cannot be published: The module is already published or changed since it was opened. -> Only a draft module can be published. or This module changed since you opened it. Refresh and try again. -> Prevented: Publication. -> Resolved by: Platform Superadmin -> Recovery: Refresh the catalog and preview the module again. -> Resumes at: [ST-02](#st-02)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-02; CJ-01; src/test/onboarding.test.ts
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts

</details>

<a id="st-03"></a>
### ST-03 Register the customer and record the initial entitlement

Stage category: 2. Customer registration and SaaS provisioning; 3. Commercial entitlement configuration · Workflow type: Primary

Select Tenant / company provisioning in the sidebar  
-> Click Register customer  
-> On Customer details, enter Customer name, Primary contact, and First administrator email  
-> Optionally choose a Plan reference  
-> Click Continue  
-> On Entitlements, open Published modules and select the business modules and required shared services  
-> Check the Order summary for Customer, First administrator, Plan, Modules, and Shared services  
-> Click Continue  
-> On Review, confirm Customer, Primary contact, First administrator, Modules, and Service dependencies  
-> Click Register customer  
-> The message TNT-xxxx registered appears  
-> Tenant detail opens in PROVISIONING with next action Wait for the first administrator to accept the invitation  
-> **[HANDOFF]** Responsibility passes to the invited First Customer Administrator  

| Item | Detail |
| --- | --- |
| Actor | Platform Superadmin |
| Starting screen | Tenant portfolio |
| Navigation path | Sidebar → Tenant / company provisioning → Register customer |
| Route URL | `/m/tenants → /m/tenants/register` |
| Buttons | Register customer; Continue; Back; Edit; Cancel; Discard |
| Form fields | Customer name (required); Primary contact (required); First administrator email (required); Plan reference (optional); Published modules (required multi-select). |
| Selection criteria | Only PUBLISHED modules are selectable. Unpublished modules are listed as unavailable. A plan never entitles or activates a module. |
| Validation rules | Email must be valid and is lowercased. At least one module is required. A hotel module or MOD-031 requires MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, and MOD-057. Customer name must be unique. A repeated submission with the same request key returns the original tenant. |
| Permissions and prerequisites | platform.tenant.manage with SYSTEM scope; required modules published. |
| Resulting system action | One operation creates the tenant, records its entitlement, and issues the first-administrator invitation. Business modules remain inactive. |
| Status changes | Tenant PROVISIONING; entitlement RECORDED; FIRST_ADMIN invitation INVITED; tenant administrator INVITED. |
| Records created or updated | tenants, entitlements, invitations, tenantAdmins, and auditEvents created. |
| Next screen | Tenant detail (/m/tenants/:id) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The tenant exists in PROVISIONING and the first-administrator invitation is INVITED. |

- Alternative paths
  - Click Edit beside Customer or Modules on Review to return to that step.
  - Click Cancel on Customer details and confirm Discard to abandon the registration.
  - In the Harborline demonstration, Provision tenant (/m/tenants/new) creates a legacy tenant record instead of the SaaS onboarding record.
- Exception and recovery paths
  - [EX-03](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-03) Missing required registration information: Customer name, Primary contact, or First administrator email is empty or invalid. -> A field validation message on Customer details. -> Prevented: Moving to Entitlements. -> Resolved by: Platform Superadmin -> Recovery: Complete the highlighted field and click Continue. -> Resumes at: [ST-03](#st-03) Customer details
  - [EX-04](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-04) Duplicate customer: A tenant with the same customer name already exists. -> A customer with this name is already registered. -> Prevented: Creation of a second tenant. -> Resolved by: Platform Superadmin -> Recovery: Open the existing tenant from Tenant portfolio, or click Edit beside Customer and change the name. -> Resumes at: [ST-03](#st-03) or tenant detail
  - [EX-05](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-05) Missing entitlement or shared services at registration: No module is selected, or a hotel or attendance module is selected without all six shared services. -> Please correct the highlighted fields. on Review. For hotel modules, Entitlements also shows Missing prerequisites. -> Prevented: Registration. -> Resolved by: Platform Superadmin -> Recovery: Click Edit beside Modules, add the missing modules and shared services, and register again. -> Resumes at: [ST-03](#st-03) Entitlements
  - [EX-06](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-06) Entitlement recording fails: The entitlement cannot be recorded during registration. -> The entitlement could not be recorded. No tenant or invitation was kept. -> Prevented: Tenant creation. -> Resolved by: Platform Superadmin -> Recovery: Retry Register customer. -> Resumes at: [ST-03](#st-03) Review

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-03; CJ-02; src/test/onboarding.test.ts
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts
- **Known issues:** [BUG-015](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-015)

</details>

<details><summary>BUG-015 — Register customer</summary>

- **Current implemented behavior:** The review said shared services were included where required. Registration stayed on the review step with only the generic message Please correct the highlighted fields.
- **Expected functional behavior:** The review names the missing shared services, and a refusal names those fields.
- **Known defect or limitation:** An attendance registration can be refused without naming MOD-052 and MOD-053.
- **Recommended correction:** Use the same shared-service rule on the review step and show the returned field errors.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-015](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-015) (Medium, P2)

</details>

<a id="st-04"></a>
### ST-04 Accept the first-administrator invitation

Stage category: 4. Invitation and account activation · Workflow type: Primary

Click Demo tools and select Simulated invitation inbox  
-> Click Open simulated invitation beside the first-administrator invitation  
-> Accept first-administrator invitation opens with Email locked  
-> Confirm or edit Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated confirms the administrator account is Active  
-> Click Continue to sign in  
-> **[HANDOFF]** The Platform Superadmin can now activate the tenant  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Simulated invitation inbox |
| Navigation path | Demo tools → Simulated invitation inbox → Open simulated invitation |
| Route URL | `/platform/invitations → /invite/:token` |
| Buttons | Open simulated invitation; Accept invitation; Continue to sign in |
| Form fields | Email (read-only); Display name (required); Demo credential (required); Confirm demo credential (required). |
| Selection criteria | The link must belong to an unused FIRST_ADMIN invitation. |
| Validation rules | Display name is required. Both credentials must be present and match. The invitation must be INVITED and unexpired. The demonstration expiry is 72 hours. |
| Permissions and prerequisites | Possession of the invitation link. No session is required. |
| Resulting system action | The account is activated and receives setup authority core.tenant.configure, core.user.create, and core.role.manage. The tenant is not activated. |
| Status changes | tenantAdmins INVITED → ACTIVE; invitation INVITED → CONSUMED; tenant next action becomes Activate tenant. |
| Records created or updated | tenantAdmins, invitations, tenants updated; audit event invitation.accept. |
| Next screen | Sign in (/sign-in) |
| Next responsible actor | Platform Superadmin |
| Completion condition | The first administrator is ACTIVE and the invitation is CONSUMED. |

- Alternative paths
  - On tenant detail, the Open link beside the First administrator active milestone also opens the invitation.
- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation: The invitation token is unknown, replaced, or already consumed. -> This invitation link is not valid. or This invitation cannot be accepted. -> Prevented: Acceptance. -> Resolved by: The issuing administrator -> Recovery: If the account is already active, sign in. Otherwise the administrator resends the invitation. -> Resumes at: Sign in or the new invitation link
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation: The first-administrator invitation passes its 72-hour demonstration expiry, or Apply expiry fixture is used. -> This invitation has expired. The platform administrator can resend it. Operational: This invitation has expired. The administrator can resend it. -> Prevented: Acceptance. -> Resolved by: Platform Superadmin for the first administrator; First Customer Administrator for operational users -> Recovery: Click Resend invitation on tenant detail or Resend on Operational users, then open the new link. -> Resumes at: [ST-04](#st-04) or [ST-33](#st-33)
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation: The administrator clicks Revoke invitation or Cancel invitation. -> This invitation was revoked. or This invitation was cancelled. -> Prevented: Acceptance of the old link. -> Resolved by: The issuing administrator -> Recovery: Resend the invitation, or after cancellation click Send invitation again. -> Resumes at: [ST-04](#st-04) or [ST-33](#st-33)
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials: Demo credential and Confirm demo credential differ. -> The demo credentials do not match. or The passwords do not match. The form is replaced by the error. -> Prevented: Acceptance. -> Resolved by: The invited person -> Recovery: Reload the invitation link and enter matching credentials. -> Resumes at: [ST-04](#st-04) or [ST-33](#st-33)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-04; CJ-03; src/test/onboarding.test.ts
- **Source files:** src/pages/OnboardingPages.tsx; src/pages/PlatformPages.tsx; src/store/onboarding.ts
- **Known issues:** [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35)

</details>

<details><summary>LIM-10 — Invitation acceptance errors replace the form</summary>

- **Current implemented behavior:** If the two demo credentials differ, the acceptance form is replaced by an error alert. The user must reload the invitation link.
- **Expected functional behavior:** A validation error keeps the entered values so the user can correct them (Tranche A shared screen rules).
- **Known defect or limitation:** A simple mismatch interrupts acceptance.
- **Recommended correction:** Show the mismatch beside the field and keep the form open.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/OnboardingPages.tsx

</details>

<details><summary>LIM-35 — Handoffs between actors use demonstration controls</summary>

- **Current implemented behavior:** Invitations are opened from the Simulated invitation inbox or a link on the administrator's screen. Returning to an administrator requires Demo tools → Sign in or the Actor switcher.
- **Expected functional behavior:** Invitation notices are delivered to the invited person, and each person signs in on their own device.
- **Known defect or limitation:** The browser simulation has no email delivery and no separate sessions.
- **Recommended correction:** Deliver invitations through the notification service and keep independent sessions.
- **Reference:** Simulation boundary; src/pages/PlatformPages.tsx, src/layout/AppShell.tsx

</details>

<a id="st-05"></a>
### ST-05 Activate the tenant

Stage category: 2. Customer registration and SaaS provisioning · Workflow type: Primary

Open the tenant from Tenant portfolio  
-> Confirm Administrator state is ACTIVE and Next required action is Activate tenant  
-> Click Activate tenant  
-> Confirm Activate tenant in the Activate tenant? dialog  
-> The message Tenant activated appears and the lifecycle becomes ACTIVE  
-> **[HANDOFF]** The First Customer Administrator can now complete company setup  

| Item | Detail |
| --- | --- |
| Actor | Platform Superadmin |
| Starting screen | Tenant detail |
| Navigation path | Sidebar → Tenant / company provisioning → select the tenant row |
| Route URL | `/m/tenants/:id` |
| Buttons | Activate tenant; Back to portfolio |
| Form fields | None. |
| Selection criteria | Activate tenant appears only while the tenant is PROVISIONING and the first administrator is ACTIVE. |
| Validation rules | The tenant version must be current. Only PROVISIONING can become ACTIVE. |
| Permissions and prerequisites | platform.tenant.manage with SYSTEM scope. |
| Resulting system action | The tenant becomes Active and a notification is stored for the first administrator. Company, business, and workspace setup are not required first. |
| Status changes | Tenant PROVISIONING → ACTIVE |
| Records created or updated | tenants updated; notification and audit event created. |
| Next screen | Tenant detail (/m/tenants/:id) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The tenant is ACTIVE. |

- Exception and recovery paths
  - [EX-11](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-11) Tenant activation before acceptance: The first administrator has not accepted the invitation. -> Activate tenant is hidden. The banner says Wait for the first administrator to accept the invitation. -> Prevented: Tenant activation. -> Resolved by: First Customer Administrator -> Recovery: The first administrator accepts the invitation. -> Resumes at: [ST-05](#st-05)
  - [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) Suspended or inactive tenant: The Platform Superadmin suspends the tenant with a reason. -> First-administrator sign-in fails. An operational clock command shows The tenant is not Active. -> Prevented: Administrator sign-in, company and business setup, and operational commands. -> Resolved by: Platform Superadmin -> Recovery: Click Restore on tenant detail. -> Resumes at: Sign in

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-07; CJ-04; src/test/onboarding.test.ts
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts
- **Known issues:** [LIM-09](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-09), [LIM-27](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-27), [LIM-33](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-33)

</details>

<details><summary>LIM-09 — Tenant retirement is unavailable</summary>

- **Current implemented behavior:** Tenant detail shows Terminal deactivation is unresolved and offers no Retire action.
- **Expected functional behavior:** Retire is available for Active or Suspended tenants with a required reason (SCR-A02).
- **Known defect or limitation:** The terminal tenant lifecycle step is absent.
- **Recommended correction:** Add Retire after the lifecycle decision is approved.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/PlatformPages.tsx

</details>

<details><summary>LIM-27 — Tenant activation notice is not visible to the first administrator</summary>

- **Current implemented behavior:** Activate tenant stores an unread notification for the first administrator, but that account has no inbox.view permission.
- **Expected functional behavior:** Tenant activation notifies the first administrator (SCR-A02).
- **Known defect or limitation:** The handoff back to the customer administrator is not shown in the interface.
- **Recommended correction:** Show the activation notice on the first administrator's home.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/onboarding.ts

</details>

<details><summary>LIM-33 — Company setup milestone stays pending</summary>

- **Current implemented behavior:** On tenant detail, the Company setup milestone remains pending after the company profile is saved.
- **Expected functional behavior:** Milestones reflect completed onboarding steps.
- **Known defect or limitation:** The platform view understates progress.
- **Recommended correction:** Derive the milestone from the saved company profile.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/PlatformPages.tsx

</details>

<a id="st-06"></a>
### ST-06 First administrator signs in

Stage category: 5. Authentication and login · Workflow type: Primary

Open Sign in  
-> Enter Email  
-> Enter Demo credential  
-> Click Sign in  
-> The system checks the first-administrator account and tenant state  
-> A first-admin session is stored  
-> Administrator account is Active opens at /onboarding/ready  
-> Click Open company setup  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Sign in |
| Navigation path | Demo tools → Sign in, or Continue to sign in after acceptance |
| Route URL | `/sign-in` |
| Buttons | Sign in; Open company setup; Return to the demo workspace |
| Form fields | Email (required); Demo credential (required). |
| Selection criteria | The account must be an ACTIVE first administrator. |
| Validation rules | Unknown email, wrong credential, inactive account, and suspended or retired tenant all return the same failure message. |
| Permissions and prerequisites | Accepted first-administrator invitation. |
| Resulting system action | The session is stored in the browser and the first-administrator navigation is shown. |
| Status changes | Session kind first-admin. |
| Records created or updated | Browser session workzenx.demo.session written. |
| Next screen | Administrator account is Active (/onboarding/ready) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The first-administrator session is open. |

- Alternative paths
  - The administrator may sign in before tenant activation. Company setup opens, but Save company stays disabled until the tenant is ACTIVE.
- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login: Wrong email or credential, or the account is not ACTIVE. -> Sign-in failed. Check the email and credential and try again. -> Prevented: Session creation. -> Resolved by: The user, or the administrator if the account is not active -> Recovery: Re-enter the credentials. Accept a pending invitation first. There is no password recovery. -> Resumes at: Sign in
  - [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) Suspended or inactive tenant: The Platform Superadmin suspends the tenant with a reason. -> First-administrator sign-in fails. An operational clock command shows The tenant is not Active. -> Prevented: Administrator sign-in, company and business setup, and operational commands. -> Resolved by: Platform Superadmin -> Recovery: Click Restore on tenant detail. -> Resumes at: Sign in

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-05; CJ-05
- **Source files:** src/pages/OnboardingPages.tsx; src/store/onboarding.ts; src/context/AppContext.tsx
- **Known issues:** [BUG-011](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-011), [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013), [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006), [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010)

</details>

<details><summary>BUG-011 — Administrator ready page</summary>

- **Current implemented behavior:** The page said Attendance stays unavailable because Attendance was not entitled.
- **Expected functional behavior:** The page describes the Attendance entitlement that was recorded.
- **Known defect or limitation:** The administrator is told Attendance is unavailable after it was entitled and activated.
- **Recommended correction:** Derive the Attendance sentence from the tenant entitlement and activation state.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-011](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-011) (Medium, P2)

</details>

<details><summary>BUG-012 — Sign in</summary>

- **Current implemented behavior:** Sign-in always navigated to /onboarding/ready.
- **Expected functional behavior:** The administrator returns to the company workspace.
- **Known defect or limitation:** A returning administrator is sent back to the onboarding completion page.
- **Recommended correction:** Send a returning administrator to the company dashboard or company setup.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012) (Medium, P2)

</details>

<details><summary>BUG-013 — Sign in</summary>

- **Current implemented behavior:** The page says to use the first administrator email.
- **Expected functional behavior:** The instructions cover first administrators and operational users.
- **Known defect or limitation:** Operational users are given instructions for a different account type.
- **Recommended correction:** State that the invited email and the credential set at acceptance are used.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013) (Low, P3)

</details>

<details><summary>BUG-006 — Application shell and first-administrator session</summary>

- **Current implemented behavior:** No Sign out or Log out control is present. Harborline personas can switch actors. The first-administrator session stays signed in.
- **Expected functional behavior:** The signed-in user can end the session and return to sign-in.
- **Known defect or limitation:** A signed-in administrator cannot complete session management from the interface.
- **Recommended correction:** Add a sign-out action that clears the stored session and returns to sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006) (Medium, P2)

</details>

<details><summary>BUG-010 — Application shell</summary>

- **Current implemented behavior:** The page showed the Company Admin demonstration persona.
- **Expected functional behavior:** The invalid session is refused and the demonstration persona is not restored as the signed-in user.
- **Known defect or limitation:** An invalid authenticated session falls back to a demonstration persona.
- **Recommended correction:** Clear the invalid session and require sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010) (High, P1)

</details>

<a id="st-07"></a>
### ST-07 Save the company profile

Stage category: 6. Company and organizational setup · Workflow type: Primary

Open Company setup  
-> Enter Company name  
-> Select Timezone  
-> Optionally enter Legal entity name  
-> Turn on Enable organization structure  
-> Click Save company  
-> The message Company profile saved appears  
-> Company overview opens and shows Company, Tenant, Legal entity, Timezone, and Organization structure  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Administrator account is Active |
| Navigation path | Open company setup, or sidebar → Company setup |
| Route URL | `/company` |
| Buttons | Save company; Edit company; Create business |
| Form fields | Company name (required, up to 160 characters); Timezone (required); Legal entity name (optional); Enable organization structure (switch, off by default). |
| Selection criteria | Timezone is one of Asia/Dhaka, Asia/Dubai, Europe/London, UTC. |
| Validation rules | The tenant must be ACTIVE. Sites can be created later only when organization structure is on. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | The company record is created and linked to the tenant. A legal entity is stored when a name is entered. |
| Status changes | Company ACTIVE. |
| Records created or updated | companies created or updated; legalEntities created when supplied; tenants linked to the company. |
| Next screen | Company overview (/company/overview) |
| Next responsible actor | First Customer Administrator |
| Completion condition | Company overview displays the saved profile. |

- Exception and recovery paths
  - [EX-13](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-13) Company setup before tenant activation: The first administrator opens Company setup while the tenant is PROVISIONING. -> Tenant is not Active. Save company is disabled. -> Prevented: Saving the company profile. -> Resolved by: Platform Superadmin -> Recovery: The Platform Superadmin activates the tenant. -> Resumes at: [ST-07](#st-07)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-06; WF-08; CJ-06
- **Source files:** src/pages/OrganizationPages.tsx; src/store/organization.ts

</details>

<a id="st-08"></a>
### ST-08 Create the business

Stage category: 7. Business and location creation · Workflow type: Primary

Click Create business  
-> Enter Business name  
-> Select Business type  
-> Optionally enter Local business code or choose an Existing site  
-> Click Save business  
-> The message &lt;business&gt; created in Setup appears  
-> The new business becomes the current context  
-> Business detail opens and reports that the business has no sites yet  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Company overview |
| Navigation path | Company overview → Create business, or sidebar → Businesses → Create business |
| Route URL | `/company/overview → /businesses/new` |
| Buttons | Create business; Save business; Cancel |
| Form fields | Business name (required); Business type (required); Local business code (optional); Existing site (optional). |
| Selection criteria | Business type is Hotel, Restaurant, Software, Attendance only, or Other. The type is a label and does not activate modules. |
| Validation rules | Tenant must be ACTIVE and the company profile saved. Business name must be unique in the tenant. An existing site must belong to the tenant. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | A business, an unstarted workspace, and a setup membership for the administrator are created. |
| Status changes | Business SETUP; workspace NOT_STARTED; membership ACTIVE with role Setup and scope BUSINESS. |
| Records created or updated | businesses, workspaces, memberships created; business context selected. |
| Next screen | Business detail (/businesses/:id) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The business detail page shows the new business in the current context. |

- Exception and recovery paths
  - [EX-15](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-15) Business before company profile: Save business is clicked before the company profile exists. -> Save the company profile before creating a business. -> Prevented: Business creation. -> Resolved by: First Customer Administrator -> Recovery: Save the company profile. -> Resumes at: [ST-08](#st-08)
  - [EX-16](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-16) Duplicate business name: The business name already exists in the tenant. -> A business with this name already exists in this tenant. -> Prevented: Creation of a duplicate business. -> Resolved by: First Customer Administrator -> Recovery: Open the existing business or enter another name. -> Resumes at: [ST-08](#st-08)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-09; CJ-07
- **Source files:** src/pages/OrganizationPages.tsx; src/store/organization.ts; src/store/context.ts
- **Known issues:** [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-19](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-19), [LIM-26](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-26)

</details>

<details><summary>LIM-18 — Business lifecycle status stays Setup</summary>

- **Current implemented behavior:** Workspace activation sets workspaceState to ACTIVE but leaves the business status at SETUP.
- **Expected functional behavior:** SCR-A08 shows business state and workspace state separately. The transition of business state to Active is not defined in the reviewed sources.
- **Known defect or limitation:** The Businesses list continues to show SETUP after activation.
- **Recommended correction:** Define when a business becomes Active and apply that transition.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/readiness.ts

</details>

<details><summary>LIM-19 — Existing site on business creation is only a reference</summary>

- **Current implemented behavior:** Choosing Existing site stores that site identifier on the new business. The site remains owned by its original business, so the new business still has no sites.
- **Expected functional behavior:** SCR-A08 allows an optional site from the same tenant but does not define ownership transfer. This requirement is missing.
- **Known defect or limitation:** The administrator may expect the site to move to the new business.
- **Recommended correction:** Define the intended meaning of the optional site before changing behavior.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/organization.ts

</details>

<details><summary>LIM-26 — Business edit and deactivation are absent</summary>

- **Current implemented behavior:** The Businesses list opens a business but offers no Edit name or Deactivate business action.
- **Expected functional behavior:** SCR-A08 proposes Edit name, Deactivate business, and Reactivate.
- **Known defect or limitation:** A business cannot be renamed or deactivated.
- **Recommended correction:** Add the proposed business lifecycle actions once approved.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/OrganizationPages.tsx

</details>

<a id="st-09"></a>
### ST-09 Create a site and locations

Stage category: 7. Business and location creation · Workflow type: Primary

Click New site on business detail  
-> Enter Site code and Site name  
-> Select Timezone  
-> Optionally select Currency and enter Address  
-> Leave Active on  
-> Click Create  
-> Site detail opens at /m/sites/:id  
-> Open sidebar → Organization  
-> Select the site in the organization tree  
-> Open the Locations tab  
-> Enter Location name and choose Type Building, Floor, or Area  
-> Choose Parent for a child location  
-> Click Add location  
-> The message Location saved appears and the location joins the tree  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Business detail |
| Navigation path | Business detail → New site |
| Route URL | `/businesses/:id → /m/sites/new` |
| Buttons | New site; Create; Add location; Confirm move; Remove site |
| Form fields | Site code (required, up to 20); Site name (required, up to 120); Timezone (required); Currency (optional: BDT, USD, AED, GBP); Address (optional); Active (switch). Location name (required); Type (default Building); Parent (conditional); Active (default on). |
| Selection criteria | The site is stored in the current business. A parent location must be on the same site. |
| Validation rules | Site code is uppercased and unique in the business. Organization structure must be enabled. A location cannot create a cycle. When a property exists, a floor needs a parent building. |
| Permissions and prerequisites | core.tenant.configure; a current business. |
| Resulting system action | An active site and its location hierarchy are stored for this business. |
| Status changes | Site ACTIVE; location ACTIVE. |
| Records created or updated | sites and locations created. |
| Next screen | Site detail (/m/sites/:id), then Organization (/organization) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The business has at least one active site. |

- Alternative paths
  - On site detail, Location hierarchy → Add location offers Building, Floor, Zone, Room, and Space.
  - Select a location in Organization and use New parent → Confirm move to relocate it.
  - Remove site deletes an unreferenced site.
- Exception and recovery paths
  - [EX-17](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-17) Site cannot be created: Organization structure is off or the site code is already used in the business. -> Turn on organization structure before creating a site. or Site code must be unique in this business. -> Prevented: Site creation. -> Resolved by: First Customer Administrator -> Recovery: Enable organization structure in Company setup or choose another site code. -> Resumes at: [ST-09](#st-09)
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent: A floor has no parent building, the parent is on another site, or the parent creates a cycle. -> A floor needs a parent building on this site. or a parent error. -> Prevented: Saving the location. -> Resolved by: First Customer Administrator -> Recovery: Create the building first and select a valid parent on the same site. -> Resumes at: [ST-09](#st-09) or [ST-19](#st-19)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-10; CJ-08; src/test/isolation.test.ts
- **Source files:** src/pages/ModulePages.tsx; src/pages/OrganizationPages.tsx; src/store/api.ts; src/store/organization.ts

</details>

<a id="st-10"></a>
### ST-10 Choose a workspace template or start blank

Stage category: 8. Workspace template selection · Workflow type: Primary

Open the business and click Configure workspace  
-> Review the published templates on the Start from template tab  
-> Click Preview on a template to inspect its systems and menu tree  
-> Click Cancel preview  
-> Click Apply template on Hotel or Attendance only  
-> The message Template copied into an editable draft. Modules were not activated. appears  
-> Solution builder opens with the copied draft  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Business detail |
| Navigation path | Sidebar → Businesses → business name → Configure workspace |
| Route URL | `/businesses/:id/setup` |
| Buttons | Start blank; Resume draft; Open proposed changes; Preview; Cancel preview; Apply template |
| Form fields | Search templates (optional). |
| Selection criteria | Only PUBLISHED templates can be applied. Restaurant and Software are preview-only cards. Each template card lists Missing entitlements. |
| Validation rules | An active workspace cannot be replaced. Replacing an existing draft asks Replace draft? |
| Permissions and prerequisites | core.tenant.configure or core.module.configure; the business must be the current context. |
| Resulting system action | An editable draft is stored for this business. No module is activated and no role is granted. |
| Status changes | Workspace NOT_STARTED → CONFIGURING. |
| Records created or updated | workspaceDrafts created; workspaces and businesses updated. |
| Next screen | Solution builder (/businesses/:id/builder) |
| Next responsible actor | First Customer Administrator |
| Completion condition | A draft exists and the workspace is CONFIGURING. |

- Alternative paths
  - Click Start blank to create an empty draft ([BZ-05](BUSINESS_CONFIGURATION_FLOWS.md#bz-05)).
  - Click Resume draft to reopen a saved draft.
- Exception and recovery paths
  - [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) Existing draft replacement: Apply template or Start blank is clicked while a draft exists. -> A Replace draft? confirmation listing affected selections. -> Prevented: Silent replacement of the draft. -> Resolved by: First Customer Administrator -> Recovery: Confirm to replace, or cancel and use Resume draft. -> Resumes at: [ST-10](#st-10)
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced: Workspace setup is opened for an ACTIVE workspace. -> Active workspace notice. Start blank and Apply template are disabled. -> Prevented: Replacing the active configuration. -> Resolved by: First Customer Administrator -> Recovery: Click Open proposed changes and edit the draft in Solution builder. -> Resumes at: [BZ-08](BUSINESS_CONFIGURATION_FLOWS.md#bz-08)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-11; WF-12; CJ-09; src/test/workspace.test.ts
- **Source files:** src/pages/SolutionPages.tsx; src/store/workspace.ts; src/data/templateSeed.ts
- **Known issues:** [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018)

</details>

<details><summary>BUG-018 — Workspace setup</summary>

- **Current implemented behavior:** The hotel template draft contained MOD-001 through MOD-006, MOD-049, and MOD-050. MOD-048 and MOD-057 were absent. The dependency step reported Missing: None. The clean journey added MOD-048 and MOD-057 manually.
- **Expected functional behavior:** Required shared services for the hotel draft are included or Add required adds them.
- **Known defect or limitation:** A hotel template can omit shared services that later readiness requires.
- **Recommended correction:** Include the required shared services in the hotel template or make Add required add them.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018) (Medium, P2)

</details>

<a id="st-11"></a>
### ST-11 Select management systems

Stage category: 9. Management system selection · Workflow type: Primary

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Solution builder → systems |
| Route URL | `/businesses/:id/builder or /solution` |
| Buttons | Select; Next; Back; Save draft; Preview |
| Form fields | Search solution (optional); Select checkbox per system. |
| Selection criteria | A system is selectable only when at least one of its modules is entitled. Several systems may be selected. |
| Validation rules | Unentitled systems are disabled and marked unavailable. |
| Permissions and prerequisites | core.tenant.configure or core.module.configure. |
| Resulting system action | The draft selection changes on screen only until Save draft. |
| Status changes | No live state change. |
| Records created or updated | None until Save draft. |
| Next screen | Solution builder modules step |
| Next responsible actor | First Customer Administrator |
| Completion condition | The intended systems are selected in the draft. |

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement: A system or module is not in the tenant entitlement. -> The system is disabled, or Request access and &lt;module&gt; is not entitled. Ask the platform administrator. -> Prevented: Selecting the system or activating the module. -> Resolved by: Platform Superadmin -> Recovery: The Platform Superadmin grants the module ([ST-39](#st-39)). The administrator then selects and activates it. -> Resumes at: [ST-11](#st-11) or [ST-14](#st-14)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-13; src/test/workspace.test.ts
- **Source files:** src/pages/SolutionPages.tsx; src/store/workspace.ts; src/data/solutionCatalog.ts

</details>

<a id="st-12"></a>
### ST-12 Select modules and submodules

Stage category: 10. Module and submodule configuration · Workflow type: Primary

On modules, review each module's Entitlement, State, and Required by  
-> Check Include in draft for each module and shared service to use  
-> Click a module name to read its purpose and dependencies  
-> Click Next  
-> On submodules, check Select submodule for SUB-0046 Clock events when attendance is used  
-> Optionally select SUB-0047 Attendance corrections  
-> Click Next  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Solution builder → modules → submodules |
| Route URL | `/businesses/:id/builder` |
| Buttons | Include in draft; Select submodule; Next; Keep module; Remove from draft |
| Form fields | Include in draft and Select submodule checkboxes. |
| Selection criteria | Submodules are eligible only when their parent module is selected. A selected shared service required by another selected module is locked. |
| Validation rules | An unentitled module can be drafted with a warning but cannot be activated. |
| Permissions and prerequisites | core.tenant.configure or core.module.configure. |
| Resulting system action | The draft selection is updated. |
| Status changes | No live state change. |
| Records created or updated | None until Save draft. |
| Next screen | Solution builder dependencies step |
| Next responsible actor | First Customer Administrator |
| Completion condition | The intended modules and submodules are selected. |

- Alternative paths
  - Removing a shared or depended-on module opens Remove shared module. Choose Keep module or Remove from draft.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement: A system or module is not in the tenant entitlement. -> The system is disabled, or Request access and &lt;module&gt; is not entitled. Ask the platform administrator. -> Prevented: Selecting the system or activating the module. -> Resolved by: Platform Superadmin -> Recovery: The Platform Superadmin grants the module ([ST-39](#st-39)). The administrator then selects and activates it. -> Resumes at: [ST-11](#st-11) or [ST-14](#st-14)
  - [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) Locked mandatory dependency: The administrator tries to remove a shared service required by a selected module. -> Locked · required by &lt;module&gt;. The checkbox is disabled. -> Prevented: Removal of the dependency. -> Resolved by: First Customer Administrator -> Recovery: Remove the dependent module first if the service is not wanted. -> Resumes at: [ST-12](#st-12)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-13; configuration scenario H; src/test/workspace.test.ts
- **Source files:** src/pages/SolutionPages.tsx; src/store/workspace.ts

</details>

<a id="st-13"></a>
### ST-13 Resolve dependencies and save the draft

Stage category: 11. Dependency resolution · Workflow type: Primary

Open the dependencies step  
-> Read Required, Optional, and Missing  
-> Click Add required to add missing entitled dependencies  
-> Confirm Missing shows None  
-> Click Preview to inspect the resulting navigation, then Close preview  
-> Click Save draft  
-> The message Draft saved. Live access is unchanged. appears  
-> Click Next or Review changes  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Solution builder → dependencies, or Review dependencies |
| Route URL | `/businesses/:id/builder` |
| Buttons | Add required; Back to modules; Preview; Close preview; Save draft; Discard changes; Resume; Reload current draft; Review changes |
| Form fields | None. |
| Selection criteria | Add required adds only entitled dependencies. |
| Validation rules | Save draft refuses a module whose required dependency is not selected, an unknown identifier, or a submodule without its parent. A stale draft version is refused. |
| Permissions and prerequisites | core.tenant.configure or core.module.configure. |
| Resulting system action | The selection and current builder step are stored for this business. |
| Status changes | Draft remains DRAFT. |
| Records created or updated | workspaceDrafts updated. |
| Next screen | Solution builder review step |
| Next responsible actor | First Customer Administrator |
| Completion condition | The saved draft has no missing required dependencies. |

- Alternative paths
  - Discard changes deletes the saved draft after confirmation and leaves live records unchanged.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement: A system or module is not in the tenant entitlement. -> The system is disabled, or Request access and &lt;module&gt; is not entitled. Ask the platform administrator. -> Prevented: Selecting the system or activating the module. -> Resolved by: Platform Superadmin -> Recovery: The Platform Superadmin grants the module ([ST-39](#st-39)). The administrator then selects and activates it. -> Resumes at: [ST-11](#st-11) or [ST-14](#st-14)
  - [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) Missing mandatory dependency in the draft: Save draft is clicked while a required dependency is unselected. -> &lt;module&gt; is missing &lt;dependency&gt;. -> Prevented: Saving the draft. -> Resolved by: First Customer Administrator -> Recovery: Open dependencies and click Add required, then Save draft. -> Resumes at: [ST-13](#st-13)
  - [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) Stale draft: The draft changed after the builder was opened. -> This draft changed since you opened it. -> Prevented: Overwriting the newer draft. -> Resolved by: First Customer Administrator -> Recovery: Click Reload current draft and reapply the change. -> Resumes at: [ST-13](#st-13)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-10; SB-06; src/test/workspace.test.ts
- **Source files:** src/pages/SolutionPages.tsx; src/store/workspace.ts
- **Known issues:** [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018)

</details>

<details><summary>BUG-018 — Workspace setup</summary>

- **Current implemented behavior:** The hotel template draft contained MOD-001 through MOD-006, MOD-049, and MOD-050. MOD-048 and MOD-057 were absent. The dependency step reported Missing: None. The clean journey added MOD-048 and MOD-057 manually.
- **Expected functional behavior:** Required shared services for the hotel draft are included or Add required adds them.
- **Known defect or limitation:** A hotel template can omit shared services that later readiness requires.
- **Recommended correction:** Include the required shared services in the hotel template or make Add required add them.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018) (Medium, P2)

</details>

<a id="st-14"></a>
### ST-14 Activate modules and submodules

Stage category: 12. Module activation · Workflow type: Primary

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder review step |
| Navigation path | Solution builder → review → Activation |
| Route URL | `/businesses/:id/builder` |
| Buttons | Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup |
| Form fields | None. |
| Selection criteria | Activate in dependency order. Hotel modules that need master data are activated later, between configuration stages. |
| Validation rules | The module must be published and entitled, and its required dependencies active. MOD-001, MOD-031, and MOD-050 need an active site. MOD-002 and MOD-003 need an active property. MOD-003 needs a room type. MOD-004 needs a room and active MOD-002 and MOD-003. MOD-005 needs active MOD-004. A submodule needs its parent active. |
| Permissions and prerequisites | core.tenant.configure or core.module.configure. |
| Resulting system action | The module or submodule is added to this business's active set. A failed activation keeps the previous set. |
| Status changes | Module inactive → active. |
| Records created or updated | businesses.activatedModules and businesses.activeSubmodules updated; audit event module.activate. |
| Next screen | Solution builder review step |
| Next responsible actor | First Customer Administrator |
| Completion condition | The modules needed for the next configuration stage are active. |

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement: A system or module is not in the tenant entitlement. -> The system is disabled, or Request access and &lt;module&gt; is not entitled. Ask the platform administrator. -> Prevented: Selecting the system or activating the module. -> Resolved by: Platform Superadmin -> Recovery: The Platform Superadmin grants the module ([ST-39](#st-39)). The administrator then selects and activates it. -> Resumes at: [ST-11](#st-11) or [ST-14](#st-14)
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked: A dependency is inactive or required master data is missing. -> Missing: &lt;reason&gt; on the activation card and the same reason after Confirm. -> Prevented: Activation. The previous set remains. -> Resolved by: First Customer Administrator -> Recovery: Activate the dependency or create the required site, property, room type, or room, then activate again. -> Resumes at: [ST-14](#st-14)
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module: SUB-0046 is activated while MOD-031 is inactive. -> SUB-0046 cannot activate while MOD-031 is inactive. -> Prevented: Submodule activation. -> Resolved by: First Customer Administrator -> Recovery: Activate MOD-031, then the submodule. -> Resumes at: [ST-14](#st-14)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-11; CJ-14; CJ-20; CJ-25; WF-15; src/test/hotel.test.ts; src/test/commercial.test.ts
- **Source files:** src/pages/AccessPages.tsx; src/store/activation.ts
- **Known issues:** [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32)

</details>

<details><summary>LIM-17 — Setup links point to pages the first administrator cannot open</summary>

- **Current implemented behavior:** Open setup for MOD-048 goes to /m/users and for MOD-029 to /m/employees. The Active tenant readiness fix goes to /m/tenants. The first administrator receives 403 Forbidden on those pages.
- **Expected functional behavior:** A fix link opens the screen where the responsible actor can correct the condition.
- **Known defect or limitation:** Some recovery links end in a refusal.
- **Recommended correction:** Point each fix link to a page the current actor can use, or name the responsible actor.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/readiness.ts

</details>

<details><summary>LIM-32 — Activation panel uses the unsaved selection</summary>

- **Current implemented behavior:** The Activation panel is built from the current on-screen selection even when Save draft has not been clicked. Readiness reads the saved draft plus active modules.
- **Expected functional behavior:** Activation uses the saved selection, as the panel text states.
- **Known defect or limitation:** Unsaved selections can be activated or appear in the panel.
- **Recommended correction:** Save the draft before activation or build the panel from the saved draft.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/SolutionPages.tsx, src/pages/AccessPages.tsx

</details>

<a id="st-15"></a>
### ST-15 Grant the administrator configuration authority

Stage category: 15. Roles, permissions and data scope · Workflow type: Primary

Select Roles & permissions  
-> Click Apply setup allowlist  
-> The message Setup allowlist saved lists the administrator's permissions  
-> Enter a Role name such as Hotel configuration administrator or Attendance administrator  
-> Select Role scope SITE and choose the Site target  
-> Clear the default attendance.clock.execute permission  
-> Check the configuration permissions whose modules are active  
-> Click Save role and confirm Save  
-> Click Assign to Nadia  
-> The role is assigned to the signed-in administrator  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Roles and permissions |
| Navigation path | Sidebar → Roles & permissions |
| Route URL | `/m/roles` |
| Buttons | Apply setup allowlist; Save role; Save; Assign to Nadia |
| Form fields | Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix. |
| Selection criteria | Apply setup allowlist adds property.configure when MOD-001 is active and attendance.employee.manage, attendance.policy.manage, and attendance.record.view when MOD-031 is active. |
| Validation rules | rooms.configure needs MOD-002; rates.configure and reservations.policy.configure need MOD-003; housekeeping.configure needs MOD-006; folio.configure needs MOD-005. |
| Permissions and prerequisites | core.role.manage; first_admin session. |
| Resulting system action | The administrator receives the configuration permissions needed for the following setup screens. |
| Status changes | Role ACTIVE; membership role updated. |
| Records created or updated | roles created; tenantAdmins and memberships updated; audit events grant.self and role.assign. |
| Next screen | Roles and permissions (/m/roles) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The administrator holds the configuration permission for the next setup screen. |

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module: A configuration permission is saved before its module is active. -> rooms.configure cannot be saved while MOD-002 is inactive. or the matching message. -> Prevented: Saving the role. -> Resolved by: First Customer Administrator -> Recovery: Activate the module, then save the role. -> Resumes at: [ST-15](#st-15) or [ST-29](#st-29)
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target: SITE, DEPARTMENT, or TEAM scope is saved without a target. -> Select a named target for this scope. -> Prevented: Saving the role. -> Resolved by: First Customer Administrator -> Recovery: Choose a Site target or Department target. TEAM has no picker in the current editor. -> Resumes at: [ST-29](#st-29)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-12; CJ-15; src/test/hotel.test.ts
- **Source files:** src/pages/AccessPages.tsx; src/store/grants.ts; src/store/hotel.ts
- **Known issues:** [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29)

</details>

<details><summary>BUG-017 — Roles and permissions</summary>

- **Current implemented behavior:** The button and success message say Assign to Nadia and Role assigned to Nadia.
- **Expected functional behavior:** The confirmation names the signed-in administrator.
- **Known defect or limitation:** The assignment confirmation names a different person.
- **Recommended correction:** Name the current first administrator.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017) (Medium, P2)

</details>

<details><summary>LIM-15 — Configuration role assignment replaces allowlist grants</summary>

- **Current implemented behavior:** Assign to Nadia rebuilds the administrator's permissions from core.* permissions plus assigned roles. Allowlist grants such as property.configure or attendance.policy.manage are dropped unless the assigned role includes them.
- **Expected functional behavior:** Adding a later permission keeps earlier grants (Tranche B section 5).
- **Known defect or limitation:** An administrator can lose a setup grant after assigning a narrower role.
- **Recommended correction:** Preserve independently granted setup permissions or fold the allowlist into the configuration role.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/hotel.ts assignConfigurationRole

</details>

<details><summary>LIM-29 — Role editor stays in edit mode after saving</summary>

- **Current implemented behavior:** After Save role, the editor keeps that role selected in Edit role. Entering a new name and saving again overwrites the same role unless Edit role is cleared.
- **Expected functional behavior:** Creating another role starts a new role.
- **Known defect or limitation:** An administrator can unintentionally overwrite the previous role.
- **Recommended correction:** Return the editor to create mode after saving or add a New role action.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<a id="st-16"></a>
### ST-16 Configure the attendance policy

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Select Attendance setup  
-> In Attendance policy, set Require location  
-> Set Allow correction  
-> Enter Expected sequence rules  
-> Confirm Site timezone Asia/Dhaka  
-> Click Save policy  
-> The message Attendance policy saved. Later clock events use the new policy. appears  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Attendance setup |
| Navigation path | Sidebar → Attendance setup |
| Route URL | `/attendance/policies` |
| Buttons | Save policy |
| Form fields | Require location (default off); Allow correction (default on); Expected sequence rules (default CLOCK_IN then CLOCK_OUT); Site timezone (Asia/Dhaka). |
| Selection criteria | Available for a business using MOD-031. |
| Validation rules | Site timezone must match the business site. MOD-031 must be active. |
| Permissions and prerequisites | attendance.policy.manage. |
| Resulting system action | An active attendance policy is stored for the business site. Require location controls whether clock-in asks for coordinates. |
| Status changes | Policy ACTIVE. |
| Records created or updated | attendancePolicies created. |
| Next screen | Attendance setup (/attendance/policies) |
| Next responsible actor | First Customer Administrator |
| Completion condition | An attendance policy exists for the business. |

- Exception and recovery paths
  - [EX-29](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-29) Attendance setup without grant: Attendance setup is opened with setup authority only. -> Access denied. Attendance setup needs the attendance administrator grant. -> Prevented: Opening attendance setup. -> Resolved by: First Customer Administrator -> Recovery: Apply setup allowlist or assign an attendance administrator role. -> Resumes at: [ST-16](#st-16)
  - [EX-30](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-30) Attendance policy refused: MOD-031 is inactive or the site timezone differs from Asia/Dhaka. -> MOD-031 is inactive. Attendance setup stays closed. or Site timezone must match the site. -> Prevented: Saving the policy. -> Resolved by: First Customer Administrator -> Recovery: Activate MOD-031 or use a site with the Asia/Dhaka timezone. -> Resumes at: [ST-16](#st-16)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection; configuration scenario A did not reach this step
- **Source files:** src/pages/AccessPages.tsx; src/store/api.ts
- **Known issues:** [LIM-16](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-16)

</details>

<details><summary>LIM-16 — Attendance policy form limits</summary>

- **Current implemented behavior:** Site timezone offers only Asia/Dhaka. Save policy always creates a new policy record. Allow correction and Expected sequence rules are stored but not read by later operations.
- **Expected functional behavior:** Site timezone comes from the site and the same form edits the saved policy (SCR-A18).
- **Known defect or limitation:** A site in another timezone cannot save a policy, and repeated saves accumulate policies.
- **Recommended correction:** Derive the timezone from the site and update the existing policy.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<a id="st-17"></a>
### ST-17 Register the minimum attendance employee

Stage category: 14. Employee registration · Workflow type: Primary

In Minimum employee, enter Employee identifier  
-> Enter Employee display name  
-> Click Save employee  
-> The message Employee saved. No login was created. appears  
-> **[BLOCKED]** The saved employee is stored as PENDING, and the first administrator has no action to activate it ([LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** The minimum employee is Active, satisfies the Minimum employee readiness check, and can later accept an invitation (SCR-A13, WT-A01 step 24)  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Attendance setup |
| Navigation path | Sidebar → Attendance setup → Minimum employee |
| Route URL | `/attendance/policies or /attendance/employees` |
| Buttons | Save employee |
| Form fields | Employee identifier (required); Employee display name (required); Existing employee (shown only when MOD-029 is active). |
| Selection criteria | Used when attendance is active and HR is not. |
| Validation rules | Employee identifier must be unique. MOD-031 must be active. If an active employee already exists, no further employee is added. |
| Permissions and prerequisites | attendance.employee.manage. |
| Resulting system action | An employee record is created without a login. |
| Status changes | Currently employee PENDING. Intended employee ACTIVE. |
| Records created or updated | employees created. |
| Next screen | Attendance setup |
| Next responsible actor | First Customer Administrator |
| Completion condition | At least one ACTIVE employee exists in the business. |

- Alternative paths
  - In a business that has a hotel property, sidebar → People → Save person creates an ACTIVE minimum employee ([ST-28](#st-28)).
- Exception and recovery paths
  - [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) Duplicate employee identifier: The employee or person identifier is already used. -> Employee identifier must be unique in this business. or Person identifier must be unique in this business. -> Prevented: Creating the duplicate. -> Resolved by: First Customer Administrator -> Recovery: Use another identifier or edit the existing person. -> Resumes at: [ST-17](#st-17) or [ST-28](#st-28)

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** Source inspection of buildRecord; WF-67 observed PENDING on the generic employee form
- **Source files:** src/pages/AccessPages.tsx; src/store/api.ts
- **Known issues:** [LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01), [LIM-25](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-25)

</details>

<details><summary>LIM-01 — Attendance minimum employee is stored as Pending</summary>

- **Current implemented behavior:** Save employee on Attendance setup requests ACTIVE, but the shared record builder always stores a new employee as PENDING. The table shows PENDING. The first administrator has no control to activate that employee.
- **Expected functional behavior:** Save employee creates an Active minimum employee that satisfies readiness and can later accept an invitation (SCR-A13, WT-A01 step 24).
- **Known defect or limitation:** The Minimum employee readiness check stays failed, so an attendance-only workspace cannot be marked ready. An invitation for that employee would also be refused at acceptance.
- **Recommended correction:** Store the minimum attendance employee as ACTIVE, or give the attendance administrator an activation action on Attendance setup.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/api.ts buildRecord

</details>

<details><summary>LIM-25 — Human resources module has no setup path for a new tenant</summary>

- **Current implemented behavior:** MOD-029 can be entitled and activated, but the role editor offers no workforce permissions and the first administrator cannot open /m/employees.
- **Expected functional behavior:** When MOD-029 is active, the HR administrator registers employees (UC-A19, SCR-A13).
- **Known defect or limitation:** HR-based employee registration is available only in the Harborline demonstration.
- **Recommended correction:** Expose workforce permissions in the role editor and provide the HR employee screen for new tenants.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<a id="st-18"></a>
### ST-18 Create and activate the hotel property

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Select Property setup  
-> Click Create  
-> Replace the default Property name  
-> Confirm the read-only Business  
-> Select Site and Timezone  
-> Click Save  
-> The property is listed as DRAFT  
-> Click Activate on the property row  
-> Confirm Activate in the Activate this property? dialog  
-> The message Property activated. Business date initialized once. appears  
-> Property setup checklist opens at /hotel/setup  
-> Open sidebar → Business date to confirm the read-only business date  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Property setup |
| Navigation path | Sidebar → Property setup |
| Route URL | `/hotel/properties` |
| Buttons | Create; Save; Open; Edit; Activate; Deactivate |
| Form fields | Property name (required, 2 to 80 characters); Business (read-only); Site (required); Timezone (required); Currency (read-only). |
| Selection criteria | One property per business. The site must belong to the current business. |
| Validation rules | MOD-001 must be active. Timezone must be a listed value. |
| Permissions and prerequisites | property.configure. |
| Resulting system action | The property is created and activated. Activation initializes the business date once to the demonstration date 2026-12-27. |
| Status changes | Property DRAFT → ACTIVE. |
| Records created or updated | properties created and updated. |
| Next screen | Property setup checklist (/hotel/setup) |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | The property is ACTIVE and has a business date. |

- Exception and recovery paths
  - [EX-32](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-32) Property setup without permission or module: MOD-001 is inactive or property.configure is missing. -> MOD-001 is not active or property.configure is not granted. -> Prevented: Saving the property. -> Resolved by: First Customer Administrator -> Recovery: Activate MOD-001 and grant property.configure. -> Resumes at: [ST-18](#st-18)
  - [EX-33](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-33) Invalid property: The site belongs to another business or the business already has a property. -> The site belongs to another business. or This business already has a property. -> Prevented: Saving the property. -> Resolved by: Hotel Configuration Administrator -> Recovery: Select a site in this business or edit the existing property. -> Resumes at: [ST-18](#st-18)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** SCR-X13; CJ-13; src/test/hotel.test.ts
- **Source files:** src/pages/HotelPages.tsx; src/store/hotel.ts
- **Known issues:** [LIM-38](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-38)

</details>

<details><summary>LIM-38 — Harbor sample values prefill new customers</summary>

- **Current implemented behavior:** Property name defaults to Harbor Court, the checklist defaults to KING departure clean, and several empty states mention Harbor.
- **Expected functional behavior:** Forms and messages describe the current customer's records.
- **Known defect or limitation:** A new customer sees another demonstration customer's names.
- **Recommended correction:** Leave new-record fields empty and use the current business name.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/HotelPages.tsx, src/pages/HousekeepingPages.tsx

</details>

<a id="st-19"></a>
### ST-19 Create hotel buildings and floors

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Select Hotel locations  
-> Enter Location name for a building  
-> Keep Location type Building and select Site  
-> Click Save location  
-> Enter a floor name and set Location type Floor  
-> Choose the building in Parent location  
-> Click Save location  
-> The floor appears in the locations table  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Locations |
| Navigation path | Sidebar → Hotel locations |
| Route URL | `/hotel/locations` |
| Buttons | Save location |
| Form fields | Location name (required); Location type (Building, Floor, Area); Site (required); Parent location (required for a floor); Active (default on). |
| Selection criteria | Rooms can later be placed only on an active Floor. |
| Validation rules | The site must be in the current business. The parent must be on the same site and cannot form a cycle. |
| Permissions and prerequisites | property.configure or core.tenant.configure. |
| Resulting system action | Buildings and floors are stored in the shared location hierarchy. |
| Status changes | Location ACTIVE. |
| Records created or updated | locations created. |
| Next screen | Locations (/hotel/locations) |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | At least one active floor exists. |

- Exception and recovery paths
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent: A floor has no parent building, the parent is on another site, or the parent creates a cycle. -> A floor needs a parent building on this site. or a parent error. -> Prevented: Saving the location. -> Resolved by: First Customer Administrator -> Recovery: Create the building first and select a valid parent on the same site. -> Resumes at: [ST-09](#st-09) or [ST-19](#st-19)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-16; src/test/hotel.test.ts
- **Source files:** src/pages/HotelPages.tsx; src/store/organization.ts
- **Known issues:** [BUG-019](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-019)

</details>

<details><summary>BUG-019 — Locations</summary>

- **Current implemented behavior:** The page said No building or floor exists for Harbor Court. Create the property first.
- **Expected functional behavior:** The empty state names the current company or property context.
- **Known defect or limitation:** A Harborline administrator is told that Harbor Court is the missing property.
- **Recommended correction:** Name the current property or state that no property is configured.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-019](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-019) (Low, P3)

</details>

<a id="st-20"></a>
### ST-20 Create accommodation types

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Select Accommodation types  
-> Enter Accommodation code and Accommodation name  
-> Click Save accommodation  
-> The message Accommodation type saved appears  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Accommodation types |
| Navigation path | Sidebar → Accommodation types |
| Route URL | `/hotel/accommodation` |
| Buttons | Save accommodation |
| Form fields | Accommodation code (required); Accommodation name (required). |
| Selection criteria | Each later room type references an active accommodation type. |
| Validation rules | Code and name must each be unique in the property. An active property is required. |
| Permissions and prerequisites | property.configure. |
| Resulting system action | An accommodation type is stored. |
| Status changes | Accommodation type ACTIVE. |
| Records created or updated | accommodationTypes created. |
| Next screen | Accommodation types (/hotel/accommodation) |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | At least one active accommodation type exists. |

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code: An accommodation, room type, room, amenity, rate plan, or charge type code is reused. -> A message that the code must be unique in this property. -> Prevented: Creating the duplicate. -> Resolved by: Hotel Configuration Administrator -> Recovery: Change the code or edit the existing record. -> Resumes at: The same configuration screen

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-17; src/test/hotel.test.ts
- **Source files:** src/pages/HotelPages.tsx; src/store/hotel.ts

</details>

<a id="st-21"></a>
### ST-21 Create room types and capacity

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Activate MOD-002 in Solution builder and add rooms.configure to the configuration role  
-> Select Room types  
-> Enter Room type code, Name, and Category  
-> Select Accommodation type  
-> Click Save room type  
-> The message Room type saved. Capacity is still empty. appears  
-> Click Complete capacity on the room type row  
-> Enter Maximum adults, Maximum children, and Maximum occupancy  
-> Set Enforce capacity  
-> Click Save capacity  
-> The message Capacity saved appears  
-> Repeat for every active room type  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Room types |
| Navigation path | Sidebar → Room types |
| Route URL | `/hotel/room-types → /hotel/room-types/:id/capacity` |
| Buttons | Save room type; Complete capacity; Save capacity; Cancel; Back to readiness |
| Form fields | Room type code, Name, Category, Accommodation type (required). Maximum adults, Maximum children, Maximum occupancy (required); Enforce capacity (switch); Room override (switch); Room (conditional on Room override). |
| Selection criteria | Accommodation type must be active on this property. |
| Validation rules | Room type code is unique in the property. Capacity values are whole numbers. Maximum occupancy is at least 1 and not less than Maximum adults. |
| Permissions and prerequisites | rooms.configure; MOD-002 active. |
| Resulting system action | A room type and its occupancy capacity are stored. No room is created. |
| Status changes | Room type ACTIVE; capacity stored. |
| Records created or updated | roomTypes and occupancyCapacities created. |
| Next screen | Capacity page |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | Every active room type has capacity. |

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code: An accommodation, room type, room, amenity, rate plan, or charge type code is reused. -> A message that the code must be unique in this property. -> Prevented: Creating the duplicate. -> Resolved by: Hotel Configuration Administrator -> Recovery: Change the code or edit the existing record. -> Resumes at: The same configuration screen
  - [EX-35](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-35) Invalid capacity: Maximum occupancy is below Maximum adults or values are not whole numbers. -> Maximum occupancy cannot be less than maximum adults. -> Prevented: Saving capacity. -> Resolved by: Hotel Configuration Administrator -> Recovery: Correct the counts and click Save capacity. -> Resumes at: [ST-21](#st-21)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-17; src/test/hotel.test.ts; src/test/readiness.test.ts
- **Source files:** src/pages/HotelPages.tsx; src/store/hotel.ts

</details>

<a id="st-22"></a>
### ST-22 Create rooms and amenities

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Select Rooms  
-> Enter Room number  
-> Select Room type and Floor  
-> Leave Active on  
-> Click Save room  
-> The message Room saved. It is not available for sale. appears  
-> Select Amenities  
-> Enter Amenity code and Amenity name, choose Room or Room type, and click Save amenity  
-> In Assign to room, choose a room and check its amenities  
-> Click Save assignment  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Rooms |
| Navigation path | Sidebar → Rooms, then sidebar → Amenities |
| Route URL | `/hotel/rooms; /hotel/amenities` |
| Buttons | Save room; Edit; Save amenity; Save assignment; Apply restriction; Clear restriction |
| Form fields | Room number, Room type, Floor (required); Active (switch). Amenity code, Amenity name (required); applies-to choice Room or Room type. |
| Selection criteria | Room type and floor must be active on this property. |
| Validation rules | Room number and amenity code are unique in the property. |
| Permissions and prerequisites | rooms.configure. |
| Resulting system action | A physical room is stored with housekeeping condition UNCONFIGURED. Amenity assignment does not change inventory counts. |
| Status changes | Room UNCONFIGURED; amenity ACTIVE. |
| Records created or updated | rooms, amenities, amenityAssignments created. |
| Next screen | Amenities (/hotel/amenities) |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | At least one active physical room exists. |

- Alternative paths
  - Open a room number to reach /hotel/rooms/:id, enter Reason, and click Apply restriction to place a local hold. Clear restriction removes it and keeps history.
  - Sidebar → Room board shows the room inventory with Add room and Edit room.
- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code: An accommodation, room type, room, amenity, rate plan, or charge type code is reused. -> A message that the code must be unique in this property. -> Prevented: Creating the duplicate. -> Resolved by: Hotel Configuration Administrator -> Recovery: Change the code or edit the existing record. -> Resumes at: The same configuration screen

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-18; CJ-19; WF-20; src/test/hotel.test.ts
- **Source files:** src/pages/HotelPages.tsx; src/store/hotel.ts; src/store/housekeepingConfig.ts

</details>

<a id="st-23"></a>
### ST-23 Create and activate a rate plan

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Activate MOD-003 and add rates.configure and reservations.policy.configure to the configuration role  
-> Select Rate plans and click Create  
-> Enter Rate plan code and Rate plan name  
-> Enter Sell from and Sell to and choose Eligible room types  
-> Click Save draft  
-> Click Open on the draft plan  
-> Open the Pricing tab  
-> For each eligible room type, select Room type, enter Stay from, Stay to, and Nightly amount, and click Save pricing  
-> Click Activate and confirm Activate this rate plan?  
-> The message Rate plan activated appears  
-> Optionally open Packages, enter Package code, Package name, Inclusion, Supplement, and Charge basis, and click Attach package  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Rate plans |
| Navigation path | Sidebar → Rate plans |
| Route URL | `/hotel/rate-plans → /hotel/rate-plans/:id` |
| Buttons | Create; Save draft; Open; Save plan; Save pricing; Save schedule amount; Activate; Attach package |
| Form fields | Rate plan code, Rate plan name, Sell from, Sell to, Eligible room types (required); Property (read-only). Pricing: Room type, Stay from, Stay to, Nightly amount (required). Package: Package code, Package name, Inclusion, Supplement, Charge basis. |
| Selection criteria | Eligible room types are active types on this property. Charge basis is Per stay, Per night, or Per adult per night. |
| Validation rules | Sell to is on or after Sell from. Stay dates sit inside the sell window. Nightly amount is zero or greater. Activation needs pricing for every eligible type and no overlapping schedules. Packages attach only to an active plan. |
| Permissions and prerequisites | rates.configure; MOD-003 active. |
| Resulting system action | A priced rate plan becomes active. |
| Status changes | Rate plan DRAFT → ACTIVE. |
| Records created or updated | ratePlans, rateSchedules, ratePackages created. |
| Next screen | Rate plan detail (/hotel/rate-plans/:id) |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | At least one rate plan is ACTIVE. |

- Exception and recovery paths
  - [EX-36](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-36) Rate plan activation refused: Pricing is missing for an eligible room type or schedules overlap. -> Activation needs a pricing schedule for every eligible room type. or Resolve overlapping pricing schedules before activation. -> Prevented: Rate plan activation. -> Resolved by: Hotel Configuration Administrator -> Recovery: Add or correct pricing on the Pricing tab and activate again. -> Resumes at: [ST-23](#st-23)
  - [EX-37](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-37) Package on a draft rate plan: Attach package is used before the plan is active. -> Attach a package only to an active rate plan. -> Prevented: Package attachment. -> Resolved by: Hotel Configuration Administrator -> Recovery: Activate the plan first. -> Resumes at: [ST-23](#st-23)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-21; CJ-22; src/test/commercial.test.ts
- **Source files:** src/pages/CommercialPages.tsx; src/store/commercial.ts

</details>

<a id="st-24"></a>
### ST-24 Set availability and restrictions

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Select Availability  
-> In Set sell limit, select Room type  
-> Enter Date as the property business date  
-> Enter Sell limit  
-> Click Save sell limit  
-> The message Sell limit saved appears  
-> Choose the same date and room type in the review controls to see Physical count, Sell limit, and Available inventory  
-> Optionally in Restriction select Rate plan, Room type, Date, Restriction, and Nights and click Save restriction  
-> Open sidebar → Rates & availability to review the calendar  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Availability |
| Navigation path | Sidebar → Availability |
| Route URL | `/hotel/availability` |
| Buttons | Save sell limit; Save restriction; Edit restriction; Clear restriction; Edit date or range; Save selection |
| Form fields | Room type, Date, Sell limit (required); Reason (required when changing a saved limit). Restriction: Rate plan, Room type, Date, Restriction (required); Nights (conditional). |
| Selection criteria | Restriction kinds are Minimum stay, Maximum stay, Closed to arrival, Closed to departure, and Stop sell. Restrictions use an active rate plan. |
| Validation rules | Sell limit must be a whole number of zero or greater. Nights must be at least 1. |
| Permissions and prerequisites | rooms.configure; MOD-003 active. |
| Resulting system action | A sell limit is stored. Readiness looks for a sell limit on the business date. |
| Status changes | Sell limit stored. |
| Records created or updated | sellLimits and stayRestrictions created. |
| Next screen | Availability (/hotel/availability) |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | A sell limit exists on the business date. |

- Alternative paths
  - On Rates & availability, Edit date or range → Save selection changes prices for the chosen plan, room types, and dates.
- Exception and recovery paths
  - [EX-38](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-38) Rejected sell limit and configuration exception: A negative or fractional sell limit is saved. -> Sell limit must be a whole number of zero or greater. An OPEN configuration exception is recorded. -> Prevented: Saving the invalid limit. The open exception blocks readiness. -> Resolved by: Hotel Configuration Administrator -> Recovery: Open Configuration exceptions → Open related setting, save a valid limit, then click Resolve. -> Resumes at: [ST-24](#st-24)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-23; src/test/commercial.test.ts
- **Source files:** src/pages/CommercialPages.tsx; src/pages/RatesCalendar.tsx; src/store/commercial.ts
- **Known issues:** [BUG-014](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-014)

</details>

<details><summary>BUG-014 — Rates and availability</summary>

- **Current implemented behavior:** The page threw RangeError: Invalid time value and rendered no content.
- **Expected functional behavior:** The page explains that an active property is required.
- **Known defect or limitation:** The rates screen crashes instead of showing the configuration prerequisite.
- **Recommended correction:** Skip date generation until a business date exists and show the prerequisite message.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-014](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-014) (High, P1)

</details>

<a id="st-25"></a>
### ST-25 Save reservation, group, and property policies

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Select Reservation policies  
-> Set Allow reinstatement and, when on, Reinstatement cutoff hours  
-> Choose Fields changeable after confirmation  
-> Set Guarantee required and Post no-show charge  
-> Click Save and confirm Save reservation policy?  
-> Select Group inventory policy  
-> Set Group block must stay within sell limit and Allow group overbooking  
-> Enter Extra rooms allowed when overbooking is on and an optional Policy note  
-> Click Save  
-> Select Property policies  
-> Set Inspection required, Not-ready arrival handling, and the sellable switches  
-> Enter Standard check-in time and Standard checkout time  
-> Set Early check-in allowed and Unsettled folio blocks checkout  
-> Click Save and confirm Save property policy?  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Reservation policies |
| Navigation path | Sidebar → Reservation policies, Group inventory policy, Property policies |
| Route URL | `/hotel/reservation-policies; /hotel/group-policy; /hotel/property-policies` |
| Buttons | Save; Cancel |
| Form fields | Reservation: Allow reinstatement; Reinstatement cutoff hours (conditional); Fields changeable after confirmation (required); Guarantee required; Post no-show charge. Group: Group block must stay within sell limit; Allow group overbooking; Extra rooms allowed (conditional); Policy note (optional). Property: Inspection required; Not-ready arrival handling; Out of service remains sellable; Out of order remains sellable; Early check-in allowed; Early check-in hour (conditional); Standard check-in time and Standard checkout time (required); Unsettled folio blocks checkout. |
| Selection criteria | Changeable fields are Dates, Room type, Guest name. Not-ready arrival handling is Queue arrival or Block check-in. |
| Validation rules | Conditional fields are required when their switch is on. Times use HH:MM. |
| Permissions and prerequisites | reservations.policy.configure and MOD-003 for reservation and group policies; property.configure for property policies. |
| Resulting system action | Policies are stored for later operations. No reservation, group block, room change, or charge is created. |
| Status changes | Policies stored. |
| Records created or updated | reservationPolicies, groupPolicies, propertyPolicies created or updated. |
| Next screen | Property policies (/hotel/property-policies) |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | Reservation and group policies are saved. |

- Alternative paths
  - Seven-room preview on Group inventory policy shows whether a seven-room block would be allowed for a chosen room type and date.
- Exception and recovery paths
  - [EX-39](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-39) Incomplete policy: A conditional policy field is empty or no changeable field is selected. -> The matching validation message, such as Select at least one changeable field. -> Prevented: Saving the policy. -> Resolved by: Hotel Configuration Administrator -> Recovery: Complete the field and save again. -> Resumes at: [ST-25](#st-25)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-24; src/test/commercial.test.ts
- **Source files:** src/pages/CommercialPages.tsx; src/store/commercial.ts
- **Known issues:** [LIM-37](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-37)

</details>

<details><summary>LIM-37 — Reservation policy cannot be saved unchanged</summary>

- **Current implemented behavior:** Save on Reservation policies and Property policies is disabled until a value changes, and Fields changeable after confirmation starts empty.
- **Expected functional behavior:** SCR-B10 defaults changeable fields to Dates and Room type.
- **Known defect or limitation:** The administrator must alter a value before the first save.
- **Recommended correction:** Allow the first save of a new policy and apply the specified defaults.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/CommercialPages.tsx

</details>

<a id="st-26"></a>
### ST-26 Configure housekeeping

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Activate MOD-006 in Solution builder  
-> Select Housekeeping configuration  
-> Click Add housekeeping.configure  
-> On Status codes, enter Status code, Status label, and Meaning and click Save status  
-> On Schedules, enter Schedule name, set Generate when to Departure, choose Room type, and click Save schedule  
-> On Priorities, enter Priority code, Priority label, and Board order and click Save priority  
-> Select Housekeeping checklists  
-> Enter Checklist name and select Room type  
-> Edit each checklist item, its order, Required, and Photo  
-> Click Add item for more items and Preview to review  
-> Click Save checklist  
-> The checklist is saved as a new version  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Housekeeping configuration |
| Navigation path | Sidebar → Housekeeping configuration, then Housekeeping checklists |
| Route URL | `/hk/configuration; /hk/checklists` |
| Buttons | Add housekeeping.configure; Save demonstration codes; Save status; Save schedule; Save priority; Add item; Move up; Move down; Remove; Preview; Save checklist |
| Form fields | Status code, Status label, Meaning (required); Schedule name, Generate when (required), Room type (optional); Priority code, Priority label, Board order (required); Checklist name, Room type, and at least one item (required). |
| Selection criteria | Meaning is Vacant dirty, Vacant clean, Occupied dirty, Occupied clean, Out of order, or Out of service. Generate when is Departure or Stayover. |
| Validation rules | Codes are unique in the property. Checklist items cannot be blank and item order must be unique positive whole numbers. |
| Permissions and prerequisites | housekeeping.configure; MOD-006 active. |
| Resulting system action | Housekeeping configuration is stored. No cleaning job is created. |
| Status changes | Configuration records ACTIVE. |
| Records created or updated | housekeepingStatuses, cleaningSchedules, housekeepingPriorities, checklistTemplates created. |
| Next screen | Cleaning checklists (/hk/checklists) |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | Active status codes, a Departure schedule, and a checklist exist. |

- Alternative paths
  - Save demonstration codes stores the sample codes, departure schedule, and priorities in one action.
- Exception and recovery paths
  - [EX-40](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-40) Invalid housekeeping checklist: A checklist item is blank or item order is duplicated. -> A required item cannot be blank. or Item order must be unique. -> Prevented: Saving the checklist. -> Resolved by: Hotel Configuration Administrator -> Recovery: Fill the item or correct the order and save. -> Resumes at: [ST-26](#st-26)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-26; src/test/housekeeping.test.ts
- **Source files:** src/pages/HousekeepingPages.tsx; src/store/housekeepingConfig.ts
- **Known issues:** [LIM-38](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-38)

</details>

<details><summary>LIM-38 — Harbor sample values prefill new customers</summary>

- **Current implemented behavior:** Property name defaults to Harbor Court, the checklist defaults to KING departure clean, and several empty states mention Harbor.
- **Expected functional behavior:** Forms and messages describe the current customer's records.
- **Known defect or limitation:** A new customer sees another demonstration customer's names.
- **Recommended correction:** Leave new-record fields empty and use the current business name.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/HotelPages.tsx, src/pages/HousekeepingPages.tsx

</details>

<a id="st-27"></a>
### ST-27 Create charge types

Stage category: 13. Industry-specific configuration · Workflow type: Primary

Activate MOD-004 and then MOD-005 in Solution builder  
-> Select Charge types, which now appears in the sidebar  
-> Click Add folio.configure  
-> Enter Charge type code and Charge type name  
-> Enter Default amount or leave it blank  
-> Leave Active on  
-> Click Save charge type  
-> The message Charge type saved. No posting was created. appears  

| Item | Detail |
| --- | --- |
| Actor | Hotel Configuration Administrator |
| Starting screen | Charge types |
| Navigation path | Sidebar → Charge types |
| Route URL | `/folio/charge-types` |
| Buttons | Add folio.configure; Save charge type |
| Form fields | Charge type code (required); Charge type name (required); Default amount (optional); Currency (read-only); Active (switch). |
| Selection criteria | Available only when MOD-005 is active. |
| Validation rules | Code is unique in the property. Default amount is blank or zero or greater. |
| Permissions and prerequisites | folio.configure; MOD-005 active. |
| Resulting system action | A charge type is stored for later folio use. |
| Status changes | Charge type ACTIVE. |
| Records created or updated | chargeTypes created. |
| Next screen | Charge types (/folio/charge-types) |
| Next responsible actor | Hotel Configuration Administrator |
| Completion condition | At least one active charge type exists. |

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code: An accommodation, room type, room, amenity, rate plan, or charge type code is reused. -> A message that the code must be unique in this property. -> Prevented: Creating the duplicate. -> Resolved by: Hotel Configuration Administrator -> Recovery: Change the code or edit the existing record. -> Resumes at: The same configuration screen

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-27; src/test/housekeeping.test.ts
- **Source files:** src/pages/HousekeepingPages.tsx; src/store/housekeepingConfig.ts

</details>

<a id="st-28"></a>
### ST-28 Register people and housekeeping eligibility

Stage category: 14. Employee registration · Workflow type: Primary

Select People  
-> In Save person, enter Person identifier and Display name  
-> Select Property  
-> Enter Department  
-> Leave Active on  
-> Click Save person  
-> The message Person saved. No login was created. appears  
-> Select Housekeeping personnel  
-> Click Make eligible beside each attendant  
-> The message Attendant is eligible. appears  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | People |
| Navigation path | Sidebar → People, then sidebar → Housekeeping personnel |
| Route URL | `/organization/people; /hk/personnel` |
| Buttons | Save person; Open; Edit; Deactivate; Make eligible; Remove eligibility; Open People |
| Form fields | Person identifier, Display name, Property, Department (required); Business (read-only); Active (switch). |
| Selection criteria | The property must belong to the current business. Eligibility accepts only an active person on the active property. |
| Validation rules | Person identifier is unique in the business. |
| Permissions and prerequisites | core.user.create for people; housekeeping.configure for eligibility. |
| Resulting system action | A minimum employee record is created without a login. Eligibility marks attendants for later assignment. |
| Status changes | Employee ACTIVE; eligibility ACTIVE. |
| Records created or updated | employees and housekeepingEligibility created; a Housekeeping department is created if absent. |
| Next screen | Housekeeping personnel (/hk/personnel) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The intended operational people exist and at least one attendant is eligible when housekeeping is used. |

- Exception and recovery paths
  - [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) Duplicate employee identifier: The employee or person identifier is already used. -> Employee identifier must be unique in this business. or Person identifier must be unique in this business. -> Prevented: Creating the duplicate. -> Resolved by: First Customer Administrator -> Recovery: Use another identifier or edit the existing person. -> Resumes at: [ST-17](#st-17) or [ST-28](#st-28)
  - [EX-41](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-41) Ineligible housekeeping person: The person is inactive or belongs to another property. -> An inactive person cannot be marked eligible. or an eligibility refusal. -> Prevented: Eligibility. -> Resolved by: Hotel Configuration Administrator -> Recovery: Activate the person or choose a person on this property. -> Resumes at: [ST-28](#st-28)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-28; CJ-29; src/test/hotel.test.ts; src/test/housekeeping.test.ts
- **Source files:** src/pages/HotelPages.tsx; src/store/hotel.ts; src/pages/HousekeepingPages.tsx; src/store/housekeepingConfig.ts

</details>

<a id="st-29"></a>
### ST-29 Create an operational role

Stage category: 15. Roles, permissions and data scope · Workflow type: Primary

Select Roles & permissions  
-> Clear Edit role so the editor creates a new role  
-> Enter Role name  
-> Select Role scope  
-> Choose Site target or Department target when that scope is used  
-> Use Search module or action to find permissions  
-> Check the permissions in the matrix  
-> Review Modified grants  
-> Click Save role and confirm Save  
-> The message Role saved appears  
-> Choose the role in Preview role to inspect its access  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Roles and permissions |
| Navigation path | Sidebar → Roles & permissions |
| Route URL | `/m/roles` |
| Buttons | Save role; Save; Cancel |
| Form fields | Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix. |
| Selection criteria | Scopes are OWN, ASSIGNED, TEAM, DEPARTMENT, SITE, COMPANY. The matrix covers attendance, hotel configuration, reservations, front desk, and housekeeping. |
| Validation rules | Role name is required. SYSTEM is refused. SITE, TEAM, and DEPARTMENT need a target in this business. Configuration permissions require their modules to be active. |
| Permissions and prerequisites | core.role.manage. |
| Resulting system action | A role is stored for this business. Nobody receives it yet. |
| Status changes | Role ACTIVE. |
| Records created or updated | roles created or updated. |
| Next screen | Roles and permissions (/m/roles) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The operational role exists in the business. |

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module: A configuration permission is saved before its module is active. -> rooms.configure cannot be saved while MOD-002 is inactive. or the matching message. -> Prevented: Saving the role. -> Resolved by: First Customer Administrator -> Recovery: Activate the module, then save the role. -> Resumes at: [ST-15](#st-15) or [ST-29](#st-29)
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target: SITE, DEPARTMENT, or TEAM scope is saved without a target. -> Select a named target for this scope. -> Prevented: Saving the role. -> Resolved by: First Customer Administrator -> Recovery: Choose a Site target or Department target. TEAM has no picker in the current editor. -> Resumes at: [ST-29](#st-29)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-30; WF-62; SCR-X12
- **Source files:** src/pages/AccessPages.tsx; src/store/grants.ts
- **Known issues:** [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34)

</details>

<details><summary>LIM-05 — TEAM scope and DEPARTMENT scope on a new business</summary>

- **Current implemented behavior:** The role editor offers TEAM but has no team target picker, so saving fails with Select a named target for this scope. DEPARTMENT has a picker, but a new business has no department until housekeeping eligibility creates one.
- **Expected functional behavior:** TEAM and DEPARTMENT scopes accept named targets (SCR-A14).
- **Known defect or limitation:** Team-scoped and early department-scoped roles cannot be saved from the editor.
- **Recommended correction:** Add a team target picker and a way to create departments and teams during setup.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/grants.ts

</details>

<details><summary>LIM-29 — Role editor stays in edit mode after saving</summary>

- **Current implemented behavior:** After Save role, the editor keeps that role selected in Edit role. Entering a new name and saving again overwrites the same role unless Edit role is cleared.
- **Expected functional behavior:** Creating another role starts a new role.
- **Known defect or limitation:** An administrator can unintentionally overwrite the previous role.
- **Recommended correction:** Return the editor to create mode after saving or add a New role action.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<details><summary>LIM-30 — Legacy role form and Harborline user form</summary>

- **Current implemented behavior:** Create role below the role editor opens the legacy role form, which stores no scope. Users created on /m/users are activated directly by the administrator and have no credential, so they cannot sign in.
- **Expected functional behavior:** An operational user accepts an invitation and sets a password (SCR-A15, SCR-A17).
- **Known defect or limitation:** The Harborline user form does not produce a sign-in-capable account.
- **Recommended correction:** Route user onboarding through the operational invitation flow.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/metadata/forms.ts, src/store/api.ts

</details>

<details><summary>LIM-34 — Operational role deactivation is not enforced</summary>

- **Current implemented behavior:** Deactivate role on the legacy role detail sets INACTIVE, but an operational user's permissions are read from assigned roles regardless of role status.
- **Expected functional behavior:** Role deactivation is Proposed and not fully specified (SCR-A14).
- **Known defect or limitation:** Deactivating a role does not remove an operational user's access.
- **Recommended correction:** Define role deactivation and enforce it when resolving permissions.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts operationalActor

</details>

<a id="st-30"></a>
### ST-30 Check readiness and mark ready

Stage category: 16. Operational readiness · Workflow type: Primary

Open Readiness  
-> Review the passed and failed counts  
-> Click Failed only to list blockers  
-> Click Fix &lt;check&gt; or Open record on a failed check  
-> Correct the record on that screen and return to readiness  
-> Click Recheck  
-> When every applicable check passes, click Mark ready  
-> Confirm Mark ready in the Mark ready? dialog  
-> The message Marked ready. Activation is a separate decision. appears  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Workspace readiness or Hotel readiness |
| Navigation path | Sidebar → Readiness or Hotel readiness |
| Route URL | `/readiness or /hotel/readiness` |
| Buttons | Failed only; Show all checks; Recheck; Management summary; Developer evidence; Open record; Fix &lt;check&gt;; Mark ready |
| Form fields | None. |
| Selection criteria | Checks apply according to the selected or active modules. See the readiness check table in BUSINESS_CONFIGURATION_FLOWS.md. |
| Validation rules | Every applicable check must pass. |
| Permissions and prerequisites | core.tenant.configure or property.configure. |
| Resulting system action | Readiness is recorded with a fingerprint of the evaluated records. |
| Status changes | Workspace CONFIGURING → READY. |
| Records created or updated | workspaces updated with readiness history; audit event readiness.mark. |
| Next screen | Readiness (/readiness or /hotel/readiness) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The workspace is READY. |

- Exception and recovery paths
  - [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) Incomplete workspace readiness: One or more applicable readiness checks fail. -> Failed checks with Evidence and Owner. Mark ready is replaced by Fix &lt;check&gt;. -> Prevented: Marking ready and activation. -> Resolved by: The check owner -> Recovery: Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck. -> Resumes at: [ST-30](#st-30)
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness: A record changes after the workspace was marked ready. -> Readiness is stale. Activate workspace is refused with Readiness is stale. Recheck and mark ready again. -> Prevented: Workspace activation. -> Resolved by: First Customer Administrator -> Recovery: Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state. -> Resumes at: [ST-30](#st-30)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-14; WF-24; CJ-31; src/test/readiness.test.ts
- **Source files:** src/pages/ReadinessCenter.tsx; src/store/readiness.ts
- **Known issues:** [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17)

</details>

<details><summary>LIM-07 — Stale readiness cannot be marked ready again from the screen</summary>

- **Current implemented behavior:** When a workspace is READY and a record later changes, the screen says Mark ready again before activation but shows only Activate workspace, which is refused.
- **Expected functional behavior:** The administrator rechecks and marks ready again before activation.
- **Known defect or limitation:** The workspace can remain stuck in READY.
- **Recommended correction:** Show Mark ready whenever the stored readiness is stale.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/ReadinessCenter.tsx, src/store/readiness.ts

</details>

<details><summary>LIM-17 — Setup links point to pages the first administrator cannot open</summary>

- **Current implemented behavior:** Open setup for MOD-048 goes to /m/users and for MOD-029 to /m/employees. The Active tenant readiness fix goes to /m/tenants. The first administrator receives 403 Forbidden on those pages.
- **Expected functional behavior:** A fix link opens the screen where the responsible actor can correct the condition.
- **Known defect or limitation:** Some recovery links end in a refusal.
- **Recommended correction:** Point each fix link to a page the current actor can use, or name the responsible actor.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/readiness.ts

</details>

<a id="st-31"></a>
### ST-31 Activate the workspace

Stage category: 17. Workspace activation · Workflow type: Primary

On readiness, click Activate workspace  
-> Confirm Activate workspace in the Activate workspace? dialog  
-> The system rechecks readiness against the stored fingerprint  
-> The message Workspace is Active. appears  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Readiness |
| Navigation path | Sidebar → Readiness |
| Route URL | `/readiness or /hotel/readiness` |
| Buttons | Activate workspace |
| Form fields | None. |
| Selection criteria | Activate workspace appears only when the workspace is READY. |
| Validation rules | Readiness must still pass and match the stored fingerprint. |
| Permissions and prerequisites | core.tenant.configure or core.module.configure. |
| Resulting system action | The workspace becomes active, which allows operational invitations and operational commands. |
| Status changes | Workspace READY → ACTIVE. |
| Records created or updated | workspaces and businesses.workspaceState updated; audit event workspace.activate. |
| Next screen | Readiness |
| Next responsible actor | First Customer Administrator |
| Completion condition | The workspace is ACTIVE. |

- Exception and recovery paths
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness: A record changes after the workspace was marked ready. -> Readiness is stale. Activate workspace is refused with Readiness is stale. Recheck and mark ready again. -> Prevented: Workspace activation. -> Resolved by: First Customer Administrator -> Recovery: Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state. -> Resumes at: [ST-30](#st-30)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-15; CJ-31; src/test/readiness.test.ts
- **Source files:** src/pages/ReadinessCenter.tsx; src/store/readiness.ts
- **Known issues:** [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18)

</details>

<details><summary>LIM-18 — Business lifecycle status stays Setup</summary>

- **Current implemented behavior:** Workspace activation sets workspaceState to ACTIVE but leaves the business status at SETUP.
- **Expected functional behavior:** SCR-A08 shows business state and workspace state separately. The transition of business state to Active is not defined in the reviewed sources.
- **Known defect or limitation:** The Businesses list continues to show SETUP after activation.
- **Recommended correction:** Define when a business becomes Active and apply that transition.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/readiness.ts

</details>

<a id="st-32"></a>
### ST-32 Create and invite an operational user

Stage category: 18. Operational employee onboarding · Workflow type: Primary

Select Operational users  
-> Enter Display name  
-> Replace User email with the employee's email  
-> Select Linked employee  
-> Click Create user  
-> The message Account Created. No membership yet. appears and a user card is added  
-> Select Intended role  
-> Select Invitation scope OWN or SITE  
-> Choose Scope site when scope is SITE  
-> Click Send invitation on the user card  
-> The message Invitation sent. Link /invite/&lt;token&gt; appears  
-> The card shows Membership: Present and Effective grant: No  
-> **[HANDOFF]** The operational employee receives responsibility for accepting the invitation  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Operational users |
| Navigation path | Sidebar → Operational users |
| Route URL | `/users/operational` |
| Buttons | Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila |
| Form fields | Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE). |
| Selection criteria | Linked employee and Intended role must belong to the current business. SYSTEM is offered but refused. |
| Validation rules | Email is unique. The workspace must be ACTIVE. Only a CREATED, EXPIRED, or REVOKED account can be invited. |
| Permissions and prerequisites | core.user.create or core.user.manage. |
| Resulting system action | An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective. |
| Status changes | User CREATED → INVITED; membership ACTIVE; OPERATIONAL invitation INVITED. |
| Records created or updated | users, memberships, invitations created. |
| Next screen | Operational users (/users/operational) |
| Next responsible actor | Operational employee |
| Completion condition | The user is INVITED with membership in the business. |

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation: Send invitation is clicked before the workspace is ACTIVE. -> Invite a person after the workspace is Active. -> Prevented: Sending the invitation. -> Resolved by: First Customer Administrator -> Recovery: Complete readiness and activate the workspace. -> Resumes at: [ST-32](#st-32)
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user: The email is already used or no employee exists. -> That email is already used in this tenant. or Save an employee before creating the account. -> Prevented: Account creation. -> Resolved by: First Customer Administrator -> Recovery: Use another email or register the employee first. -> Resumes at: [ST-32](#st-32)
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope: SYSTEM scope is chosen, SITE has no site, or the role belongs to another business. -> SYSTEM cannot be placed on an invitation., SITE scope must name a site in this business., or Choose a role saved for this business. -> Prevented: Sending the invitation. -> Resolved by: First Customer Administrator -> Recovery: Choose a role and scope target from this business. -> Resumes at: [ST-32](#st-32)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-16; CJ-32; src/test/readiness.test.ts
- **Source files:** src/pages/AccessPages.tsx; src/store/invitations.ts
- **Known issues:** [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35)

</details>

<details><summary>LIM-13 — Operational account defaults</summary>

- **Current implemented behavior:** If Linked employee is empty, Create user links the first employee in the business. If Intended role is empty, Send invitation uses the first company role containing attendance.clock.execute. The email field starts with a sample address.
- **Expected functional behavior:** The administrator explicitly links an employee and chooses a grantable role (SCR-A15).
- **Known defect or limitation:** An account or invitation can be attached to an unintended employee or role.
- **Recommended correction:** Require explicit selections and leave the email field empty.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx

</details>

<details><summary>LIM-20 — One operational account belongs to one business</summary>

- **Current implemented behavior:** An operational account is created in one business. Send invitation is refused once the account is Active, so an existing user cannot be added to a second business.
- **Expected functional behavior:** Cross-business membership remains Open under MBD-004.
- **Known defect or limitation:** Operational business switching has no implemented path for a newly onboarded user.
- **Recommended correction:** Decide MBD-004 and then add a membership action for additional businesses.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

<details><summary>LIM-28 — Operational invitation has no timed expiry</summary>

- **Current implemented behavior:** Operational invitations expire only through Apply expiry fixture. First-administrator invitations use a 72-hour demonstration expiry.
- **Expected functional behavior:** Invitation expiry duration remains Open under PX-DEC-001.
- **Known defect or limitation:** Operational invitations do not expire on their own.
- **Recommended correction:** Apply the agreed expiry policy to both invitation kinds.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

<details><summary>LIM-35 — Handoffs between actors use demonstration controls</summary>

- **Current implemented behavior:** Invitations are opened from the Simulated invitation inbox or a link on the administrator's screen. Returning to an administrator requires Demo tools → Sign in or the Actor switcher.
- **Expected functional behavior:** Invitation notices are delivered to the invited person, and each person signs in on their own device.
- **Known defect or limitation:** The browser simulation has no email delivery and no separate sessions.
- **Recommended correction:** Deliver invitations through the notification service and keep independent sessions.
- **Reference:** Simulation boundary; src/pages/PlatformPages.tsx, src/layout/AppShell.tsx

</details>

<a id="st-33"></a>
### ST-33 Accept the operational invitation

Stage category: 18. Operational employee onboarding · Workflow type: Primary

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

| Item | Detail |
| --- | --- |
| Actor | Operational employee |
| Starting screen | Operational users or Simulated invitation inbox |
| Navigation path | Open simulated operational invitation on the user card |
| Route URL | `/invite/:token` |
| Buttons | Open simulated operational invitation; Accept invitation; Continue to sign in |
| Form fields | Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required). |
| Selection criteria | The link must be an INVITED operational invitation. |
| Validation rules | Credentials must match. The linked employee must be ACTIVE. |
| Permissions and prerequisites | Possession of the invitation link. |
| Resulting system action | The account becomes active without operational or administrative permissions. |
| Status changes | User INVITED → ACTIVE; invitation CONSUMED; grantEffective false. |
| Records created or updated | users and invitations updated. |
| Next screen | Sign in (/sign-in) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The operational account is ACTIVE. |

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation: The invitation token is unknown, replaced, or already consumed. -> This invitation link is not valid. or This invitation cannot be accepted. -> Prevented: Acceptance. -> Resolved by: The issuing administrator -> Recovery: If the account is already active, sign in. Otherwise the administrator resends the invitation. -> Resumes at: Sign in or the new invitation link
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation: The first-administrator invitation passes its 72-hour demonstration expiry, or Apply expiry fixture is used. -> This invitation has expired. The platform administrator can resend it. Operational: This invitation has expired. The administrator can resend it. -> Prevented: Acceptance. -> Resolved by: Platform Superadmin for the first administrator; First Customer Administrator for operational users -> Recovery: Click Resend invitation on tenant detail or Resend on Operational users, then open the new link. -> Resumes at: [ST-04](#st-04) or [ST-33](#st-33)
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation: The administrator clicks Revoke invitation or Cancel invitation. -> This invitation was revoked. or This invitation was cancelled. -> Prevented: Acceptance of the old link. -> Resolved by: The issuing administrator -> Recovery: Resend the invitation, or after cancellation click Send invitation again. -> Resumes at: [ST-04](#st-04) or [ST-33](#st-33)
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials: Demo credential and Confirm demo credential differ. -> The demo credentials do not match. or The passwords do not match. The form is replaced by the error. -> Prevented: Acceptance. -> Resolved by: The invited person -> Recovery: Reload the invitation link and enter matching credentials. -> Resumes at: [ST-04](#st-04) or [ST-33](#st-33)
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation: The linked employee is not ACTIVE. -> An inactive employee cannot accept a new invitation. -> Prevented: Acceptance. -> Resolved by: First Customer Administrator -> Recovery: Activate the employee on People and reopen the invitation. -> Resumes at: [ST-33](#st-33)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-16; CJ-33; src/test/batch19-invitations.test.ts
- **Source files:** src/pages/OnboardingPages.tsx; src/store/invitations.ts
- **Known issues:** [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11)

</details>

<details><summary>BUG-009 — Operational invitation acceptance</summary>

- **Current implemented behavior:** The operational user record stores a credential field in plaintext. Sign-in compares that field directly.
- **Expected functional behavior:** The credential is stored as a hash, as the first-administrator credential is.
- **Known defect or limitation:** Anyone who can read browser storage can read the operational demo credential.
- **Recommended correction:** Store a hash and compare the hash at sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009) (High, P1)

</details>

<details><summary>LIM-10 — Invitation acceptance errors replace the form</summary>

- **Current implemented behavior:** If the two demo credentials differ, the acceptance form is replaced by an error alert. The user must reload the invitation link.
- **Expected functional behavior:** A validation error keeps the entered values so the user can correct them (Tranche A shared screen rules).
- **Known defect or limitation:** A simple mismatch interrupts acceptance.
- **Recommended correction:** Show the mismatch beside the field and keep the form open.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/OnboardingPages.tsx

</details>

<details><summary>LIM-11 — Resending an open operational invitation leaves the previous link usable</summary>

- **Current implemented behavior:** Resend on an Invited operational account creates a new invitation without closing the earlier INVITED invitation. Acceptance checks the invitation token and the account state, so the earlier link can still be accepted.
- **Expected functional behavior:** The success message states that the previous link no longer applies after the new token is stored.
- **Known defect or limitation:** Two valid links can exist for the same account.
- **Recommended correction:** Close the earlier invitation when a new one is issued.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts resendOperationalInvite

</details>

<a id="st-34"></a>
### ST-34 Assign the operational role

Stage category: 18. Operational employee onboarding · Workflow type: Primary

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Operational users |
| Navigation path | Demo tools → Sign in as the administrator → sidebar → Operational users |
| Route URL | `/users/operational` |
| Buttons | Assign role; Confirm |
| Form fields | None. The intended role from the invitation is assigned. |
| Selection criteria | The user must be ACTIVE and a member of the current business. |
| Validation rules | A stale user version is refused. |
| Permissions and prerequisites | core.role.manage or core.user.manage. |
| Resulting system action | The intended role becomes effective and the role's scope is copied to the user. |
| Status changes | grantEffective false → true. |
| Records created or updated | users updated; audit event role.assign. |
| Next screen | Operational users (/users/operational) |
| Next responsible actor | Operational employee |
| Completion condition | Effective grant is Yes. |

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment: An accepted operational user signs in before Assign role. -> Role assignment is still pending on Home. /reservations returns 403 Forbidden. -> Prevented: Operational access. -> Resolved by: First Customer Administrator -> Recovery: The administrator clicks Assign role → Confirm. The employee signs in again. -> Resumes at: [ST-35](#st-35)
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance: Assign role is clicked for a user who is not ACTIVE. -> Assign role requires an Active account. -> Prevented: Role assignment. -> Resolved by: Operational employee -> Recovery: The employee accepts the invitation first. -> Resumes at: [ST-34](#st-34)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-16; CJ-35; ROLE-X08
- **Source files:** src/pages/AccessPages.tsx; src/store/grants.ts
- **Known issues:** [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14)

</details>

<details><summary>LIM-06 — First administrator cannot suspend or restore operational users</summary>

- **Current implemented behavior:** Suspend and Restore on Operational users require core.user.manage. The first administrator holds only core.user.create, so both actions are refused.
- **Expected functional behavior:** SCR-A15 lists Suspend and Restore as user-administration actions for the tenant administrator.
- **Known defect or limitation:** A newly onboarded tenant cannot suspend an operational account from its own administration.
- **Recommended correction:** Grant the first administrator the user-management permission required for suspend and restore, or align the check with the bootstrap grant.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts

</details>

<details><summary>LIM-14 — Role removal is unavailable</summary>

- **Current implemented behavior:** Operational users offers Assign role only. There is no unassign control.
- **Expected functional behavior:** The reviewed specification does not define a role-removal action. This requirement is missing.
- **Known defect or limitation:** An assigned role cannot be withdrawn from the interface.
- **Recommended correction:** Define whether and how an assigned role is removed before implementing it.
- **Reference:** Audit Pass 2 configuration scenario J; src/pages/AccessPages.tsx

</details>

<a id="st-35"></a>
### ST-35 Operational employee signs in

Stage category: 19. First authorized dashboard · Workflow type: Primary

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> A reservation clerk lands on Reservation workspace  
-> **[BLOCKED]** Other operational roles are also sent to /reservations and see 403 Forbidden ([LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02))  
-> Click Back to My Dashboard or Home to open My Day  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** An attendance employee lands on My Day after business context is resolved (SCR-A06, SCR-A16)  

| Item | Detail |
| --- | --- |
| Actor | Operational employee |
| Starting screen | Sign in |
| Navigation path | Demo tools → Sign in |
| Route URL | `/sign-in` |
| Buttons | Sign in; Home; Reservation workspace; Back to My Dashboard |
| Form fields | Email (required); Demo credential (required). |
| Selection criteria | The account must be ACTIVE. |
| Validation rules | Any failure returns Sign-in failed. Check the email and credential and try again. |
| Permissions and prerequisites | Accepted operational invitation and effective role grant. |
| Resulting system action | The session is opened with the permissions of the assigned roles. |
| Status changes | Session kind operational. |
| Records created or updated | Browser session written. |
| Next screen | Reservation workspace (/reservations) or My Day (/) |
| Next responsible actor | Operational employee |
| Completion condition | The employee sees an authorized workspace or dashboard. |

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login: Wrong email or credential, or the account is not ACTIVE. -> Sign-in failed. Check the email and credential and try again. -> Prevented: Session creation. -> Resolved by: The user, or the administrator if the account is not active -> Recovery: Re-enter the credentials. Accept a pending invitation first. There is no password recovery. -> Resumes at: Sign in
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment: An accepted operational user signs in before Assign role. -> Role assignment is still pending on Home. /reservations returns 403 Forbidden. -> Prevented: Operational access. -> Resolved by: First Customer Administrator -> Recovery: The administrator clicks Assign role → Confirm. The employee signs in again. -> Resumes at: [ST-35](#st-35)
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account: An operational account is SUSPENDED. -> Sign-in fails. A clock command is refused with This account is not Active. -> Prevented: Sign-in and operational commands. -> Resolved by: An administrator with core.user.manage -> Recovery: Click Restore on Operational users or Reactivate on the Harborline user record. -> Resumes at: Sign in
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership: The user has no active membership in the business. -> No active business membership. Request access from the company administrator. or This account has no active membership in the current business. -> Prevented: Business selection and operational commands. -> Resolved by: First Customer Administrator -> Recovery: Issue an invitation for that business. -> Resumes at: [ST-32](#st-32)
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** CJ-36; WF-22; ROLE-X06
- **Source files:** src/pages/OnboardingPages.tsx; src/store/invitations.ts; src/layout/AppShell.tsx; src/pages/DashboardPage.tsx
- **Known issues:** [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

<details><summary>LIM-02 — Operational sign-in always opens the reservation workspace</summary>

- **Current implemented behavior:** After an effective grant, sign-in navigates every operational user to /reservations. A user without reservations.manage sees 403 Forbidden.
- **Expected functional behavior:** An attendance employee lands on My Day after business context is resolved (SCR-A05, SCR-A06, SCR-A16).
- **Known defect or limitation:** Non-reservation operational users begin their session on a forbidden page.
- **Recommended correction:** Choose the landing page from the user's effective permissions, defaulting to the user's home dashboard.
- **Reference:** Audit Pass 2 operational finding F-01 (no separate bug identifier); src/pages/OnboardingPages.tsx

</details>

<details><summary>LIM-03 — Operational navigation is limited to Home and Reservation workspace</summary>

- **Current implemented behavior:** An operational session shows only Home, plus Reservation workspace when reservations.manage is held. Clock in/out is reachable through the Clock status card on Home.
- **Expected functional behavior:** Workspace activation makes operational navigation available, and the attendance employee uses My Day and Clock in (SCR-A12, SCR-A16).
- **Known defect or limitation:** Custom-role users cannot discover the screens their permissions allow.
- **Recommended correction:** Build the operational menu from the effective permissions and active modules.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/layout/AppShell.tsx

</details>

<details><summary>LIM-12 — Operational sign-in does not check tenant status</summary>

- **Current implemented behavior:** Operational sign-in checks only account state and credential. A user of a suspended tenant can open a session. Clock commands are still refused with TENANT_INACTIVE.
- **Expected functional behavior:** Every operation checks tenant state (Tranche A section 5). Suspension stops new operational commands (SCR-A02).
- **Known defect or limitation:** Session entry and command enforcement disagree for a suspended tenant.
- **Recommended correction:** Refuse operational sign-in while the tenant is suspended or retired.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/invitations.ts, src/store/eligibility.ts

</details>

<details><summary>LIM-44 — Operational dashboard cards lead to unavailable modules</summary>

- **Current implemented behavior:** An operational session uses the employee dashboard, which shows Open tasks, Next meeting, and Requests. Those modules are not part of a newly onboarded tenant and their routes are refused without the matching permissions.
- **Expected functional behavior:** The first authorized dashboard shows the work allowed by the user's role (stakeholder guide primary user journey; SCR-A16).
- **Known defect or limitation:** New operational users see cards that open forbidden pages.
- **Recommended correction:** Show only dashboard cards supported by active modules and the user's permissions.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/DashboardPage.tsx

</details>

<details><summary>BUG-008 — Operational dashboard and reservation workspace</summary>

- **Current implemented behavior:** The dashboard and reservation page used Harbor reservation wording, including Harbor Court reservations.
- **Expected functional behavior:** The workspace describes Cedarline Court.
- **Known defect or limitation:** A newly onboarded hotel sees another property's reservation context.
- **Recommended correction:** Render the signed-in business and property names.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008) (Medium, P2)

</details>

<details><summary>BUG-013 — Sign in</summary>

- **Current implemented behavior:** The page says to use the first administrator email.
- **Expected functional behavior:** The instructions cover first administrators and operational users.
- **Known defect or limitation:** Operational users are given instructions for a different account type.
- **Recommended correction:** State that the invited email and the credential set at acceptance are used.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013) (Low, P3)

</details>

<a id="st-36"></a>
### ST-36 Open the reservation workspace

Stage category: 20. First successful operational action · Workflow type: Primary

Open Reservation workspace  
-> The page shows the employee, business, property, and business date  
-> The first authorized access is recorded  
-> The administrator can see First authorized access in Readiness → Management summary  
-> **[OUTSIDE SIMULATION]** Creating a reservation is outside this simulation and outside Tranche B  

| Item | Detail |
| --- | --- |
| Actor | Operational employee |
| Starting screen | Reservation workspace |
| Navigation path | Sidebar → Reservation workspace, or Home → Open reservation workspace |
| Route URL | `/reservations` |
| Buttons | Reservation workspace; Open reservation workspace |
| Form fields | None. |
| Selection criteria | Only an operational session with reservations.manage. |
| Validation rules | The grant must be effective. |
| Permissions and prerequisites | reservations.manage. |
| Resulting system action | The authorized reservation home is displayed and the first access is audited. |
| Status changes | User workspaceAccessedAt is set once. |
| Records created or updated | users updated; audit event workspace.access. |
| Next screen | Reservation workspace (/reservations) |
| Next responsible actor | Operational employee |
| Completion condition | The reservation workspace is displayed for the authorized employee. |

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment: An accepted operational user signs in before Assign role. -> Role assignment is still pending on Home. /reservations returns 403 Forbidden. -> Prevented: Operational access. -> Resolved by: First Customer Administrator -> Recovery: The administrator clicks Assign role → Confirm. The employee signs in again. -> Resumes at: [ST-35](#st-35)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-22; CJ-36; WF-23 (not applicable)
- **Source files:** src/pages/ReservationWorkspacePage.tsx; src/store/invitations.ts
- **Known issues:** [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008)

</details>

<details><summary>BUG-008 — Operational dashboard and reservation workspace</summary>

- **Current implemented behavior:** The dashboard and reservation page used Harbor reservation wording, including Harbor Court reservations.
- **Expected functional behavior:** The workspace describes Cedarline Court.
- **Known defect or limitation:** A newly onboarded hotel sees another property's reservation context.
- **Recommended correction:** Render the signed-in business and property names.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008) (Medium, P2)

</details>

<a id="st-37"></a>
### ST-37 Clock in

Stage category: 20. First successful operational action · Workflow type: Primary

Open Home  
-> Click the Clock status card  
-> Clock in / out shows the current state and shift  
-> Confirm Work site  
-> Enter Latitude and Longitude when the policy requires location  
-> Click CLOCK IN  
-> The message CLOCK IN recorded appears  
-> Status becomes CLOCKED IN and BREAK START and CLOCK OUT are offered  
-> The event appears in Today’s events  

| Item | Detail |
| --- | --- |
| Actor | Operational employee |
| Starting screen | My Day |
| Navigation path | Home → Clock status card |
| Route URL | `/ → /clock` |
| Buttons | CLOCK IN; BREAK START; BREAK END; CLOCK OUT; View attendance history |
| Form fields | Work site (required); Latitude and Longitude (conditional on Require location). |
| Selection criteria | Work site must be one of the employee's permitted sites. |
| Validation rules | Account, tenant, membership, workspace, permission, entitlement, MOD-031, and SUB-0046 must all be valid. Latitude is -90 to 90 and longitude -180 to 180. Only the next valid clock action is allowed. |
| Permissions and prerequisites | attendance.clock.execute and a linked employee. |
| Resulting system action | An attendance event is recorded and the day's attendance record is recalculated. |
| Status changes | Attendance state OUT → IN. |
| Records created or updated | attendanceEvents created; attendanceRecords created or updated; audit event attendance.clock_in. |
| Next screen | Clock in / out (/clock) |
| Next responsible actor | Operational employee |
| Completion condition | A CLOCK_IN event is recorded for the employee. |

- Exception and recovery paths
  - [EX-53](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-53) Inactive module or submodule: MOD-031 or SUB-0046 is inactive when the employee tries to clock in. -> MOD-031 is inactive. or SUB-0046 is inactive. The clock buttons are hidden and View attendance history is offered. -> Prevented: New clock events. History remains readable. -> Resolved by: First Customer Administrator -> Recovery: Reactivate MOD-031 and SUB-0046 in Solution builder. -> Resumes at: [ST-37](#st-37)
  - [EX-54](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-54) Invalid clock action: Location is missing or out of range, the site is not permitted, or the action is out of sequence. -> Location is required for this site., Select a permitted work site., or an invalid-action message. -> Prevented: Recording the event. -> Resolved by: Operational employee -> Recovery: Correct the input or use the offered next action. -> Resumes at: [ST-37](#st-37)
  - [EX-55](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-55) Inactive workspace: An operational command is attempted before the workspace is ACTIVE. -> The workspace is not Active. Operational commands stay closed. -> Prevented: The operational command. -> Resolved by: First Customer Administrator -> Recovery: Activate the workspace. -> Resumes at: [ST-37](#st-37)
  - [EX-61](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-61) Offline clock action: A clock action is taken while offline mode is on. -> CLOCK IN queued. Pending Sync. -> Prevented: Immediate recording. -> Resolved by: Operational employee -> Recovery: Sync when online. If the module was deactivated meanwhile, the queued action fails. -> Resumes at: [ST-37](#st-37)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Clock behavior verified on Harborline (WF-26, src/test/activation.test.ts). Clock-in by a newly onboarded operational account is inferred from source.
- **Source files:** src/pages/WorkforcePages.tsx; src/store/api.ts; src/store/eligibility.ts; src/pages/DashboardPage.tsx
- **Known issues:** [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03)

</details>

<details><summary>LIM-02 — Operational sign-in always opens the reservation workspace</summary>

- **Current implemented behavior:** After an effective grant, sign-in navigates every operational user to /reservations. A user without reservations.manage sees 403 Forbidden.
- **Expected functional behavior:** An attendance employee lands on My Day after business context is resolved (SCR-A05, SCR-A06, SCR-A16).
- **Known defect or limitation:** Non-reservation operational users begin their session on a forbidden page.
- **Recommended correction:** Choose the landing page from the user's effective permissions, defaulting to the user's home dashboard.
- **Reference:** Audit Pass 2 operational finding F-01 (no separate bug identifier); src/pages/OnboardingPages.tsx

</details>

<details><summary>LIM-03 — Operational navigation is limited to Home and Reservation workspace</summary>

- **Current implemented behavior:** An operational session shows only Home, plus Reservation workspace when reservations.manage is held. Clock in/out is reachable through the Clock status card on Home.
- **Expected functional behavior:** Workspace activation makes operational navigation available, and the attendance employee uses My Day and Clock in (SCR-A12, SCR-A16).
- **Known defect or limitation:** Custom-role users cannot discover the screens their permissions allow.
- **Recommended correction:** Build the operational menu from the effective permissions and active modules.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/layout/AppShell.tsx

</details>

<a id="st-38"></a>
### ST-38 Subsequent login and business switching

Stage category: 21. Subsequent login and business switching · Workflow type: Primary

Open Sign in and enter the saved Email and Demo credential  
-> Click Sign in  
-> The administrator lands on /onboarding/ready and an operational user follows the operational landing rule  
-> Open the Switch business selector in the header  
-> Choose a business  
-> The message Now working in &lt;business&gt; appears  
-> A NOT_STARTED workspace opens Workspace setup; otherwise business detail opens  
-> Continue work from the sidebar  

| Item | Detail |
| --- | --- |
| Actor | Returning authenticated user |
| Starting screen | Sign in |
| Navigation path | Demo tools → Sign in |
| Route URL | `/sign-in` |
| Buttons | Sign in; Switch business; Discard and switch; Keep editing |
| Form fields | Email and Demo credential (required); Switch business selector. |
| Selection criteria | Administrators see every business in the tenant. Other users see only businesses with an active membership. |
| Validation rules | A business outside the account's access is refused. |
| Permissions and prerequisites | An active account. |
| Resulting system action | The session resumes and the selected business becomes the working context. |
| Status changes | Business context changes. |
| Records created or updated | Browser session and business context updated. |
| Next screen | Business detail (/businesses/:id) or Workspace setup (/businesses/:id/setup) |
| Next responsible actor | Returning authenticated user |
| Completion condition | The user is working in the chosen business. |

- Alternative paths
  - Reloading the browser restores the stored session.
  - On a narrow screen, the business button opens a Select business drawer with Search businesses and Select.
- Exception and recovery paths
  - [EX-56](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-56) Business switching with unsaved edits: The user switches business while a form has unsaved changes. -> Discard unsaved edits? with Discard and switch and Keep editing. -> Prevented: Switching until a choice is made. -> Resolved by: The same user -> Recovery: Keep editing to save first, or Discard and switch. -> Resumes at: [ST-38](#st-38)
  - [EX-57](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-57) Sign-out and subsequent login: The user wants to end the session. -> No Sign out control is available. -> Prevented: A dedicated sign-out. -> Resolved by: The same user -> Recovery: Currently, choosing another Actor clears the session, and Demo tools → Sign in replaces it. Intended: a Sign out control clears the session and returns to Sign in. -> Resumes at: Sign in
  - [EX-58](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-58) Returning user: An existing user signs in again. -> The first administrator sees /onboarding/ready. An operational user follows the operational landing rule. -> Prevented: Nothing is prevented. -> Resolved by: The same user -> Recovery: Use the sidebar or Home to continue. -> Resumes at: [ST-38](#st-38)

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-56; configuration scenario A; src/test/isolation.test.ts
- **Source files:** src/components/BusinessSwitcher.tsx; src/store/context.ts; src/context/AppContext.tsx
- **Known issues:** [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006), [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010), [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012), [LIM-04](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-04), [LIM-36](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-36)

</details>

<details><summary>BUG-006 — Application shell and first-administrator session</summary>

- **Current implemented behavior:** No Sign out or Log out control is present. Harborline personas can switch actors. The first-administrator session stays signed in.
- **Expected functional behavior:** The signed-in user can end the session and return to sign-in.
- **Known defect or limitation:** A signed-in administrator cannot complete session management from the interface.
- **Recommended correction:** Add a sign-out action that clears the stored session and returns to sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006) (Medium, P2)

</details>

<details><summary>BUG-010 — Application shell</summary>

- **Current implemented behavior:** The page showed the Company Admin demonstration persona.
- **Expected functional behavior:** The invalid session is refused and the demonstration persona is not restored as the signed-in user.
- **Known defect or limitation:** An invalid authenticated session falls back to a demonstration persona.
- **Recommended correction:** Clear the invalid session and require sign-in.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010) (High, P1)

</details>

<details><summary>BUG-012 — Sign in</summary>

- **Current implemented behavior:** Sign-in always navigated to /onboarding/ready.
- **Expected functional behavior:** The administrator returns to the company workspace.
- **Known defect or limitation:** A returning administrator is sent back to the onboarding completion page.
- **Recommended correction:** Send a returning administrator to the company dashboard or company setup.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012) (Medium, P2)

</details>

<details><summary>LIM-04 — Business switching opens an administrator-only page</summary>

- **Current implemented behavior:** Switch business always navigates to /businesses/:id or /businesses/:id/setup. Those routes require core.tenant.configure, so an operational user sees 403 Forbidden after the context changes.
- **Expected functional behavior:** After selecting a business, an operational user continues to My Day (SCR-A06).
- **Known defect or limitation:** The switch succeeds but the destination is refused for non-administrators.
- **Recommended correction:** Route non-administrators to their home dashboard after a business switch.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/components/BusinessSwitcher.tsx

</details>

<details><summary>LIM-36 — Business context is lost when another user signs in</summary>

- **Current implemented behavior:** Only one business selection is stored. After another user selects a business, a returning administrator with several businesses has No business selected.
- **Expected functional behavior:** Business context is shown after sign-in when membership exists (SCR-A06).
- **Known defect or limitation:** The returning administrator must select a business again.
- **Recommended correction:** Store business selection per user.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/context.ts

</details>

<a id="st-39"></a>
### ST-39 Grant an additional entitlement

Stage category: 3. Commercial entitlement configuration · Workflow type: Alternative

Open the tenant and select the Entitlements tab  
-> Choose a Published module  
-> Enter Reason  
-> Click Grant module  
-> The message Module entitled. It is not active. appears  
-> **[HANDOFF]** The customer administrator adds and activates the module in Solution builder  

| Item | Detail |
| --- | --- |
| Actor | Platform Superadmin |
| Starting screen | Tenant detail |
| Navigation path | Tenant / company provisioning → tenant row → Entitlements |
| Route URL | `/m/tenants/:id` |
| Buttons | Grant module; Withdraw selected module |
| Form fields | Published module (required); Reason (required). |
| Selection criteria | Only published modules not already entitled are listed. |
| Validation rules | Reason is required. An already entitled module is refused. |
| Permissions and prerequisites | platform.tenant.manage. |
| Resulting system action | The module is added to the tenant entitlement without activation. |
| Status changes | Entitlement remains RECORDED. |
| Records created or updated | entitlements updated and a grant receipt created. |
| Next screen | Tenant detail |
| Next responsible actor | First Customer Administrator |
| Completion condition | The module is listed in the tenant entitlement. |

- Exception and recovery paths
  - [EX-59](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-59) Entitlement withdrawal unavailable: Withdraw selected module is clicked. -> Withdrawal is blocked until Batch 14 handles active dependents. The entitlement history is unchanged. -> Prevented: Withdrawal. -> Resolved by: Platform Superadmin -> Recovery: No current recovery. Intended behavior is described in SCR-A03. -> Resumes at: Tenant detail

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Configuration scenario F; WF-70
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts
- **Known issues:** [BUG-016](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-016), [LIM-08](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-08)

</details>

<details><summary>BUG-016 — Tenant entitlements</summary>

- **Current implemented behavior:** The page said Module entitled. It is not active. ENT-2002 still omitted MOD-029. The earlier MOD-031 grant receipt gained MOD-029.
- **Expected functional behavior:** The recorded entitlement keeps the earlier modules and adds MOD-029. The module stays inactive.
- **Known defect or limitation:** A later entitlement change can report success without updating the recorded entitlement.
- **Recommended correction:** Update the RECORDED entitlement and keep grant receipts unchanged.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-016](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-016) (High, P1)

</details>

<details><summary>LIM-08 — Entitlement withdrawal is unavailable</summary>

- **Current implemented behavior:** Withdraw selected module always returns Withdrawal is blocked until Batch 14 handles active dependents. The entitlement history is unchanged.
- **Expected functional behavior:** Withdraw stops new selection and new activation and keeps history (SCR-A03). Whether an active module is also deactivated remains Open.
- **Known defect or limitation:** A recorded entitlement cannot be reduced.
- **Recommended correction:** Implement withdrawal once the dependent-module decision is made.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/onboarding.ts

</details>

<a id="st-40"></a>
### ST-40 Publish a workspace template

Stage category: 8. Workspace template selection · Workflow type: Alternative

Select Workspace templates  
-> Enter Template name and Description and choose Template industry  
-> Check Published systems, Published modules and services, and Eligible submodules  
-> Click Validate  
-> Click Save draft  
-> Click Publish on the template row  
-> The template becomes available in Workspace setup  

| Item | Detail |
| --- | --- |
| Actor | Platform Superadmin |
| Starting screen | Workspace templates |
| Navigation path | Sidebar → Workspace templates |
| Route URL | `/platform/templates` |
| Buttons | Validate; Save draft; Preview; Edit; Publish; Edit as new draft; Retire |
| Form fields | Template name (required); Description; Template industry; system, module, and submodule checkboxes. |
| Selection criteria | Only published modules are selectable. Submodules need their parent selected. |
| Validation rules | The selection must satisfy dependencies and every module must be published before publishing. |
| Permissions and prerequisites | platform.catalog.manage. |
| Resulting system action | A versioned template is published for customers. |
| Status changes | Template DRAFT → PUBLISHED. |
| Records created or updated | workspaceTemplates created or updated. |
| Next screen | Workspace templates (/platform/templates) |
| Next responsible actor | First Customer Administrator |
| Completion condition | The template is PUBLISHED. |

- Alternative paths
  - Edit as new draft creates a new draft version of a published template. Retire removes a template from selection.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/workspace.test.ts
- **Source files:** src/pages/SolutionPages.tsx; src/store/workspace.ts

</details>

## Worked examples

Each example names its data source. Credentials are never shown.

<a id="wx-01"></a>
### WX-01 A platform administrator registers a new customer

Journey: [AC-01](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-01)  
Data: Audit Pass 2 clean journey records (Cedarline Hospitality).

Amina Rahman starts clean onboarding and opens Module catalog  
-> She publishes MOD-001 to MOD-006 and MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, MOD-057  
-> She clicks Register customer and enters Customer name Cedarline Hospitality, Primary contact Farhana Rahman, and First administrator email farhana.rahman@cedarline.example  
-> She selects those modules on Entitlements and confirms Register customer  
-> TNT-2002 is created in PROVISIONING and Farhana's invitation is issued  
-> After Farhana accepts, Amina clicks Activate tenant and TNT-2002 becomes ACTIVE  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-00 to CJ-04
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts
- **Known issues:** None

</details>

<a id="wx-02"></a>
### WX-02 The customer administrator establishes a hotel

Journey: [BZ-02](BUSINESS_CONFIGURATION_FLOWS.md#bz-02)  
Data: Audit Pass 2 clean journey records (Cedarline Hospitality).

Farhana Rahman signs in and clicks Open company setup  
-> She saves Cedarline Hospitality with Enable organization structure on  
-> She creates business Cedarline Hotels, type Hotel, which becomes BUS-1001  
-> She creates site CDL1 Cedarline Court Dhaka  
-> She applies the Hotel template and adds MOD-048 and MOD-057 to the draft  
-> She activates MOD-048, MOD-049, MOD-050, MOD-057, and MOD-001  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-05 to CJ-11
- **Source files:** src/pages/HotelPages.tsx; src/store/hotel.ts; src/store/readiness.ts
- **Known issues:** [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018)

</details>

<a id="wx-03"></a>
### WX-03 The hotel administrator configures rooms, capacity, rates, and policies

Journey: [AC-05](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-05)  
Data: Audit Pass 2 clean journey records (Cedarline Hospitality).

Farhana applies the setup allowlist and creates and activates property PRP-BUS-1001, whose business date is 2026-12-27  
-> She activates MOD-002 and assigns herself Hotel configuration administrator with property.configure and rooms.configure  
-> She creates Cedarline Building and Floor 2  
-> She creates room type KING with capacity 2 adults and maximum occupancy 3  
-> She creates room 201 on Floor 2 and assigns amenity AM-AC  
-> She activates MOD-003 and grants rates.configure and reservations.policy.configure  
-> She creates rate plan BAR, prices it at 8500 from 2026-12-27, and activates it  
-> She saves a KING sell limit of 1 on 2026-12-27  
-> She saves the reservation, group, and property policies  
-> She activates MOD-004, MOD-005, and MOD-006 and saves housekeeping codes, a departure schedule, a checklist, and charge type ROOM  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-12 to CJ-27
- **Source files:** src/pages/HotelPages.tsx; src/pages/CommercialPages.tsx; src/pages/HousekeepingPages.tsx
- **Known issues:** None

</details>

<a id="wx-04"></a>
### WX-04 A reservation clerk accepts an invitation and opens the workspace

Journey: [AC-08](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-08)  
Data: Audit Pass 2 clean journey records (Cedarline Hospitality).

Farhana saves person EMP-CL-01 Rafi Chowdhury and creates the Reservation clerk role with reservations.manage  
-> She marks the workspace ready and activates WS-BUS-1001  
-> She creates user rafi.chowdhury@cedarline.example linked to EMP-CL-01 and sends the invitation  
-> Rafi accepts the invitation and sets a demo credential  
-> Rafi signs in before assignment and sees Role assignment is still pending  
-> Farhana clicks Assign role and confirms  
-> Rafi signs in again and lands on Reservation workspace  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-28 to CJ-36
- **Source files:** src/pages/ReservationWorkspacePage.tsx; src/store/invitations.ts
- **Known issues:** [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008)

</details>

<a id="wx-05"></a>
### WX-05 An attendance employee signs in and clocks in

Journey: [BZ-01](BUSINESS_CONFIGURATION_FLOWS.md#bz-01)  
Data: Illustrative data from the V3.5 Northline walkthrough (WT-A01). This sequence has not been completed in the application.

Amina Rahman registers Northline Holdings with MOD-031 and the six shared services  
-> Farhan Chowdhury accepts the invitation and, after tenant activation, creates business Northline Attendance and site DHK-01 Gulshan Office  
-> Farhan starts blank, selects Attendance, and activates MOD-048, MOD-049, MOD-050, MOD-057, MOD-031, and SUB-0046  
-> Farhan grants himself attendance administrator permissions and saves a policy with Require location off  
-> Farhan saves minimum employee EMP-104 Mina Akter  
-> **[BLOCKED]** The employee is stored as PENDING ([LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** Mina is Active, Farhan creates Attendance clerk, and the workspace is activated  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** Farhan invites mina.akter@northline.example, Mina accepts, and Farhan assigns Attendance clerk  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** Mina signs in, opens Clock in / out, and clicks CLOCK IN  

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** WT-A01 specification; configuration scenario A
- **Source files:** src/data/templateSeed.ts; src/pages/AccessPages.tsx; src/store/readiness.ts
- **Known issues:** [LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02)

</details>

<a id="wx-06"></a>
### WX-06 A business owner adds another business with different modules

Journey: [BZ-07](BUSINESS_CONFIGURATION_FLOWS.md#bz-07)  
Data: Illustrative data based on the Harbor demonstration records.

Nadia Islam already operates Harbor Hotels BUS-2001  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** Amina Rahman grants MOD-031 to TNT-2001 on the Entitlements tab  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** Nadia switches to the River business, which has site RVR  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** She opens Configure workspace and applies the Attendance only template  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** She activates the shared services, MOD-031, and SUB-0046  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** She creates and assigns an Attendance administrator role in River and saves an attendance policy  
-> **[BLOCKED]** A minimum employee saved on Attendance setup is PENDING ([LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** River is activated and its attendance clerk clocks in while Harbor remains hotel-only  

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** src/test/isolation.test.ts; src/test/workspace.test.ts; illustrative continuation
- **Source files:** src/store/organization.ts; src/store/context.ts
- **Known issues:** [LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01), [LIM-45](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-45), [BUG-016](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-016)

</details>

<a id="wx-07"></a>
### WX-07 The Harbor hotel walkthrough

Journey: [BZ-03](BUSINESS_CONFIGURATION_FLOWS.md#bz-03)  
Data: Illustrative data from the V3.5 Harbor continuous walkthrough. The application tests cover this flow with a smaller Harbor fixture.

Nadia Islam configures Harbor Court PRP-HBR on site HBR  
-> She creates Building A, Floor 2, and Floor 3, and accommodation types ACC-KING and ACC-TWIN  
-> She creates KING (2 adults, 1 child, occupancy 3) and TWIN (2 adults, 0 children, occupancy 2)  
-> She creates rooms 204 to 210 and 212 as KING and 301 as TWIN  
-> She activates BAR-1 Best available with KING 18500 BDT and TWIN 12000 BDT and attaches PKG-1 Breakfast  
-> She saves a sell limit on the business date 2026-12-27 so readiness can review availability  
-> She saves people EMP-221 Laila Noor, EMP-220 Rafiul Hasan, and EMP-222 Farzana Rahman  
-> Laila Noor accepts the Reservation clerk invitation, receives the role, and opens Reservation workspace  

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** The Harbor flow was exercised by WF-17 to WF-22 and src/test/readiness.test.ts with a smaller fixture; the full walkthrough sample set was not executed.
- **Source files:** src/data/harborSeed.ts; src/store/readiness.ts
- **Known issues:** None

</details>

<a id="wx-08"></a>
### WX-08 A Harborline employee clocks in

Journey: [AC-14](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-14)  
Data: Harborline demonstration records.

The reviewer chooses Employee · OWN in the Actor selector  
-> Rafiul Islam opens Clock in/out at Meridian Grand Dhaka  
-> He clicks the next available clock action and the event is recorded  

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-26
- **Source files:** src/pages/WorkforcePages.tsx
- **Known issues:** None

</details>

## Sources

- Application source under `src/`.
- Original stakeholder actor guide.
- V3.5 workflow specification: Tranche A, Tranche B, and the Northline and Harbor walkthroughs.
- Audit Pass 1: `workzenx-independent-functional-audit/`.
- Audit Pass 2: `workzenx-independent-functional-audit-pass-2/`.
- Automated tests under `src/test/`.
