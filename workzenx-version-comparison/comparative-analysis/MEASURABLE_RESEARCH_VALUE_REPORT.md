# Measurable research value report

[Master index](../MASTER_INDEX.html) · [V1 guide](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html) · [V2 guide](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Interactive comparison](WORKZENX_V1_VS_V2_COMPARISON.html)

All counts use the same rule for both versions. A higher count shows that more capability exists. It does not by itself show that the product is better.

## Measured results

| ID | Measure | V1 | V2 | Counting rule | Notes |
| --- | --- | --- | --- | --- | --- |
| M-01 | Distinct onboarding journeys | 1 | 3 | Starting scenarios that lead through setup. | Only the clean journey starts without customer records. |
| M-02 | Supported customer entry paths | 1 | 3 | Ways a person enters the application. | Sign-in is simulated in the browser. |
| M-03 | Business configuration journeys | 1 | 6 | Distinct ways to configure a business. | Attendance only is blocked at readiness (LIM-01). HR on a new tenant is excluded because it has no setup path (LIM-25). |
| M-04 | Configurable management-system selections | 0 | 3 | Management systems that can be selected for a business. | Human resources can be selected but has no setup path on a new tenant. |
| M-05 | Module activation paths | 1 | 3 | Distinct controls that change a module’s active state. | V1 toggles 8 modules without enforcement. V2 enforces state for 4 mapped commands. |
| M-06 | Dependency checks | 0 | 18 | Required dependency edges on modules and submodules. | V2 also has 1 optional edge and prerequisite checks for site, property, room type, and room. |
| M-07 | Readiness checks | 0 | 27 | Checks evaluated before a workspace can go live. | Only checks relevant to the selected modules apply. |
| M-08 | Actor handoffs | 20 | 31 | Documented transfers of work between actors. | V2 keeps the 20 Harborline handoffs and adds 11 onboarding handoffs. V1-HO-012 and V1-HO-016 are broken in V2. |
| M-09 | Validation rules | 91 | 329 | Distinct validation and conflict refusal messages in src/store. | Both versions also share 95 required fields in the metadata forms. |
| M-10 | Recovery paths | 6 | 13 | Documented recovery journeys that can be completed. | RC-09 and RC-10 are excluded because they are blocked. The V1 wizard workaround is no longer needed. |
| M-11 | Distinct configurable records | 28 | 55 | Setup record types a user can create or edit from a screen. | Catalog module creation is no longer linked in V2. System-generated records are excluded. |
| M-12 | Supported standalone configurations | 0 | 2 | Business configurations that run with one management system. | Attendance only is blocked at readiness (LIM-01). |
| M-13 | Verified business outcomes | 14 | 27 | Outcomes from a fixed list of 28 with passing runtime evidence. | V1 evidence comes from the V1 documentation runtime checks; V2 evidence comes from the audits and paired probes. Attendance correction is left out because both versions share the same recalculation defect (BUG-007). |

## Counted items

### M-01 Distinct onboarding journeys

V1: Harborline demonstration walkthrough.

V2: Harborline demonstration walkthrough; Clean customer onboarding; Harbor hotel configuration.

### M-02 Supported customer entry paths

V1: Persona selection.

V2: Persona selection; First-administrator invitation and sign-in; Operational invitation and sign-in.

### M-03 Business configuration journeys

V1: Seeded company configuration.

V2: Seeded company configuration; Hotel; Hotel with Attendance; Attendance only; Blank workspace; Template-based workspace.

### M-04 Configurable management-system selections

V1: None.

V2: Hotel Property Management; Attendance; Human resources.

### M-05 Module activation paths

V1: Module configuration toggle.

V2: Module configuration toggle; Solution builder module activation; Solution builder submodule activation.

### M-10 Recovery paths

V1: Restore a suspended tenant; Restore a suspended user; Reinstate a suspended employee; Invite a user saved without an invitation; Finish an integration after the wizard resets; Restore the demonstration workspace.

