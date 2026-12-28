# WorkzenX Business Configuration Flows

Each business configuration path is described separately. The path depends on the entitlement, the workspace start method, and the modules selected.

Related documents: [MASTER_END_TO_END_ONBOARDING_FLOW](MASTER_END_TO_END_ONBOARDING_FLOW.md) · [ACTOR_WISE_ONBOARDING_FLOWS](ACTOR_WISE_ONBOARDING_FLOWS.md) · [EXCEPTION_AND_RECOVERY_FLOWS](EXCEPTION_AND_RECOVERY_FLOWS.md) · [ONBOARDING_FLOW_DIAGRAMS](ONBOARDING_FLOW_DIAGRAMS.md) · [Interactive guide](WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Coverage register](ONBOARDING_COVERAGE_AND_GAPS.csv)

Reading guide: arrows (->) show the order of actions. **[HANDOFF]** marks a transfer of responsibility. **[BLOCKED]** marks a transition the current application cannot complete. **[INTENDED, NOT CURRENTLY VERIFIED]** marks a continuation taken from the requirements. **[OUTSIDE SIMULATION]** marks behavior deliberately excluded. Verification status and known issues are in the collapsible technical notes.

<a id="index"></a>
## Workflow index

### Business type

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [BZ-01](#bz-01) | Attendance-only business | Primary | Blocked or incomplete |
| [BZ-02](#bz-02) | Hotel Management | Primary | Implemented and runtime-verified |
| [BZ-03](#bz-03) | Hotel Management without Attendance | Primary | Implemented and runtime-verified |
| [BZ-04](#bz-04) | Hotel Management with Attendance | Primary | Partially implemented |
| [BZ-12](#bz-12) | Human resources module on a new tenant | Alternative | Blocked or incomplete |

### Workspace setup

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [BZ-05](#bz-05) | Blank workspace configuration | Alternative | Partially implemented |
| [BZ-06](#bz-06) | Template-based workspace configuration | Primary | Partially implemented |

### Lifecycle changes

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [BZ-07](#bz-07) | Multiple businesses under one tenant | Primary | Partially implemented |
| [BZ-08](#bz-08) | Adding a module to an existing business | Alternative | Partially implemented |
| [BZ-09](#bz-09) | Deactivating and reactivating modules | Recovery | Implemented and runtime-verified |

### People and access

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [BZ-10](#bz-10) | Operational employee invitation | Primary | Implemented and runtime-verified |
| [BZ-11](#bz-11) | Custom-role assignment | Primary | Partially implemented |

## Module catalog and dependencies

Diagram: [DG-04](ONBOARDING_FLOW_DIAGRAMS.md#dg-04)

| ID | Name | Kind | Requires |
| --- | --- | --- | --- |
| SYS-HOTEL | Hotel Property Management | System | MOD-049, MOD-050 |
| SYS-ATT | Attendance | System | MOD-031 |
| SYS-HR | Human resources | System | MOD-029 |
| MOD-001 | Hotel property management | Module | MOD-049, MOD-050; active site |
| MOD-002 | Room management | Module | MOD-001, MOD-050; active property |
| MOD-003 | Reservation management | Module | MOD-001, MOD-002; active property and a room type |
| MOD-004 | Front desk and night audit | Module | MOD-002, MOD-003; a room |
| MOD-005 | Guest folio and billing | Module | MOD-004 |
| MOD-006 | Housekeeping management | Module | MOD-001 |
| MOD-029 | Human resources | Module | MOD-048, MOD-049 |
| MOD-031 | Attendance | Module | MOD-048, MOD-049, MOD-050, MOD-057; active site |
| SUB-0046 | Clock events | Submodule | MOD-031 |
| SUB-0047 | Attendance corrections | Submodule | MOD-031 |
| MOD-048 | Identity and access | Shared service | None |
| MOD-049 | Organization structure | Shared service | None |
| MOD-050 | Sites and locations | Shared service | Active site |
| MOD-052 | Notifications | Shared service | None |
| MOD-053 | Audit history | Shared service | None |
| MOD-057 | Document storage | Shared service | None |

Registration of a hotel or attendance customer requires all six shared services in the entitlement. Workspace readiness requires MOD-048, MOD-049, MOD-050, and MOD-057 to be active.

<a id="readiness"></a>
## Readiness check table

| Check | Applies to | Owner | Satisfied by |
| --- | --- | --- | --- |
| Active tenant | All | Platform administrator | [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05) |
| First administrator | All | Platform administrator | [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) |
| Company profile | All | Company administrator | [ST-07](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-07) |
| Selected business | All | Company administrator | [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) |
| Setup authority | All | Company administrator | [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) |
| Entitlement | All | Platform administrator | [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) |
| Mandatory dependencies | All: MOD-048, MOD-049, MOD-050, MOD-057 active | Company administrator | [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) |
| Site | All | Company administrator | [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) |
| Attendance module | MOD-031 | Company administrator | [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) |
| Attendance policy | MOD-031 | Company administrator | [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) |
| Minimum employee | MOD-031 | Company administrator | [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17) or [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) |
| Active property | Hotel | Hotel configuration administrator | [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) |
| Rooms module | Hotel | Company administrator | [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) |
| Active room type | Hotel | Hotel configuration administrator | [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) |
| Capacity on each active type | Hotel | Hotel configuration administrator | [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) |
| Active physical room | Hotel | Hotel configuration administrator | [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) |
| Business date | Hotel | Hotel configuration administrator | [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) |
| Active rate plan | MOD-003 | Hotel configuration administrator | [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) |
| Reviewable availability | MOD-003 | Hotel configuration administrator | [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) |
| Reservation policy | MOD-003 | Hotel configuration administrator | [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) |
| Group policy | MOD-003 | Hotel configuration administrator | [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) |
| Reservation role | MOD-003 | Company administrator | [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) |
| Housekeeping codes and schedule | MOD-006 | Hotel configuration administrator | [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) |
| Eligible housekeeping personnel | MOD-006 | Hotel configuration administrator | [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) |
| Inspection checklist | MOD-006 when inspection is required | Hotel configuration administrator | [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) |
| Active charge type | MOD-005 | Hotel configuration administrator | [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) |
| Configuration exceptions | Hotel | Hotel configuration administrator | [EX-38](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-38) |

<a id="bz-01"></a>
## BZ-01 Attendance-only business

**Actor:** Platform Superadmin, First Customer Administrator, Attendance clerk  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-38](ONBOARDING_FLOW_DIAGRAMS.md#dg-38)  

A customer that uses only Attendance. Hotel configuration and hotel readiness checks do not apply.

**Sequence**

[ST-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-01) Discovery and entry  
-> [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02) Publish the module catalog  
-> [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) Register the customer and record the initial entitlement  
-> [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) Accept the first-administrator invitation  
-> [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05) Activate the tenant  
-> [ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06) First administrator signs in  
-> [ST-07](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-07) Save the company profile  
-> [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) Create the business  
-> [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) Create a site and locations  
-> [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) Choose a workspace template or start blank  
-> [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) Select management systems  
-> [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) Select modules and submodules  
-> [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) Resolve dependencies and save the draft  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) Configure the attendance policy  
-> **[BLOCKED TRANSITION]** [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17) Register the minimum attendance employee  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) Clock in

<a id="bz-01-1"></a>
### BZ-01.1 Discovery and entry

Shared stage [ST-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-01) · Platform Superadmin · `/` · 1. Discovery and entry

<details><summary>Show the ST-01 action sequence</summary>

Open the WorkzenX application  
-> The Welcome to WorkzenX dialog appears on the first visit  
-> Click Start exploring to dismiss the dialog  
-> The Harborline demonstration opens as Company Admin  
-> Click Demo tools in the header  
-> Select Start clean onboarding  
-> Confirm Start clean onboarding in the Start clean onboarding? dialog  
-> The clean scenario loads with Amina Rahman as System Super Admin, seeded plans, and a draft module catalog  
-> Tenant portfolio opens at /m/tenants with No tenants in this view.  

Buttons: Start exploring; Demo tools; Start clean onboarding

Fields: None.

Result: The current scenario is stored aside and the clean scenario is loaded. Any signed-in session is cleared.

- Alternative paths
  - To explore an already operating company, stay in the Harborline demonstration and use the Actor switcher ([AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20)).
  - To begin at hotel configuration, choose Demo tools → Start Harbor hotel configuration → Start Harbor. Nadia Islam is signed in and Solution builder opens ([BZ-03](#bz-03)).
- Exception and recovery paths
  - [EX-01](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-01) Interrupted onboarding -> Reopen the application. Use Resume draft on Workspace setup to return to the saved builder step.

</details>

<a id="bz-01-2"></a>
### BZ-01.2 Publish the module catalog

Shared stage [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02) · Platform Superadmin · `/m/catalogModules` · 1. Discovery and entry

**In this journey:** Publish MOD-031 and the shared services MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, and MOD-057.

<details><summary>Show the ST-02 action sequence</summary>

Select Module catalog in the sidebar  
-> Optionally filter Publication state to Draft  
-> Click Preview on a module row  
-> Review Module, Name, Publication state, Dependencies, and What publication does  
-> Click Publish  
-> Confirm Publish in the Publish &lt;module&gt;? dialog  
-> The message &lt;module&gt; published appears and the module state becomes PUBLISHED  
-> Repeat for every module and shared service the customer will receive  

Buttons: Preview; Publish; Close; Return to draft

Fields: Publication state filter (optional). Return reason (required only for Return to draft).

Result: The module becomes selectable for customer entitlement. No tenant is created and nothing is activated.

- Exception and recovery paths
  - [EX-02](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-02) Catalog module cannot be published -> Refresh the catalog and preview the module again.

</details>

<a id="bz-01-3"></a>
### BZ-01.3 Register the customer and record the initial entitlement

Shared stage [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) · Platform Superadmin · `/m/tenants → /m/tenants/register` · 2. Customer registration and SaaS provisioning; 3. Commercial entitlement configuration

**In this journey:** Select MOD-031 and the shared services MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, and MOD-057.

<details><summary>Show the ST-03 action sequence</summary>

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

Buttons: Register customer; Continue; Back; Edit; Cancel; Discard

Fields: Customer name (required); Primary contact (required); First administrator email (required); Plan reference (optional); Published modules (required multi-select).

Result: One operation creates the tenant, records its entitlement, and issues the first-administrator invitation. Business modules remain inactive.

- Alternative paths
  - Click Edit beside Customer or Modules on Review to return to that step.
  - Click Cancel on Customer details and confirm Discard to abandon the registration.
  - In the Harborline demonstration, Provision tenant (/m/tenants/new) creates a legacy tenant record instead of the SaaS onboarding record.
- Exception and recovery paths
  - [EX-03](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-03) Missing required registration information -> Complete the highlighted field and click Continue.
  - [EX-04](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-04) Duplicate customer -> Open the existing tenant from Tenant portfolio, or click Edit beside Customer and change the name.
  - [EX-05](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-05) Missing entitlement or shared services at registration -> Click Edit beside Modules, add the missing modules and shared services, and register again.
  - [EX-06](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-06) Entitlement recording fails -> Retry Register customer.

</details>

<a id="bz-01-4"></a>
### BZ-01.4 Accept the first-administrator invitation

Shared stage [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) · First Customer Administrator · `/platform/invitations → /invite/:token` · 4. Invitation and account activation

<details><summary>Show the ST-04 action sequence</summary>

Click Demo tools and select Simulated invitation inbox  
-> Click Open simulated invitation beside the first-administrator invitation  
-> Accept first-administrator invitation opens with Email locked  
-> Confirm or edit Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated confirms the administrator account is Active  
-> Click Continue to sign in  
-> **[HANDOFF]** The Platform Superadmin can now activate the tenant  

Buttons: Open simulated invitation; Accept invitation; Continue to sign in

Fields: Email (read-only); Display name (required); Demo credential (required); Confirm demo credential (required).

Result: The account is activated and receives setup authority core.tenant.configure, core.user.create, and core.role.manage. The tenant is not activated.

- Alternative paths
  - On tenant detail, the Open link beside the First administrator active milestone also opens the invitation.
- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.

</details>

<a id="bz-01-5"></a>
### BZ-01.5 Activate the tenant

Shared stage [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05) · Platform Superadmin · `/m/tenants/:id` · 2. Customer registration and SaaS provisioning

<details><summary>Show the ST-05 action sequence</summary>

Open the tenant from Tenant portfolio  
-> Confirm Administrator state is ACTIVE and Next required action is Activate tenant  
-> Click Activate tenant  
-> Confirm Activate tenant in the Activate tenant? dialog  
-> The message Tenant activated appears and the lifecycle becomes ACTIVE  
-> **[HANDOFF]** The First Customer Administrator can now complete company setup  

Buttons: Activate tenant; Back to portfolio

Fields: None.

Result: The tenant becomes Active and a notification is stored for the first administrator. Company, business, and workspace setup are not required first.

- Exception and recovery paths
  - [EX-11](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-11) Tenant activation before acceptance -> The first administrator accepts the invitation.
  - [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) Suspended or inactive tenant -> Click Restore on tenant detail.

</details>

<a id="bz-01-6"></a>
### BZ-01.6 First administrator signs in

Shared stage [ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06) · First Customer Administrator · `/sign-in` · 5. Authentication and login

<details><summary>Show the ST-06 action sequence</summary>

Open Sign in  
-> Enter Email  
-> Enter Demo credential  
-> Click Sign in  
-> The system checks the first-administrator account and tenant state  
-> A first-admin session is stored  
-> Administrator account is Active opens at /onboarding/ready  
-> Click Open company setup  

Buttons: Sign in; Open company setup; Return to the demo workspace

Fields: Email (required); Demo credential (required).

Result: The session is stored in the browser and the first-administrator navigation is shown.

- Alternative paths
  - The administrator may sign in before tenant activation. Company setup opens, but Save company stays disabled until the tenant is ACTIVE.
- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) Suspended or inactive tenant -> Click Restore on tenant detail.

</details>

<a id="bz-01-7"></a>
### BZ-01.7 Save the company profile

Shared stage [ST-07](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-07) · First Customer Administrator · `/company` · 6. Company and organizational setup

<details><summary>Show the ST-07 action sequence</summary>

Open Company setup  
-> Enter Company name  
-> Select Timezone  
-> Optionally enter Legal entity name  
-> Turn on Enable organization structure  
-> Click Save company  
-> The message Company profile saved appears  
-> Company overview opens and shows Company, Tenant, Legal entity, Timezone, and Organization structure  

Buttons: Save company; Edit company; Create business

Fields: Company name (required, up to 160 characters); Timezone (required); Legal entity name (optional); Enable organization structure (switch, off by default).

Result: The company record is created and linked to the tenant. A legal entity is stored when a name is entered.

- Exception and recovery paths
  - [EX-13](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-13) Company setup before tenant activation -> The Platform Superadmin activates the tenant.

</details>

<a id="bz-01-8"></a>
### BZ-01.8 Create the business

Shared stage [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) · First Customer Administrator · `/company/overview → /businesses/new` · 7. Business and location creation

**In this journey:** Choose Business type Attendance only.

<details><summary>Show the ST-08 action sequence</summary>

Click Create business  
-> Enter Business name  
-> Select Business type  
-> Optionally enter Local business code or choose an Existing site  
-> Click Save business  
-> The message &lt;business&gt; created in Setup appears  
-> The new business becomes the current context  
-> Business detail opens and reports that the business has no sites yet  

Buttons: Create business; Save business; Cancel

Fields: Business name (required); Business type (required); Local business code (optional); Existing site (optional).

Result: A business, an unstarted workspace, and a setup membership for the administrator are created.

- Exception and recovery paths
  - [EX-15](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-15) Business before company profile -> Save the company profile.
  - [EX-16](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-16) Duplicate business name -> Open the existing business or enter another name.

</details>

<a id="bz-01-9"></a>
### BZ-01.9 Create a site and locations

Shared stage [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) · First Customer Administrator · `/businesses/:id → /m/sites/new` · 7. Business and location creation

<details><summary>Show the ST-09 action sequence</summary>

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

Buttons: New site; Create; Add location; Confirm move; Remove site

Fields: Site code (required, up to 20); Site name (required, up to 120); Timezone (required); Currency (optional: BDT, USD, AED, GBP); Address (optional); Active (switch). Location name (required); Type (default Building); Parent (conditional); Active (default on).

Result: An active site and its location hierarchy are stored for this business.

- Alternative paths
  - On site detail, Location hierarchy → Add location offers Building, Floor, Zone, Room, and Space.
  - Select a location in Organization and use New parent → Confirm move to relocate it.
  - Remove site deletes an unreferenced site.
- Exception and recovery paths
  - [EX-17](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-17) Site cannot be created -> Enable organization structure in Company setup or choose another site code.
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent -> Create the building first and select a valid parent on the same site.

</details>

<a id="bz-01-10"></a>
### BZ-01.10 Choose a workspace template or start blank

Shared stage [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) · First Customer Administrator · `/businesses/:id/setup` · 8. Workspace template selection

**In this journey:** Apply the Attendance only template, which includes MOD-031, MOD-048, MOD-049, MOD-050, MOD-057, and SUB-0046. Start blank is the alternative.

<details><summary>Show the ST-10 action sequence</summary>

Open the business and click Configure workspace  
-> Review the published templates on the Start from template tab  
-> Click Preview on a template to inspect its systems and menu tree  
-> Click Cancel preview  
-> Click Apply template on Hotel or Attendance only  
-> The message Template copied into an editable draft. Modules were not activated. appears  
-> Solution builder opens with the copied draft  

Buttons: Start blank; Resume draft; Open proposed changes; Preview; Cancel preview; Apply template

Fields: Search templates (optional).

Result: An editable draft is stored for this business. No module is activated and no role is granted.

- Alternative paths
  - Click Start blank to create an empty draft ([BZ-05](#bz-05)).
  - Click Resume draft to reopen a saved draft.
- Exception and recovery paths
  - [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) Existing draft replacement -> Confirm to replace, or cancel and use Resume draft.
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced -> Click Open proposed changes and edit the draft in Solution builder.

</details>

<a id="bz-01-11"></a>
### BZ-01.11 Select management systems

Shared stage [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) · First Customer Administrator · `/businesses/:id/builder or /solution` · 9. Management system selection

**In this journey:** Attendance is selected.

<details><summary>Show the ST-11 action sequence</summary>

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

Buttons: Select; Next; Back; Save draft; Preview

Fields: Search solution (optional); Select checkbox per system.

Result: The draft selection changes on screen only until Save draft.

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.

</details>

<a id="bz-01-12"></a>
### BZ-01.12 Select modules and submodules

Shared stage [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) · First Customer Administrator · `/businesses/:id/builder` · 10. Module and submodule configuration

**In this journey:** Keep SUB-0046 Clock events selected.

<details><summary>Show the ST-12 action sequence</summary>

On modules, review each module's Entitlement, State, and Required by  
-> Check Include in draft for each module and shared service to use  
-> Click a module name to read its purpose and dependencies  
-> Click Next  
-> On submodules, check Select submodule for SUB-0046 Clock events when attendance is used  
-> Optionally select SUB-0047 Attendance corrections  
-> Click Next  

Buttons: Include in draft; Select submodule; Next; Keep module; Remove from draft

Fields: Include in draft and Select submodule checkboxes.

Result: The draft selection is updated.

- Alternative paths
  - Removing a shared or depended-on module opens Remove shared module. Choose Keep module or Remove from draft.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) Locked mandatory dependency -> Remove the dependent module first if the service is not wanted.

</details>

<a id="bz-01-13"></a>
### BZ-01.13 Resolve dependencies and save the draft

Shared stage [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) · First Customer Administrator · `/businesses/:id/builder` · 11. Dependency resolution

<details><summary>Show the ST-13 action sequence</summary>

Open the dependencies step  
-> Read Required, Optional, and Missing  
-> Click Add required to add missing entitled dependencies  
-> Confirm Missing shows None  
-> Click Preview to inspect the resulting navigation, then Close preview  
-> Click Save draft  
-> The message Draft saved. Live access is unchanged. appears  
-> Click Next or Review changes  

Buttons: Add required; Back to modules; Preview; Close preview; Save draft; Discard changes; Resume; Reload current draft; Review changes

Fields: None.

Result: The selection and current builder step are stored for this business.

- Alternative paths
  - Discard changes deletes the saved draft after confirmation and leaves live records unchanged.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) Missing mandatory dependency in the draft -> Open dependencies and click Add required, then Save draft.
  - [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) Stale draft -> Click Reload current draft and reapply the change.

</details>

<a id="bz-01-14"></a>
### BZ-01.14 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-048, MOD-049, MOD-050, and MOD-057, then MOD-031, then SUB-0046.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-01-15"></a>
### BZ-01.15 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Apply setup allowlist to receive attendance.employee.manage, attendance.policy.manage, and attendance.record.view.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-01-16"></a>
### BZ-01.16 Configure the attendance policy

Shared stage [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) · First Customer Administrator · `/attendance/policies` · 13. Industry-specific configuration

<details><summary>Show the ST-16 action sequence</summary>

Select Attendance setup  
-> In Attendance policy, set Require location  
-> Set Allow correction  
-> Enter Expected sequence rules  
-> Confirm Site timezone Asia/Dhaka  
-> Click Save policy  
-> The message Attendance policy saved. Later clock events use the new policy. appears  

Buttons: Save policy

Fields: Require location (default off); Allow correction (default on); Expected sequence rules (default CLOCK_IN then CLOCK_OUT); Site timezone (Asia/Dhaka).

Result: An active attendance policy is stored for the business site. Require location controls whether clock-in asks for coordinates.

- Exception and recovery paths
  - [EX-29](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-29) Attendance setup without grant -> Apply setup allowlist or assign an attendance administrator role.
  - [EX-30](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-30) Attendance policy refused -> Activate MOD-031 or use a site with the Asia/Dhaka timezone.

</details>

<a id="bz-01-17"></a>
### BZ-01.17 Register the minimum attendance employee

Shared stage [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17) · First Customer Administrator · `/attendance/policies or /attendance/employees` · 14. Employee registration

<details><summary>Show the ST-17 action sequence</summary>

In Minimum employee, enter Employee identifier  
-> Enter Employee display name  
-> Click Save employee  
-> The message Employee saved. No login was created. appears  
-> **[BLOCKED]** The saved employee is stored as PENDING, and the first administrator has no action to activate it ([LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** The minimum employee is Active, satisfies the Minimum employee readiness check, and can later accept an invitation (SCR-A13, WT-A01 step 24)  

Buttons: Save employee

Fields: Employee identifier (required); Employee display name (required); Existing employee (shown only when MOD-029 is active).

Result: An employee record is created without a login.

- Alternative paths
  - In a business that has a hotel property, sidebar → People → Save person creates an ACTIVE minimum employee ([ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28)).
- Exception and recovery paths
  - [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) Duplicate employee identifier -> Use another identifier or edit the existing person.

</details>

<a id="bz-01-18"></a>
### BZ-01.18 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Create Attendance clerk with attendance.clock.execute and scope OWN.

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-01-19"></a>
### BZ-01.19 Check readiness and mark ready (intended continuation)

Shared stage [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) · First Customer Administrator · `/readiness or /hotel/readiness` · 16. Operational readiness

**In this journey:** **[INTENDED, NOT CURRENTLY VERIFIED]** After the minimum employee is Active, the attendance checks pass.

<details><summary>Show the ST-30 action sequence</summary>

Open Readiness  
-> Review the passed and failed counts  
-> Click Failed only to list blockers  
-> Click Fix &lt;check&gt; or Open record on a failed check  
-> Correct the record on that screen and return to readiness  
-> Click Recheck  
-> When every applicable check passes, click Mark ready  
-> Confirm Mark ready in the Mark ready? dialog  
-> The message Marked ready. Activation is a separate decision. appears  

Buttons: Failed only; Show all checks; Recheck; Management summary; Developer evidence; Open record; Fix &lt;check&gt;; Mark ready

Fields: None.

Result: Readiness is recorded with a fingerprint of the evaluated records.

- Exception and recovery paths
  - [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) Incomplete workspace readiness -> Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck.
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-01-20"></a>
### BZ-01.20 Activate the workspace (intended continuation)

Shared stage [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) · First Customer Administrator · `/readiness or /hotel/readiness` · 17. Workspace activation

**In this journey:** **[INTENDED, NOT CURRENTLY VERIFIED]** Intended continuation after readiness passes.

<details><summary>Show the ST-31 action sequence</summary>

On readiness, click Activate workspace  
-> Confirm Activate workspace in the Activate workspace? dialog  
-> The system rechecks readiness against the stored fingerprint  
-> The message Workspace is Active. appears  

Buttons: Activate workspace

Fields: None.

Result: The workspace becomes active, which allows operational invitations and operational commands.

- Exception and recovery paths
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-01-21"></a>
### BZ-01.21 Create and invite an operational user (intended continuation)

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

**In this journey:** **[INTENDED, NOT CURRENTLY VERIFIED]** Invite the attendance employee with the Attendance clerk role and OWN scope.

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-01-22"></a>
### BZ-01.22 Accept the operational invitation (intended continuation)

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

**In this journey:** **[INTENDED, NOT CURRENTLY VERIFIED]** The attendance employee accepts the invitation.

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-01-23"></a>
### BZ-01.23 Assign the operational role (intended continuation)

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

**In this journey:** **[INTENDED, NOT CURRENTLY VERIFIED]** The administrator assigns Attendance clerk.

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-01-24"></a>
### BZ-01.24 Operational employee signs in (intended continuation)

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

**In this journey:** **[INTENDED, NOT CURRENTLY VERIFIED]** The attendance employee signs in.

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> **[BLOCKED]** Other operational roles are also sent to /reservations and see 403 Forbidden ([LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02))  
-> Click Back to My Dashboard or Home to open My Day  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** An attendance employee lands on My Day after business context is resolved (SCR-A06, SCR-A16)  

Buttons: Sign in; Back to My Dashboard; Home

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-01-25"></a>
### BZ-01.25 Clock in (intended continuation)

Shared stage [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) · Operational employee · `/ → /clock` · 20. First successful operational action

**In this journey:** **[INTENDED, NOT CURRENTLY VERIFIED]** The attendance employee records the first clock-in.

<details><summary>Show the ST-37 action sequence</summary>

Open Home  
-> Click the Clock status card  
-> Clock in / out shows the current state and shift  
-> Confirm Work site  
-> Enter Latitude and Longitude when the policy requires location  
-> Click CLOCK IN  
-> The message CLOCK IN recorded appears  
-> Status becomes CLOCKED IN and BREAK START and CLOCK OUT are offered  
-> The event appears in Today’s events  

Buttons: CLOCK IN; BREAK START; BREAK END; CLOCK OUT; View attendance history

Fields: Work site (required); Latitude and Longitude (conditional on Require location).

Result: An attendance event is recorded and the day's attendance record is recalculated.

- Exception and recovery paths
  - [EX-53](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-53) Inactive module or submodule -> Reactivate MOD-031 and SUB-0046 in Solution builder.
  - [EX-54](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-54) Invalid clock action -> Correct the input or use the offered next action.
  - [EX-55](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-55) Inactive workspace -> Activate the workspace.
  - [EX-61](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-61) Offline clock action -> Sync when online. If the module was deactivated meanwhile, the queued action fails.

</details>

**Completion:** Intended: the attendance employee records the first CLOCK_IN (WT-A01).

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** Configuration scenario A verified onboarding and module activation; WF-24 verified attendance-only readiness checks on the Harbor fixture
- **Source files:** src/data/templateSeed.ts; src/pages/AccessPages.tsx; src/store/readiness.ts
- **Known issues:** [LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01), [LIM-23](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-23), [LIM-22](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-22), [BUG-015](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-015), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [LIM-09](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-09), [LIM-27](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-27), [LIM-33](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-33), [BUG-011](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-011), [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013), [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006), [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-19](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-19), [LIM-26](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-26), [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-16](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-16), [LIM-25](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-25), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008)

</details>

<details><summary>LIM-01 — Attendance minimum employee is stored as Pending</summary>

- **Current implemented behavior:** Save employee on Attendance setup requests ACTIVE, but the shared record builder always stores a new employee as PENDING. The table shows PENDING. The first administrator has no control to activate that employee.
- **Expected functional behavior:** Save employee creates an Active minimum employee that satisfies readiness and can later accept an invitation (SCR-A13, WT-A01 step 24).
- **Known defect or limitation:** The Minimum employee readiness check stays failed, so an attendance-only workspace cannot be marked ready. An invitation for that employee would also be refused at acceptance.
- **Recommended correction:** Store the minimum attendance employee as ACTIVE, or give the attendance administrator an activation action on Attendance setup.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/AccessPages.tsx, src/store/api.ts buildRecord

</details>

<details><summary>LIM-23 — Attendance-only demo fixture uses an unknown system</summary>

- **Current implemented behavior:** Demo tools → Attendance only writes system SYS-WORKFORCE into the Harbor draft. The catalog does not contain that system, so Save draft later reports Unknown identifier SYS-WORKFORCE.
- **Expected functional behavior:** The attendance system is SYS-ATT.
- **Known defect or limitation:** The labeled fixture cannot be saved again in the builder.
- **Recommended correction:** Use SYS-ATT in the fixture.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/store/harborFixtures.ts

</details>

[Back to index](#index)

<a id="bz-02"></a>
## BZ-02 Hotel Management

**Actor:** Platform Superadmin, First Customer Administrator, Hotel Configuration Administrator, Reservation clerk  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-39](ONBOARDING_FLOW_DIAGRAMS.md#dg-39)  

The general hotel configuration path. Modules are activated in stages because later hotel modules need property, room type, and room records.

**Sequence**

[ST-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-01) Discovery and entry  
-> [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02) Publish the module catalog  
-> [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) Register the customer and record the initial entitlement  
-> [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) Accept the first-administrator invitation  
-> [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05) Activate the tenant  
-> [ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06) First administrator signs in  
-> [ST-07](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-07) Save the company profile  
-> [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) Create the business  
-> [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) Create a site and locations  
-> [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) Choose a workspace template or start blank  
-> [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) Select management systems  
-> [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) Select modules and submodules  
-> [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) Resolve dependencies and save the draft  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) Create and activate the hotel property  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) Create hotel buildings and floors  
-> [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) Create accommodation types  
-> [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) Create room types and capacity  
-> [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) Create rooms and amenities  
-> [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) Create and activate a rate plan  
-> [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) Set availability and restrictions  
-> [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) Save reservation, group, and property policies  
-> [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) Configure housekeeping  
-> [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) Create charge types  
-> [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) Register people and housekeeping eligibility  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) Open the reservation workspace

<a id="bz-02-1"></a>
### BZ-02.1 Discovery and entry

Shared stage [ST-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-01) · Platform Superadmin · `/` · 1. Discovery and entry

<details><summary>Show the ST-01 action sequence</summary>

Open the WorkzenX application  
-> The Welcome to WorkzenX dialog appears on the first visit  
-> Click Start exploring to dismiss the dialog  
-> The Harborline demonstration opens as Company Admin  
-> Click Demo tools in the header  
-> Select Start clean onboarding  
-> Confirm Start clean onboarding in the Start clean onboarding? dialog  
-> The clean scenario loads with Amina Rahman as System Super Admin, seeded plans, and a draft module catalog  
-> Tenant portfolio opens at /m/tenants with No tenants in this view.  

Buttons: Start exploring; Demo tools; Start clean onboarding

Fields: None.

Result: The current scenario is stored aside and the clean scenario is loaded. Any signed-in session is cleared.

- Alternative paths
  - To explore an already operating company, stay in the Harborline demonstration and use the Actor switcher ([AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20)).
  - To begin at hotel configuration, choose Demo tools → Start Harbor hotel configuration → Start Harbor. Nadia Islam is signed in and Solution builder opens ([BZ-03](#bz-03)).
- Exception and recovery paths
  - [EX-01](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-01) Interrupted onboarding -> Reopen the application. Use Resume draft on Workspace setup to return to the saved builder step.

</details>

<a id="bz-02-2"></a>
### BZ-02.2 Publish the module catalog

Shared stage [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02) · Platform Superadmin · `/m/catalogModules` · 1. Discovery and entry

**In this journey:** Publish MOD-001 through MOD-006 and the shared services MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, and MOD-057.

<details><summary>Show the ST-02 action sequence</summary>

Select Module catalog in the sidebar  
-> Optionally filter Publication state to Draft  
-> Click Preview on a module row  
-> Review Module, Name, Publication state, Dependencies, and What publication does  
-> Click Publish  
-> Confirm Publish in the Publish &lt;module&gt;? dialog  
-> The message &lt;module&gt; published appears and the module state becomes PUBLISHED  
-> Repeat for every module and shared service the customer will receive  

Buttons: Preview; Publish; Close; Return to draft

Fields: Publication state filter (optional). Return reason (required only for Return to draft).

Result: The module becomes selectable for customer entitlement. No tenant is created and nothing is activated.

- Exception and recovery paths
  - [EX-02](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-02) Catalog module cannot be published -> Refresh the catalog and preview the module again.

</details>

<a id="bz-02-3"></a>
### BZ-02.3 Register the customer and record the initial entitlement

Shared stage [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) · Platform Superadmin · `/m/tenants → /m/tenants/register` · 2. Customer registration and SaaS provisioning; 3. Commercial entitlement configuration

**In this journey:** Select MOD-001 through MOD-006 and the shared services MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, and MOD-057.

<details><summary>Show the ST-03 action sequence</summary>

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

Buttons: Register customer; Continue; Back; Edit; Cancel; Discard

Fields: Customer name (required); Primary contact (required); First administrator email (required); Plan reference (optional); Published modules (required multi-select).

Result: One operation creates the tenant, records its entitlement, and issues the first-administrator invitation. Business modules remain inactive.

- Alternative paths
  - Click Edit beside Customer or Modules on Review to return to that step.
  - Click Cancel on Customer details and confirm Discard to abandon the registration.
  - In the Harborline demonstration, Provision tenant (/m/tenants/new) creates a legacy tenant record instead of the SaaS onboarding record.
- Exception and recovery paths
  - [EX-03](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-03) Missing required registration information -> Complete the highlighted field and click Continue.
  - [EX-04](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-04) Duplicate customer -> Open the existing tenant from Tenant portfolio, or click Edit beside Customer and change the name.
  - [EX-05](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-05) Missing entitlement or shared services at registration -> Click Edit beside Modules, add the missing modules and shared services, and register again.
  - [EX-06](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-06) Entitlement recording fails -> Retry Register customer.

</details>

<a id="bz-02-4"></a>
### BZ-02.4 Accept the first-administrator invitation

Shared stage [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) · First Customer Administrator · `/platform/invitations → /invite/:token` · 4. Invitation and account activation

<details><summary>Show the ST-04 action sequence</summary>

Click Demo tools and select Simulated invitation inbox  
-> Click Open simulated invitation beside the first-administrator invitation  
-> Accept first-administrator invitation opens with Email locked  
-> Confirm or edit Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated confirms the administrator account is Active  
-> Click Continue to sign in  
-> **[HANDOFF]** The Platform Superadmin can now activate the tenant  

Buttons: Open simulated invitation; Accept invitation; Continue to sign in

Fields: Email (read-only); Display name (required); Demo credential (required); Confirm demo credential (required).

Result: The account is activated and receives setup authority core.tenant.configure, core.user.create, and core.role.manage. The tenant is not activated.

- Alternative paths
  - On tenant detail, the Open link beside the First administrator active milestone also opens the invitation.
- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.

</details>

<a id="bz-02-5"></a>
### BZ-02.5 Activate the tenant

Shared stage [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05) · Platform Superadmin · `/m/tenants/:id` · 2. Customer registration and SaaS provisioning

<details><summary>Show the ST-05 action sequence</summary>

Open the tenant from Tenant portfolio  
-> Confirm Administrator state is ACTIVE and Next required action is Activate tenant  
-> Click Activate tenant  
-> Confirm Activate tenant in the Activate tenant? dialog  
-> The message Tenant activated appears and the lifecycle becomes ACTIVE  
-> **[HANDOFF]** The First Customer Administrator can now complete company setup  

Buttons: Activate tenant; Back to portfolio

Fields: None.

Result: The tenant becomes Active and a notification is stored for the first administrator. Company, business, and workspace setup are not required first.

- Exception and recovery paths
  - [EX-11](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-11) Tenant activation before acceptance -> The first administrator accepts the invitation.
  - [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) Suspended or inactive tenant -> Click Restore on tenant detail.

</details>

<a id="bz-02-6"></a>
### BZ-02.6 First administrator signs in

Shared stage [ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06) · First Customer Administrator · `/sign-in` · 5. Authentication and login

<details><summary>Show the ST-06 action sequence</summary>

Open Sign in  
-> Enter Email  
-> Enter Demo credential  
-> Click Sign in  
-> The system checks the first-administrator account and tenant state  
-> A first-admin session is stored  
-> Administrator account is Active opens at /onboarding/ready  
-> Click Open company setup  

Buttons: Sign in; Open company setup; Return to the demo workspace

Fields: Email (required); Demo credential (required).

Result: The session is stored in the browser and the first-administrator navigation is shown.

- Alternative paths
  - The administrator may sign in before tenant activation. Company setup opens, but Save company stays disabled until the tenant is ACTIVE.
- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) Suspended or inactive tenant -> Click Restore on tenant detail.

</details>

<a id="bz-02-7"></a>
### BZ-02.7 Save the company profile

Shared stage [ST-07](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-07) · First Customer Administrator · `/company` · 6. Company and organizational setup

<details><summary>Show the ST-07 action sequence</summary>

Open Company setup  
-> Enter Company name  
-> Select Timezone  
-> Optionally enter Legal entity name  
-> Turn on Enable organization structure  
-> Click Save company  
-> The message Company profile saved appears  
-> Company overview opens and shows Company, Tenant, Legal entity, Timezone, and Organization structure  

Buttons: Save company; Edit company; Create business

Fields: Company name (required, up to 160 characters); Timezone (required); Legal entity name (optional); Enable organization structure (switch, off by default).

Result: The company record is created and linked to the tenant. A legal entity is stored when a name is entered.

- Exception and recovery paths
  - [EX-13](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-13) Company setup before tenant activation -> The Platform Superadmin activates the tenant.

</details>

<a id="bz-02-8"></a>
### BZ-02.8 Create the business

Shared stage [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) · First Customer Administrator · `/company/overview → /businesses/new` · 7. Business and location creation

**In this journey:** Choose Business type Hotel.

<details><summary>Show the ST-08 action sequence</summary>

Click Create business  
-> Enter Business name  
-> Select Business type  
-> Optionally enter Local business code or choose an Existing site  
-> Click Save business  
-> The message &lt;business&gt; created in Setup appears  
-> The new business becomes the current context  
-> Business detail opens and reports that the business has no sites yet  

Buttons: Create business; Save business; Cancel

Fields: Business name (required); Business type (required); Local business code (optional); Existing site (optional).

Result: A business, an unstarted workspace, and a setup membership for the administrator are created.

- Exception and recovery paths
  - [EX-15](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-15) Business before company profile -> Save the company profile.
  - [EX-16](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-16) Duplicate business name -> Open the existing business or enter another name.

</details>

<a id="bz-02-9"></a>
### BZ-02.9 Create a site and locations

Shared stage [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) · First Customer Administrator · `/businesses/:id → /m/sites/new` · 7. Business and location creation

<details><summary>Show the ST-09 action sequence</summary>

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

Buttons: New site; Create; Add location; Confirm move; Remove site

Fields: Site code (required, up to 20); Site name (required, up to 120); Timezone (required); Currency (optional: BDT, USD, AED, GBP); Address (optional); Active (switch). Location name (required); Type (default Building); Parent (conditional); Active (default on).

Result: An active site and its location hierarchy are stored for this business.

- Alternative paths
  - On site detail, Location hierarchy → Add location offers Building, Floor, Zone, Room, and Space.
  - Select a location in Organization and use New parent → Confirm move to relocate it.
  - Remove site deletes an unreferenced site.
- Exception and recovery paths
  - [EX-17](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-17) Site cannot be created -> Enable organization structure in Company setup or choose another site code.
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent -> Create the building first and select a valid parent on the same site.

</details>

<a id="bz-02-10"></a>
### BZ-02.10 Choose a workspace template or start blank

Shared stage [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) · First Customer Administrator · `/businesses/:id/setup` · 8. Workspace template selection

**In this journey:** Apply the Hotel template.

<details><summary>Show the ST-10 action sequence</summary>

Open the business and click Configure workspace  
-> Review the published templates on the Start from template tab  
-> Click Preview on a template to inspect its systems and menu tree  
-> Click Cancel preview  
-> Click Apply template on Hotel or Attendance only  
-> The message Template copied into an editable draft. Modules were not activated. appears  
-> Solution builder opens with the copied draft  

Buttons: Start blank; Resume draft; Open proposed changes; Preview; Cancel preview; Apply template

Fields: Search templates (optional).

Result: An editable draft is stored for this business. No module is activated and no role is granted.

- Alternative paths
  - Click Start blank to create an empty draft ([BZ-05](#bz-05)).
  - Click Resume draft to reopen a saved draft.
- Exception and recovery paths
  - [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) Existing draft replacement -> Confirm to replace, or cancel and use Resume draft.
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced -> Click Open proposed changes and edit the draft in Solution builder.

</details>

<a id="bz-02-11"></a>
### BZ-02.11 Select management systems

Shared stage [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) · First Customer Administrator · `/businesses/:id/builder or /solution` · 9. Management system selection

**In this journey:** Hotel Property Management is selected.

<details><summary>Show the ST-11 action sequence</summary>

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

Buttons: Select; Next; Back; Save draft; Preview

Fields: Search solution (optional); Select checkbox per system.

Result: The draft selection changes on screen only until Save draft.

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.

</details>

<a id="bz-02-12"></a>
### BZ-02.12 Select modules and submodules

Shared stage [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) · First Customer Administrator · `/businesses/:id/builder` · 10. Module and submodule configuration

**In this journey:** Also include MOD-048 and MOD-057, which readiness requires.

<details><summary>Show the ST-12 action sequence</summary>

On modules, review each module's Entitlement, State, and Required by  
-> Check Include in draft for each module and shared service to use  
-> Click a module name to read its purpose and dependencies  
-> Click Next  
-> On submodules, check Select submodule for SUB-0046 Clock events when attendance is used  
-> Optionally select SUB-0047 Attendance corrections  
-> Click Next  

Buttons: Include in draft; Select submodule; Next; Keep module; Remove from draft

Fields: Include in draft and Select submodule checkboxes.

Result: The draft selection is updated.

- Alternative paths
  - Removing a shared or depended-on module opens Remove shared module. Choose Keep module or Remove from draft.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) Locked mandatory dependency -> Remove the dependent module first if the service is not wanted.

</details>

<a id="bz-02-13"></a>
### BZ-02.13 Resolve dependencies and save the draft

Shared stage [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) · First Customer Administrator · `/businesses/:id/builder` · 11. Dependency resolution

<details><summary>Show the ST-13 action sequence</summary>

Open the dependencies step  
-> Read Required, Optional, and Missing  
-> Click Add required to add missing entitled dependencies  
-> Confirm Missing shows None  
-> Click Preview to inspect the resulting navigation, then Close preview  
-> Click Save draft  
-> The message Draft saved. Live access is unchanged. appears  
-> Click Next or Review changes  

Buttons: Add required; Back to modules; Preview; Close preview; Save draft; Discard changes; Resume; Reload current draft; Review changes

Fields: None.

Result: The selection and current builder step are stored for this business.

- Alternative paths
  - Discard changes deletes the saved draft after confirmation and leaves live records unchanged.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) Missing mandatory dependency in the draft -> Open dependencies and click Add required, then Save draft.
  - [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) Stale draft -> Click Reload current draft and reapply the change.

</details>

<a id="bz-02-14"></a>
### BZ-02.14 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-048, MOD-049, MOD-050, MOD-057, and MOD-001.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-02-15"></a>
### BZ-02.15 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Apply setup allowlist to receive property.configure.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-02-16"></a>
### BZ-02.16 Create and activate the hotel property

Shared stage [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) · Hotel Configuration Administrator · `/hotel/properties` · 13. Industry-specific configuration

<details><summary>Show the ST-18 action sequence</summary>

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

Buttons: Create; Save; Open; Edit; Activate; Deactivate

Fields: Property name (required, 2 to 80 characters); Business (read-only); Site (required); Timezone (required); Currency (read-only).

Result: The property is created and activated. Activation initializes the business date once to the demonstration date 2026-12-27.

- Exception and recovery paths
  - [EX-32](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-32) Property setup without permission or module -> Activate MOD-001 and grant property.configure.
  - [EX-33](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-33) Invalid property -> Select a site in this business or edit the existing property.

</details>

<a id="bz-02-17"></a>
### BZ-02.17 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-002 now that the property is ACTIVE.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-02-18"></a>
### BZ-02.18 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Save Hotel configuration administrator with property.configure and rooms.configure and assign it to the administrator.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-02-19"></a>
### BZ-02.19 Create hotel buildings and floors

Shared stage [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) · Hotel Configuration Administrator · `/hotel/locations` · 13. Industry-specific configuration

<details><summary>Show the ST-19 action sequence</summary>

Select Hotel locations  
-> Enter Location name for a building  
-> Keep Location type Building and select Site  
-> Click Save location  
-> Enter a floor name and set Location type Floor  
-> Choose the building in Parent location  
-> Click Save location  
-> The floor appears in the locations table  

Buttons: Save location

Fields: Location name (required); Location type (Building, Floor, Area); Site (required); Parent location (required for a floor); Active (default on).

Result: Buildings and floors are stored in the shared location hierarchy.

- Exception and recovery paths
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent -> Create the building first and select a valid parent on the same site.

</details>

<a id="bz-02-20"></a>
### BZ-02.20 Create accommodation types

Shared stage [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) · Hotel Configuration Administrator · `/hotel/accommodation` · 13. Industry-specific configuration

<details><summary>Show the ST-20 action sequence</summary>

Select Accommodation types  
-> Enter Accommodation code and Accommodation name  
-> Click Save accommodation  
-> The message Accommodation type saved appears  

Buttons: Save accommodation

Fields: Accommodation code (required); Accommodation name (required).

Result: An accommodation type is stored.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-02-21"></a>
### BZ-02.21 Create room types and capacity

Shared stage [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) · Hotel Configuration Administrator · `/hotel/room-types → /hotel/room-types/:id/capacity` · 13. Industry-specific configuration

**In this journey:** MOD-002 and rooms.configure are already in place.

<details><summary>Show the ST-21 action sequence</summary>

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

Buttons: Save room type; Complete capacity; Save capacity; Cancel; Back to readiness

Fields: Room type code, Name, Category, Accommodation type (required). Maximum adults, Maximum children, Maximum occupancy (required); Enforce capacity (switch); Room override (switch); Room (conditional on Room override).

Result: A room type and its occupancy capacity are stored. No room is created.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.
  - [EX-35](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-35) Invalid capacity -> Correct the counts and click Save capacity.

</details>

<a id="bz-02-22"></a>
### BZ-02.22 Create rooms and amenities

Shared stage [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) · Hotel Configuration Administrator · `/hotel/rooms; /hotel/amenities` · 13. Industry-specific configuration

<details><summary>Show the ST-22 action sequence</summary>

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

Buttons: Save room; Edit; Save amenity; Save assignment; Apply restriction; Clear restriction

Fields: Room number, Room type, Floor (required); Active (switch). Amenity code, Amenity name (required); applies-to choice Room or Room type.

Result: A physical room is stored with housekeeping condition UNCONFIGURED. Amenity assignment does not change inventory counts.

- Alternative paths
  - Open a room number to reach /hotel/rooms/:id, enter Reason, and click Apply restriction to place a local hold. Clear restriction removes it and keeps history.
  - Sidebar → Room board shows the room inventory with Add room and Edit room.
- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-02-23"></a>
### BZ-02.23 Create and activate a rate plan

Shared stage [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) · Hotel Configuration Administrator · `/hotel/rate-plans → /hotel/rate-plans/:id` · 13. Industry-specific configuration

<details><summary>Show the ST-23 action sequence</summary>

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

Buttons: Create; Save draft; Open; Save plan; Save pricing; Save schedule amount; Activate; Attach package

Fields: Rate plan code, Rate plan name, Sell from, Sell to, Eligible room types (required); Property (read-only). Pricing: Room type, Stay from, Stay to, Nightly amount (required). Package: Package code, Package name, Inclusion, Supplement, Charge basis.

Result: A priced rate plan becomes active.

- Exception and recovery paths
  - [EX-36](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-36) Rate plan activation refused -> Add or correct pricing on the Pricing tab and activate again.
  - [EX-37](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-37) Package on a draft rate plan -> Activate the plan first.

</details>

<a id="bz-02-24"></a>
### BZ-02.24 Set availability and restrictions

Shared stage [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) · Hotel Configuration Administrator · `/hotel/availability` · 13. Industry-specific configuration

<details><summary>Show the ST-24 action sequence</summary>

Select Availability  
-> In Set sell limit, select Room type  
-> Enter Date as the property business date  
-> Enter Sell limit  
-> Click Save sell limit  
-> The message Sell limit saved appears  
-> Choose the same date and room type in the review controls to see Physical count, Sell limit, and Available inventory  
-> Optionally in Restriction select Rate plan, Room type, Date, Restriction, and Nights and click Save restriction  
-> Open sidebar → Rates & availability to review the calendar  

Buttons: Save sell limit; Save restriction; Edit restriction; Clear restriction; Edit date or range; Save selection

Fields: Room type, Date, Sell limit (required); Reason (required when changing a saved limit). Restriction: Rate plan, Room type, Date, Restriction (required); Nights (conditional).

Result: A sell limit is stored. Readiness looks for a sell limit on the business date.

- Alternative paths
  - On Rates & availability, Edit date or range → Save selection changes prices for the chosen plan, room types, and dates.
- Exception and recovery paths
  - [EX-38](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-38) Rejected sell limit and configuration exception -> Open Configuration exceptions → Open related setting, save a valid limit, then click Resolve.

</details>

<a id="bz-02-25"></a>
### BZ-02.25 Save reservation, group, and property policies

Shared stage [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) · Hotel Configuration Administrator · `/hotel/reservation-policies; /hotel/group-policy; /hotel/property-policies` · 13. Industry-specific configuration

<details><summary>Show the ST-25 action sequence</summary>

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

Buttons: Save; Cancel

Fields: Reservation: Allow reinstatement; Reinstatement cutoff hours (conditional); Fields changeable after confirmation (required); Guarantee required; Post no-show charge. Group: Group block must stay within sell limit; Allow group overbooking; Extra rooms allowed (conditional); Policy note (optional). Property: Inspection required; Not-ready arrival handling; Out of service remains sellable; Out of order remains sellable; Early check-in allowed; Early check-in hour (conditional); Standard check-in time and Standard checkout time (required); Unsettled folio blocks checkout.

Result: Policies are stored for later operations. No reservation, group block, room change, or charge is created.

- Alternative paths
  - Seven-room preview on Group inventory policy shows whether a seven-room block would be allowed for a chosen room type and date.
- Exception and recovery paths
  - [EX-39](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-39) Incomplete policy -> Complete the field and save again.

</details>

<a id="bz-02-26"></a>
### BZ-02.26 Configure housekeeping

Shared stage [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) · Hotel Configuration Administrator · `/hk/configuration; /hk/checklists` · 13. Industry-specific configuration

<details><summary>Show the ST-26 action sequence</summary>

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

Buttons: Add housekeeping.configure; Save demonstration codes; Save status; Save schedule; Save priority; Add item; Move up; Move down; Remove; Preview; Save checklist

Fields: Status code, Status label, Meaning (required); Schedule name, Generate when (required), Room type (optional); Priority code, Priority label, Board order (required); Checklist name, Room type, and at least one item (required).

Result: Housekeeping configuration is stored. No cleaning job is created.

- Alternative paths
  - Save demonstration codes stores the sample codes, departure schedule, and priorities in one action.
- Exception and recovery paths
  - [EX-40](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-40) Invalid housekeeping checklist -> Fill the item or correct the order and save.

</details>

<a id="bz-02-27"></a>
### BZ-02.27 Create charge types

Shared stage [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) · Hotel Configuration Administrator · `/folio/charge-types` · 13. Industry-specific configuration

<details><summary>Show the ST-27 action sequence</summary>

Activate MOD-004 and then MOD-005 in Solution builder  
-> Select Charge types, which now appears in the sidebar  
-> Click Add folio.configure  
-> Enter Charge type code and Charge type name  
-> Enter Default amount or leave it blank  
-> Leave Active on  
-> Click Save charge type  
-> The message Charge type saved. No posting was created. appears  

Buttons: Add folio.configure; Save charge type

Fields: Charge type code (required); Charge type name (required); Default amount (optional); Currency (read-only); Active (switch).

Result: A charge type is stored for later folio use.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-02-28"></a>
### BZ-02.28 Register people and housekeeping eligibility

Shared stage [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) · First Customer Administrator · `/organization/people; /hk/personnel` · 14. Employee registration

<details><summary>Show the ST-28 action sequence</summary>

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

Buttons: Save person; Open; Edit; Deactivate; Make eligible; Remove eligibility; Open People

Fields: Person identifier, Display name, Property, Department (required); Business (read-only); Active (switch).

Result: A minimum employee record is created without a login. Eligibility marks attendants for later assignment.

- Exception and recovery paths
  - [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) Duplicate employee identifier -> Use another identifier or edit the existing person.
  - [EX-41](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-41) Ineligible housekeeping person -> Activate the person or choose a person on this property.

</details>

<a id="bz-02-29"></a>
### BZ-02.29 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Create Reservation clerk with reservations.manage.

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-02-30"></a>
### BZ-02.30 Check readiness and mark ready

Shared stage [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) · First Customer Administrator · `/readiness or /hotel/readiness` · 16. Operational readiness

<details><summary>Show the ST-30 action sequence</summary>

Open Readiness  
-> Review the passed and failed counts  
-> Click Failed only to list blockers  
-> Click Fix &lt;check&gt; or Open record on a failed check  
-> Correct the record on that screen and return to readiness  
-> Click Recheck  
-> When every applicable check passes, click Mark ready  
-> Confirm Mark ready in the Mark ready? dialog  
-> The message Marked ready. Activation is a separate decision. appears  

Buttons: Failed only; Show all checks; Recheck; Management summary; Developer evidence; Open record; Fix &lt;check&gt;; Mark ready

Fields: None.

Result: Readiness is recorded with a fingerprint of the evaluated records.

- Exception and recovery paths
  - [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) Incomplete workspace readiness -> Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck.
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-02-31"></a>
### BZ-02.31 Activate the workspace

Shared stage [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) · First Customer Administrator · `/readiness or /hotel/readiness` · 17. Workspace activation

<details><summary>Show the ST-31 action sequence</summary>

On readiness, click Activate workspace  
-> Confirm Activate workspace in the Activate workspace? dialog  
-> The system rechecks readiness against the stored fingerprint  
-> The message Workspace is Active. appears  

Buttons: Activate workspace

Fields: None.

Result: The workspace becomes active, which allows operational invitations and operational commands.

- Exception and recovery paths
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-02-32"></a>
### BZ-02.32 Create and invite an operational user

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-02-33"></a>
### BZ-02.33 Accept the operational invitation

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-02-34"></a>
### BZ-02.34 Assign the operational role

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-02-35"></a>
### BZ-02.35 Operational employee signs in

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

**In this journey:** Lands directly on Reservation workspace.

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> A reservation clerk lands on Reservation workspace  

Buttons: Sign in

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-02-36"></a>
### BZ-02.36 Open the reservation workspace

Shared stage [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) · Operational employee · `/reservations` · 20. First successful operational action

<details><summary>Show the ST-36 action sequence</summary>

Open Reservation workspace  
-> The page shows the employee, business, property, and business date  
-> The first authorized access is recorded  
-> The administrator can see First authorized access in Readiness → Management summary  
-> **[OUTSIDE SIMULATION]** Creating a reservation is outside this simulation and outside Tranche B  

Buttons: Reservation workspace; Open reservation workspace

Fields: None.

Result: The authorized reservation home is displayed and the first access is audited.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.

</details>

**Completion:** The reservation clerk opens the authorized reservation workspace.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-00 to CJ-36; WF-15; WF-16
- **Source files:** src/pages/HotelPages.tsx; src/store/hotel.ts; src/store/readiness.ts
- **Known issues:** [LIM-22](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-22), [BUG-015](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-015), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [LIM-09](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-09), [LIM-27](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-27), [LIM-33](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-33), [BUG-011](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-011), [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013), [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006), [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-19](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-19), [LIM-26](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-26), [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-38](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-38), [BUG-019](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-019), [BUG-014](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-014), [LIM-37](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-37), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008)

</details>

[Back to index](#index)

<a id="bz-03"></a>
## BZ-03 Hotel Management without Attendance

**Actor:** First Customer Administrator, Hotel Configuration Administrator, Reservation clerk  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-40](ONBOARDING_FLOW_DIAGRAMS.md#dg-40)  

A hotel business that does not use Attendance. The Harbor demonstration scenario starts this path with the tenant, company, business, and site already in place.

**Sequence**

[BZ-03.1](#bz-03-1) Enter the hotel configuration  
-> [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) Choose a workspace template or start blank  
-> [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) Select management systems  
-> [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) Select modules and submodules  
-> [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) Resolve dependencies and save the draft  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) Create and activate the hotel property  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) Create hotel buildings and floors  
-> [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) Create accommodation types  
-> [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) Create room types and capacity  
-> [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) Create rooms and amenities  
-> [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) Create and activate a rate plan  
-> [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) Set availability and restrictions  
-> [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) Save reservation, group, and property policies  
-> [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) Configure housekeeping  
-> [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) Create charge types  
-> [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) Register people and housekeeping eligibility  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) Open the reservation workspace  
-> [BZ-03.29](#bz-03-29) Confirm attendance is not part of the business

<a id="bz-03-1"></a>
### BZ-03.1 Enter the hotel configuration

Stage category: 1. Discovery and entry

For a new customer, complete [ST-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-01) through [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) and leave MOD-031 out of the entitlement  
-> For the Harbor demonstration, click Demo tools → Start Harbor hotel configuration → Start Harbor  
-> Nadia Islam is signed in and Solution builder opens for Harbor Hotels BUS-2001  
-> MOD-048, MOD-049, MOD-050, and MOD-057 are already active in the Harbor scenario  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Application root |
| Navigation path | Demo tools → Start Harbor hotel configuration |
| Route URL | `/solution` |
| Buttons | Demo tools; Start Harbor hotel configuration; Start Harbor |
| Form fields | None. |
| Selection criteria | Hotel modules without MOD-031. |
| Validation rules | Hotel modules and shared services must be entitled. |
| Permissions and prerequisites | First administrator session. |
| Resulting system action | The administrator is in the hotel business context. |
| Status changes | Harbor workspace CONFIGURING. |
| Records created or updated | Harbor seed loaded. |
| Next screen | /solution |
| Next responsible actor | First Customer Administrator |
| Completion condition | The administrator is in the hotel business context. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-17; configuration scenario C
- **Source files:** src/layout/AppShell.tsx; src/data/harborSeed.ts

</details>

<a id="bz-03-2"></a>
### BZ-03.2 Choose a workspace template or start blank

Shared stage [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) · First Customer Administrator · `/businesses/:id/setup` · 8. Workspace template selection

**In this journey:** Apply the Hotel template on a new business. Harbor already has a draft.

<details><summary>Show the ST-10 action sequence</summary>

Open the business and click Configure workspace  
-> Review the published templates on the Start from template tab  
-> Click Preview on a template to inspect its systems and menu tree  
-> Click Cancel preview  
-> Click Apply template on Hotel or Attendance only  
-> The message Template copied into an editable draft. Modules were not activated. appears  
-> Solution builder opens with the copied draft  

Buttons: Start blank; Resume draft; Open proposed changes; Preview; Cancel preview; Apply template

Fields: Search templates (optional).

Result: An editable draft is stored for this business. No module is activated and no role is granted.

- Alternative paths
  - Click Start blank to create an empty draft ([BZ-05](#bz-05)).
  - Click Resume draft to reopen a saved draft.
- Exception and recovery paths
  - [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) Existing draft replacement -> Confirm to replace, or cancel and use Resume draft.
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced -> Click Open proposed changes and edit the draft in Solution builder.

</details>

<a id="bz-03-3"></a>
### BZ-03.3 Select management systems

Shared stage [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) · First Customer Administrator · `/businesses/:id/builder or /solution` · 9. Management system selection

**In this journey:** Select only Hotel Property Management. Attendance stays unselected or unavailable.

<details><summary>Show the ST-11 action sequence</summary>

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

Buttons: Select; Next; Back; Save draft; Preview

Fields: Search solution (optional); Select checkbox per system.

Result: The draft selection changes on screen only until Save draft.

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.

</details>

<a id="bz-03-4"></a>
### BZ-03.4 Select modules and submodules

Shared stage [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) · First Customer Administrator · `/businesses/:id/builder` · 10. Module and submodule configuration

**In this journey:** Include MOD-048 and MOD-057.

<details><summary>Show the ST-12 action sequence</summary>

On modules, review each module's Entitlement, State, and Required by  
-> Check Include in draft for each module and shared service to use  
-> Click a module name to read its purpose and dependencies  
-> Click Next  
-> On submodules, check Select submodule for SUB-0046 Clock events when attendance is used  
-> Optionally select SUB-0047 Attendance corrections  
-> Click Next  

Buttons: Include in draft; Select submodule; Next; Keep module; Remove from draft

Fields: Include in draft and Select submodule checkboxes.

Result: The draft selection is updated.

- Alternative paths
  - Removing a shared or depended-on module opens Remove shared module. Choose Keep module or Remove from draft.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) Locked mandatory dependency -> Remove the dependent module first if the service is not wanted.

</details>

<a id="bz-03-5"></a>
### BZ-03.5 Resolve dependencies and save the draft

Shared stage [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) · First Customer Administrator · `/businesses/:id/builder` · 11. Dependency resolution

<details><summary>Show the ST-13 action sequence</summary>

Open the dependencies step  
-> Read Required, Optional, and Missing  
-> Click Add required to add missing entitled dependencies  
-> Confirm Missing shows None  
-> Click Preview to inspect the resulting navigation, then Close preview  
-> Click Save draft  
-> The message Draft saved. Live access is unchanged. appears  
-> Click Next or Review changes  

Buttons: Add required; Back to modules; Preview; Close preview; Save draft; Discard changes; Resume; Reload current draft; Review changes

Fields: None.

Result: The selection and current builder step are stored for this business.

- Alternative paths
  - Discard changes deletes the saved draft after confirmation and leaves live records unchanged.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) Missing mandatory dependency in the draft -> Open dependencies and click Add required, then Save draft.
  - [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) Stale draft -> Click Reload current draft and reapply the change.

</details>

<a id="bz-03-6"></a>
### BZ-03.6 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-048, MOD-049, MOD-050, MOD-057, and MOD-001.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-03-7"></a>
### BZ-03.7 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Apply setup allowlist to receive property.configure.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-03-8"></a>
### BZ-03.8 Create and activate the hotel property

Shared stage [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) · Hotel Configuration Administrator · `/hotel/properties` · 13. Industry-specific configuration

<details><summary>Show the ST-18 action sequence</summary>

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

Buttons: Create; Save; Open; Edit; Activate; Deactivate

Fields: Property name (required, 2 to 80 characters); Business (read-only); Site (required); Timezone (required); Currency (read-only).

Result: The property is created and activated. Activation initializes the business date once to the demonstration date 2026-12-27.

- Exception and recovery paths
  - [EX-32](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-32) Property setup without permission or module -> Activate MOD-001 and grant property.configure.
  - [EX-33](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-33) Invalid property -> Select a site in this business or edit the existing property.

</details>

<a id="bz-03-9"></a>
### BZ-03.9 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-002 now that the property is ACTIVE.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-03-10"></a>
### BZ-03.10 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Save Hotel configuration administrator with property.configure and rooms.configure and assign it to the administrator.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-03-11"></a>
### BZ-03.11 Create hotel buildings and floors

Shared stage [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) · Hotel Configuration Administrator · `/hotel/locations` · 13. Industry-specific configuration

<details><summary>Show the ST-19 action sequence</summary>

Select Hotel locations  
-> Enter Location name for a building  
-> Keep Location type Building and select Site  
-> Click Save location  
-> Enter a floor name and set Location type Floor  
-> Choose the building in Parent location  
-> Click Save location  
-> The floor appears in the locations table  

Buttons: Save location

Fields: Location name (required); Location type (Building, Floor, Area); Site (required); Parent location (required for a floor); Active (default on).

Result: Buildings and floors are stored in the shared location hierarchy.

- Exception and recovery paths
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent -> Create the building first and select a valid parent on the same site.

</details>

<a id="bz-03-12"></a>
### BZ-03.12 Create accommodation types

Shared stage [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) · Hotel Configuration Administrator · `/hotel/accommodation` · 13. Industry-specific configuration

<details><summary>Show the ST-20 action sequence</summary>

Select Accommodation types  
-> Enter Accommodation code and Accommodation name  
-> Click Save accommodation  
-> The message Accommodation type saved appears  

Buttons: Save accommodation

Fields: Accommodation code (required); Accommodation name (required).

Result: An accommodation type is stored.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-03-13"></a>
### BZ-03.13 Create room types and capacity

Shared stage [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) · Hotel Configuration Administrator · `/hotel/room-types → /hotel/room-types/:id/capacity` · 13. Industry-specific configuration

**In this journey:** MOD-002 and rooms.configure are already in place.

<details><summary>Show the ST-21 action sequence</summary>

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

Buttons: Save room type; Complete capacity; Save capacity; Cancel; Back to readiness

Fields: Room type code, Name, Category, Accommodation type (required). Maximum adults, Maximum children, Maximum occupancy (required); Enforce capacity (switch); Room override (switch); Room (conditional on Room override).

Result: A room type and its occupancy capacity are stored. No room is created.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.
  - [EX-35](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-35) Invalid capacity -> Correct the counts and click Save capacity.

</details>

<a id="bz-03-14"></a>
### BZ-03.14 Create rooms and amenities

Shared stage [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) · Hotel Configuration Administrator · `/hotel/rooms; /hotel/amenities` · 13. Industry-specific configuration

<details><summary>Show the ST-22 action sequence</summary>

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

Buttons: Save room; Edit; Save amenity; Save assignment; Apply restriction; Clear restriction

Fields: Room number, Room type, Floor (required); Active (switch). Amenity code, Amenity name (required); applies-to choice Room or Room type.

Result: A physical room is stored with housekeeping condition UNCONFIGURED. Amenity assignment does not change inventory counts.

- Alternative paths
  - Open a room number to reach /hotel/rooms/:id, enter Reason, and click Apply restriction to place a local hold. Clear restriction removes it and keeps history.
  - Sidebar → Room board shows the room inventory with Add room and Edit room.
- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-03-15"></a>
### BZ-03.15 Create and activate a rate plan

Shared stage [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) · Hotel Configuration Administrator · `/hotel/rate-plans → /hotel/rate-plans/:id` · 13. Industry-specific configuration

<details><summary>Show the ST-23 action sequence</summary>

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

Buttons: Create; Save draft; Open; Save plan; Save pricing; Save schedule amount; Activate; Attach package

Fields: Rate plan code, Rate plan name, Sell from, Sell to, Eligible room types (required); Property (read-only). Pricing: Room type, Stay from, Stay to, Nightly amount (required). Package: Package code, Package name, Inclusion, Supplement, Charge basis.

Result: A priced rate plan becomes active.

- Exception and recovery paths
  - [EX-36](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-36) Rate plan activation refused -> Add or correct pricing on the Pricing tab and activate again.
  - [EX-37](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-37) Package on a draft rate plan -> Activate the plan first.

</details>

<a id="bz-03-16"></a>
### BZ-03.16 Set availability and restrictions

Shared stage [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) · Hotel Configuration Administrator · `/hotel/availability` · 13. Industry-specific configuration

<details><summary>Show the ST-24 action sequence</summary>

Select Availability  
-> In Set sell limit, select Room type  
-> Enter Date as the property business date  
-> Enter Sell limit  
-> Click Save sell limit  
-> The message Sell limit saved appears  
-> Choose the same date and room type in the review controls to see Physical count, Sell limit, and Available inventory  
-> Optionally in Restriction select Rate plan, Room type, Date, Restriction, and Nights and click Save restriction  
-> Open sidebar → Rates & availability to review the calendar  

Buttons: Save sell limit; Save restriction; Edit restriction; Clear restriction; Edit date or range; Save selection

Fields: Room type, Date, Sell limit (required); Reason (required when changing a saved limit). Restriction: Rate plan, Room type, Date, Restriction (required); Nights (conditional).

Result: A sell limit is stored. Readiness looks for a sell limit on the business date.

- Alternative paths
  - On Rates & availability, Edit date or range → Save selection changes prices for the chosen plan, room types, and dates.
- Exception and recovery paths
  - [EX-38](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-38) Rejected sell limit and configuration exception -> Open Configuration exceptions → Open related setting, save a valid limit, then click Resolve.

</details>

<a id="bz-03-17"></a>
### BZ-03.17 Save reservation, group, and property policies

Shared stage [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) · Hotel Configuration Administrator · `/hotel/reservation-policies; /hotel/group-policy; /hotel/property-policies` · 13. Industry-specific configuration

<details><summary>Show the ST-25 action sequence</summary>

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

Buttons: Save; Cancel

Fields: Reservation: Allow reinstatement; Reinstatement cutoff hours (conditional); Fields changeable after confirmation (required); Guarantee required; Post no-show charge. Group: Group block must stay within sell limit; Allow group overbooking; Extra rooms allowed (conditional); Policy note (optional). Property: Inspection required; Not-ready arrival handling; Out of service remains sellable; Out of order remains sellable; Early check-in allowed; Early check-in hour (conditional); Standard check-in time and Standard checkout time (required); Unsettled folio blocks checkout.

Result: Policies are stored for later operations. No reservation, group block, room change, or charge is created.

- Alternative paths
  - Seven-room preview on Group inventory policy shows whether a seven-room block would be allowed for a chosen room type and date.
- Exception and recovery paths
  - [EX-39](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-39) Incomplete policy -> Complete the field and save again.

</details>

<a id="bz-03-18"></a>
### BZ-03.18 Configure housekeeping

Shared stage [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) · Hotel Configuration Administrator · `/hk/configuration; /hk/checklists` · 13. Industry-specific configuration

<details><summary>Show the ST-26 action sequence</summary>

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

Buttons: Add housekeeping.configure; Save demonstration codes; Save status; Save schedule; Save priority; Add item; Move up; Move down; Remove; Preview; Save checklist

Fields: Status code, Status label, Meaning (required); Schedule name, Generate when (required), Room type (optional); Priority code, Priority label, Board order (required); Checklist name, Room type, and at least one item (required).

Result: Housekeeping configuration is stored. No cleaning job is created.

- Alternative paths
  - Save demonstration codes stores the sample codes, departure schedule, and priorities in one action.
- Exception and recovery paths
  - [EX-40](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-40) Invalid housekeeping checklist -> Fill the item or correct the order and save.

</details>

<a id="bz-03-19"></a>
### BZ-03.19 Create charge types

Shared stage [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) · Hotel Configuration Administrator · `/folio/charge-types` · 13. Industry-specific configuration

<details><summary>Show the ST-27 action sequence</summary>

Activate MOD-004 and then MOD-005 in Solution builder  
-> Select Charge types, which now appears in the sidebar  
-> Click Add folio.configure  
-> Enter Charge type code and Charge type name  
-> Enter Default amount or leave it blank  
-> Leave Active on  
-> Click Save charge type  
-> The message Charge type saved. No posting was created. appears  

Buttons: Add folio.configure; Save charge type

Fields: Charge type code (required); Charge type name (required); Default amount (optional); Currency (read-only); Active (switch).

Result: A charge type is stored for later folio use.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-03-20"></a>
### BZ-03.20 Register people and housekeeping eligibility

Shared stage [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) · First Customer Administrator · `/organization/people; /hk/personnel` · 14. Employee registration

<details><summary>Show the ST-28 action sequence</summary>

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

Buttons: Save person; Open; Edit; Deactivate; Make eligible; Remove eligibility; Open People

Fields: Person identifier, Display name, Property, Department (required); Business (read-only); Active (switch).

Result: A minimum employee record is created without a login. Eligibility marks attendants for later assignment.

- Exception and recovery paths
  - [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) Duplicate employee identifier -> Use another identifier or edit the existing person.
  - [EX-41](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-41) Ineligible housekeeping person -> Activate the person or choose a person on this property.

</details>

<a id="bz-03-21"></a>
### BZ-03.21 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Create Reservation clerk with reservations.manage.

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-03-22"></a>
### BZ-03.22 Check readiness and mark ready

Shared stage [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) · First Customer Administrator · `/readiness or /hotel/readiness` · 16. Operational readiness

<details><summary>Show the ST-30 action sequence</summary>

Open Readiness  
-> Review the passed and failed counts  
-> Click Failed only to list blockers  
-> Click Fix &lt;check&gt; or Open record on a failed check  
-> Correct the record on that screen and return to readiness  
-> Click Recheck  
-> When every applicable check passes, click Mark ready  
-> Confirm Mark ready in the Mark ready? dialog  
-> The message Marked ready. Activation is a separate decision. appears  

Buttons: Failed only; Show all checks; Recheck; Management summary; Developer evidence; Open record; Fix &lt;check&gt;; Mark ready

Fields: None.

Result: Readiness is recorded with a fingerprint of the evaluated records.

- Exception and recovery paths
  - [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) Incomplete workspace readiness -> Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck.
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-03-23"></a>
### BZ-03.23 Activate the workspace

Shared stage [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) · First Customer Administrator · `/readiness or /hotel/readiness` · 17. Workspace activation

<details><summary>Show the ST-31 action sequence</summary>

On readiness, click Activate workspace  
-> Confirm Activate workspace in the Activate workspace? dialog  
-> The system rechecks readiness against the stored fingerprint  
-> The message Workspace is Active. appears  

Buttons: Activate workspace

Fields: None.

Result: The workspace becomes active, which allows operational invitations and operational commands.

- Exception and recovery paths
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-03-24"></a>
### BZ-03.24 Create and invite an operational user

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-03-25"></a>
### BZ-03.25 Accept the operational invitation

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-03-26"></a>
### BZ-03.26 Assign the operational role

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-03-27"></a>
### BZ-03.27 Operational employee signs in

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

**In this journey:** Lands directly on Reservation workspace.

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> A reservation clerk lands on Reservation workspace  

Buttons: Sign in

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-03-28"></a>
### BZ-03.28 Open the reservation workspace

Shared stage [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) · Operational employee · `/reservations` · 20. First successful operational action

<details><summary>Show the ST-36 action sequence</summary>

Open Reservation workspace  
-> The page shows the employee, business, property, and business date  
-> The first authorized access is recorded  
-> The administrator can see First authorized access in Readiness → Management summary  
-> **[OUTSIDE SIMULATION]** Creating a reservation is outside this simulation and outside Tranche B  

Buttons: Reservation workspace; Open reservation workspace

Fields: None.

Result: The authorized reservation home is displayed and the first access is audited.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.

</details>

<a id="bz-03-29"></a>
### BZ-03.29 Confirm attendance is not part of the business

Stage category: 16. Operational readiness

Open Readiness  
-> Attendance module, Attendance policy, and Minimum employee are not applicable  
-> An operational user without attendance.clock.execute cannot open /clock  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Readiness |
| Navigation path | Sidebar → Readiness |
| Route URL | `/readiness` |
| Buttons | Show all checks |
| Form fields | None. |
| Selection criteria | Hotel-only selection. |
| Validation rules | Attendance checks apply only when MOD-031 is selected or active. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | Only hotel and organization checks apply. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /readiness |
| Next responsible actor | First Customer Administrator |
| Completion condition | Only hotel and organization checks apply. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Configuration scenario C verified entitlement only
- **Source files:** src/store/readiness.ts; src/auth/access.ts

</details>

**Completion:** The reservation clerk opens the authorized reservation workspace.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-00 to CJ-36 used a hotel-only configuration; WF-17 to WF-22 on Harbor
- **Source files:** src/data/harborSeed.ts; src/store/readiness.ts
- **Known issues:** [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-38](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-38), [BUG-019](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-019), [BUG-014](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-014), [LIM-37](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-37), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

[Back to index](#index)

<a id="bz-04"></a>
## BZ-04 Hotel Management with Attendance

**Actor:** Platform Superadmin, First Customer Administrator, Hotel Configuration Administrator, Operational employee  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-41](ONBOARDING_FLOW_DIAGRAMS.md#dg-41)  

One hotel business that also records attendance. Both readiness sets apply.

**Sequence**

[ST-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-01) Discovery and entry  
-> [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02) Publish the module catalog  
-> [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) Register the customer and record the initial entitlement  
-> [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) Accept the first-administrator invitation  
-> [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05) Activate the tenant  
-> [ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06) First administrator signs in  
-> [ST-07](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-07) Save the company profile  
-> [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) Create the business  
-> [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) Create a site and locations  
-> [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) Choose a workspace template or start blank  
-> [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) Select management systems  
-> [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) Select modules and submodules  
-> [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) Resolve dependencies and save the draft  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) Create and activate the hotel property  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) Create hotel buildings and floors  
-> [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) Create accommodation types  
-> [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) Create room types and capacity  
-> [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) Create rooms and amenities  
-> [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) Create and activate a rate plan  
-> [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) Set availability and restrictions  
-> [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) Save reservation, group, and property policies  
-> [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) Configure housekeeping  
-> [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) Create charge types  
-> [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) Register people and housekeeping eligibility  
-> [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) Configure the attendance policy  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> **[BLOCKED TRANSITION]** [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) Open the reservation workspace  
-> [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) Clock in

<a id="bz-04-1"></a>
### BZ-04.1 Discovery and entry

Shared stage [ST-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-01) · Platform Superadmin · `/` · 1. Discovery and entry

<details><summary>Show the ST-01 action sequence</summary>

Open the WorkzenX application  
-> The Welcome to WorkzenX dialog appears on the first visit  
-> Click Start exploring to dismiss the dialog  
-> The Harborline demonstration opens as Company Admin  
-> Click Demo tools in the header  
-> Select Start clean onboarding  
-> Confirm Start clean onboarding in the Start clean onboarding? dialog  
-> The clean scenario loads with Amina Rahman as System Super Admin, seeded plans, and a draft module catalog  
-> Tenant portfolio opens at /m/tenants with No tenants in this view.  

Buttons: Start exploring; Demo tools; Start clean onboarding

Fields: None.

Result: The current scenario is stored aside and the clean scenario is loaded. Any signed-in session is cleared.

- Alternative paths
  - To explore an already operating company, stay in the Harborline demonstration and use the Actor switcher ([AC-20](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-20)).
  - To begin at hotel configuration, choose Demo tools → Start Harbor hotel configuration → Start Harbor. Nadia Islam is signed in and Solution builder opens ([BZ-03](#bz-03)).
- Exception and recovery paths
  - [EX-01](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-01) Interrupted onboarding -> Reopen the application. Use Resume draft on Workspace setup to return to the saved builder step.

</details>

<a id="bz-04-2"></a>
### BZ-04.2 Publish the module catalog

Shared stage [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02) · Platform Superadmin · `/m/catalogModules` · 1. Discovery and entry

**In this journey:** Publish MOD-001 through MOD-006, MOD-031, and the shared services MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, and MOD-057.

<details><summary>Show the ST-02 action sequence</summary>

Select Module catalog in the sidebar  
-> Optionally filter Publication state to Draft  
-> Click Preview on a module row  
-> Review Module, Name, Publication state, Dependencies, and What publication does  
-> Click Publish  
-> Confirm Publish in the Publish &lt;module&gt;? dialog  
-> The message &lt;module&gt; published appears and the module state becomes PUBLISHED  
-> Repeat for every module and shared service the customer will receive  

Buttons: Preview; Publish; Close; Return to draft

Fields: Publication state filter (optional). Return reason (required only for Return to draft).

Result: The module becomes selectable for customer entitlement. No tenant is created and nothing is activated.

- Exception and recovery paths
  - [EX-02](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-02) Catalog module cannot be published -> Refresh the catalog and preview the module again.

</details>

<a id="bz-04-3"></a>
### BZ-04.3 Register the customer and record the initial entitlement

Shared stage [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) · Platform Superadmin · `/m/tenants → /m/tenants/register` · 2. Customer registration and SaaS provisioning; 3. Commercial entitlement configuration

**In this journey:** Select MOD-001 through MOD-006, MOD-031, and the shared services MOD-048, MOD-049, MOD-050, MOD-052, MOD-053, and MOD-057.

<details><summary>Show the ST-03 action sequence</summary>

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

Buttons: Register customer; Continue; Back; Edit; Cancel; Discard

Fields: Customer name (required); Primary contact (required); First administrator email (required); Plan reference (optional); Published modules (required multi-select).

Result: One operation creates the tenant, records its entitlement, and issues the first-administrator invitation. Business modules remain inactive.

- Alternative paths
  - Click Edit beside Customer or Modules on Review to return to that step.
  - Click Cancel on Customer details and confirm Discard to abandon the registration.
  - In the Harborline demonstration, Provision tenant (/m/tenants/new) creates a legacy tenant record instead of the SaaS onboarding record.
- Exception and recovery paths
  - [EX-03](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-03) Missing required registration information -> Complete the highlighted field and click Continue.
  - [EX-04](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-04) Duplicate customer -> Open the existing tenant from Tenant portfolio, or click Edit beside Customer and change the name.
  - [EX-05](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-05) Missing entitlement or shared services at registration -> Click Edit beside Modules, add the missing modules and shared services, and register again.
  - [EX-06](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-06) Entitlement recording fails -> Retry Register customer.

</details>

<a id="bz-04-4"></a>
### BZ-04.4 Accept the first-administrator invitation

Shared stage [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) · First Customer Administrator · `/platform/invitations → /invite/:token` · 4. Invitation and account activation

<details><summary>Show the ST-04 action sequence</summary>

Click Demo tools and select Simulated invitation inbox  
-> Click Open simulated invitation beside the first-administrator invitation  
-> Accept first-administrator invitation opens with Email locked  
-> Confirm or edit Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated confirms the administrator account is Active  
-> Click Continue to sign in  
-> **[HANDOFF]** The Platform Superadmin can now activate the tenant  

Buttons: Open simulated invitation; Accept invitation; Continue to sign in

Fields: Email (read-only); Display name (required); Demo credential (required); Confirm demo credential (required).

Result: The account is activated and receives setup authority core.tenant.configure, core.user.create, and core.role.manage. The tenant is not activated.

- Alternative paths
  - On tenant detail, the Open link beside the First administrator active milestone also opens the invitation.
- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.

</details>

<a id="bz-04-5"></a>
### BZ-04.5 Activate the tenant

Shared stage [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05) · Platform Superadmin · `/m/tenants/:id` · 2. Customer registration and SaaS provisioning

<details><summary>Show the ST-05 action sequence</summary>

Open the tenant from Tenant portfolio  
-> Confirm Administrator state is ACTIVE and Next required action is Activate tenant  
-> Click Activate tenant  
-> Confirm Activate tenant in the Activate tenant? dialog  
-> The message Tenant activated appears and the lifecycle becomes ACTIVE  
-> **[HANDOFF]** The First Customer Administrator can now complete company setup  

Buttons: Activate tenant; Back to portfolio

Fields: None.

Result: The tenant becomes Active and a notification is stored for the first administrator. Company, business, and workspace setup are not required first.

- Exception and recovery paths
  - [EX-11](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-11) Tenant activation before acceptance -> The first administrator accepts the invitation.
  - [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) Suspended or inactive tenant -> Click Restore on tenant detail.

</details>

<a id="bz-04-6"></a>
### BZ-04.6 First administrator signs in

Shared stage [ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06) · First Customer Administrator · `/sign-in` · 5. Authentication and login

<details><summary>Show the ST-06 action sequence</summary>

Open Sign in  
-> Enter Email  
-> Enter Demo credential  
-> Click Sign in  
-> The system checks the first-administrator account and tenant state  
-> A first-admin session is stored  
-> Administrator account is Active opens at /onboarding/ready  
-> Click Open company setup  

Buttons: Sign in; Open company setup; Return to the demo workspace

Fields: Email (required); Demo credential (required).

Result: The session is stored in the browser and the first-administrator navigation is shown.

- Alternative paths
  - The administrator may sign in before tenant activation. Company setup opens, but Save company stays disabled until the tenant is ACTIVE.
- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) Suspended or inactive tenant -> Click Restore on tenant detail.

</details>

<a id="bz-04-7"></a>
### BZ-04.7 Save the company profile

Shared stage [ST-07](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-07) · First Customer Administrator · `/company` · 6. Company and organizational setup

<details><summary>Show the ST-07 action sequence</summary>

Open Company setup  
-> Enter Company name  
-> Select Timezone  
-> Optionally enter Legal entity name  
-> Turn on Enable organization structure  
-> Click Save company  
-> The message Company profile saved appears  
-> Company overview opens and shows Company, Tenant, Legal entity, Timezone, and Organization structure  

Buttons: Save company; Edit company; Create business

Fields: Company name (required, up to 160 characters); Timezone (required); Legal entity name (optional); Enable organization structure (switch, off by default).

Result: The company record is created and linked to the tenant. A legal entity is stored when a name is entered.

- Exception and recovery paths
  - [EX-13](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-13) Company setup before tenant activation -> The Platform Superadmin activates the tenant.

</details>

<a id="bz-04-8"></a>
### BZ-04.8 Create the business

Shared stage [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) · First Customer Administrator · `/company/overview → /businesses/new` · 7. Business and location creation

**In this journey:** Choose Business type Hotel.

<details><summary>Show the ST-08 action sequence</summary>

Click Create business  
-> Enter Business name  
-> Select Business type  
-> Optionally enter Local business code or choose an Existing site  
-> Click Save business  
-> The message &lt;business&gt; created in Setup appears  
-> The new business becomes the current context  
-> Business detail opens and reports that the business has no sites yet  

Buttons: Create business; Save business; Cancel

Fields: Business name (required); Business type (required); Local business code (optional); Existing site (optional).

Result: A business, an unstarted workspace, and a setup membership for the administrator are created.

- Exception and recovery paths
  - [EX-15](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-15) Business before company profile -> Save the company profile.
  - [EX-16](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-16) Duplicate business name -> Open the existing business or enter another name.

</details>

<a id="bz-04-9"></a>
### BZ-04.9 Create a site and locations

Shared stage [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) · First Customer Administrator · `/businesses/:id → /m/sites/new` · 7. Business and location creation

<details><summary>Show the ST-09 action sequence</summary>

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

Buttons: New site; Create; Add location; Confirm move; Remove site

Fields: Site code (required, up to 20); Site name (required, up to 120); Timezone (required); Currency (optional: BDT, USD, AED, GBP); Address (optional); Active (switch). Location name (required); Type (default Building); Parent (conditional); Active (default on).

Result: An active site and its location hierarchy are stored for this business.

- Alternative paths
  - On site detail, Location hierarchy → Add location offers Building, Floor, Zone, Room, and Space.
  - Select a location in Organization and use New parent → Confirm move to relocate it.
  - Remove site deletes an unreferenced site.
- Exception and recovery paths
  - [EX-17](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-17) Site cannot be created -> Enable organization structure in Company setup or choose another site code.
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent -> Create the building first and select a valid parent on the same site.

</details>

<a id="bz-04-10"></a>
### BZ-04.10 Choose a workspace template or start blank

Shared stage [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) · First Customer Administrator · `/businesses/:id/setup` · 8. Workspace template selection

**In this journey:** Apply the Hotel template.

<details><summary>Show the ST-10 action sequence</summary>

Open the business and click Configure workspace  
-> Review the published templates on the Start from template tab  
-> Click Preview on a template to inspect its systems and menu tree  
-> Click Cancel preview  
-> Click Apply template on Hotel or Attendance only  
-> The message Template copied into an editable draft. Modules were not activated. appears  
-> Solution builder opens with the copied draft  

Buttons: Start blank; Resume draft; Open proposed changes; Preview; Cancel preview; Apply template

Fields: Search templates (optional).

Result: An editable draft is stored for this business. No module is activated and no role is granted.

- Alternative paths
  - Click Start blank to create an empty draft ([BZ-05](#bz-05)).
  - Click Resume draft to reopen a saved draft.
- Exception and recovery paths
  - [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) Existing draft replacement -> Confirm to replace, or cancel and use Resume draft.
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced -> Click Open proposed changes and edit the draft in Solution builder.

</details>

<a id="bz-04-11"></a>
### BZ-04.11 Select management systems

Shared stage [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) · First Customer Administrator · `/businesses/:id/builder or /solution` · 9. Management system selection

**In this journey:** Also select Attendance.

<details><summary>Show the ST-11 action sequence</summary>

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

Buttons: Select; Next; Back; Save draft; Preview

Fields: Search solution (optional); Select checkbox per system.

Result: The draft selection changes on screen only until Save draft.

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.

</details>

<a id="bz-04-12"></a>
### BZ-04.12 Select modules and submodules

Shared stage [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) · First Customer Administrator · `/businesses/:id/builder` · 10. Module and submodule configuration

**In this journey:** Include MOD-048, MOD-057, and SUB-0046.

<details><summary>Show the ST-12 action sequence</summary>

On modules, review each module's Entitlement, State, and Required by  
-> Check Include in draft for each module and shared service to use  
-> Click a module name to read its purpose and dependencies  
-> Click Next  
-> On submodules, check Select submodule for SUB-0046 Clock events when attendance is used  
-> Optionally select SUB-0047 Attendance corrections  
-> Click Next  

Buttons: Include in draft; Select submodule; Next; Keep module; Remove from draft

Fields: Include in draft and Select submodule checkboxes.

Result: The draft selection is updated.

- Alternative paths
  - Removing a shared or depended-on module opens Remove shared module. Choose Keep module or Remove from draft.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) Locked mandatory dependency -> Remove the dependent module first if the service is not wanted.

</details>

<a id="bz-04-13"></a>
### BZ-04.13 Resolve dependencies and save the draft

Shared stage [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) · First Customer Administrator · `/businesses/:id/builder` · 11. Dependency resolution

<details><summary>Show the ST-13 action sequence</summary>

Open the dependencies step  
-> Read Required, Optional, and Missing  
-> Click Add required to add missing entitled dependencies  
-> Confirm Missing shows None  
-> Click Preview to inspect the resulting navigation, then Close preview  
-> Click Save draft  
-> The message Draft saved. Live access is unchanged. appears  
-> Click Next or Review changes  

Buttons: Add required; Back to modules; Preview; Close preview; Save draft; Discard changes; Resume; Reload current draft; Review changes

Fields: None.

Result: The selection and current builder step are stored for this business.

- Alternative paths
  - Discard changes deletes the saved draft after confirmation and leaves live records unchanged.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) Missing mandatory dependency in the draft -> Open dependencies and click Add required, then Save draft.
  - [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) Stale draft -> Click Reload current draft and reapply the change.

</details>

<a id="bz-04-14"></a>
### BZ-04.14 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate the shared services, MOD-001, MOD-031, and SUB-0046.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-04-15"></a>
### BZ-04.15 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Apply setup allowlist for property and attendance setup permissions.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-04-16"></a>
### BZ-04.16 Create and activate the hotel property

Shared stage [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) · Hotel Configuration Administrator · `/hotel/properties` · 13. Industry-specific configuration

<details><summary>Show the ST-18 action sequence</summary>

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

Buttons: Create; Save; Open; Edit; Activate; Deactivate

Fields: Property name (required, 2 to 80 characters); Business (read-only); Site (required); Timezone (required); Currency (read-only).

Result: The property is created and activated. Activation initializes the business date once to the demonstration date 2026-12-27.

- Exception and recovery paths
  - [EX-32](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-32) Property setup without permission or module -> Activate MOD-001 and grant property.configure.
  - [EX-33](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-33) Invalid property -> Select a site in this business or edit the existing property.

</details>

<a id="bz-04-17"></a>
### BZ-04.17 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-002.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-04-18"></a>
### BZ-04.18 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Include attendance.policy.manage and attendance.employee.manage on the configuration role so they are kept after assignment.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-04-19"></a>
### BZ-04.19 Create hotel buildings and floors

Shared stage [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) · Hotel Configuration Administrator · `/hotel/locations` · 13. Industry-specific configuration

<details><summary>Show the ST-19 action sequence</summary>

Select Hotel locations  
-> Enter Location name for a building  
-> Keep Location type Building and select Site  
-> Click Save location  
-> Enter a floor name and set Location type Floor  
-> Choose the building in Parent location  
-> Click Save location  
-> The floor appears in the locations table  

Buttons: Save location

Fields: Location name (required); Location type (Building, Floor, Area); Site (required); Parent location (required for a floor); Active (default on).

Result: Buildings and floors are stored in the shared location hierarchy.

- Exception and recovery paths
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent -> Create the building first and select a valid parent on the same site.

</details>

<a id="bz-04-20"></a>
### BZ-04.20 Create accommodation types

Shared stage [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) · Hotel Configuration Administrator · `/hotel/accommodation` · 13. Industry-specific configuration

<details><summary>Show the ST-20 action sequence</summary>

Select Accommodation types  
-> Enter Accommodation code and Accommodation name  
-> Click Save accommodation  
-> The message Accommodation type saved appears  

Buttons: Save accommodation

Fields: Accommodation code (required); Accommodation name (required).

Result: An accommodation type is stored.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-04-21"></a>
### BZ-04.21 Create room types and capacity

Shared stage [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) · Hotel Configuration Administrator · `/hotel/room-types → /hotel/room-types/:id/capacity` · 13. Industry-specific configuration

<details><summary>Show the ST-21 action sequence</summary>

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

Buttons: Save room type; Complete capacity; Save capacity; Cancel; Back to readiness

Fields: Room type code, Name, Category, Accommodation type (required). Maximum adults, Maximum children, Maximum occupancy (required); Enforce capacity (switch); Room override (switch); Room (conditional on Room override).

Result: A room type and its occupancy capacity are stored. No room is created.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.
  - [EX-35](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-35) Invalid capacity -> Correct the counts and click Save capacity.

</details>

<a id="bz-04-22"></a>
### BZ-04.22 Create rooms and amenities

Shared stage [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) · Hotel Configuration Administrator · `/hotel/rooms; /hotel/amenities` · 13. Industry-specific configuration

<details><summary>Show the ST-22 action sequence</summary>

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

Buttons: Save room; Edit; Save amenity; Save assignment; Apply restriction; Clear restriction

Fields: Room number, Room type, Floor (required); Active (switch). Amenity code, Amenity name (required); applies-to choice Room or Room type.

Result: A physical room is stored with housekeeping condition UNCONFIGURED. Amenity assignment does not change inventory counts.

- Alternative paths
  - Open a room number to reach /hotel/rooms/:id, enter Reason, and click Apply restriction to place a local hold. Clear restriction removes it and keeps history.
  - Sidebar → Room board shows the room inventory with Add room and Edit room.
- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-04-23"></a>
### BZ-04.23 Create and activate a rate plan

Shared stage [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) · Hotel Configuration Administrator · `/hotel/rate-plans → /hotel/rate-plans/:id` · 13. Industry-specific configuration

<details><summary>Show the ST-23 action sequence</summary>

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

Buttons: Create; Save draft; Open; Save plan; Save pricing; Save schedule amount; Activate; Attach package

Fields: Rate plan code, Rate plan name, Sell from, Sell to, Eligible room types (required); Property (read-only). Pricing: Room type, Stay from, Stay to, Nightly amount (required). Package: Package code, Package name, Inclusion, Supplement, Charge basis.

Result: A priced rate plan becomes active.

- Exception and recovery paths
  - [EX-36](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-36) Rate plan activation refused -> Add or correct pricing on the Pricing tab and activate again.
  - [EX-37](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-37) Package on a draft rate plan -> Activate the plan first.

</details>

<a id="bz-04-24"></a>
### BZ-04.24 Set availability and restrictions

Shared stage [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) · Hotel Configuration Administrator · `/hotel/availability` · 13. Industry-specific configuration

<details><summary>Show the ST-24 action sequence</summary>

Select Availability  
-> In Set sell limit, select Room type  
-> Enter Date as the property business date  
-> Enter Sell limit  
-> Click Save sell limit  
-> The message Sell limit saved appears  
-> Choose the same date and room type in the review controls to see Physical count, Sell limit, and Available inventory  
-> Optionally in Restriction select Rate plan, Room type, Date, Restriction, and Nights and click Save restriction  
-> Open sidebar → Rates & availability to review the calendar  

Buttons: Save sell limit; Save restriction; Edit restriction; Clear restriction; Edit date or range; Save selection

Fields: Room type, Date, Sell limit (required); Reason (required when changing a saved limit). Restriction: Rate plan, Room type, Date, Restriction (required); Nights (conditional).

Result: A sell limit is stored. Readiness looks for a sell limit on the business date.

- Alternative paths
  - On Rates & availability, Edit date or range → Save selection changes prices for the chosen plan, room types, and dates.
- Exception and recovery paths
  - [EX-38](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-38) Rejected sell limit and configuration exception -> Open Configuration exceptions → Open related setting, save a valid limit, then click Resolve.

</details>

<a id="bz-04-25"></a>
### BZ-04.25 Save reservation, group, and property policies

Shared stage [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) · Hotel Configuration Administrator · `/hotel/reservation-policies; /hotel/group-policy; /hotel/property-policies` · 13. Industry-specific configuration

<details><summary>Show the ST-25 action sequence</summary>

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

Buttons: Save; Cancel

Fields: Reservation: Allow reinstatement; Reinstatement cutoff hours (conditional); Fields changeable after confirmation (required); Guarantee required; Post no-show charge. Group: Group block must stay within sell limit; Allow group overbooking; Extra rooms allowed (conditional); Policy note (optional). Property: Inspection required; Not-ready arrival handling; Out of service remains sellable; Out of order remains sellable; Early check-in allowed; Early check-in hour (conditional); Standard check-in time and Standard checkout time (required); Unsettled folio blocks checkout.

Result: Policies are stored for later operations. No reservation, group block, room change, or charge is created.

- Alternative paths
  - Seven-room preview on Group inventory policy shows whether a seven-room block would be allowed for a chosen room type and date.
- Exception and recovery paths
  - [EX-39](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-39) Incomplete policy -> Complete the field and save again.

</details>

<a id="bz-04-26"></a>
### BZ-04.26 Configure housekeeping

Shared stage [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) · Hotel Configuration Administrator · `/hk/configuration; /hk/checklists` · 13. Industry-specific configuration

<details><summary>Show the ST-26 action sequence</summary>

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

Buttons: Add housekeeping.configure; Save demonstration codes; Save status; Save schedule; Save priority; Add item; Move up; Move down; Remove; Preview; Save checklist

Fields: Status code, Status label, Meaning (required); Schedule name, Generate when (required), Room type (optional); Priority code, Priority label, Board order (required); Checklist name, Room type, and at least one item (required).

Result: Housekeeping configuration is stored. No cleaning job is created.

- Alternative paths
  - Save demonstration codes stores the sample codes, departure schedule, and priorities in one action.
- Exception and recovery paths
  - [EX-40](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-40) Invalid housekeeping checklist -> Fill the item or correct the order and save.

</details>

<a id="bz-04-27"></a>
### BZ-04.27 Create charge types

Shared stage [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) · Hotel Configuration Administrator · `/folio/charge-types` · 13. Industry-specific configuration

<details><summary>Show the ST-27 action sequence</summary>

Activate MOD-004 and then MOD-005 in Solution builder  
-> Select Charge types, which now appears in the sidebar  
-> Click Add folio.configure  
-> Enter Charge type code and Charge type name  
-> Enter Default amount or leave it blank  
-> Leave Active on  
-> Click Save charge type  
-> The message Charge type saved. No posting was created. appears  

Buttons: Add folio.configure; Save charge type

Fields: Charge type code (required); Charge type name (required); Default amount (optional); Currency (read-only); Active (switch).

Result: A charge type is stored for later folio use.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-04-28"></a>
### BZ-04.28 Register people and housekeeping eligibility

Shared stage [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) · First Customer Administrator · `/organization/people; /hk/personnel` · 14. Employee registration

**In this journey:** The ACTIVE person created on People also satisfies the Minimum employee check.

<details><summary>Show the ST-28 action sequence</summary>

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

Buttons: Save person; Open; Edit; Deactivate; Make eligible; Remove eligibility; Open People

Fields: Person identifier, Display name, Property, Department (required); Business (read-only); Active (switch).

Result: A minimum employee record is created without a login. Eligibility marks attendants for later assignment.

- Exception and recovery paths
  - [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) Duplicate employee identifier -> Use another identifier or edit the existing person.
  - [EX-41](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-41) Ineligible housekeeping person -> Activate the person or choose a person on this property.

</details>

<a id="bz-04-29"></a>
### BZ-04.29 Configure the attendance policy

Shared stage [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) · First Customer Administrator · `/attendance/policies` · 13. Industry-specific configuration

<details><summary>Show the ST-16 action sequence</summary>

Select Attendance setup  
-> In Attendance policy, set Require location  
-> Set Allow correction  
-> Enter Expected sequence rules  
-> Confirm Site timezone Asia/Dhaka  
-> Click Save policy  
-> The message Attendance policy saved. Later clock events use the new policy. appears  

Buttons: Save policy

Fields: Require location (default off); Allow correction (default on); Expected sequence rules (default CLOCK_IN then CLOCK_OUT); Site timezone (Asia/Dhaka).

Result: An active attendance policy is stored for the business site. Require location controls whether clock-in asks for coordinates.

- Exception and recovery paths
  - [EX-29](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-29) Attendance setup without grant -> Apply setup allowlist or assign an attendance administrator role.
  - [EX-30](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-30) Attendance policy refused -> Activate MOD-031 or use a site with the Asia/Dhaka timezone.

</details>

<a id="bz-04-30"></a>
### BZ-04.30 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Create Reservation clerk with reservations.manage and Attendance clerk with attendance.clock.execute.

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-04-31"></a>
### BZ-04.31 Check readiness and mark ready

Shared stage [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) · First Customer Administrator · `/readiness or /hotel/readiness` · 16. Operational readiness

**In this journey:** Both hotel and attendance checks must pass.

<details><summary>Show the ST-30 action sequence</summary>

Open Readiness  
-> Review the passed and failed counts  
-> Click Failed only to list blockers  
-> Click Fix &lt;check&gt; or Open record on a failed check  
-> Correct the record on that screen and return to readiness  
-> Click Recheck  
-> When every applicable check passes, click Mark ready  
-> Confirm Mark ready in the Mark ready? dialog  
-> The message Marked ready. Activation is a separate decision. appears  

Buttons: Failed only; Show all checks; Recheck; Management summary; Developer evidence; Open record; Fix &lt;check&gt;; Mark ready

Fields: None.

Result: Readiness is recorded with a fingerprint of the evaluated records.

- Exception and recovery paths
  - [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) Incomplete workspace readiness -> Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck.
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-04-32"></a>
### BZ-04.32 Activate the workspace

Shared stage [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) · First Customer Administrator · `/readiness or /hotel/readiness` · 17. Workspace activation

<details><summary>Show the ST-31 action sequence</summary>

On readiness, click Activate workspace  
-> Confirm Activate workspace in the Activate workspace? dialog  
-> The system rechecks readiness against the stored fingerprint  
-> The message Workspace is Active. appears  

Buttons: Activate workspace

Fields: None.

Result: The workspace becomes active, which allows operational invitations and operational commands.

- Exception and recovery paths
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-04-33"></a>
### BZ-04.33 Create and invite an operational user

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

**In this journey:** Invite each employee with the intended role.

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-04-34"></a>
### BZ-04.34 Accept the operational invitation

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-04-35"></a>
### BZ-04.35 Assign the operational role

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-04-36"></a>
### BZ-04.36 Operational employee signs in

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> A reservation clerk lands on Reservation workspace  
-> **[BLOCKED]** Other operational roles are also sent to /reservations and see 403 Forbidden ([LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02))  
-> Click Back to My Dashboard or Home to open My Day  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** An attendance employee lands on My Day after business context is resolved (SCR-A06, SCR-A16)  

Buttons: Sign in; Home; Reservation workspace; Back to My Dashboard

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-04-37"></a>
### BZ-04.37 Open the reservation workspace

Shared stage [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) · Operational employee · `/reservations` · 20. First successful operational action

**In this journey:** For the reservation clerk.

<details><summary>Show the ST-36 action sequence</summary>

Open Reservation workspace  
-> The page shows the employee, business, property, and business date  
-> The first authorized access is recorded  
-> The administrator can see First authorized access in Readiness → Management summary  
-> **[OUTSIDE SIMULATION]** Creating a reservation is outside this simulation and outside Tranche B  

Buttons: Reservation workspace; Open reservation workspace

Fields: None.

Result: The authorized reservation home is displayed and the first access is audited.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.

</details>

<a id="bz-04-38"></a>
### BZ-04.38 Clock in

Shared stage [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) · Operational employee · `/ → /clock` · 20. First successful operational action

**In this journey:** For the attendance clerk.

<details><summary>Show the ST-37 action sequence</summary>

Open Home  
-> Click the Clock status card  
-> Clock in / out shows the current state and shift  
-> Confirm Work site  
-> Enter Latitude and Longitude when the policy requires location  
-> Click CLOCK IN  
-> The message CLOCK IN recorded appears  
-> Status becomes CLOCKED IN and BREAK START and CLOCK OUT are offered  
-> The event appears in Today’s events  

Buttons: CLOCK IN; BREAK START; BREAK END; CLOCK OUT; View attendance history

Fields: Work site (required); Latitude and Longitude (conditional on Require location).

Result: An attendance event is recorded and the day's attendance record is recalculated.

- Exception and recovery paths
  - [EX-53](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-53) Inactive module or submodule -> Reactivate MOD-031 and SUB-0046 in Solution builder.
  - [EX-54](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-54) Invalid clock action -> Correct the input or use the offered next action.
  - [EX-55](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-55) Inactive workspace -> Activate the workspace.
  - [EX-61](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-61) Offline clock action -> Sync when online. If the module was deactivated meanwhile, the queued action fails.

</details>

**Completion:** The reservation clerk opens the reservation workspace and the attendance clerk clocks in.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Configuration scenario B verified entitlement and draft inclusion only; the remaining combination is inferred from source
- **Source files:** src/store/readiness.ts; src/store/hotel.ts; src/pages/AccessPages.tsx
- **Known issues:** [LIM-22](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-22), [BUG-015](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-015), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [LIM-09](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-09), [LIM-27](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-27), [LIM-33](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-33), [BUG-011](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-011), [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013), [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006), [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-19](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-19), [LIM-26](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-26), [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-38](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-38), [BUG-019](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-019), [BUG-014](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-014), [LIM-37](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-37), [LIM-16](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-16), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008)

</details>

[Back to index](#index)

<a id="bz-05"></a>
## BZ-05 Blank workspace configuration

**Actor:** First Customer Administrator  
**Workflow type:** Alternative  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-42](ONBOARDING_FLOW_DIAGRAMS.md#dg-42)  

The administrator builds the workspace from an empty draft.

**Sequence**

[BZ-05.1](#bz-05-1) Start a blank workspace  
-> [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) Select management systems  
-> [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) Select modules and submodules  
-> [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) Resolve dependencies and save the draft  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> **[BLOCKED TRANSITION]** [BZ-05.6](#bz-05-6) Continue with the selected business path  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) Create and activate the hotel property  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) Create hotel buildings and floors  
-> [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) Create accommodation types  
-> [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) Create room types and capacity  
-> [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) Create rooms and amenities  
-> [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) Create and activate a rate plan  
-> [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) Set availability and restrictions  
-> [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) Save reservation, group, and property policies  
-> [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) Configure housekeeping  
-> [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) Create charge types  
-> [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) Register people and housekeeping eligibility  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) Open the reservation workspace

<a id="bz-05-1"></a>
### BZ-05.1 Start a blank workspace

Stage category: 8. Workspace template selection

Open the business and click Configure workspace  
-> Click Start blank  
-> Confirm replacement if a draft already exists  
-> Solution builder opens on the systems step with an empty selection  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Business detail |
| Navigation path | Sidebar → Businesses → business → Configure workspace |
| Route URL | `/businesses/:id/setup → /businesses/:id/builder` |
| Buttons | Configure workspace; Start blank |
| Form fields | None. |
| Selection criteria | A business whose workspace is not ACTIVE. |
| Validation rules | An active workspace cannot be replaced. |
| Permissions and prerequisites | core.tenant.configure or core.module.configure. |
| Resulting system action | An empty draft is created. |
| Status changes | Workspace NOT_STARTED → CONFIGURING. |
| Records created or updated | workspaceDrafts created. |
| Next screen | /businesses/:id/setup → /businesses/:id/builder |
| Next responsible actor | First Customer Administrator |
| Completion condition | An empty draft is created. |

- Exception and recovery paths
  - [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) Existing draft replacement: Apply template or Start blank is clicked while a draft exists. -> A Replace draft? confirmation listing affected selections. -> Prevented: Silent replacement of the draft. -> Resolved by: First Customer Administrator -> Recovery: Confirm to replace, or cancel and use Resume draft. -> Resumes at: [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10)
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced: Workspace setup is opened for an ACTIVE workspace. -> Active workspace notice. Start blank and Apply template are disabled. -> Prevented: Replacing the active configuration. -> Resolved by: First Customer Administrator -> Recovery: Click Open proposed changes and edit the draft in Solution builder. -> Resumes at: [BZ-08](#bz-08)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-11; configuration scenario D
- **Source files:** src/pages/SolutionPages.tsx; src/store/workspace.ts

</details>

<a id="bz-05-2"></a>
### BZ-05.2 Select management systems

Shared stage [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) · First Customer Administrator · `/businesses/:id/builder or /solution` · 9. Management system selection

<details><summary>Show the ST-11 action sequence</summary>

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

Buttons: Select; Next; Back; Save draft; Preview

Fields: Search solution (optional); Select checkbox per system.

Result: The draft selection changes on screen only until Save draft.

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.

</details>

<a id="bz-05-3"></a>
### BZ-05.3 Select modules and submodules

Shared stage [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) · First Customer Administrator · `/businesses/:id/builder` · 10. Module and submodule configuration

**In this journey:** Include MOD-048, MOD-049, MOD-050, and MOD-057 for readiness.

<details><summary>Show the ST-12 action sequence</summary>

On modules, review each module's Entitlement, State, and Required by  
-> Check Include in draft for each module and shared service to use  
-> Click a module name to read its purpose and dependencies  
-> Click Next  
-> On submodules, check Select submodule for SUB-0046 Clock events when attendance is used  
-> Optionally select SUB-0047 Attendance corrections  
-> Click Next  

Buttons: Include in draft; Select submodule; Next; Keep module; Remove from draft

Fields: Include in draft and Select submodule checkboxes.

Result: The draft selection is updated.

- Alternative paths
  - Removing a shared or depended-on module opens Remove shared module. Choose Keep module or Remove from draft.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) Locked mandatory dependency -> Remove the dependent module first if the service is not wanted.

</details>

<a id="bz-05-4"></a>
### BZ-05.4 Resolve dependencies and save the draft

Shared stage [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) · First Customer Administrator · `/businesses/:id/builder` · 11. Dependency resolution

<details><summary>Show the ST-13 action sequence</summary>

Open the dependencies step  
-> Read Required, Optional, and Missing  
-> Click Add required to add missing entitled dependencies  
-> Confirm Missing shows None  
-> Click Preview to inspect the resulting navigation, then Close preview  
-> Click Save draft  
-> The message Draft saved. Live access is unchanged. appears  
-> Click Next or Review changes  

Buttons: Add required; Back to modules; Preview; Close preview; Save draft; Discard changes; Resume; Reload current draft; Review changes

Fields: None.

Result: The selection and current builder step are stored for this business.

- Alternative paths
  - Discard changes deletes the saved draft after confirmation and leaves live records unchanged.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) Missing mandatory dependency in the draft -> Open dependencies and click Add required, then Save draft.
  - [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) Stale draft -> Click Reload current draft and reapply the change.

</details>

<a id="bz-05-5"></a>
### BZ-05.5 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-05-6"></a>
### BZ-05.6 Continue with the selected business path

Stage category: 13. Industry-specific configuration

If Attendance was selected, continue with [BZ-01](#bz-01) from [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15)  
-> If Hotel Property Management was selected, continue with [BZ-02](#bz-02) from [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15)  
-> If both were selected, continue with [BZ-04](#bz-04)  
-> The remaining steps trace a blank workspace configured as a hotel  
-> **[BLOCKED]** If only shared services were selected, no employee can be created ([LIM-42](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-42))  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Solution builder |
| Route URL | `/businesses/:id/builder` |
| Buttons | Next; Save draft |
| Form fields | None. |
| Selection criteria | The modules chosen in the draft. |
| Validation rules | The chosen path's prerequisites apply. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | The workspace follows the matching configuration path. |
| Status changes | Workspace CONFIGURING. |
| Records created or updated | Depends on the path. |
| Next screen | /businesses/:id/builder |
| Next responsible actor | First Customer Administrator |
| Completion condition | The workspace follows the matching configuration path. |

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Configuration scenario D verified the draft only
- **Source files:** src/store/readiness.ts
- **Known issues:** [LIM-42](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-42)

</details>

<a id="bz-05-7"></a>
### BZ-05.7 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-048, MOD-049, MOD-050, MOD-057, and MOD-001.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-05-8"></a>
### BZ-05.8 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Apply setup allowlist to receive property.configure.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-05-9"></a>
### BZ-05.9 Create and activate the hotel property

Shared stage [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) · Hotel Configuration Administrator · `/hotel/properties` · 13. Industry-specific configuration

<details><summary>Show the ST-18 action sequence</summary>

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

Buttons: Create; Save; Open; Edit; Activate; Deactivate

Fields: Property name (required, 2 to 80 characters); Business (read-only); Site (required); Timezone (required); Currency (read-only).

Result: The property is created and activated. Activation initializes the business date once to the demonstration date 2026-12-27.

- Exception and recovery paths
  - [EX-32](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-32) Property setup without permission or module -> Activate MOD-001 and grant property.configure.
  - [EX-33](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-33) Invalid property -> Select a site in this business or edit the existing property.

</details>

<a id="bz-05-10"></a>
### BZ-05.10 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-002 now that the property is ACTIVE.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-05-11"></a>
### BZ-05.11 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Save Hotel configuration administrator with property.configure and rooms.configure and assign it to the administrator.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-05-12"></a>
### BZ-05.12 Create hotel buildings and floors

Shared stage [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) · Hotel Configuration Administrator · `/hotel/locations` · 13. Industry-specific configuration

<details><summary>Show the ST-19 action sequence</summary>

Select Hotel locations  
-> Enter Location name for a building  
-> Keep Location type Building and select Site  
-> Click Save location  
-> Enter a floor name and set Location type Floor  
-> Choose the building in Parent location  
-> Click Save location  
-> The floor appears in the locations table  

Buttons: Save location

Fields: Location name (required); Location type (Building, Floor, Area); Site (required); Parent location (required for a floor); Active (default on).

Result: Buildings and floors are stored in the shared location hierarchy.

- Exception and recovery paths
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent -> Create the building first and select a valid parent on the same site.

</details>

<a id="bz-05-13"></a>
### BZ-05.13 Create accommodation types

Shared stage [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) · Hotel Configuration Administrator · `/hotel/accommodation` · 13. Industry-specific configuration

<details><summary>Show the ST-20 action sequence</summary>

Select Accommodation types  
-> Enter Accommodation code and Accommodation name  
-> Click Save accommodation  
-> The message Accommodation type saved appears  

Buttons: Save accommodation

Fields: Accommodation code (required); Accommodation name (required).

Result: An accommodation type is stored.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-05-14"></a>
### BZ-05.14 Create room types and capacity

Shared stage [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) · Hotel Configuration Administrator · `/hotel/room-types → /hotel/room-types/:id/capacity` · 13. Industry-specific configuration

**In this journey:** MOD-002 and rooms.configure are already in place.

<details><summary>Show the ST-21 action sequence</summary>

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

Buttons: Save room type; Complete capacity; Save capacity; Cancel; Back to readiness

Fields: Room type code, Name, Category, Accommodation type (required). Maximum adults, Maximum children, Maximum occupancy (required); Enforce capacity (switch); Room override (switch); Room (conditional on Room override).

Result: A room type and its occupancy capacity are stored. No room is created.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.
  - [EX-35](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-35) Invalid capacity -> Correct the counts and click Save capacity.

</details>

<a id="bz-05-15"></a>
### BZ-05.15 Create rooms and amenities

Shared stage [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) · Hotel Configuration Administrator · `/hotel/rooms; /hotel/amenities` · 13. Industry-specific configuration

<details><summary>Show the ST-22 action sequence</summary>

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

Buttons: Save room; Edit; Save amenity; Save assignment; Apply restriction; Clear restriction

Fields: Room number, Room type, Floor (required); Active (switch). Amenity code, Amenity name (required); applies-to choice Room or Room type.

Result: A physical room is stored with housekeeping condition UNCONFIGURED. Amenity assignment does not change inventory counts.

- Alternative paths
  - Open a room number to reach /hotel/rooms/:id, enter Reason, and click Apply restriction to place a local hold. Clear restriction removes it and keeps history.
  - Sidebar → Room board shows the room inventory with Add room and Edit room.
- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-05-16"></a>
### BZ-05.16 Create and activate a rate plan

Shared stage [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) · Hotel Configuration Administrator · `/hotel/rate-plans → /hotel/rate-plans/:id` · 13. Industry-specific configuration

<details><summary>Show the ST-23 action sequence</summary>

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

Buttons: Create; Save draft; Open; Save plan; Save pricing; Save schedule amount; Activate; Attach package

Fields: Rate plan code, Rate plan name, Sell from, Sell to, Eligible room types (required); Property (read-only). Pricing: Room type, Stay from, Stay to, Nightly amount (required). Package: Package code, Package name, Inclusion, Supplement, Charge basis.

Result: A priced rate plan becomes active.

- Exception and recovery paths
  - [EX-36](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-36) Rate plan activation refused -> Add or correct pricing on the Pricing tab and activate again.
  - [EX-37](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-37) Package on a draft rate plan -> Activate the plan first.

</details>

<a id="bz-05-17"></a>
### BZ-05.17 Set availability and restrictions

Shared stage [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) · Hotel Configuration Administrator · `/hotel/availability` · 13. Industry-specific configuration

<details><summary>Show the ST-24 action sequence</summary>

Select Availability  
-> In Set sell limit, select Room type  
-> Enter Date as the property business date  
-> Enter Sell limit  
-> Click Save sell limit  
-> The message Sell limit saved appears  
-> Choose the same date and room type in the review controls to see Physical count, Sell limit, and Available inventory  
-> Optionally in Restriction select Rate plan, Room type, Date, Restriction, and Nights and click Save restriction  
-> Open sidebar → Rates & availability to review the calendar  

Buttons: Save sell limit; Save restriction; Edit restriction; Clear restriction; Edit date or range; Save selection

Fields: Room type, Date, Sell limit (required); Reason (required when changing a saved limit). Restriction: Rate plan, Room type, Date, Restriction (required); Nights (conditional).

Result: A sell limit is stored. Readiness looks for a sell limit on the business date.

- Alternative paths
  - On Rates & availability, Edit date or range → Save selection changes prices for the chosen plan, room types, and dates.
- Exception and recovery paths
  - [EX-38](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-38) Rejected sell limit and configuration exception -> Open Configuration exceptions → Open related setting, save a valid limit, then click Resolve.

</details>

<a id="bz-05-18"></a>
### BZ-05.18 Save reservation, group, and property policies

Shared stage [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) · Hotel Configuration Administrator · `/hotel/reservation-policies; /hotel/group-policy; /hotel/property-policies` · 13. Industry-specific configuration

<details><summary>Show the ST-25 action sequence</summary>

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

Buttons: Save; Cancel

Fields: Reservation: Allow reinstatement; Reinstatement cutoff hours (conditional); Fields changeable after confirmation (required); Guarantee required; Post no-show charge. Group: Group block must stay within sell limit; Allow group overbooking; Extra rooms allowed (conditional); Policy note (optional). Property: Inspection required; Not-ready arrival handling; Out of service remains sellable; Out of order remains sellable; Early check-in allowed; Early check-in hour (conditional); Standard check-in time and Standard checkout time (required); Unsettled folio blocks checkout.

Result: Policies are stored for later operations. No reservation, group block, room change, or charge is created.

- Alternative paths
  - Seven-room preview on Group inventory policy shows whether a seven-room block would be allowed for a chosen room type and date.
- Exception and recovery paths
  - [EX-39](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-39) Incomplete policy -> Complete the field and save again.

</details>

<a id="bz-05-19"></a>
### BZ-05.19 Configure housekeeping

Shared stage [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) · Hotel Configuration Administrator · `/hk/configuration; /hk/checklists` · 13. Industry-specific configuration

<details><summary>Show the ST-26 action sequence</summary>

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

Buttons: Add housekeeping.configure; Save demonstration codes; Save status; Save schedule; Save priority; Add item; Move up; Move down; Remove; Preview; Save checklist

Fields: Status code, Status label, Meaning (required); Schedule name, Generate when (required), Room type (optional); Priority code, Priority label, Board order (required); Checklist name, Room type, and at least one item (required).

Result: Housekeeping configuration is stored. No cleaning job is created.

- Alternative paths
  - Save demonstration codes stores the sample codes, departure schedule, and priorities in one action.
- Exception and recovery paths
  - [EX-40](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-40) Invalid housekeeping checklist -> Fill the item or correct the order and save.

</details>

<a id="bz-05-20"></a>
### BZ-05.20 Create charge types

Shared stage [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) · Hotel Configuration Administrator · `/folio/charge-types` · 13. Industry-specific configuration

<details><summary>Show the ST-27 action sequence</summary>

Activate MOD-004 and then MOD-005 in Solution builder  
-> Select Charge types, which now appears in the sidebar  
-> Click Add folio.configure  
-> Enter Charge type code and Charge type name  
-> Enter Default amount or leave it blank  
-> Leave Active on  
-> Click Save charge type  
-> The message Charge type saved. No posting was created. appears  

Buttons: Add folio.configure; Save charge type

Fields: Charge type code (required); Charge type name (required); Default amount (optional); Currency (read-only); Active (switch).

Result: A charge type is stored for later folio use.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-05-21"></a>
### BZ-05.21 Register people and housekeeping eligibility

Shared stage [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) · First Customer Administrator · `/organization/people; /hk/personnel` · 14. Employee registration

<details><summary>Show the ST-28 action sequence</summary>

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

Buttons: Save person; Open; Edit; Deactivate; Make eligible; Remove eligibility; Open People

Fields: Person identifier, Display name, Property, Department (required); Business (read-only); Active (switch).

Result: A minimum employee record is created without a login. Eligibility marks attendants for later assignment.

- Exception and recovery paths
  - [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) Duplicate employee identifier -> Use another identifier or edit the existing person.
  - [EX-41](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-41) Ineligible housekeeping person -> Activate the person or choose a person on this property.

</details>

<a id="bz-05-22"></a>
### BZ-05.22 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Traced for a blank workspace configured as a hotel: create Reservation clerk with reservations.manage.

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-05-23"></a>
### BZ-05.23 Check readiness and mark ready

Shared stage [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) · First Customer Administrator · `/readiness or /hotel/readiness` · 16. Operational readiness

<details><summary>Show the ST-30 action sequence</summary>

Open Readiness  
-> Review the passed and failed counts  
-> Click Failed only to list blockers  
-> Click Fix &lt;check&gt; or Open record on a failed check  
-> Correct the record on that screen and return to readiness  
-> Click Recheck  
-> When every applicable check passes, click Mark ready  
-> Confirm Mark ready in the Mark ready? dialog  
-> The message Marked ready. Activation is a separate decision. appears  

Buttons: Failed only; Show all checks; Recheck; Management summary; Developer evidence; Open record; Fix &lt;check&gt;; Mark ready

Fields: None.

Result: Readiness is recorded with a fingerprint of the evaluated records.

- Exception and recovery paths
  - [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) Incomplete workspace readiness -> Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck.
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-05-24"></a>
### BZ-05.24 Activate the workspace

Shared stage [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) · First Customer Administrator · `/readiness or /hotel/readiness` · 17. Workspace activation

<details><summary>Show the ST-31 action sequence</summary>

On readiness, click Activate workspace  
-> Confirm Activate workspace in the Activate workspace? dialog  
-> The system rechecks readiness against the stored fingerprint  
-> The message Workspace is Active. appears  

Buttons: Activate workspace

Fields: None.

Result: The workspace becomes active, which allows operational invitations and operational commands.

- Exception and recovery paths
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-05-25"></a>
### BZ-05.25 Create and invite an operational user

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-05-26"></a>
### BZ-05.26 Accept the operational invitation

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-05-27"></a>
### BZ-05.27 Assign the operational role

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-05-28"></a>
### BZ-05.28 Operational employee signs in

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

**In this journey:** Lands directly on Reservation workspace.

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> A reservation clerk lands on Reservation workspace  

Buttons: Sign in

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-05-29"></a>
### BZ-05.29 Open the reservation workspace

Shared stage [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) · Operational employee · `/reservations` · 20. First successful operational action

<details><summary>Show the ST-36 action sequence</summary>

Open Reservation workspace  
-> The page shows the employee, business, property, and business date  
-> The first authorized access is recorded  
-> The administrator can see First authorized access in Readiness → Management summary  
-> **[OUTSIDE SIMULATION]** Creating a reservation is outside this simulation and outside Tranche B  

Buttons: Reservation workspace; Open reservation workspace

Fields: None.

Result: The authorized reservation home is displayed and the first access is audited.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.

</details>

**Completion:** The blank workspace reaches the first operational action of the selected business path.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-11; configuration scenario D
- **Source files:** src/pages/SolutionPages.tsx; src/store/workspace.ts
- **Known issues:** [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [LIM-42](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-42), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-38](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-38), [BUG-019](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-019), [BUG-014](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-014), [LIM-37](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-37), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

[Back to index](#index)

<a id="bz-06"></a>
## BZ-06 Template-based workspace configuration

**Actor:** Platform Superadmin, First Customer Administrator  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-43](ONBOARDING_FLOW_DIAGRAMS.md#dg-43)  

The administrator copies a published template into an editable draft and adjusts it.

**Sequence**

[ST-40](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-40) Publish a workspace template  
-> [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) Choose a workspace template or start blank  
-> [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) Select management systems  
-> [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) Select modules and submodules  
-> [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) Resolve dependencies and save the draft  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [BZ-06.7](#bz-06-7) Continue with the template's business path  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) Create and activate the hotel property  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) Create hotel buildings and floors  
-> [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) Create accommodation types  
-> [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) Create room types and capacity  
-> [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) Create rooms and amenities  
-> [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) Create and activate a rate plan  
-> [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) Set availability and restrictions  
-> [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) Save reservation, group, and property policies  
-> [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) Configure housekeeping  
-> [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) Create charge types  
-> [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) Register people and housekeeping eligibility  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) Open the reservation workspace

<a id="bz-06-1"></a>
### BZ-06.1 Publish a workspace template

Shared stage [ST-40](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-40) · Platform Superadmin · `/platform/templates` · 8. Workspace template selection

**In this journey:** Optional: publish a custom template.

<details><summary>Show the ST-40 action sequence</summary>

Select Workspace templates  
-> Enter Template name and Description and choose Template industry  
-> Check Published systems, Published modules and services, and Eligible submodules  
-> Click Validate  
-> Click Save draft  
-> Click Publish on the template row  
-> The template becomes available in Workspace setup  

Buttons: Validate; Save draft; Preview; Edit; Publish; Edit as new draft; Retire

Fields: Template name (required); Description; Template industry; system, module, and submodule checkboxes.

Result: A versioned template is published for customers.

- Alternative paths
  - Edit as new draft creates a new draft version of a published template. Retire removes a template from selection.

</details>

<a id="bz-06-2"></a>
### BZ-06.2 Choose a workspace template or start blank

Shared stage [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) · First Customer Administrator · `/businesses/:id/setup` · 8. Workspace template selection

<details><summary>Show the ST-10 action sequence</summary>

Open the business and click Configure workspace  
-> Review the published templates on the Start from template tab  
-> Click Preview on a template to inspect its systems and menu tree  
-> Click Cancel preview  
-> Click Apply template on Hotel or Attendance only  
-> The message Template copied into an editable draft. Modules were not activated. appears  
-> Solution builder opens with the copied draft  

Buttons: Start blank; Resume draft; Open proposed changes; Preview; Cancel preview; Apply template

Fields: Search templates (optional).

Result: An editable draft is stored for this business. No module is activated and no role is granted.

- Alternative paths
  - Click Start blank to create an empty draft ([BZ-05](#bz-05)).
  - Click Resume draft to reopen a saved draft.
- Exception and recovery paths
  - [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) Existing draft replacement -> Confirm to replace, or cancel and use Resume draft.
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced -> Click Open proposed changes and edit the draft in Solution builder.

</details>

<a id="bz-06-3"></a>
### BZ-06.3 Select management systems

Shared stage [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) · First Customer Administrator · `/businesses/:id/builder or /solution` · 9. Management system selection

<details><summary>Show the ST-11 action sequence</summary>

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

Buttons: Select; Next; Back; Save draft; Preview

Fields: Search solution (optional); Select checkbox per system.

Result: The draft selection changes on screen only until Save draft.

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.

</details>

<a id="bz-06-4"></a>
### BZ-06.4 Select modules and submodules

Shared stage [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) · First Customer Administrator · `/businesses/:id/builder` · 10. Module and submodule configuration

**In this journey:** For the Hotel template, add MOD-048 and MOD-057.

<details><summary>Show the ST-12 action sequence</summary>

On modules, review each module's Entitlement, State, and Required by  
-> Check Include in draft for each module and shared service to use  
-> Click a module name to read its purpose and dependencies  
-> Click Next  
-> On submodules, check Select submodule for SUB-0046 Clock events when attendance is used  
-> Optionally select SUB-0047 Attendance corrections  
-> Click Next  

Buttons: Include in draft; Select submodule; Next; Keep module; Remove from draft

Fields: Include in draft and Select submodule checkboxes.

Result: The draft selection is updated.

- Alternative paths
  - Removing a shared or depended-on module opens Remove shared module. Choose Keep module or Remove from draft.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) Locked mandatory dependency -> Remove the dependent module first if the service is not wanted.

</details>

<a id="bz-06-5"></a>
### BZ-06.5 Resolve dependencies and save the draft

Shared stage [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) · First Customer Administrator · `/businesses/:id/builder` · 11. Dependency resolution

<details><summary>Show the ST-13 action sequence</summary>

Open the dependencies step  
-> Read Required, Optional, and Missing  
-> Click Add required to add missing entitled dependencies  
-> Confirm Missing shows None  
-> Click Preview to inspect the resulting navigation, then Close preview  
-> Click Save draft  
-> The message Draft saved. Live access is unchanged. appears  
-> Click Next or Review changes  

Buttons: Add required; Back to modules; Preview; Close preview; Save draft; Discard changes; Resume; Reload current draft; Review changes

Fields: None.

Result: The selection and current builder step are stored for this business.

- Alternative paths
  - Discard changes deletes the saved draft after confirmation and leaves live records unchanged.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) Missing mandatory dependency in the draft -> Open dependencies and click Add required, then Save draft.
  - [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) Stale draft -> Click Reload current draft and reapply the change.

</details>

<a id="bz-06-6"></a>
### BZ-06.6 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-06-7"></a>
### BZ-06.7 Continue with the template's business path

Stage category: 13. Industry-specific configuration

The Hotel template continues with [BZ-02](#bz-02) from [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15)  
-> The Attendance only template continues with [BZ-01](#bz-01) from [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15)  
-> A custom template continues with the path matching its modules  
-> The remaining steps trace the Hotel template  
-> **[OUTSIDE SIMULATION]** Restaurant and Software are preview-only cards with no mapped modules  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Solution builder |
| Route URL | `/businesses/:id/builder` |
| Buttons | Next; Save draft |
| Form fields | None. |
| Selection criteria | Hotel, Attendance only, or a custom published template. |
| Validation rules | The chosen path's prerequisites apply. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | The workspace follows the matching configuration path. |
| Status changes | Workspace CONFIGURING. |
| Records created or updated | Depends on the path. |
| Next screen | /businesses/:id/builder |
| Next responsible actor | First Customer Administrator |
| Completion condition | The workspace follows the matching configuration path. |

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** CJ-09 to CJ-36 for Hotel; Attendance only blocked at [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17)
- **Source files:** src/data/templateSeed.ts; src/data/solutionCatalog.ts

</details>

<a id="bz-06-8"></a>
### BZ-06.8 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-048, MOD-049, MOD-050, MOD-057, and MOD-001.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-06-9"></a>
### BZ-06.9 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Apply setup allowlist to receive property.configure.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-06-10"></a>
### BZ-06.10 Create and activate the hotel property

Shared stage [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) · Hotel Configuration Administrator · `/hotel/properties` · 13. Industry-specific configuration

<details><summary>Show the ST-18 action sequence</summary>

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

Buttons: Create; Save; Open; Edit; Activate; Deactivate

Fields: Property name (required, 2 to 80 characters); Business (read-only); Site (required); Timezone (required); Currency (read-only).

Result: The property is created and activated. Activation initializes the business date once to the demonstration date 2026-12-27.

- Exception and recovery paths
  - [EX-32](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-32) Property setup without permission or module -> Activate MOD-001 and grant property.configure.
  - [EX-33](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-33) Invalid property -> Select a site in this business or edit the existing property.

</details>

<a id="bz-06-11"></a>
### BZ-06.11 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-002 now that the property is ACTIVE.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-06-12"></a>
### BZ-06.12 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Save Hotel configuration administrator with property.configure and rooms.configure and assign it to the administrator.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-06-13"></a>
### BZ-06.13 Create hotel buildings and floors

Shared stage [ST-19](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-19) · Hotel Configuration Administrator · `/hotel/locations` · 13. Industry-specific configuration

<details><summary>Show the ST-19 action sequence</summary>

Select Hotel locations  
-> Enter Location name for a building  
-> Keep Location type Building and select Site  
-> Click Save location  
-> Enter a floor name and set Location type Floor  
-> Choose the building in Parent location  
-> Click Save location  
-> The floor appears in the locations table  

Buttons: Save location

Fields: Location name (required); Location type (Building, Floor, Area); Site (required); Parent location (required for a floor); Active (default on).

Result: Buildings and floors are stored in the shared location hierarchy.

- Exception and recovery paths
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent -> Create the building first and select a valid parent on the same site.

</details>

<a id="bz-06-14"></a>
### BZ-06.14 Create accommodation types

Shared stage [ST-20](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-20) · Hotel Configuration Administrator · `/hotel/accommodation` · 13. Industry-specific configuration

<details><summary>Show the ST-20 action sequence</summary>

Select Accommodation types  
-> Enter Accommodation code and Accommodation name  
-> Click Save accommodation  
-> The message Accommodation type saved appears  

Buttons: Save accommodation

Fields: Accommodation code (required); Accommodation name (required).

Result: An accommodation type is stored.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-06-15"></a>
### BZ-06.15 Create room types and capacity

Shared stage [ST-21](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-21) · Hotel Configuration Administrator · `/hotel/room-types → /hotel/room-types/:id/capacity` · 13. Industry-specific configuration

**In this journey:** MOD-002 and rooms.configure are already in place.

<details><summary>Show the ST-21 action sequence</summary>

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

Buttons: Save room type; Complete capacity; Save capacity; Cancel; Back to readiness

Fields: Room type code, Name, Category, Accommodation type (required). Maximum adults, Maximum children, Maximum occupancy (required); Enforce capacity (switch); Room override (switch); Room (conditional on Room override).

Result: A room type and its occupancy capacity are stored. No room is created.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.
  - [EX-35](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-35) Invalid capacity -> Correct the counts and click Save capacity.

</details>

<a id="bz-06-16"></a>
### BZ-06.16 Create rooms and amenities

Shared stage [ST-22](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-22) · Hotel Configuration Administrator · `/hotel/rooms; /hotel/amenities` · 13. Industry-specific configuration

<details><summary>Show the ST-22 action sequence</summary>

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

Buttons: Save room; Edit; Save amenity; Save assignment; Apply restriction; Clear restriction

Fields: Room number, Room type, Floor (required); Active (switch). Amenity code, Amenity name (required); applies-to choice Room or Room type.

Result: A physical room is stored with housekeeping condition UNCONFIGURED. Amenity assignment does not change inventory counts.

- Alternative paths
  - Open a room number to reach /hotel/rooms/:id, enter Reason, and click Apply restriction to place a local hold. Clear restriction removes it and keeps history.
  - Sidebar → Room board shows the room inventory with Add room and Edit room.
- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-06-17"></a>
### BZ-06.17 Create and activate a rate plan

Shared stage [ST-23](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-23) · Hotel Configuration Administrator · `/hotel/rate-plans → /hotel/rate-plans/:id` · 13. Industry-specific configuration

<details><summary>Show the ST-23 action sequence</summary>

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

Buttons: Create; Save draft; Open; Save plan; Save pricing; Save schedule amount; Activate; Attach package

Fields: Rate plan code, Rate plan name, Sell from, Sell to, Eligible room types (required); Property (read-only). Pricing: Room type, Stay from, Stay to, Nightly amount (required). Package: Package code, Package name, Inclusion, Supplement, Charge basis.

Result: A priced rate plan becomes active.

- Exception and recovery paths
  - [EX-36](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-36) Rate plan activation refused -> Add or correct pricing on the Pricing tab and activate again.
  - [EX-37](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-37) Package on a draft rate plan -> Activate the plan first.

</details>

<a id="bz-06-18"></a>
### BZ-06.18 Set availability and restrictions

Shared stage [ST-24](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-24) · Hotel Configuration Administrator · `/hotel/availability` · 13. Industry-specific configuration

<details><summary>Show the ST-24 action sequence</summary>

Select Availability  
-> In Set sell limit, select Room type  
-> Enter Date as the property business date  
-> Enter Sell limit  
-> Click Save sell limit  
-> The message Sell limit saved appears  
-> Choose the same date and room type in the review controls to see Physical count, Sell limit, and Available inventory  
-> Optionally in Restriction select Rate plan, Room type, Date, Restriction, and Nights and click Save restriction  
-> Open sidebar → Rates & availability to review the calendar  

Buttons: Save sell limit; Save restriction; Edit restriction; Clear restriction; Edit date or range; Save selection

Fields: Room type, Date, Sell limit (required); Reason (required when changing a saved limit). Restriction: Rate plan, Room type, Date, Restriction (required); Nights (conditional).

Result: A sell limit is stored. Readiness looks for a sell limit on the business date.

- Alternative paths
  - On Rates & availability, Edit date or range → Save selection changes prices for the chosen plan, room types, and dates.
- Exception and recovery paths
  - [EX-38](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-38) Rejected sell limit and configuration exception -> Open Configuration exceptions → Open related setting, save a valid limit, then click Resolve.

</details>

<a id="bz-06-19"></a>
### BZ-06.19 Save reservation, group, and property policies

Shared stage [ST-25](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-25) · Hotel Configuration Administrator · `/hotel/reservation-policies; /hotel/group-policy; /hotel/property-policies` · 13. Industry-specific configuration

<details><summary>Show the ST-25 action sequence</summary>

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

Buttons: Save; Cancel

Fields: Reservation: Allow reinstatement; Reinstatement cutoff hours (conditional); Fields changeable after confirmation (required); Guarantee required; Post no-show charge. Group: Group block must stay within sell limit; Allow group overbooking; Extra rooms allowed (conditional); Policy note (optional). Property: Inspection required; Not-ready arrival handling; Out of service remains sellable; Out of order remains sellable; Early check-in allowed; Early check-in hour (conditional); Standard check-in time and Standard checkout time (required); Unsettled folio blocks checkout.

Result: Policies are stored for later operations. No reservation, group block, room change, or charge is created.

- Alternative paths
  - Seven-room preview on Group inventory policy shows whether a seven-room block would be allowed for a chosen room type and date.
- Exception and recovery paths
  - [EX-39](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-39) Incomplete policy -> Complete the field and save again.

</details>

<a id="bz-06-20"></a>
### BZ-06.20 Configure housekeeping

Shared stage [ST-26](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-26) · Hotel Configuration Administrator · `/hk/configuration; /hk/checklists` · 13. Industry-specific configuration

<details><summary>Show the ST-26 action sequence</summary>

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

Buttons: Add housekeeping.configure; Save demonstration codes; Save status; Save schedule; Save priority; Add item; Move up; Move down; Remove; Preview; Save checklist

Fields: Status code, Status label, Meaning (required); Schedule name, Generate when (required), Room type (optional); Priority code, Priority label, Board order (required); Checklist name, Room type, and at least one item (required).

Result: Housekeeping configuration is stored. No cleaning job is created.

- Alternative paths
  - Save demonstration codes stores the sample codes, departure schedule, and priorities in one action.
- Exception and recovery paths
  - [EX-40](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-40) Invalid housekeeping checklist -> Fill the item or correct the order and save.

</details>

<a id="bz-06-21"></a>
### BZ-06.21 Create charge types

Shared stage [ST-27](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-27) · Hotel Configuration Administrator · `/folio/charge-types` · 13. Industry-specific configuration

<details><summary>Show the ST-27 action sequence</summary>

Activate MOD-004 and then MOD-005 in Solution builder  
-> Select Charge types, which now appears in the sidebar  
-> Click Add folio.configure  
-> Enter Charge type code and Charge type name  
-> Enter Default amount or leave it blank  
-> Leave Active on  
-> Click Save charge type  
-> The message Charge type saved. No posting was created. appears  

Buttons: Add folio.configure; Save charge type

Fields: Charge type code (required); Charge type name (required); Default amount (optional); Currency (read-only); Active (switch).

Result: A charge type is stored for later folio use.

- Exception and recovery paths
  - [EX-34](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-34) Duplicate hotel configuration code -> Change the code or edit the existing record.

</details>

<a id="bz-06-22"></a>
### BZ-06.22 Register people and housekeeping eligibility

Shared stage [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) · First Customer Administrator · `/organization/people; /hk/personnel` · 14. Employee registration

<details><summary>Show the ST-28 action sequence</summary>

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

Buttons: Save person; Open; Edit; Deactivate; Make eligible; Remove eligibility; Open People

Fields: Person identifier, Display name, Property, Department (required); Business (read-only); Active (switch).

Result: A minimum employee record is created without a login. Eligibility marks attendants for later assignment.

- Exception and recovery paths
  - [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) Duplicate employee identifier -> Use another identifier or edit the existing person.
  - [EX-41](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-41) Ineligible housekeeping person -> Activate the person or choose a person on this property.

</details>

<a id="bz-06-23"></a>
### BZ-06.23 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Traced for the Hotel template: create Reservation clerk with reservations.manage.

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-06-24"></a>
### BZ-06.24 Check readiness and mark ready

Shared stage [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) · First Customer Administrator · `/readiness or /hotel/readiness` · 16. Operational readiness

<details><summary>Show the ST-30 action sequence</summary>

Open Readiness  
-> Review the passed and failed counts  
-> Click Failed only to list blockers  
-> Click Fix &lt;check&gt; or Open record on a failed check  
-> Correct the record on that screen and return to readiness  
-> Click Recheck  
-> When every applicable check passes, click Mark ready  
-> Confirm Mark ready in the Mark ready? dialog  
-> The message Marked ready. Activation is a separate decision. appears  

Buttons: Failed only; Show all checks; Recheck; Management summary; Developer evidence; Open record; Fix &lt;check&gt;; Mark ready

Fields: None.

Result: Readiness is recorded with a fingerprint of the evaluated records.

- Exception and recovery paths
  - [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) Incomplete workspace readiness -> Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck.
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-06-25"></a>
### BZ-06.25 Activate the workspace

Shared stage [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) · First Customer Administrator · `/readiness or /hotel/readiness` · 17. Workspace activation

<details><summary>Show the ST-31 action sequence</summary>

On readiness, click Activate workspace  
-> Confirm Activate workspace in the Activate workspace? dialog  
-> The system rechecks readiness against the stored fingerprint  
-> The message Workspace is Active. appears  

Buttons: Activate workspace

Fields: None.

Result: The workspace becomes active, which allows operational invitations and operational commands.

- Exception and recovery paths
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-06-26"></a>
### BZ-06.26 Create and invite an operational user

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-06-27"></a>
### BZ-06.27 Accept the operational invitation

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-06-28"></a>
### BZ-06.28 Assign the operational role

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-06-29"></a>
### BZ-06.29 Operational employee signs in

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

**In this journey:** Lands directly on Reservation workspace.

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> A reservation clerk lands on Reservation workspace  

Buttons: Sign in

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-06-30"></a>
### BZ-06.30 Open the reservation workspace

Shared stage [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) · Operational employee · `/reservations` · 20. First successful operational action

<details><summary>Show the ST-36 action sequence</summary>

Open Reservation workspace  
-> The page shows the employee, business, property, and business date  
-> The first authorized access is recorded  
-> The administrator can see First authorized access in Readiness → Management summary  
-> **[OUTSIDE SIMULATION]** Creating a reservation is outside this simulation and outside Tranche B  

Buttons: Reservation workspace; Open reservation workspace

Fields: None.

Result: The authorized reservation home is displayed and the first access is audited.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.

</details>

**Completion:** The workspace reaches the first operational action of the template's business path.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-12; CJ-09; configuration scenario E
- **Source files:** src/pages/SolutionPages.tsx; src/store/workspace.ts; src/data/templateSeed.ts
- **Known issues:** [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-38](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-38), [BUG-019](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-019), [BUG-014](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-014), [LIM-37](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-37), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

[Back to index](#index)

<a id="bz-07"></a>
## BZ-07 Multiple businesses under one tenant

**Actor:** First Customer Administrator  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-44](ONBOARDING_FLOW_DIAGRAMS.md#dg-44)  

One tenant operates several businesses. Each business has its own sites, workspace draft, active modules, roles, and readiness.

**Sequence**

[ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) Create the business  
-> [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) Create a site and locations  
-> [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) Choose a workspace template or start blank  
-> [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) Select management systems  
-> [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) Select modules and submodules  
-> [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) Resolve dependencies and save the draft  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [BZ-07.9](#bz-07-9) Configure the new business  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) Open the reservation workspace  
-> [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38) Subsequent login and business switching

<a id="bz-07-1"></a>
### BZ-07.1 Create the business

Shared stage [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) · First Customer Administrator · `/company/overview → /businesses/new` · 7. Business and location creation

**In this journey:** Create the additional business from sidebar → Businesses → Create business.

<details><summary>Show the ST-08 action sequence</summary>

Click Create business  
-> Enter Business name  
-> Select Business type  
-> Optionally enter Local business code or choose an Existing site  
-> Click Save business  
-> The message &lt;business&gt; created in Setup appears  
-> The new business becomes the current context  
-> Business detail opens and reports that the business has no sites yet  

Buttons: Create business; Save business; Cancel

Fields: Business name (required); Business type (required); Local business code (optional); Existing site (optional).

Result: A business, an unstarted workspace, and a setup membership for the administrator are created.

- Exception and recovery paths
  - [EX-15](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-15) Business before company profile -> Save the company profile.
  - [EX-16](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-16) Duplicate business name -> Open the existing business or enter another name.

</details>

<a id="bz-07-2"></a>
### BZ-07.2 Create a site and locations

Shared stage [ST-09](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-09) · First Customer Administrator · `/businesses/:id → /m/sites/new` · 7. Business and location creation

**In this journey:** Create a site owned by the new business.

<details><summary>Show the ST-09 action sequence</summary>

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

Buttons: New site; Create; Add location; Confirm move; Remove site

Fields: Site code (required, up to 20); Site name (required, up to 120); Timezone (required); Currency (optional: BDT, USD, AED, GBP); Address (optional); Active (switch). Location name (required); Type (default Building); Parent (conditional); Active (default on).

Result: An active site and its location hierarchy are stored for this business.

- Alternative paths
  - On site detail, Location hierarchy → Add location offers Building, Floor, Zone, Room, and Space.
  - Select a location in Organization and use New parent → Confirm move to relocate it.
  - Remove site deletes an unreferenced site.
- Exception and recovery paths
  - [EX-17](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-17) Site cannot be created -> Enable organization structure in Company setup or choose another site code.
  - [EX-18](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-18) Invalid location parent -> Create the building first and select a valid parent on the same site.

</details>

<a id="bz-07-3"></a>
### BZ-07.3 Choose a workspace template or start blank

Shared stage [ST-10](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-10) · First Customer Administrator · `/businesses/:id/setup` · 8. Workspace template selection

**In this journey:** Choose a template or Start blank for the new business.

<details><summary>Show the ST-10 action sequence</summary>

Open the business and click Configure workspace  
-> Review the published templates on the Start from template tab  
-> Click Preview on a template to inspect its systems and menu tree  
-> Click Cancel preview  
-> Click Apply template on Hotel or Attendance only  
-> The message Template copied into an editable draft. Modules were not activated. appears  
-> Solution builder opens with the copied draft  

Buttons: Start blank; Resume draft; Open proposed changes; Preview; Cancel preview; Apply template

Fields: Search templates (optional).

Result: An editable draft is stored for this business. No module is activated and no role is granted.

- Alternative paths
  - Click Start blank to create an empty draft ([BZ-05](#bz-05)).
  - Click Resume draft to reopen a saved draft.
- Exception and recovery paths
  - [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) Existing draft replacement -> Confirm to replace, or cancel and use Resume draft.
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced -> Click Open proposed changes and edit the draft in Solution builder.

</details>

<a id="bz-07-4"></a>
### BZ-07.4 Select management systems

Shared stage [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) · First Customer Administrator · `/businesses/:id/builder or /solution` · 9. Management system selection

**In this journey:** Select the systems for this business.

<details><summary>Show the ST-11 action sequence</summary>

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

Buttons: Select; Next; Back; Save draft; Preview

Fields: Search solution (optional); Select checkbox per system.

Result: The draft selection changes on screen only until Save draft.

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.

</details>

<a id="bz-07-5"></a>
### BZ-07.5 Select modules and submodules

Shared stage [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) · First Customer Administrator · `/businesses/:id/builder` · 10. Module and submodule configuration

<details><summary>Show the ST-12 action sequence</summary>

On modules, review each module's Entitlement, State, and Required by  
-> Check Include in draft for each module and shared service to use  
-> Click a module name to read its purpose and dependencies  
-> Click Next  
-> On submodules, check Select submodule for SUB-0046 Clock events when attendance is used  
-> Optionally select SUB-0047 Attendance corrections  
-> Click Next  

Buttons: Include in draft; Select submodule; Next; Keep module; Remove from draft

Fields: Include in draft and Select submodule checkboxes.

Result: The draft selection is updated.

- Alternative paths
  - Removing a shared or depended-on module opens Remove shared module. Choose Keep module or Remove from draft.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) Locked mandatory dependency -> Remove the dependent module first if the service is not wanted.

</details>

<a id="bz-07-6"></a>
### BZ-07.6 Resolve dependencies and save the draft

Shared stage [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) · First Customer Administrator · `/businesses/:id/builder` · 11. Dependency resolution

<details><summary>Show the ST-13 action sequence</summary>

Open the dependencies step  
-> Read Required, Optional, and Missing  
-> Click Add required to add missing entitled dependencies  
-> Confirm Missing shows None  
-> Click Preview to inspect the resulting navigation, then Close preview  
-> Click Save draft  
-> The message Draft saved. Live access is unchanged. appears  
-> Click Next or Review changes  

Buttons: Add required; Back to modules; Preview; Close preview; Save draft; Discard changes; Resume; Reload current draft; Review changes

Fields: None.

Result: The selection and current builder step are stored for this business.

- Alternative paths
  - Discard changes deletes the saved draft after confirmation and leaves live records unchanged.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) Missing mandatory dependency in the draft -> Open dependencies and click Add required, then Save draft.
  - [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) Stale draft -> Click Reload current draft and reapply the change.

</details>

<a id="bz-07-7"></a>
### BZ-07.7 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-07-8"></a>
### BZ-07.8 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Create and assign a configuration role in the new business.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-07-9"></a>
### BZ-07.9 Configure the new business

Stage category: 13. Industry-specific configuration

Follow the configuration path for the modules selected in this business ([BZ-01](#bz-01), [BZ-02](#bz-02), or [BZ-04](#bz-04))  
-> For a hotel business, complete [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) through [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) in this business  
-> For an attendance business, complete [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) and [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17) in this business  
-> The remaining steps trace a hotel business  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Business detail |
| Navigation path | Sidebar |
| Route URL | `/businesses/:id` |
| Buttons | See the referenced stages. |
| Form fields | See the referenced stages. |
| Selection criteria | The current business. |
| Validation rules | An operational email can be used only once. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | The second business has its own configuration records. |
| Status changes | Second workspace CONFIGURING. |
| Records created or updated | Records owned by the second business. |
| Next screen | /businesses/:id |
| Next responsible actor | First Customer Administrator |
| Completion condition | The second business has its own configuration records. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Configuration scenario I created two businesses; src/test/isolation.test.ts
- **Source files:** src/store/organization.ts; src/store/invitations.ts
- **Known issues:** [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-45](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-45)

</details>

<a id="bz-07-10"></a>
### BZ-07.10 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Create Reservation clerk in the new business.

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-07-11"></a>
### BZ-07.11 Check readiness and mark ready

Shared stage [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) · First Customer Administrator · `/readiness or /hotel/readiness` · 16. Operational readiness

<details><summary>Show the ST-30 action sequence</summary>

Open Readiness  
-> Review the passed and failed counts  
-> Click Failed only to list blockers  
-> Click Fix &lt;check&gt; or Open record on a failed check  
-> Correct the record on that screen and return to readiness  
-> Click Recheck  
-> When every applicable check passes, click Mark ready  
-> Confirm Mark ready in the Mark ready? dialog  
-> The message Marked ready. Activation is a separate decision. appears  

Buttons: Failed only; Show all checks; Recheck; Management summary; Developer evidence; Open record; Fix &lt;check&gt;; Mark ready

Fields: None.

Result: Readiness is recorded with a fingerprint of the evaluated records.

- Exception and recovery paths
  - [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) Incomplete workspace readiness -> Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck.
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-07-12"></a>
### BZ-07.12 Activate the workspace

Shared stage [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) · First Customer Administrator · `/readiness or /hotel/readiness` · 17. Workspace activation

**In this journey:** Only this business's workspace is activated.

<details><summary>Show the ST-31 action sequence</summary>

On readiness, click Activate workspace  
-> Confirm Activate workspace in the Activate workspace? dialog  
-> The system rechecks readiness against the stored fingerprint  
-> The message Workspace is Active. appears  

Buttons: Activate workspace

Fields: None.

Result: The workspace becomes active, which allows operational invitations and operational commands.

- Exception and recovery paths
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-07-13"></a>
### BZ-07.13 Create and invite an operational user

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

**In this journey:** Use a new email address for this business's employee.

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-07-14"></a>
### BZ-07.14 Accept the operational invitation

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-07-15"></a>
### BZ-07.15 Assign the operational role

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-07-16"></a>
### BZ-07.16 Operational employee signs in

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

**In this journey:** The employee works only in the business where membership exists.

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> A reservation clerk lands on Reservation workspace  

Buttons: Sign in

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-07-17"></a>
### BZ-07.17 Open the reservation workspace

Shared stage [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) · Operational employee · `/reservations` · 20. First successful operational action

<details><summary>Show the ST-36 action sequence</summary>

Open Reservation workspace  
-> The page shows the employee, business, property, and business date  
-> The first authorized access is recorded  
-> The administrator can see First authorized access in Readiness → Management summary  
-> **[OUTSIDE SIMULATION]** Creating a reservation is outside this simulation and outside Tranche B  

Buttons: Reservation workspace; Open reservation workspace

Fields: None.

Result: The authorized reservation home is displayed and the first access is audited.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.

</details>

<a id="bz-07-18"></a>
### BZ-07.18 Subsequent login and business switching

Shared stage [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38) · Returning authenticated user · `/sign-in` · 21. Subsequent login and business switching

**In this journey:** The administrator switches between businesses from the header.

<details><summary>Show the ST-38 action sequence</summary>

Open Sign in and enter the saved Email and Demo credential  
-> Click Sign in  
-> The administrator lands on /onboarding/ready and an operational user follows the operational landing rule  
-> Open the Switch business selector in the header  
-> Choose a business  
-> The message Now working in &lt;business&gt; appears  
-> A NOT_STARTED workspace opens Workspace setup; otherwise business detail opens  
-> Continue work from the sidebar  

Buttons: Sign in; Switch business; Discard and switch; Keep editing

Fields: Email and Demo credential (required); Switch business selector.

Result: The session resumes and the selected business becomes the working context.

- Alternative paths
  - Reloading the browser restores the stored session.
  - On a narrow screen, the business button opens a Select business drawer with Search businesses and Select.
- Exception and recovery paths
  - [EX-56](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-56) Business switching with unsaved edits -> Keep editing to save first, or Discard and switch.
  - [EX-57](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-57) Sign-out and subsequent login -> Currently, choosing another Actor clears the session, and Demo tools → Sign in replaces it. Intended: a Sign out control clears the session and returns to Sign in.
  - [EX-58](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-58) Returning user -> Use the sidebar or Home to continue.

</details>

**Completion:** Each business has an active workspace and its own operational user.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Configuration scenario I; WF-19; src/test/isolation.test.ts; SB-05 requires additional evidence
- **Source files:** src/store/organization.ts; src/store/context.ts
- **Known issues:** [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-19](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-19), [LIM-26](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-26), [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-45](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-45), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013), [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006), [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010), [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012), [LIM-04](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-04), [LIM-36](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-36)

</details>

[Back to index](#index)

<a id="bz-08"></a>
## BZ-08 Adding a module to an existing business

**Actor:** Platform Superadmin, First Customer Administrator  
**Workflow type:** Alternative  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-45](ONBOARDING_FLOW_DIAGRAMS.md#dg-45)  

A customer adds a module after the business already exists.

**Sequence**

[ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39) Grant an additional entitlement  
-> [BZ-08.2](#bz-08-2) Open the existing workspace configuration  
-> [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) Select management systems  
-> [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) Select modules and submodules  
-> [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) Resolve dependencies and save the draft  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) Configure the attendance policy  
-> [BZ-08.9](#bz-08-9) Recheck readiness for the new module  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> **[BLOCKED TRANSITION]** [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) Clock in

<a id="bz-08-1"></a>
### BZ-08.1 Grant an additional entitlement

Shared stage [ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39) · Platform Superadmin · `/m/tenants/:id` · 3. Commercial entitlement configuration

**In this journey:** Needed only when the module is not yet entitled.

<details><summary>Show the ST-39 action sequence</summary>

Open the tenant and select the Entitlements tab  
-> Choose a Published module  
-> Enter Reason  
-> Click Grant module  
-> The message Module entitled. It is not active. appears  
-> **[HANDOFF]** The customer administrator adds and activates the module in Solution builder  

Buttons: Grant module; Withdraw selected module

Fields: Published module (required); Reason (required).

Result: The module is added to the tenant entitlement without activation.

- Exception and recovery paths
  - [EX-59](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-59) Entitlement withdrawal unavailable -> No current recovery. Intended behavior is described in SCR-A03.

</details>

<a id="bz-08-2"></a>
### BZ-08.2 Open the existing workspace configuration

Stage category: 8. Workspace template selection

Sign in as the administrator and select the business  
-> Open the business and click Configure workspace  
-> Click Open proposed changes  
-> Solution builder shows Active configuration and Proposed changes  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Business detail |
| Navigation path | Sidebar → Businesses → business → Configure workspace |
| Route URL | `/businesses/:id/setup → /businesses/:id/builder` |
| Buttons | Configure workspace; Open proposed changes; Resume draft |
| Form fields | None. |
| Selection criteria | The existing business. |
| Validation rules | An active workspace cannot be replaced. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | The builder opens for the existing workspace. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /businesses/:id/setup → /businesses/:id/builder |
| Next responsible actor | First Customer Administrator |
| Completion condition | The builder opens for the existing workspace. |

- Exception and recovery paths
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced: Workspace setup is opened for an ACTIVE workspace. -> Active workspace notice. Start blank and Apply template are disabled. -> Prevented: Replacing the active configuration. -> Resolved by: First Customer Administrator -> Recovery: Click Open proposed changes and edit the draft in Solution builder. -> Resumes at: [BZ-08](#bz-08)

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/SolutionPages.tsx

</details>

<a id="bz-08-3"></a>
### BZ-08.3 Select management systems

Shared stage [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) · First Customer Administrator · `/businesses/:id/builder or /solution` · 9. Management system selection

**In this journey:** Select the newly entitled system.

<details><summary>Show the ST-11 action sequence</summary>

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

Buttons: Select; Next; Back; Save draft; Preview

Fields: Search solution (optional); Select checkbox per system.

Result: The draft selection changes on screen only until Save draft.

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.

</details>

<a id="bz-08-4"></a>
### BZ-08.4 Select modules and submodules

Shared stage [ST-12](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-12) · First Customer Administrator · `/businesses/:id/builder` · 10. Module and submodule configuration

**In this journey:** Include the new module and its submodules.

<details><summary>Show the ST-12 action sequence</summary>

On modules, review each module's Entitlement, State, and Required by  
-> Check Include in draft for each module and shared service to use  
-> Click a module name to read its purpose and dependencies  
-> Click Next  
-> On submodules, check Select submodule for SUB-0046 Clock events when attendance is used  
-> Optionally select SUB-0047 Attendance corrections  
-> Click Next  

Buttons: Include in draft; Select submodule; Next; Keep module; Remove from draft

Fields: Include in draft and Select submodule checkboxes.

Result: The draft selection is updated.

- Alternative paths
  - Removing a shared or depended-on module opens Remove shared module. Choose Keep module or Remove from draft.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-22](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-22) Locked mandatory dependency -> Remove the dependent module first if the service is not wanted.

</details>

<a id="bz-08-5"></a>
### BZ-08.5 Resolve dependencies and save the draft

Shared stage [ST-13](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-13) · First Customer Administrator · `/businesses/:id/builder` · 11. Dependency resolution

<details><summary>Show the ST-13 action sequence</summary>

Open the dependencies step  
-> Read Required, Optional, and Missing  
-> Click Add required to add missing entitled dependencies  
-> Confirm Missing shows None  
-> Click Preview to inspect the resulting navigation, then Close preview  
-> Click Save draft  
-> The message Draft saved. Live access is unchanged. appears  
-> Click Next or Review changes  

Buttons: Add required; Back to modules; Preview; Close preview; Save draft; Discard changes; Resume; Reload current draft; Review changes

Fields: None.

Result: The selection and current builder step are stored for this business.

- Alternative paths
  - Discard changes deletes the saved draft after confirmation and leaves live records unchanged.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-23](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-23) Missing mandatory dependency in the draft -> Open dependencies and click Add required, then Save draft.
  - [EX-24](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-24) Stale draft -> Click Reload current draft and reapply the change.

</details>

<a id="bz-08-6"></a>
### BZ-08.6 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate the new module and any submodule.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-08-7"></a>
### BZ-08.7 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Traced for adding Attendance to an active hotel: grant attendance.policy.manage.

<details><summary>Show the ST-15 action sequence</summary>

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

Buttons: Apply setup allowlist; Save role; Save; Assign to Nadia

Fields: Role name (required); Role business (fixed to current business); Role scope (required); Site target or Department target (conditional); permission matrix.

Result: The administrator receives the configuration permissions needed for the following setup screens.

- Alternative paths
  - To add a permission after a later module is activated, choose the role in Edit role, check the new permission, and save. Assigned role permissions are read from the role.
- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-08-8"></a>
### BZ-08.8 Configure the attendance policy

Shared stage [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) · First Customer Administrator · `/attendance/policies` · 13. Industry-specific configuration

**In this journey:** Save the attendance policy. An ACTIVE person already registered on People ([ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28)) satisfies Minimum employee.

<details><summary>Show the ST-16 action sequence</summary>

Select Attendance setup  
-> In Attendance policy, set Require location  
-> Set Allow correction  
-> Enter Expected sequence rules  
-> Confirm Site timezone Asia/Dhaka  
-> Click Save policy  
-> The message Attendance policy saved. Later clock events use the new policy. appears  

Buttons: Save policy

Fields: Require location (default off); Allow correction (default on); Expected sequence rules (default CLOCK_IN then CLOCK_OUT); Site timezone (Asia/Dhaka).

Result: An active attendance policy is stored for the business site. Require location controls whether clock-in asks for coordinates.

- Exception and recovery paths
  - [EX-29](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-29) Attendance setup without grant -> Apply setup allowlist or assign an attendance administrator role.
  - [EX-30](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-30) Attendance policy refused -> Activate MOD-031 or use a site with the Asia/Dhaka timezone.

</details>

<a id="bz-08-9"></a>
### BZ-08.9 Recheck readiness for the new module

Stage category: 16. Operational readiness

Open Readiness  
-> If the workspace is already ACTIVE and new checks fail, Configuration changed after activation is shown  
-> Correct the failing checks and click Recheck  
-> The new module's checks pass  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Sidebar → Readiness |
| Route URL | `/readiness` |
| Buttons | Recheck; Fix &lt;check&gt; |
| Form fields | See the referenced stages. |
| Selection criteria | The newly activated module. |
| Validation rules | The module's readiness checks apply. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | The new module is configured and usable. |
| Status changes | Workspace remains ACTIVE. |
| Records created or updated | Module configuration records. |
| Next screen | /readiness |
| Next responsible actor | First Customer Administrator |
| Completion condition | The new module is configured and usable. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/store/readiness.ts; src/pages/ReadinessCenter.tsx
- **Known issues:** [LIM-39](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-39)

</details>

<a id="bz-08-10"></a>
### BZ-08.10 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Create Attendance clerk with attendance.clock.execute.

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-08-11"></a>
### BZ-08.11 Create and invite an operational user

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

**In this journey:** Invite the attendance employee with that role.

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-08-12"></a>
### BZ-08.12 Accept the operational invitation

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-08-13"></a>
### BZ-08.13 Assign the operational role

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-08-14"></a>
### BZ-08.14 Operational employee signs in

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> **[BLOCKED]** Other operational roles are also sent to /reservations and see 403 Forbidden ([LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02))  
-> Click Back to My Dashboard or Home to open My Day  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** An attendance employee lands on My Day after business context is resolved (SCR-A06, SCR-A16)  

Buttons: Sign in; Back to My Dashboard; Home

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-08-15"></a>
### BZ-08.15 Clock in

Shared stage [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) · Operational employee · `/ → /clock` · 20. First successful operational action

<details><summary>Show the ST-37 action sequence</summary>

Open Home  
-> Click the Clock status card  
-> Clock in / out shows the current state and shift  
-> Confirm Work site  
-> Enter Latitude and Longitude when the policy requires location  
-> Click CLOCK IN  
-> The message CLOCK IN recorded appears  
-> Status becomes CLOCKED IN and BREAK START and CLOCK OUT are offered  
-> The event appears in Today’s events  

Buttons: CLOCK IN; BREAK START; BREAK END; CLOCK OUT; View attendance history

Fields: Work site (required); Latitude and Longitude (conditional on Require location).

Result: An attendance event is recorded and the day's attendance record is recalculated.

- Exception and recovery paths
  - [EX-53](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-53) Inactive module or submodule -> Reactivate MOD-031 and SUB-0046 in Solution builder.
  - [EX-54](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-54) Invalid clock action -> Correct the input or use the offered next action.
  - [EX-55](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-55) Inactive workspace -> Activate the workspace.
  - [EX-61](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-61) Offline clock action -> Sync when online. If the module was deactivated meanwhile, the queued action fails.

</details>

**Completion:** The added module is active and an authorized employee uses it.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Configuration scenario F verified the entitlement grant; WF-70 failed on a second grant
- **Source files:** src/store/onboarding.ts; src/pages/SolutionPages.tsx; src/store/activation.ts
- **Known issues:** [BUG-016](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-016), [LIM-08](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-08), [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-16](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-16), [LIM-39](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-39), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

[Back to index](#index)

<a id="bz-09"></a>
## BZ-09 Deactivating and reactivating modules

**Actor:** First Customer Administrator, Operational employee  
**Workflow type:** Recovery  
**Entry mode:** Simulated authenticated onboarding; verified on the Harborline fixture  
**Diagram:** [DG-46](ONBOARDING_FLOW_DIAGRAMS.md#dg-46)  

An administrator stops a module or submodule and later restores it while history is preserved.

**Sequence**

[BZ-09.1](#bz-09-1) Deactivate a module or submodule  
-> [BZ-09.2](#bz-09-2) Employee sees the stopped action  
-> [BZ-09.3](#bz-09-3) Reactivate the module or submodule  
-> [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) Clock in

<a id="bz-09-1"></a>
### BZ-09.1 Deactivate a module or submodule

Stage category: 12. Module activation

Select Solution builder  
-> Move to the review step  
-> In Activation, find the module or submodule card  
-> Click Deactivate  
-> Read the impact in the Deactivate &lt;id&gt;? dialog  
-> Click Confirm deactivation  
-> The message &lt;id&gt; is Inactive. appears  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Sidebar → Solution builder → review |
| Route URL | `/solution or /businesses/:id/builder` |
| Buttons | Deactivate; Confirm deactivation; Cancel |
| Form fields | None. |
| Selection criteria | An active module or submodule. |
| Validation rules | A module with active dependents cannot be deactivated. |
| Permissions and prerequisites | core.tenant.configure or core.module.configure. |
| Resulting system action | New actions for that module stop. Deactivating a module also removes its active submodules. |
| Status changes | Active → Inactive. |
| Records created or updated | businesses.activatedModules and activeSubmodules updated; audit event module.deactivate or submodule.deactivate. |
| Next screen | /solution or /businesses/:id/builder |
| Next responsible actor | Operational employee |
| Completion condition | New actions for that module stop. Deactivating a module also removes its active submodules. |

- Exception and recovery paths
  - [EX-60](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-60) Module deactivation with active dependents: Deactivate is used on a module that another active module requires. -> Deactivate &lt;modules&gt; before removing &lt;module&gt;. -> Prevented: Deactivation. -> Resolved by: First Customer Administrator -> Recovery: Deactivate the dependent modules first. -> Resumes at: [BZ-09](#bz-09)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** SB-01; WF-69; WF-33
- **Source files:** src/pages/AccessPages.tsx; src/store/activation.ts
- **Known issues:** [LIM-40](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-40)

</details>

<a id="bz-09-2"></a>
### BZ-09.2 Employee sees the stopped action

Stage category: 20. First successful operational action

Sign in as the employee and open Clock in / out  
-> The inactive module or submodule message is shown  
-> Click View attendance history to read earlier records  

| Item | Detail |
| --- | --- |
| Actor | Operational employee |
| Starting screen | Home |
| Navigation path | Home → Clock status |
| Route URL | `/clock` |
| Buttons | View attendance history |
| Form fields | None. |
| Selection criteria | The employee's attendance. |
| Validation rules | Clock eligibility. |
| Permissions and prerequisites | attendance.clock.execute. |
| Resulting system action | No new clock event is recorded. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /attendance |
| Next responsible actor | First Customer Administrator |
| Completion condition | No new clock event is recorded. |

- Exception and recovery paths
  - [EX-53](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-53) Inactive module or submodule: MOD-031 or SUB-0046 is inactive when the employee tries to clock in. -> MOD-031 is inactive. or SUB-0046 is inactive. The clock buttons are hidden and View attendance history is offered. -> Prevented: New clock events. History remains readable. -> Resolved by: First Customer Administrator -> Recovery: Reactivate MOD-031 and SUB-0046 in Solution builder. -> Resumes at: [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)
  - [EX-61](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-61) Offline clock action: A clock action is taken while offline mode is on. -> CLOCK IN queued. Pending Sync. -> Prevented: Immediate recording. -> Resolved by: Operational employee -> Recovery: Sync when online. If the module was deactivated meanwhile, the queued action fails. -> Resumes at: [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** SB-02; SB-03; SB-08
- **Source files:** src/store/eligibility.ts

</details>

<a id="bz-09-3"></a>
### BZ-09.3 Reactivate the module or submodule

Stage category: 12. Module activation

Return to Solution builder → review → Activation  
-> Click Reactivate on the module and Confirm  
-> Click Reactivate on SUB-0046 and Confirm  
-> The message &lt;id&gt; is Active. appears  
-> **[HANDOFF]** The employee can clock in again ([ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37))  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Sidebar → Solution builder → review |
| Route URL | `/solution or /businesses/:id/builder` |
| Buttons | Reactivate; Confirm |
| Form fields | None. |
| Selection criteria | The deactivated module or submodule. |
| Validation rules | The same prerequisites as activation apply. |
| Permissions and prerequisites | core.tenant.configure or core.module.configure. |
| Resulting system action | The module or submodule is active again. |
| Status changes | Inactive → Active. |
| Records created or updated | businesses updated; audit event recorded. |
| Next screen | /solution or /businesses/:id/builder |
| Next responsible actor | Operational employee |
| Completion condition | The module or submodule is active again. |

- Exception and recovery paths
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked: A dependency is inactive or required master data is missing. -> Missing: &lt;reason&gt; on the activation card and the same reason after Confirm. -> Prevented: Activation. The previous set remains. -> Resolved by: First Customer Administrator -> Recovery: Activate the dependency or create the required site, property, room type, or room, then activate again. -> Resumes at: [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14)
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module: SUB-0046 is activated while MOD-031 is inactive. -> SUB-0046 cannot activate while MOD-031 is inactive. -> Prevented: Submodule activation. -> Resolved by: First Customer Administrator -> Recovery: Activate MOD-031, then the submodule. -> Resumes at: [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** SB-04; src/test/activation.test.ts
- **Source files:** src/store/activation.ts
- **Known issues:** [LIM-40](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-40)

</details>

<a id="bz-09-4"></a>
### BZ-09.4 Clock in

Shared stage [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) · Operational employee · `/ → /clock` · 20. First successful operational action

**In this journey:** The employee records a new clock event.

<details><summary>Show the ST-37 action sequence</summary>

Open Home  
-> Click the Clock status card  
-> Clock in / out shows the current state and shift  
-> Confirm Work site  
-> Enter Latitude and Longitude when the policy requires location  
-> Click CLOCK IN  
-> The message CLOCK IN recorded appears  
-> Status becomes CLOCKED IN and BREAK START and CLOCK OUT are offered  
-> The event appears in Today’s events  

Buttons: CLOCK IN; BREAK START; BREAK END; CLOCK OUT; View attendance history

Fields: Work site (required); Latitude and Longitude (conditional on Require location).

Result: An attendance event is recorded and the day's attendance record is recalculated.

- Exception and recovery paths
  - [EX-53](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-53) Inactive module or submodule -> Reactivate MOD-031 and SUB-0046 in Solution builder.
  - [EX-54](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-54) Invalid clock action -> Correct the input or use the offered next action.
  - [EX-55](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-55) Inactive workspace -> Activate the workspace.
  - [EX-61](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-61) Offline clock action -> Sync when online. If the module was deactivated meanwhile, the queued action fails.

</details>

**Completion:** The module is active again and the employee records a new clock event.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** SB-01 to SB-04; SB-07; SB-08; WF-33; WF-69 on the Harborline fixture
- **Source files:** src/store/activation.ts; src/pages/AccessPages.tsx
- **Known issues:** [LIM-40](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-40), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03)

</details>

[Back to index](#index)

<a id="bz-10"></a>
## BZ-10 Operational employee invitation

**Actor:** First Customer Administrator, Operational employee  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-47](ONBOARDING_FLOW_DIAGRAMS.md#dg-47)  

The full invitation lifecycle for an employee joining an active workspace.

**Sequence**

[ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) Register people and housekeeping eligibility  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) Open the reservation workspace

- Alternative paths
  - Resend issues a new link.
  - Cancel invitation returns the account to CREATED.
  - Revoke invitation sets the account to REVOKED.
  - Apply expiry fixture sets the account to EXPIRED.

<a id="bz-10-1"></a>
### BZ-10.1 Register people and housekeeping eligibility

Shared stage [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) · First Customer Administrator · `/organization/people; /hk/personnel` · 14. Employee registration

**In this journey:** Register the employee first. For attendance-only, use [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17).

<details><summary>Show the ST-28 action sequence</summary>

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

Buttons: Save person; Open; Edit; Deactivate; Make eligible; Remove eligibility; Open People

Fields: Person identifier, Display name, Property, Department (required); Business (read-only); Active (switch).

Result: A minimum employee record is created without a login. Eligibility marks attendants for later assignment.

- Exception and recovery paths
  - [EX-31](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-31) Duplicate employee identifier -> Use another identifier or edit the existing person.
  - [EX-41](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-41) Ineligible housekeeping person -> Activate the person or choose a person on this property.

</details>

<a id="bz-10-2"></a>
### BZ-10.2 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-10-3"></a>
### BZ-10.3 Check readiness and mark ready

Shared stage [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) · First Customer Administrator · `/readiness or /hotel/readiness` · 16. Operational readiness

<details><summary>Show the ST-30 action sequence</summary>

Open Readiness  
-> Review the passed and failed counts  
-> Click Failed only to list blockers  
-> Click Fix &lt;check&gt; or Open record on a failed check  
-> Correct the record on that screen and return to readiness  
-> Click Recheck  
-> When every applicable check passes, click Mark ready  
-> Confirm Mark ready in the Mark ready? dialog  
-> The message Marked ready. Activation is a separate decision. appears  

Buttons: Failed only; Show all checks; Recheck; Management summary; Developer evidence; Open record; Fix &lt;check&gt;; Mark ready

Fields: None.

Result: Readiness is recorded with a fingerprint of the evaluated records.

- Exception and recovery paths
  - [EX-42](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-42) Incomplete workspace readiness -> Use Fix &lt;check&gt; or Open record, correct the record, and click Recheck.
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-10-4"></a>
### BZ-10.4 Activate the workspace

Shared stage [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) · First Customer Administrator · `/readiness or /hotel/readiness` · 17. Workspace activation

**In this journey:** Invitations can be sent only after the workspace is ACTIVE.

<details><summary>Show the ST-31 action sequence</summary>

On readiness, click Activate workspace  
-> Confirm Activate workspace in the Activate workspace? dialog  
-> The system rechecks readiness against the stored fingerprint  
-> The message Workspace is Active. appears  

Buttons: Activate workspace

Fields: None.

Result: The workspace becomes active, which allows operational invitations and operational commands.

- Exception and recovery paths
  - [EX-43](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-43) Stale readiness -> Intended: recheck and mark ready again. The current screen does not offer Mark ready in this state.

</details>

<a id="bz-10-5"></a>
### BZ-10.5 Create and invite an operational user

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-10-6"></a>
### BZ-10.6 Accept the operational invitation

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-10-7"></a>
### BZ-10.7 Assign the operational role

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-10-8"></a>
### BZ-10.8 Operational employee signs in

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

**In this journey:** The verified invitation path is the reservation clerk. An attendance role follows [AC-09](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-09).

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> A reservation clerk lands on Reservation workspace  

Buttons: Sign in

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-10-9"></a>
### BZ-10.9 Open the reservation workspace

Shared stage [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) · Operational employee · `/reservations` · 20. First successful operational action

**In this journey:** An attendance role continues with [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37).

<details><summary>Show the ST-36 action sequence</summary>

Open Reservation workspace  
-> The page shows the employee, business, property, and business date  
-> The first authorized access is recorded  
-> The administrator can see First authorized access in Readiness → Management summary  
-> **[OUTSIDE SIMULATION]** Creating a reservation is outside this simulation and outside Tranche B  

Buttons: Reservation workspace; Open reservation workspace

Fields: None.

Result: The authorized reservation home is displayed and the first access is audited.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.

</details>

**Completion:** The invited employee reaches an authorized workspace.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-16; CJ-32 to CJ-36
- **Source files:** src/pages/AccessPages.tsx; src/store/invitations.ts
- **Known issues:** [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

[Back to index](#index)

<a id="bz-11"></a>
## BZ-11 Custom-role assignment

**Actor:** First Customer Administrator, Custom-role user  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-48](ONBOARDING_FLOW_DIAGRAMS.md#dg-48)  

An administrator defines a role for a specific job and assigns it to an operational user.

**Sequence**

[ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> **[BLOCKED TRANSITION]** [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) Open the reservation workspace  
-> **[BLOCKED TRANSITION]** [BZ-11.7](#bz-11-7) Use and adjust the custom role

<a id="bz-11-1"></a>
### BZ-11.1 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

<details><summary>Show the ST-29 action sequence</summary>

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

Buttons: Save role; Save; Cancel

Fields: Role name (required); Role business (fixed); Role scope (required); Site target (conditional on SITE); Department target (conditional on DEPARTMENT); permission matrix.

Result: A role is stored for this business. Nobody receives it yet.

- Exception and recovery paths
  - [EX-27](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-27) Permission for an inactive module -> Activate the module, then save the role.
  - [EX-28](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-28) Missing scope target -> Choose a Site target or Department target. TEAM has no picker in the current editor.

</details>

<a id="bz-11-2"></a>
### BZ-11.2 Create and invite an operational user

Shared stage [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

**In this journey:** Choose the custom role as Intended role.

<details><summary>Show the ST-32 action sequence</summary>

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

Buttons: Create user; Send invitation; Resend; Cancel invitation; Revoke invitation; Apply expiry fixture; Open simulated operational invitation; Use Laila email; Use Harbor Laila

Fields: Display name (defaults to the employee name); User email (required); Linked employee (required); Intended role (required); Invitation scope (required); Scope site (conditional on SITE).

Result: An account is created, then an invitation and business membership are issued. The intended role is recorded but not effective.

- Exception and recovery paths
  - [EX-44](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-44) Invitation before workspace activation -> Complete readiness and activate the workspace.
  - [EX-45](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-45) Duplicate or incomplete operational user -> Use another email or register the employee first.
  - [EX-46](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-46) Invalid invitation role or scope -> Choose a role and scope target from this business.

</details>

<a id="bz-11-3"></a>
### BZ-11.3 Accept the operational invitation

Shared stage [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) · Operational employee · `/invite/:token` · 18. Operational employee onboarding

<details><summary>Show the ST-33 action sequence</summary>

Click Open simulated operational invitation  
-> Accept operational invitation opens with Email, Business, and Intended role locked  
-> Confirm Display name  
-> Enter Demo credential and Confirm demo credential  
-> Click Accept invitation  
-> Account activated states that the intended role stays ineffective until an administrator assigns it  
-> Click Continue to sign in  
-> **[HANDOFF]** The administrator must assign the role before operational access  

Buttons: Open simulated operational invitation; Accept invitation; Continue to sign in

Fields: Email, Business, Intended role (read-only); Display name (required); Demo credential and Confirm demo credential (required).

Result: The account becomes active without operational or administrative permissions.

- Exception and recovery paths
  - [EX-07](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-07) Invalid or already used invitation -> If the account is already active, sign in. Otherwise the administrator resends the invitation.
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation -> Click Resend invitation on tenant detail or Resend on Operational users, then open the new link.
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation -> Resend the invitation, or after cancellation click Send invitation again.
  - [EX-10](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-10) Mismatched demo credentials -> Reload the invitation link and enter matching credentials.
  - [EX-47](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-47) Inactive employee accepts invitation -> Activate the employee on People and reopen the invitation.

</details>

<a id="bz-11-4"></a>
### BZ-11.4 Assign the operational role

Shared stage [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) · First Customer Administrator · `/users/operational` · 18. Operational employee onboarding

<details><summary>Show the ST-34 action sequence</summary>

Sign in as the administrator  
-> Select Operational users  
-> Find the ACTIVE user card  
-> Click Assign role  
-> Confirm in the Assign role? dialog  
-> The message Role grant is effective. appears and Effective grant shows Yes  
-> Optionally open Roles & permissions → Preview as user to inspect Effective access  
-> **[HANDOFF]** The operational employee can now use the workspace  

Buttons: Assign role; Confirm

Fields: None. The intended role from the invitation is assigned.

Result: The intended role becomes effective and the role's scope is copied to the user.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-49](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-49) Role assignment before acceptance -> The employee accepts the invitation first.

</details>

<a id="bz-11-5"></a>
### BZ-11.5 Operational employee signs in

Shared stage [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) · Operational employee · `/sign-in` · 19. First authorized dashboard

<details><summary>Show the ST-35 action sequence</summary>

Open Sign in  
-> Enter Email and Demo credential  
-> Click Sign in  
-> An operational session is stored  
-> The business membership sets the current business  
-> A reservation clerk lands on Reservation workspace  
-> **[BLOCKED]** Other operational roles are also sent to /reservations and see 403 Forbidden ([LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02))  
-> Click Back to My Dashboard or Home to open My Day  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** An attendance employee lands on My Day after business context is resolved (SCR-A06, SCR-A16)  

Buttons: Sign in; Home; Reservation workspace; Back to My Dashboard

Fields: Email (required); Demo credential (required).

Result: The session is opened with the permissions of the assigned roles.

- Exception and recovery paths
  - [EX-12](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-12) Invalid login -> Re-enter the credentials. Accept a pending invitation first. There is no password recovery.
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.
  - [EX-50](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-50) Suspended account -> Click Restore on Operational users or Reactivate on the Harborline user record.
  - [EX-51](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-51) Missing business membership -> Issue an invitation for that business.
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions -> Add the permission to the user's role or assign the appropriate role.

</details>

<a id="bz-11-6"></a>
### BZ-11.6 Open the reservation workspace

Shared stage [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) · Operational employee · `/reservations` · 20. First successful operational action

**In this journey:** When the custom role includes reservations.manage. A role with attendance.clock.execute uses [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37).

<details><summary>Show the ST-36 action sequence</summary>

Open Reservation workspace  
-> The page shows the employee, business, property, and business date  
-> The first authorized access is recorded  
-> The administrator can see First authorized access in Readiness → Management summary  
-> **[OUTSIDE SIMULATION]** Creating a reservation is outside this simulation and outside Tranche B  

Buttons: Reservation workspace; Open reservation workspace

Fields: None.

Result: The authorized reservation home is displayed and the first access is audited.

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment -> The administrator clicks Assign role → Confirm. The employee signs in again.

</details>

<a id="bz-11-7"></a>
### BZ-11.7 Use and adjust the custom role

Stage category: 15. Roles, permissions and data scope

The user performs the action allowed by the role ([AC-11](ACTOR_WISE_ONBOARDING_FLOWS.md#ac-11))  
-> To change access, the administrator selects the role in Edit role  
-> Change the permissions and click Save role → Save  
-> The user's effective permissions follow the updated role  
-> **[BLOCKED]** There is no control to remove the role from the user ([LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14))  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Roles and permissions |
| Navigation path | Sidebar → Roles & permissions |
| Route URL | `/m/roles` |
| Buttons | Save role; Save |
| Form fields | Edit role; permission matrix. |
| Selection criteria | A role in the current business. |
| Validation rules | Role validation rules apply. |
| Permissions and prerequisites | core.role.manage. |
| Resulting system action | The assigned user's permissions are updated. |
| Status changes | Role version increases. |
| Records created or updated | roles updated. |
| Next screen | /m/roles |
| Next responsible actor | Custom-role user |
| Completion condition | The assigned user's permissions are updated. |

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** ROLE-X06; configuration scenario J
- **Source files:** src/store/grants.ts; src/store/invitations.ts
- **Known issues:** [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34)

</details>

**Completion:** The custom-role user completes a permitted operation.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-62; SCR-X12; ROLE-X06; configuration scenario J
- **Source files:** src/pages/AccessPages.tsx; src/store/grants.ts
- **Known issues:** [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

[Back to index](#index)

<a id="bz-12"></a>
## BZ-12 Human resources module on a new tenant

**Actor:** First Customer Administrator  
**Workflow type:** Alternative  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-49](ONBOARDING_FLOW_DIAGRAMS.md#dg-49)  

Human resources (MOD-029) is available in the catalog as an optional companion to Attendance.

**Sequence**

[ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) Select management systems  
-> [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> **[BLOCKED TRANSITION]** [BZ-12.3](#bz-12-3) Register employees with HR

<a id="bz-12-1"></a>
### BZ-12.1 Select management systems

Shared stage [ST-11](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-11) · First Customer Administrator · `/businesses/:id/builder or /solution` · 9. Management system selection

**In this journey:** Select Human resources.

<details><summary>Show the ST-11 action sequence</summary>

Open the systems step  
-> Check Select on Hotel Property Management, Attendance, or Human resources  
-> Every module owned by that system is added to the draft  
-> Selection summary updates Systems, Unique modules, and Blockers  
-> Click Next  

Buttons: Select; Next; Back; Save draft; Preview

Fields: Search solution (optional); Select checkbox per system.

Result: The draft selection changes on screen only until Save draft.

- Alternative paths
  - Clearing Select on a system removes its modules. A module still needed by another selected system is retained.
- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.

</details>

<a id="bz-12-2"></a>
### BZ-12.2 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate MOD-029 after MOD-048 and MOD-049.

<details><summary>Show the ST-14 action sequence</summary>

Open the review step and read Added, Retained, Removed, and Blocked  
-> In Activation, follow the listed Dependency order  
-> Click Activate on a shared service  
-> Confirm in the Activate &lt;module&gt;? dialog  
-> The message &lt;module&gt; is Active. appears  
-> Repeat for each shared service and then each business module  
-> For attendance, click Activate on SUB-0046 and Confirm  
-> Optionally open sidebar → Module health to inspect each module's state  

Buttons: Activate; Deactivate; Reactivate; Confirm; Confirm deactivation; Open setup

Fields: None.

Result: The module or submodule is added to this business's active set. A failed activation keeps the previous set.

- Exception and recovery paths
  - [EX-21](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-21) Missing entitlement -> The Platform Superadmin grants the module ([ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39)). The administrator then selects and activates it.
  - [EX-25](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-25) Module activation blocked -> Activate the dependency or create the required site, property, room type, or room, then activate again.
  - [EX-26](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-26) Submodule before parent module -> Activate MOD-031, then the submodule.

</details>

<a id="bz-12-3"></a>
### BZ-12.3 Register employees with HR

Stage category: 14. Employee registration

Attendance setup shows Existing employee when MOD-029 is active  
-> **[BLOCKED]** No HR employee registration is available to the first administrator ([LIM-25](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-25))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** The HR administrator registers employees (UC-A19, SCR-A13)  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Attendance setup |
| Navigation path | Sidebar → Attendance setup |
| Route URL | `/attendance/policies` |
| Buttons | Save employee |
| Form fields | Existing employee. |
| Selection criteria | Active employees in the business. |
| Validation rules | MOD-029 active. |
| Permissions and prerequisites | attendance.employee.manage. |
| Resulting system action | Intended: HR employee records. |
| Status changes | Intended ACTIVE. |
| Records created or updated | Intended employees. |
| Next screen | /attendance/policies |
| Next responsible actor | First Customer Administrator |
| Completion condition | Intended: HR employee records. |

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** Source inspection
- **Source files:** src/pages/AccessPages.tsx
- **Known issues:** [LIM-25](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-25), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17)

</details>

**Completion:** Intended: employees are registered through HR.

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** Source inspection
- **Source files:** src/data/solutionCatalog.ts; src/pages/AccessPages.tsx
- **Known issues:** [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [LIM-25](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-25)

</details>

[Back to index](#index)