V2: Restore a suspended tenant; Restore a suspended user; Reinstate a suspended employee; Invite a user saved without an invitation; Restore the demonstration workspace; Recover an expired or revoked first-administrator invitation; Recover an expired, revoked, or cancelled operational invitation; Restore a suspended tenant; Resolve a configuration exception; Fix a failed readiness check; Obtain a missing entitlement; Resume interrupted onboarding; Restore operational access after a permission change.

### M-11 Distinct configurable records

V1: tenants; plans; catalogModules; platformUsers; featureFlags; companies; sites; locations; moduleConfigs; roles; users; employees; departments; teams; shifts; rosters; attendancePolicies; approvalRules; checklistTemplates; notificationTemplates; notificationPreferences; consumables; pmPlans; integrations; apiClients; webhooks; fieldMappings; syncRules.

V2: tenants; plans; platformUsers; featureFlags; companies; sites; locations; moduleConfigs; roles; users; employees; departments; teams; shifts; rosters; attendancePolicies; approvalRules; checklistTemplates; notificationTemplates; notificationPreferences; consumables; pmPlans; integrations; apiClients; webhooks; fieldMappings; syncRules; entitlements; tenantAdmins; invitations; legalEntities; businesses; workspaceDrafts; workspaceTemplates; properties; accommodationTypes; roomTypes; occupancyCapacities; rooms; amenities; amenityAssignments; ratePlans; rateSchedules; ratePackages; sellLimits; stayRestrictions; reservationPolicies; groupPolicies; propertyPolicies; chargeTypes; housekeepingStatuses; cleaningSchedules; housekeepingPriorities; housekeepingEligibility; roomRestrictions.

### M-12 Supported standalone configurations

V1: None.

V2: Hotel without Attendance; Attendance only.

### M-06 Dependency edges

MOD-001 requires MOD-049; MOD-001 requires MOD-050; MOD-002 requires MOD-001; MOD-002 requires MOD-050; MOD-003 requires MOD-001; MOD-003 requires MOD-002; MOD-004 requires MOD-002; MOD-004 requires MOD-003; MOD-005 requires MOD-004; MOD-006 requires MOD-001; MOD-029 requires MOD-048; MOD-029 requires MOD-049; MOD-031 requires MOD-048; MOD-031 requires MOD-049; MOD-031 requires MOD-050; MOD-031 requires MOD-057; SUB-0046 requires MOD-031; SUB-0047 requires MOD-031. Optional: MOD-031 optionally uses MOD-029.

### M-07 Readiness checks

| Check | Applies to | Owner |
| --- | --- | --- |
| Active tenant | All | Platform administrator |
| First administrator | All | Platform administrator |
| Company profile | All | Company administrator |
| Selected business | All | Company administrator |
| Setup authority | All | Company administrator |
| Entitlement | All | Platform administrator |
| Mandatory dependencies | All: MOD-048, MOD-049, MOD-050, MOD-057 active | Company administrator |
| Site | All | Company administrator |
| Attendance module | MOD-031 | Company administrator |
| Attendance policy | MOD-031 | Company administrator |
| Minimum employee | MOD-031 | Company administrator |
| Active property | Hotel | Hotel configuration administrator |
| Rooms module | Hotel | Company administrator |
| Active room type | Hotel | Hotel configuration administrator |
| Capacity on each active type | Hotel | Hotel configuration administrator |
| Active physical room | Hotel | Hotel configuration administrator |
| Business date | Hotel | Hotel configuration administrator |
| Active rate plan | MOD-003 | Hotel configuration administrator |
| Reviewable availability | MOD-003 | Hotel configuration administrator |
| Reservation policy | MOD-003 | Hotel configuration administrator |
| Group policy | MOD-003 | Hotel configuration administrator |
| Reservation role | MOD-003 | Company administrator |
| Housekeeping codes and schedule | MOD-006 | Hotel configuration administrator |
| Eligible housekeeping personnel | MOD-006 | Hotel configuration administrator |
| Inspection checklist | MOD-006 when inspection is required | Hotel configuration administrator |
| Active charge type | MOD-005 | Hotel configuration administrator |
| Configuration exceptions | Hotel | Hotel configuration administrator |

### M-13 Verified business outcomes

| Outcome | V1 evidence | V2 evidence |
| --- | --- | --- |
| A tenant record is created and activated | RT-05, RT-06 | WF-03, WF-07 |
| Registration records an entitlement and a first administrator | Not verified | WF-03, CJ |
| A first administrator accepts an invitation and signs in | Not verified | WF-04, WF-05 |
| A suspended tenant blocks sign-in | Not verified | ROLE-X07 |
| The company profile is saved | RT-07 | WF-08 |
| A business is created | Not verified | WF-09 |
| A site is created | RT-08 | WF-10 |
| A workspace draft is saved without activating modules | Not verified | WF-11, WF-12, CFG-D |
| A missing mandatory dependency is blocked | Not verified | SB-06, CFG-H |
| Deactivating attendance stops new clock events | Not verified | WF-33, CP-09, SB-02 |
| Attendance history remains after deactivation | Not verified | SB-03 |
| A hotel property, rooms, and rates are configured | Not verified | WF-15, CJ |
| A workspace is marked ready and activated | Not verified | WF-15, CJ |
| An employee record is created | RT-09 | WF-67, SCR-X11 |
| A user account is created and activated | RT-10 | WF-16 |
| An invited employee accepts and receives an effective role | Not verified | WF-16, ROLE-X08 |
| A custom role changes effective access | Not verified | ROLE-X06 |
| A newly onboarded employee reaches an operational workspace | Not verified | WF-22, CJ |
| An employee clocks in | RT-13 | WF-26 |
| Leave is approved | RT-28 | WF-28 |
| A task is assigned and completed | RT-19 | WF-68 |
| A room is cleaned and inspected | RT-20 | WF-36 |
| An employee submits a service request from the form | RT-27 | Not verified |
| A work order is executed and verified | RT-21 | WF-38, WF-39 |
| An approval is decided | RT-22 | WF-44 |
| An integration wizard continues after saving | Not verified | CP-06 |
| An offline action is queued and synced | RT-33 | WF-53, WF-54 |
| An unauthorized route is refused | CP-03 | WF-63, CP-03 |

## Functionality by status

| Status | V1 | V2 | Basis |
| --- | --- | --- | --- |
| Discovered functionality | 443 research features across 59 modules | 443 research features across 59 modules | Phase 0–5 research catalog. |
| Implemented functionality | 93 V1 stages | 93 retained V1 stages plus 40 V2 onboarding stages | Stages present in source. |
| Runtime-verified functionality | 39 V1 stages | 34 V2 onboarding stages | Stages marked runtime-verified in each guide. |
| Specification-only functionality | Not applicable | Reservation creation, check-in, folio posting, night audit, entitlement withdrawal, tenant retirement | Specified in V3.5 or the tracker but not built. |
| Proposed functionality | Not applicable | Restaurant and Software templates; 289 unspecified screens in V3.5 | Research or preview items without an implementation. |
| Known defective functionality | 25 partially implemented V1 boundaries | 19 audit defects and 45 documented limitations | Open issues recorded for each version. |

The two guides document different scopes. V1 documents every Harborline workflow, while V2 documents the new onboarding stages and summarizes Harborline personas. Stage counts are therefore not a direct measure of product size.

| Source measure | V1 | V2 |
| --- | --- | --- |
| Declared routes | 78 | 124 |
| Stored collections | 55 | 85 |
| Catalog entries | Seeded catalog modules | 3 systems, 8 modules, 2 submodules, 6 shared services |
| Commands gated by module state | 0 | 4 |
| Access refusal reasons | Permission and scope | 10 |

## Paired runtime observations

The same actions were run against both builds.

| ID | Check | V1 | V2 |
| --- | --- | --- | --- |
| CP-01 | Catalog page | Module catalog Scoped to All tenants and platform-only functions Refresh Add catalog module Advanced filters Ref Module Category Status Actions MOD-WORK Workforce Business module PUBLISHED Open MOD-ATT Attendance Busine… | Module catalog Publish a draft module before it can be selected. Publication does not entitle or activate it. Publication state ID Name Publication state Dependencies Last change MOD-WORK Workforce PUBLISHED None record… |
| CP-02 | Tenant list | Tenants Scoped to All tenants and platform-only functions Refresh Provision tenant Advanced filters Ref Company Region Status Updated Actions TEN-1001 Harborline Hospitality Group South Asia ACTIVE 26 Dec 2026, 16:00 Op… | Tenant portfolio Harborline demo tenants remain available. Register customer starts a separate onboarding record. Provision tenant Register customer Provisioning 1 Awaiting first administrator 1 Active 2 Suspended 1 Ten… |
| CP-03 | Global integration monitoring | 403 Forbidden This page is outside the current actor’s access. Back to My Dashbo | 403 Forbidden This page is outside the current actor’s access. Back to My Dashbo |
| CP-04 | Meeting room options | loc-mgd-a loc-mgd-f8 MGD-A · Tower A MGD-F8 · Floor 8 MGD-801 · Room 801 MGD-802 · Room 802 MGD-803 · Room 803 MGD-804 · | No data |
| CP-05 | Employee service request site options | site-mgd MGD · Meridian Grand Dhaka | No data |
| CP-06 | Integration wizard after Save and continue | INT-13 saved. Credentials are stored masked. / testConnectionVisible=true / chooser=true | INT-13 saved. Credentials are stored masked. / testConnectionVisible=true / chooser=false |
| CP-07 | API client secret dialog | none | Copy the client secret now |
| CP-08 | Webhook secret dialog | none | Signing secret |
| CP-09 | Attendance module off | Attendance is now INACTIVE / clockButton=true / Clock in / out The next action is chosen from your current attendance state. Times are recorded from this browser with source WEB. Current state Status: NOT STARTED Shift:… | Attendance is now INACTIVE / clockButton=false / Clock in / out The next action is chosen from your current attendance state. Times are recorded from this browser with source WEB. Current state Status: NOT STARTED Shift… |
| CP-10 | List search after returning | /m/employees / restored= | /m/employees?q=Rafiul / restored=Rafiul |
| CP-11 | Cancel edited form | none @ /m/sites | Discard unsaved changes? @ /m/sites/new |
| CP-12 | Roles page | Roles and permissions Scoped to Entire own tenant Refresh Create role Advanced filters Ref Role Description Status Actions ROLE-CA Company Admin Full customer administration for the tenant. ACTIVE | Roles and permissions Preview never switches identity and never changes a grant. Intended invitation roles stay separate from effective grants. Role editor Harborline Hospitality OWN Create a new role |
| CP-13 | HK workload | Staff workload Housekeeper Open rooms In progress Rework Team Mina Akter 4 1 0 TM-HK8 · Housekeeping Floor 8 Jahid Hasan 0 0 0 TM-HK8 · Housekeeping Floor 8 | Today’s work Property scope follows the current business. Shift and clock-in status are unknown for a standalone hotel, so only applicable rules are enforced. Configuration stays on Housekeeping configuration. Unassigne… |
| CP-14 | Header controls | Actor Company Admin · COMPANY Dark Mobile View Test Flows Demo guide FR Farah Rahman · Harborline Hospitality Group Reset Demo Data | Actor Company Admin · COMPANY Harborline Hospitality Group · Harborline Hospitality · ACTIVE Harborline Hospitality · BUS-LEGACY Dark Inbox Demo tools Demo guide FR Farah Rahman · Harborline |

## Additional user effort in V2

| Task | V1 | V2 | Assessment | Reason |
| --- | --- | --- | --- | --- |
| Customer registration | One form | Three-step wizard plus invitation acceptance | Justified | The extra steps create the entitlement and administrator that V1 lacked. |
| Company setup | One form | Company profile, business, and site | Justified | Business isolation requires a business record. |
| Module selection | One toggle | Template choice, four builder steps, and per-module activation | Partly justified | Dependency checks are useful, but activating each shared service separately adds repeated confirmations. |
| Configuration authority | None | Allowlist and repeated role edits as modules are activated | Partly justified | Explicit grants are auditable, but the administrator must revisit Roles & permissions several times. |
| Hotel configuration | None | Property, locations, accommodation, room types, capacity, rooms, rates, availability, policies, housekeeping | Justified for hotels | These records are the hotel’s operating data. Non-hotel businesses skip them. |
| Go-live | None | Readiness review, Mark ready, Activate workspace | Justified | Separates verification from the go-live decision. |
| Employee onboarding | Create user and Activate | Create user, Send invitation, Accept, Assign role | Partly justified | Acceptance is meaningful. The separate Assign role step adds a second handoff for a role already chosen on the invitation. |
| Demo controls | Header buttons | Demo tools menu | Neutral | One extra click for Test Flows, Mobile View, and Reset Demo Data. |
| Inspection | Returns to the queue | Stays on the detail page | Neutral | The supervisor needs one extra click to return to the queue. |

## Expected customer benefits

These are expected benefits. No time savings, productivity gains, financial returns, error reduction, or satisfaction figures were measured.

| ID | Area | Expected benefit | How to measure |
| --- | --- | --- | --- |
| FE-001 | Initial application entry | Reviewers can see a customer lifecycle that begins with no tenants. | Count of tenants and customer records present immediately after Start clean onboarding (expected zero). |
| FE-002 | Catalog management | Only published modules can be sold to a customer. | Count of draft modules that can be selected during registration (expected zero). |
| FE-003 | Customer registration | Registration produces a tenant that a named customer administrator can take over. | Number of records created by one registration (tenant, entitlement, invitation, administrator) and number of duplicate tenants accepted. |
| FE-004 | SaaS provisioning | A tenant becomes active only when a customer administrator exists to run it. | Count of tenants activated before first-administrator acceptance (expected zero). |
| FE-005 | Commercial entitlement | Customers can activate only the modules recorded for them. | Count of modules activated without a recorded entitlement (expected zero). |
| FE-006 | First administrator onboarding | Customer setup is performed by an identified customer account with limited setup authority. | Set of permissions held by the first administrator immediately after acceptance. |
| FE-007 | Account activation | An account is active only after its holder accepts. | Count of operational accounts activated without an accepted invitation (expected zero). |
| FE-008 | Authentication and session behavior | Newly created accounts can be operated by their own holders in the simulation. | Count of refused sign-ins for invalid credentials or suspended tenants; presence of a session-ending control. |
| FE-009 | Company setup | Later setup steps depend on a completed company profile. | Whether business creation is refused before the company profile is saved. |
| FE-010 | Organizational hierarchy | Administrators can inspect and extend the structure of one business in one place. | Count of locations accepted with a parent from another site or business (expected zero). |
| FE-011 | Business creation | Each operating business has its own configuration boundary. | Number of business records with their own workspace and draft. |
| FE-012 | Multi-business operation | A hotel and an attendance business can run under one tenant without sharing configuration. | Count of records from one business visible in another (expected zero). |
| FE-013 | Workspace configuration | Configuration can be prepared, saved, and resumed before anything goes live. | Whether a saved draft leaves active modules unchanged. |
| FE-014 | Industry templates | A customer can begin from a reviewed starting selection and adjust it. | Count of modules activated by applying a template (expected zero). |
| FE-015 | Blank workspace configuration | Customers can choose only the systems they need. | Whether a blank draft can be saved with a manual selection while activation stays empty. |
| FE-016 | Management system selection | A workspace can be limited to the systems the business uses. | Number of selectable systems and whether unentitled systems are refused. |
| FE-017 | Module and submodule activation | Turning off attendance stops new clock events while history remains readable. | Number of clock events recorded while MOD-031 or SUB-0046 is inactive (expected zero). |
| FE-018 | Optional and mandatory dependencies | Incomplete module combinations are blocked with a named reason. | Count of blocked activations that name the missing dependency. |
| FE-019 | Configuration authority | Configuration permissions are explicit and audited. | Presence of a grant.self audit event for each self-assigned permission. |
| FE-020 | Hotel property configuration | Hotel inventory and policies are attached to one property. | Whether property activation initializes exactly one business date. |
| FE-021 | Room types and inventory | A hotel can record its own sellable inventory. | Number of active room types without capacity (expected zero at readiness). |
| FE-022 | Rates and availability | Pricing and inventory limits are configured before reservations open. | Count of rate plans activated without pricing for every eligible room type (expected zero). |
| FE-023 | Hotel operational policies | Operating rules are captured once as configuration. | Whether each policy is stored per property and required by readiness when its module is active. |
| FE-024 | Housekeeping configuration | Housekeeping behavior can follow the property’s own standards. | Count of assignments that show the checklist version they use. |
| FE-025 | Employee registration | A hotel can register staff without buying HR. | Whether a minimum person record can be saved without creating a login. |
| FE-026 | Attendance policy configuration | A site can require a location on each clock event. | Whether a clock event without coordinates is refused when Require location is on. |
| FE-027 | Invitation lifecycle | Each employee joins a specific business through a controlled invitation. | Count of accepted invitations that were expired, revoked, or cancelled (expected zero). |
| FE-028 | Roles and permissions | Access follows the role the administrator configured. | Whether changing a role’s permissions changes the assigned user’s effective access. |
| FE-029 | Data scope and isolation | One business cannot read another business’s records. | Count of cross-business records returned by list and option queries (expected zero). |
| FE-030 | Operational readiness | Missing setup is visible and actionable before go-live. | Number of failed checks that link to the screen that resolves them. |
| FE-031 | Workspace activation | Go-live is an explicit decision made on verified setup. | Count of workspaces activated while a readiness check fails (expected zero). |
| FE-032 | First authorized operations | The administrator can confirm that a new employee reached their workspace. | Presence of a workspace.access audit event for the invited user. |
| FE-033 | Dashboard behavior | The dashboard leads with items that need action. | Whether each dashboard card opens its filtered source. |
| FE-034 | Reporting and audit | Setup decisions can be traced alongside operations. | Number of onboarding actions that write an audit event. |
| FE-035 | Exception handling | Users know which condition to correct. | Count of blocks that name the failed control. |
| FE-036 | Recovery paths | Administrators can recover from common setup failures without starting over. | Number of documented recovery paths that complete in the interface. |
| FE-037 | Mobile and offline functionality | A queued action cannot be replayed into another business or an inactive module. | Whether a queued clock action fails when its submodule was deactivated meanwhile. |
| FE-038 | UI and interaction improvements | Context survives navigation and saves. | Whether list search is restored after returning from a record. |
| FE-039 | Housekeeping-to-facility handoff | Both teams can see where the issue stands. | Count of cleaning issues that create exactly one linked service request. |
| FE-040 | Integration setup completion | Integration setup works end to end. | Whether the secret dialog appears after creating an API client or webhook. |
| FE-041 | Guided demonstration | Demonstrations prove outcomes from stored data. | Count of readiness steps completed only by a saved record or audit event. |
| FE-042 | Stored data migration | Existing data is preserved across schema changes. | Whether record counts match before and after migration. |
| FE-043 | Module addition after onboarding | A customer can expand without rebuilding the workspace. | Whether existing records remain unchanged after a module is added. |

## Research coverage

| Research item | Count |
| --- | --- |
| Features in the research catalog | 443 |
| Verified features | 132 |
| Partially verified features | 54 |
| Proposed features | 257 |
| Features cited by this comparison | 34 |
| V3.5 screens cited | 40 |
