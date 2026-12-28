# WorkzenX Actor-Wise Onboarding Flows

Each implemented actor has its own journey. Shared stages link to their full screen-level description in the master document.

Related documents: [MASTER_END_TO_END_ONBOARDING_FLOW](MASTER_END_TO_END_ONBOARDING_FLOW.md) · [BUSINESS_CONFIGURATION_FLOWS](BUSINESS_CONFIGURATION_FLOWS.md) · [EXCEPTION_AND_RECOVERY_FLOWS](EXCEPTION_AND_RECOVERY_FLOWS.md) · [ONBOARDING_FLOW_DIAGRAMS](ONBOARDING_FLOW_DIAGRAMS.md) · [Interactive guide](WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Coverage register](ONBOARDING_COVERAGE_AND_GAPS.csv)

Reading guide: arrows (->) show the order of actions. **[HANDOFF]** marks a transfer of responsibility. **[BLOCKED]** marks a transition the current application cannot complete. **[INTENDED, NOT CURRENTLY VERIFIED]** marks a continuation taken from the requirements. **[OUTSIDE SIMULATION]** marks behavior deliberately excluded. Verification status and known issues are in the collapsible technical notes.

## Actor inventory

| ID | Actor | Entry mode |
| --- | --- | --- |
| [AC-01](#ac-01) | Platform Superadmin | Simulated authenticated onboarding |
| [AC-02](#ac-02) | First Customer Administrator | Simulated authenticated onboarding |
| [AC-03](#ac-03) | Company Administrator | Demonstration persona switching |
| [AC-04](#ac-04) | Business Administrator | Responsibility held by the First Customer Administrator |
| [AC-05](#ac-05) | Hotel Configuration Administrator | Simulated authenticated onboarding (role held by the First Customer Administrator) |
| [AC-06](#ac-06) | HR and Workforce Administrator | Demonstration persona switching; new-tenant path intended |
| [AC-07](#ac-07) | Attendance administrator | Simulated authenticated onboarding (role held by the First Customer Administrator) |
| [AC-08](#ac-08) | Reservation clerk | Simulated authenticated onboarding |
| [AC-09](#ac-09) | Attendance clerk | Simulated authenticated onboarding |
| [AC-10](#ac-10) | Front desk and housekeeping operational roles | Simulated authenticated onboarding |
| [AC-11](#ac-11) | Custom-role user | Simulated authenticated onboarding |
| [AC-12](#ac-12) | Returning authenticated user | Simulated authenticated onboarding |
| [AC-13](#ac-13) | Account pending a role | Simulated authenticated onboarding |
| [AC-14](#ac-14) | Employee (Harborline persona) | Demonstration persona switching |
| [AC-15](#ac-15) | Team Leader / Department Manager | Demonstration persona switching |
| [AC-16](#ac-16) | Property / Site Manager | Demonstration persona switching |
| [AC-17](#ac-17) | Housekeeping Staff | Demonstration persona switching |
| [AC-18](#ac-18) | Housekeeping Supervisor | Demonstration persona switching |
| [AC-19](#ac-19) | Facility Technician | Demonstration persona switching |
| [AC-20](#ac-20) | Demonstration persona switching | Demonstration persona switching |
| [AC-21](#ac-21) | Facility Supervisor / Manager | Demonstration persona switching |
| [AC-22](#ac-22) | Meeting Organizer / Manager | Demonstration persona switching |
| [AC-23](#ac-23) | Approver / Verifier | Demonstration persona switching |
| [AC-24](#ac-24) | Integration Admin / Developer | Demonstration persona switching |
| [AC-25](#ac-25) | Security / Audit Admin | Demonstration persona switching |
| [AC-26](#ac-26) | System Super Admin (Harborline persona) | Demonstration persona switching |

## Persona switching versus authenticated onboarding

| Aspect | Simulated authenticated onboarding | Demonstration persona switching |
| --- | --- | --- |
| Who | First Customer Administrator and operational employees | The 14 Harborline personas |
| Entry | Invitation, acceptance, credential, and Sign in | Actor selector in the header |
| Permissions | Setup authority or the assigned role | Fixed persona permissions |
| Data | The customer's own tenant | Harborline demonstration data |
| Example | [AC-08](#ac-08) | [AC-20](#ac-20) |

<a id="index"></a>
## Workflow index

### Platform

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [AC-01](#ac-01) | Platform Superadmin | Primary | Implemented and runtime-verified |
| [AC-26](#ac-26) | System Super Admin (Harborline persona) | Primary | Partially implemented |

### Customer administration

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [AC-02](#ac-02) | First Customer Administrator | Primary | Partially implemented |
| [AC-03](#ac-03) | Company Administrator | Primary | Partially implemented |
| [AC-04](#ac-04) | Business Administrator | Alternative | Blocked or incomplete |
| [AC-05](#ac-05) | Hotel Configuration Administrator | Primary | Implemented and runtime-verified |
| [AC-06](#ac-06) | HR and Workforce Administrator | Primary | Partially implemented |
| [AC-07](#ac-07) | Attendance administrator | Primary | Blocked or incomplete |

### Operational employees

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [AC-08](#ac-08) | Reservation clerk | Primary | Implemented and runtime-verified |
| [AC-09](#ac-09) | Attendance clerk | Primary | Partially implemented |
| [AC-10](#ac-10) | Front desk and housekeeping operational roles | Primary | Intentionally outside the simulation |
| [AC-11](#ac-11) | Custom-role user | Primary | Partially implemented |
| [AC-13](#ac-13) | Account pending a role | Alternative | Implemented and runtime-verified |

### Session

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [AC-12](#ac-12) | Returning authenticated user | Primary | Partially implemented |

### Demonstration personas

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [AC-14](#ac-14) | Employee (Harborline persona) | Primary | Partially implemented |
| [AC-17](#ac-17) | Housekeeping Staff | Primary | Implemented and runtime-verified |
| [AC-19](#ac-19) | Facility Technician | Primary | Implemented and runtime-verified |
| [AC-20](#ac-20) | Demonstration persona switching | Alternative | Implemented and runtime-verified |
| [AC-24](#ac-24) | Integration Admin / Developer | Primary | Implemented and runtime-verified |
| [AC-25](#ac-25) | Security / Audit Admin | Primary | Implemented and runtime-verified |

### Supervisors and managers

| ID | Workflow | Type | Status |
| --- | --- | --- | --- |
| [AC-15](#ac-15) | Team Leader / Department Manager | Primary | Implemented but not runtime-verified |
| [AC-16](#ac-16) | Property / Site Manager | Primary | Implemented but not runtime-verified |
| [AC-18](#ac-18) | Housekeeping Supervisor | Primary | Implemented and runtime-verified |
| [AC-21](#ac-21) | Facility Supervisor / Manager | Primary | Implemented and runtime-verified |
| [AC-22](#ac-22) | Meeting Organizer / Manager | Primary | Partially implemented |
| [AC-23](#ac-23) | Approver / Verifier | Primary | Implemented and runtime-verified |

<a id="ac-01"></a>
## AC-01 Platform Superadmin

**Actor:** Platform Superadmin  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-12](ONBOARDING_FLOW_DIAGRAMS.md#dg-12)  

The Platform Superadmin prepares the catalog, registers each customer, records the entitlement, and activates the tenant. In the clean scenario this is Amina Rahman, shown as System Super Admin.

**Sequence**

[ST-01](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-01) Discovery and entry  
-> [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02) Publish the module catalog  
-> [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) Register the customer and record the initial entitlement  
-> [AC-01.4](#ac-01-4) Wait for first-administrator acceptance  
-> [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05) Activate the tenant  
-> [ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39) Grant an additional entitlement  
-> [ST-40](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-40) Publish a workspace template

<a id="ac-01-1"></a>
### AC-01.1 Discovery and entry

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
  - To explore an already operating company, stay in the Harborline demonstration and use the Actor switcher ([AC-20](#ac-20)).
  - To begin at hotel configuration, choose Demo tools → Start Harbor hotel configuration → Start Harbor. Nadia Islam is signed in and Solution builder opens ([BZ-03](BUSINESS_CONFIGURATION_FLOWS.md#bz-03)).
- Exception and recovery paths
  - [EX-01](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-01) Interrupted onboarding -> Reopen the application. Use Resume draft on Workspace setup to return to the saved builder step.

</details>

<a id="ac-01-2"></a>
### AC-01.2 Publish the module catalog

Shared stage [ST-02](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-02) · Platform Superadmin · `/m/catalogModules` · 1. Discovery and entry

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

<a id="ac-01-3"></a>
### AC-01.3 Register the customer and record the initial entitlement

Shared stage [ST-03](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-03) · Platform Superadmin · `/m/tenants → /m/tenants/register` · 2. Customer registration and SaaS provisioning; 3. Commercial entitlement configuration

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

<a id="ac-01-4"></a>
### AC-01.4 Wait for first-administrator acceptance

Stage category: 4. Invitation and account activation

**[HANDOFF]** The First Customer Administrator accepts the invitation ([ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04))  
-> Return to the tenant from Tenant portfolio  
-> Administrator state shows ACTIVE  

| Item | Detail |
| --- | --- |
| Actor | Platform Superadmin |
| Starting screen | Tenant detail |
| Navigation path | Sidebar → Tenant / company provisioning → tenant row |
| Route URL | `/m/tenants/:id` |
| Buttons | Resend invitation; Revoke invitation; Apply expiry fixture |
| Form fields | None. |
| Selection criteria | The registered tenant. |
| Validation rules | Acceptance must be complete before activation. |
| Permissions and prerequisites | platform.tenant.manage. |
| Resulting system action | The tenant becomes eligible for activation. |
| Status changes | First administrator INVITED → ACTIVE. |
| Records created or updated | tenantAdmins and invitations updated by the acceptance. |
| Next screen | Tenant detail |
| Next responsible actor | Platform Superadmin |
| Completion condition | Activate tenant is available. |

- Exception and recovery paths
  - [EX-08](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-08) Expired invitation: The first-administrator invitation passes its 72-hour demonstration expiry, or Apply expiry fixture is used. -> This invitation has expired. The platform administrator can resend it. Operational: This invitation has expired. The administrator can resend it. -> Prevented: Acceptance. -> Resolved by: Platform Superadmin for the first administrator; First Customer Administrator for operational users -> Recovery: Click Resend invitation on tenant detail or Resend on Operational users, then open the new link. -> Resumes at: [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) or [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)
  - [EX-09](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-09) Revoked or cancelled invitation: The administrator clicks Revoke invitation or Cancel invitation. -> This invitation was revoked. or This invitation was cancelled. -> Prevented: Acceptance of the old link. -> Resolved by: The issuing administrator -> Recovery: Resend the invitation, or after cancellation click Send invitation again. -> Resumes at: [ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) or [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33)
  - [EX-11](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-11) Tenant activation before acceptance: The first administrator has not accepted the invitation. -> Activate tenant is hidden. The banner says Wait for the first administrator to accept the invitation. -> Prevented: Tenant activation. -> Resolved by: First Customer Administrator -> Recovery: The first administrator accepts the invitation. -> Resumes at: [ST-05](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-05)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-03
- **Source files:** src/pages/PlatformPages.tsx

</details>

<a id="ac-01-5"></a>
### AC-01.5 Activate the tenant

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

<a id="ac-01-6"></a>
### AC-01.6 Grant an additional entitlement

Shared stage [ST-39](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-39) · Platform Superadmin · `/m/tenants/:id` · 3. Commercial entitlement configuration

**In this journey:** Only when the customer later needs another module.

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

<a id="ac-01-7"></a>
### AC-01.7 Publish a workspace template

Shared stage [ST-40](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-40) · Platform Superadmin · `/platform/templates` · 8. Workspace template selection

**In this journey:** Optional platform maintenance.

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

**Completion:** The customer's tenant is ACTIVE and responsibility has passed to the First Customer Administrator.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-01 to WF-07; CJ-00 to CJ-04
- **Source files:** src/pages/PlatformPages.tsx; src/store/onboarding.ts
- **Known issues:** [LIM-22](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-22), [BUG-001](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-001), [BUG-015](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-015), [LIM-09](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-09), [LIM-27](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-27), [LIM-33](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-33), [BUG-016](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-016), [LIM-08](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-08)

</details>

<details><summary>LIM-22 — Platform administrator has no sign-in</summary>

- **Current implemented behavior:** The platform administrator is reached through the Actor switcher or Start clean onboarding. The sign-in page accepts only first administrators and operational users.
- **Expected functional behavior:** Amina signs in on SCR-A05 and opens the platform dashboard.
- **Known defect or limitation:** The platform administrator's own authentication is not simulated.
- **Recommended correction:** Add platform-user sign-in when authentication is implemented.
- **Reference:** Source inspection for this documentation; no audit bug identifier; src/pages/OnboardingPages.tsx, src/context/AppContext.tsx

</details>

<details><summary>BUG-001 — Global integration monitoring</summary>

- **Current implemented behavior:** The page returns 403 Forbidden. The actor remains outside the list.
- **Expected functional behavior:** The platform monitor opens the integration event list.
- **Known defect or limitation:** The platform administrator cannot monitor failed integration events from the menu provided for that job.
- **Recommended correction:** Align the menu permission, list permission, and route guard for platform integration monitoring.
- **Reference:** Audit Pass 2 consolidated bug register, [BUG-001](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-001) (High, P1)

</details>

[Back to index](#index)

<a id="ac-02"></a>
## AC-02 First Customer Administrator

**Actor:** First Customer Administrator  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-13](ONBOARDING_FLOW_DIAGRAMS.md#dg-13)  

The person named during registration. This account accepts the first invitation and then builds the company, business, workspace, roles, and operational users. The session actor is first_admin.

**Sequence**

[ST-04](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-04) Accept the first-administrator invitation  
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
-> [AC-02.12](#ac-02-12) Complete the industry-specific setup  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38) Subsequent login and business switching

<a id="ac-02-1"></a>
### AC-02.1 Accept the first-administrator invitation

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

<a id="ac-02-2"></a>
### AC-02.2 First administrator signs in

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

<a id="ac-02-3"></a>
### AC-02.3 Save the company profile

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

<a id="ac-02-4"></a>
### AC-02.4 Create the business

Shared stage [ST-08](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-08) · First Customer Administrator · `/company/overview → /businesses/new` · 7. Business and location creation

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

<a id="ac-02-5"></a>
### AC-02.5 Create a site and locations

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

<a id="ac-02-6"></a>
### AC-02.6 Choose a workspace template or start blank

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
  - Click Start blank to create an empty draft ([BZ-05](BUSINESS_CONFIGURATION_FLOWS.md#bz-05)).
  - Click Resume draft to reopen a saved draft.
- Exception and recovery paths
  - [EX-19](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-19) Existing draft replacement -> Confirm to replace, or cancel and use Resume draft.
  - [EX-20](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-20) Active workspace cannot be replaced -> Click Open proposed changes and edit the draft in Solution builder.

</details>

<a id="ac-02-7"></a>
### AC-02.7 Select management systems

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

<a id="ac-02-8"></a>
### AC-02.8 Select modules and submodules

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

<a id="ac-02-9"></a>
### AC-02.9 Resolve dependencies and save the draft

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

<a id="ac-02-10"></a>
### AC-02.10 Activate modules and submodules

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

<a id="ac-02-11"></a>
### AC-02.11 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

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

<a id="ac-02-12"></a>
### AC-02.12 Complete the industry-specific setup

Stage category: 13. Industry-specific configuration

Choose the path that matches the active modules  
-> For attendance, follow [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) and [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17)  
-> For hotel, follow [ST-18](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-18) through [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28)  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Sidebar → Attendance setup or Property setup |
| Route URL | `/attendance/policies or /hotel/properties` |
| Buttons | Attendance setup; Property setup |
| Form fields | See the referenced stages. |
| Selection criteria | The active modules of the current business. |
| Validation rules | Each setup screen checks its own module and permission. |
| Permissions and prerequisites | The configuration permission granted in [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15). |
| Resulting system action | The records required by readiness are stored. |
| Status changes | Workspace remains CONFIGURING. |
| Records created or updated | Attendance or hotel configuration records. |
| Next screen | Roles and permissions (/m/roles) |
| Next responsible actor | First Customer Administrator |
| Completion condition | Industry setup records exist. |

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** CJ-13 to CJ-29 for hotel; attendance-only is blocked at [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17)
- **Source files:** src/pages/AccessPages.tsx; src/pages/HotelPages.tsx
- **Known issues:** [LIM-24](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-24)

</details>

<a id="ac-02-13"></a>
### AC-02.13 Create an operational role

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

<a id="ac-02-14"></a>
### AC-02.14 Check readiness and mark ready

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

<a id="ac-02-15"></a>
### AC-02.15 Activate the workspace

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

<a id="ac-02-16"></a>
### AC-02.16 Create and invite an operational user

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

<a id="ac-02-17"></a>
### AC-02.17 Assign the operational role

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

<a id="ac-02-18"></a>
### AC-02.18 Subsequent login and business switching

Shared stage [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38) · Returning authenticated user · `/sign-in` · 21. Subsequent login and business switching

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

**Completion:** The workspace is ACTIVE and an operational employee holds an effective role.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Hotel path CJ-03 to CJ-35; attendance-only path blocked at [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17)
- **Source files:** src/pages/OrganizationPages.tsx; src/pages/SolutionPages.tsx; src/pages/AccessPages.tsx
- **Known issues:** [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-011](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-011), [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013), [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006), [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18), [LIM-19](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-19), [LIM-26](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-26), [BUG-018](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-018), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-24](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-24), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-04](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-04), [LIM-36](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-36)

</details>

[Back to index](#index)

<a id="ac-03"></a>
## AC-03 Company Administrator

**Actor:** Company Admin  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-14](ONBOARDING_FLOW_DIAGRAMS.md#dg-14)  

Company Admin is the Harborline demonstration persona Farah Rahman. On a newly onboarded tenant, the same responsibilities are carried by the First Customer Administrator ([AC-02](#ac-02)). There is no separate Company Administrator invitation for a new tenant.

**Sequence**

[AC-03.1](#ac-03-1) Enter as the demonstration persona  
-> [AC-03.2](#ac-03-2) Update the company profile  
-> [AC-03.3](#ac-03-3) Create a site  
-> [AC-03.4](#ac-03-4) Register an employee  
-> **[BLOCKED TRANSITION]** [AC-03.5](#ac-03-5) Create and activate a user  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [AC-03.7](#ac-03-7) Switch a module on or off  
-> [AC-03.8](#ac-03-8) Add an approval rule  
-> [AC-03.9](#ac-03-9) Build a checklist template  
-> [AC-03.10](#ac-03-10) Publish an announcement  
-> [AC-03.11](#ac-03-11) Export a report

<a id="ac-03-1"></a>
### AC-03.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Company Admin · COMPANY  
-> The message Switched to Company Admin appears  
-> The Company Admin dashboard opens for Farah Rahman  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Company Admin · COMPANY. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Company Admin menu, permissions, and COMPANY scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Company Admin dashboard (/) |
| Next responsible actor | Company Admin |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-03-2"></a>
### AC-03.2 Update the company profile

Stage category: 6. Company and organizational setup

Select Company setup  
-> Edit Legal name, Trade name, Timezone, or Contact email  
-> Click Save company  
-> The message Company setup saved appears  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Company setup |
| Route URL | `/company` |
| Buttons | Save company |
| Form fields | Legal name (required); Trade name (required); Registration number; Timezone (required); Currency; Contact email (required); Contact phone; Address. |
| Selection criteria | Timezone and currency from the listed values. |
| Validation rules | Required fields and maximum lengths. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | The Harborline company record is updated. |
| Status changes | No status change. |
| Records created or updated | companies updated. |
| Next screen | /company |
| Next responsible actor | Company Admin |
| Completion condition | The Harborline company record is updated. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/CompanyPages.tsx; src/metadata/forms.ts

</details>

<a id="ac-03-3"></a>
### AC-03.3 Create a site

Stage category: 7. Business and location creation

Select Sites & location hierarchy in the sidebar  
-> Click Create site  
-> Fill in the form: Site code (required); Site name (required); Timezone (required); Currency; Address; Active  
-> Click Create  
-> The new record opens at /m/sites/:id  
-> On site detail, click Add location in Location hierarchy  
-> Enter Location name and Location type and click Add location  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Sites & location hierarchy |
| Navigation path | Sidebar → Sites & location hierarchy → Create site |
| Route URL | `/m/sites → /m/sites/new → /m/sites/:id` |
| Buttons | Create site; Create |
| Form fields | Site code (required); Site name (required); Timezone (required); Currency; Address; Active. |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | A site is created. |
| Status changes | Site ACTIVE. |
| Records created or updated | sites record created; audit event recorded. |
| Next screen | Record detail (/m/sites/:id) |
| Next responsible actor | Company Admin |
| Completion condition | A site is created. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-03-4"></a>
### AC-03.4 Register an employee

Stage category: 14. Employee registration

Select Employees in the sidebar  
-> Click Add employee  
-> Fill in the form: Employee No. (required); First name (required); Last name; Work email; Work phone; Employment type (required); Job title; Hire date; Attendance required; Primary site; Department; Team; Manager  
-> Click Create  
-> The new record opens at /m/employees/:id  
-> Click Activate and confirm with OK  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Employees |
| Navigation path | Sidebar → Employees → Add employee |
| Route URL | `/m/employees → /m/employees/new → /m/employees/:id` |
| Buttons | Add employee; Create |
| Form fields | Employee No. (required); First name (required); Last name; Work email; Work phone; Employment type (required); Job title; Hire date; Attendance required; Primary site; Department; Team; Manager. |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | workforce.employee.create. |
| Resulting system action | An employee record is created and activated. |
| Status changes | Employee PENDING → ACTIVE. |
| Records created or updated | employees record created; audit event recorded. |
| Next screen | Record detail (/m/employees/:id) |
| Next responsible actor | Company Admin |
| Completion condition | An employee record is created and activated. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-67; SCR-X11
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-03-5"></a>
### AC-03.5 Create and activate a user

Stage category: 18. Operational employee onboarding

Select Users in the sidebar  
-> Click Create user  
-> Fill in the form: Login email (required); Display name (required); Linked employee; Roles (required); Data scope (required); Scope targets (conditional); Send invite  
-> Click Create  
-> The new record opens at /m/users/:id  
-> Click Send invite and confirm with OK  
-> Click Activate and confirm with OK  
-> **[BLOCKED]** This user has no credential and cannot use Sign in ([LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** The invited person accepts an invitation and sets a password (SCR-A15, SCR-A17)  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Users |
| Navigation path | Sidebar → Users → Create user |
| Route URL | `/m/users → /m/users/new → /m/users/:id` |
| Buttons | Create user; Create |
| Form fields | Login email (required); Display name (required); Linked employee; Roles (required); Data scope (required); Scope targets (conditional); Send invite. |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | core.user.create; core.user.manage for workflow actions. |
| Resulting system action | A Harborline user record is created and activated by the administrator. |
| Status changes | User CREATED → INVITED → ACTIVE. |
| Records created or updated | users record created; audit event recorded. |
| Next screen | Record detail (/m/users/:id) |
| Next responsible actor | Company Admin |
| Completion condition | A Harborline user record is created and activated by the administrator. |

- Alternative paths
  - Use sidebar → Operational users to follow the simulated invitation path ([ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) to [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34)).
- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-67
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx
- **Known issues:** [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30)

</details>

<a id="ac-03-6"></a>
### AC-03.6 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** The Company Admin uses the same role editor. Apply setup allowlist and Assign to Nadia are shown only to first_admin.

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

<a id="ac-03-7"></a>
### AC-03.7 Switch a module on or off

Stage category: 12. Module activation

Select Module configuration  
-> Read Entitled, Activated, Membership, and Permission on a module card  
-> Click Deactivate module and confirm Confirm deactivation  
-> Click Activate module to restore it  
-> The message &lt;module&gt; is now &lt;status&gt; appears  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Module configuration |
| Route URL | `/modules` |
| Buttons | Configure solution; Deactivate module; Confirm deactivation; Activate module |
| Form fields | None. |
| Selection criteria | Harborline module configuration cards. |
| Validation rules | The module configuration must be in the opposite state. |
| Permissions and prerequisites | core.module.configure. |
| Resulting system action | The company module switch changes. |
| Status changes | moduleConfigs ACTIVE ↔ INACTIVE. |
| Records created or updated | moduleConfigs updated. |
| Next screen | /modules |
| Next responsible actor | Company Admin |
| Completion condition | The company module switch changes. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-33; src/test/activation.test.ts
- **Source files:** src/pages/CompanyPages.tsx

</details>

<a id="ac-03-8"></a>
### AC-03.8 Add an approval rule

Stage category: 13. Industry-specific configuration

Select Approval rules  
-> In the Add rule card, enter Rule name and choose Module action and Approver role  
-> Click Save rule  
-> The message &lt;ref&gt; saved appears  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Approval rules |
| Route URL | `/admin/approval-rules` |
| Buttons | Save rule; Disable; Enable |
| Form fields | Rule name (required); Module action (required); Approver role (required); Longer than (days) (conditional on Leave); Site (optional). |
| Selection criteria | Module action is Attendance correction, Leave, or Task verification. |
| Validation rules | Required fields. |
| Permissions and prerequisites | approval.rule.manage. |
| Resulting system action | An approval rule is stored. |
| Status changes | Rule ACTIVE. |
| Records created or updated | approvalRules created. |
| Next screen | /admin/approval-rules |
| Next responsible actor | Company Admin |
| Completion condition | An approval rule is stored. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/AdminBuilderPages.tsx

</details>

<a id="ac-03-9"></a>
### AC-03.9 Build a checklist template

Stage category: 13. Industry-specific configuration

Select Checklist templates  
-> Enter Checklist name and choose Used by  
-> Enter each Item label and click Add item  
-> Click Save checklist  
-> The message &lt;ref&gt; saved appears  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Checklist templates |
| Route URL | `/admin/checklists` |
| Buttons | Add item; Move up; Remove; Save checklist; Edit |
| Form fields | Checklist name (required); Used by (required); Item label (required). |
| Selection criteria | Used by is Tasks, Housekeeping cleaning, Housekeeping inspection, or Facility work orders. |
| Validation rules | A name and items are required. |
| Permissions and prerequisites | checklist.template.manage. |
| Resulting system action | A checklist template is stored. |
| Status changes | Template stored. |
| Records created or updated | checklistTemplates created. |
| Next screen | /admin/checklists |
| Next responsible actor | Company Admin |
| Completion condition | A checklist template is stored. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/AdminBuilderPages.tsx

</details>

<a id="ac-03-10"></a>
### AC-03.10 Publish an announcement

Stage category: 20. First successful operational action

Select Announcements  
-> In the Create announcement card, enter Title and Message and choose Audience  
-> Click Save draft  
-> Click Publish  
-> The message &lt;ref&gt; published appears  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Announcements |
| Route URL | `/communications/announcements` |
| Buttons | Save draft; Publish |
| Form fields | Title (required); Message (required); Audience (required); Site, Department, or Role (conditional). |
| Selection criteria | Audience is Everyone, One site, One department, or One role. |
| Validation rules | Title, message, and audience target are required. |
| Permissions and prerequisites | communications.announcement.manage. |
| Resulting system action | The announcement is published to its audience. |
| Status changes | DRAFT → PUBLISHED. |
| Records created or updated | announcements created and updated. |
| Next screen | /communications/announcements |
| Next responsible actor | Company Admin |
| Completion condition | The announcement is published to its audience. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-59; SCR-X14
- **Source files:** src/pages/CommunicationsPages.tsx

</details>

<a id="ac-03-11"></a>
### AC-03.11 Export a report

Stage category: 20. First successful operational action

Select Reports  
-> Optionally filter by site or department  
-> Click Export CSV  
-> The message Report CSV downloaded appears  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Reports |
| Route URL | `/reports` |
| Buttons | Export CSV; Print / Save PDF |
| Form fields | Site and department filters (optional). |
| Selection criteria | Sites and departments in scope. |
| Validation rules | None. |
| Permissions and prerequisites | report.company.view. |
| Resulting system action | A CSV report is downloaded. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /reports |
| Next responsible actor | Company Admin |
| Completion condition | A CSV report is downloaded. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-48
- **Source files:** src/pages/ReportsSuitePage.tsx

</details>

**Completion:** The Company Admin has configured the company and completed an administrative operation.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-33; WF-48; WF-59; WF-62; WF-67; SCR-X11
- **Source files:** src/auth/actors.ts; src/nav/menus.ts
- **Known issues:** [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34)

</details>

[Back to index](#index)

<a id="ac-04"></a>
## AC-04 Business Administrator

**Actor:** Business Administrator (not a separate implemented actor)  
**Workflow type:** Alternative  
**Entry mode:** Responsibility held by the First Customer Administrator  
**Diagram:** [DG-15](ONBOARDING_FLOW_DIAGRAMS.md#dg-15)  

No separate Business Administrator actor or invitation exists. Business-level administration is performed by the First Customer Administrator in the selected business context. The role editor cannot delegate administrative permissions to another user.

**Sequence**

**[BLOCKED TRANSITION]** [AC-04.1](#ac-04-1) Work as administrator of one business

<a id="ac-04-1"></a>
### AC-04.1 Work as administrator of one business

Stage category: 21. Subsequent login and business switching

Sign in as the First Customer Administrator ([ST-06](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-06))  
-> Choose the business in Switch business  
-> Business detail opens for that business  
-> Use Configure workspace, Solution builder, Roles & permissions, and Operational users for that business  
-> Each configuration role applies only in the business where it was created  
-> **[BLOCKED]** A second person cannot be given business administration through the role editor ([LIM-41](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-41))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** Missing requirement: the reviewed sources do not define a separate Business Administrator  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Administrator session |
| Navigation path | Header → Switch business |
| Route URL | `/businesses/:id` |
| Buttons | Switch business; Configure workspace |
| Form fields | Switch business selector. |
| Selection criteria | Any business in the tenant. |
| Validation rules | The business must belong to the tenant. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | Administration actions apply to the selected business. |
| Status changes | Business context changes. |
| Records created or updated | Browser business context updated. |
| Next screen | /businesses/:id |
| Next responsible actor | First Customer Administrator |
| Completion condition | Administration actions apply to the selected business. |

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** src/test/isolation.test.ts; source inspection
- **Source files:** src/store/context.ts; src/store/onboarding.ts; src/pages/AccessPages.tsx
- **Known issues:** [LIM-41](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-41), [LIM-45](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-45)

</details>

**Completion:** The selected business is administered by the First Customer Administrator.

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** Source inspection
- **Source files:** src/auth/actors.ts; src/pages/AccessPages.tsx; src/store/onboarding.ts
- **Known issues:** [LIM-41](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-41), [LIM-45](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-45)

</details>

[Back to index](#index)

<a id="ac-05"></a>
## AC-05 Hotel Configuration Administrator

**Actor:** Hotel Configuration Administrator  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding (role held by the First Customer Administrator)  
**Diagram:** [DG-16](ONBOARDING_FLOW_DIAGRAMS.md#dg-16)  

Hotel configuration administrator is a configuration role and a readiness owner label. During setup the First Customer Administrator creates this role and assigns it to themself, adding permissions as each hotel module becomes active.

**Sequence**

[ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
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
-> [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready

- Alternative paths
  - Another person can receive hotel configuration permissions through an operational role after workspace activation. That person must open the hotel routes directly because the operational menu does not list them ([LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03)).

<a id="ac-05-1"></a>
### AC-05.1 Activate modules and submodules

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

<a id="ac-05-2"></a>
### AC-05.2 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Apply setup allowlist for property.configure.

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

<a id="ac-05-3"></a>
### AC-05.3 Create and activate the hotel property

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

<a id="ac-05-4"></a>
### AC-05.4 Activate modules and submodules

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

<a id="ac-05-5"></a>
### AC-05.5 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Save Hotel configuration administrator with property.configure and rooms.configure and assign it.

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

<a id="ac-05-6"></a>
### AC-05.6 Create hotel buildings and floors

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

<a id="ac-05-7"></a>
### AC-05.7 Create accommodation types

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

<a id="ac-05-8"></a>
### AC-05.8 Create room types and capacity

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

<a id="ac-05-9"></a>
### AC-05.9 Create rooms and amenities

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

<a id="ac-05-10"></a>
### AC-05.10 Create and activate a rate plan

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

<a id="ac-05-11"></a>
### AC-05.11 Set availability and restrictions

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

<a id="ac-05-12"></a>
### AC-05.12 Save reservation, group, and property policies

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

<a id="ac-05-13"></a>
### AC-05.13 Configure housekeeping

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

<a id="ac-05-14"></a>
### AC-05.14 Create charge types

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

<a id="ac-05-15"></a>
### AC-05.15 Register people and housekeeping eligibility

Shared stage [ST-28](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-28) · First Customer Administrator · `/organization/people; /hk/personnel` · 14. Employee registration

**In this journey:** Make attendants eligible.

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

<a id="ac-05-16"></a>
### AC-05.16 Check readiness and mark ready

Shared stage [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) · First Customer Administrator · `/readiness or /hotel/readiness` · 16. Operational readiness

**In this journey:** Open Hotel readiness.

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

**Completion:** All hotel readiness checks owned by the Hotel configuration administrator pass.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-11 to CJ-31
- **Source files:** src/pages/HotelPages.tsx; src/pages/CommercialPages.tsx; src/pages/HousekeepingPages.tsx
- **Known issues:** [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-38](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-38), [BUG-019](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-019), [BUG-014](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-014), [LIM-37](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-37), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07)

</details>

[Back to index](#index)

<a id="ac-06"></a>
## AC-06 HR and Workforce Administrator

**Actor:** HR / Workforce Admin  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching; new-tenant path intended  
**Diagram:** [DG-17](ONBOARDING_FLOW_DIAGRAMS.md#dg-17)  

HR / Workforce Admin is the Harborline persona Nusrat Jahan. On a new tenant, MOD-029 can be activated but no HR setup path is available to the First Customer Administrator.

**Sequence**

**[BLOCKED TRANSITION]** [AC-06.1](#ac-06-1) Intended HR onboarding on a new tenant  
-> [AC-06.2](#ac-06-2) Enter as the demonstration persona  
-> [AC-06.3](#ac-06-3) Create a department  
-> [AC-06.4](#ac-06-4) Create a team  
-> [AC-06.5](#ac-06-5) Register and activate an employee  
-> [AC-06.6](#ac-06-6) Create a shift and roster  
-> [AC-06.7](#ac-06-7) Add an attendance policy  
-> [AC-06.8](#ac-06-8) Review an attendance correction  
-> [AC-06.9](#ac-06-9) Record and approve leave

<a id="ac-06-1"></a>
### AC-06.1 Intended HR onboarding on a new tenant

Stage category: 12. Module activation

Select Human resources in Solution builder  
-> Activate MOD-029 after MOD-048 and MOD-049  
-> **[BLOCKED]** The role editor has no workforce permissions and /m/employees is refused for the first administrator ([LIM-25](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-25))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** An HR administrator registers employees when MOD-029 is active (UC-A19, SCR-A13)  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** Missing requirement: the reviewed sources do not define how the HR administrator account itself is onboarded beyond the general invitation flow  

| Item | Detail |
| --- | --- |
| Actor | First Customer Administrator |
| Starting screen | Solution builder |
| Navigation path | Sidebar → Solution builder |
| Route URL | `/businesses/:id/builder` |
| Buttons | Select; Activate; Confirm |
| Form fields | Human resources system selection. |
| Selection criteria | MOD-029 must be entitled. |
| Validation rules | MOD-048 and MOD-049 must be active. |
| Permissions and prerequisites | core.tenant.configure. |
| Resulting system action | MOD-029 becomes active. |
| Status changes | MOD-029 active. |
| Records created or updated | businesses.activatedModules updated. |
| Next screen | /businesses/:id/builder |
| Next responsible actor | First Customer Administrator |
| Completion condition | MOD-029 becomes active. |

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** Source inspection
- **Source files:** src/data/solutionCatalog.ts; src/pages/AccessPages.tsx
- **Known issues:** [LIM-25](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-25), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17)

</details>

<a id="ac-06-2"></a>
### AC-06.2 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose HR / Workforce Admin · COMPANY/SITE  
-> The message Switched to HR / Workforce Admin appears  
-> The HR / Workforce Admin dashboard opens for Nusrat Jahan  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | HR / Workforce Admin · COMPANY/SITE. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the HR / Workforce Admin menu, permissions, and COMPANY/SITE scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | HR / Workforce Admin dashboard (/) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-06-3"></a>
### AC-06.3 Create a department

Stage category: 6. Company and organizational setup

Select Departments in the sidebar  
-> Click Add department  
-> Fill in the form: Department name (required); Department code (required); Site (required); Department head; Description  
-> Click Create  
-> The new record opens at /m/departments/:id  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting screen | Departments |
| Navigation path | Sidebar → Departments → Add department |
| Route URL | `/m/departments → /m/departments/new → /m/departments/:id` |
| Buttons | Add department; Create |
| Form fields | Department name (required); Department code (required); Site (required); Department head; Description. |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | workforce.department.manage. |
| Resulting system action | A department is created. |
| Status changes | Department ACTIVE. |
| Records created or updated | departments record created; audit event recorded. |
| Next screen | Record detail (/m/departments/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | A department is created. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-06-4"></a>
### AC-06.4 Create a team

Stage category: 6. Company and organizational setup

Select Teams in the sidebar  
-> Click Add team  
-> Fill in the form: Team name (required); Team code (required); Site (required); Department (required); Team leader  
-> Click Create  
-> The new record opens at /m/teams/:id  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting screen | Teams |
| Navigation path | Sidebar → Teams → Add team |
| Route URL | `/m/teams → /m/teams/new → /m/teams/:id` |
| Buttons | Add team; Create |
| Form fields | Team name (required); Team code (required); Site (required); Department (required); Team leader. |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | workforce.team.manage. |
| Resulting system action | A team is created. |
| Status changes | Team ACTIVE. |
| Records created or updated | teams record created; audit event recorded. |
| Next screen | Record detail (/m/teams/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | A team is created. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-06-5"></a>
### AC-06.5 Register and activate an employee

Stage category: 14. Employee registration

Select Employees in the sidebar  
-> Click Add employee  
-> Fill in the form: Employee No. (required); First name (required); Last name; Work email; Work phone; Employment type (required); Job title; Hire date; Attendance required; Primary site; Department; Team; Manager  
-> Click Create  
-> The new record opens at /m/employees/:id  
-> Click Activate and confirm with OK  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting screen | Employees |
| Navigation path | Sidebar → Employees → Add employee |
| Route URL | `/m/employees → /m/employees/new → /m/employees/:id` |
| Buttons | Add employee; Create |
| Form fields | Employee No. (required); First name (required); Last name; Work email; Work phone; Employment type (required); Job title; Hire date; Attendance required; Primary site; Department; Team; Manager. |
| Selection criteria | Employment type is Full time, Part time, Contract, Casual, Intern, or Vendor. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | workforce.employee.create; workforce.employee.update. |
| Resulting system action | The employee becomes active. |
| Status changes | Employee PENDING → ACTIVE. |
| Records created or updated | employees record created; audit event recorded. |
| Next screen | Record detail (/m/employees/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | The employee becomes active. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** SCR-X11 and WF-67 used the same form as Company Admin
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-06-6"></a>
### AC-06.6 Create a shift and roster

Stage category: 13. Industry-specific configuration

Select Shifts & rosters  
-> Click Add shift  
-> Enter Shift name, Shift code, Site, Start time, and End time  
-> Click Create  
-> Return to Shifts & rosters and click Add roster  
-> Select Employee, Shift, and Work date  
-> Click Create  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Shifts & rosters |
| Route URL | `/shifts → /m/shifts/new → /m/rosters/new` |
| Buttons | Add shift; Add roster; Create |
| Form fields | Shift name, Shift code, Site, Start time, End time (required); Break minutes. Roster: Employee, Shift, Work date (required); Notes. |
| Selection criteria | Employees and shifts in scope. |
| Validation rules | Required fields. |
| Permissions and prerequisites | workforce.shift.manage; workforce.roster.manage. |
| Resulting system action | A shift template and a roster entry are stored. |
| Status changes | Shift ACTIVE; roster SCHEDULED. |
| Records created or updated | shifts and rosters created. |
| Next screen | /shifts → /m/shifts/new → /m/rosters/new |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | A shift template and a roster entry are stored. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-32
- **Source files:** src/pages/WorkforcePages.tsx; src/metadata/forms.ts

</details>

<a id="ac-06-7"></a>
### AC-06.7 Add an attendance policy

Stage category: 13. Industry-specific configuration

Select Attendance policies in the sidebar  
-> Click Add policy  
-> Fill in the form: Policy name (required); Site; Grace minutes; Geofence required; Missing checkout after hours  
-> Click Create  
-> The new record opens at /m/attendancePolicies/:id  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting screen | Attendance policies |
| Navigation path | Sidebar → Attendance policies → Add policy |
| Route URL | `/m/attendancePolicies → /m/attendancePolicies/new → /m/attendancePolicies/:id` |
| Buttons | Add policy; Create |
| Form fields | Policy name (required); Site; Grace minutes; Geofence required; Missing checkout after hours. |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | attendance.policy.manage. |
| Resulting system action | An attendance policy is stored. |
| Status changes | Policy ACTIVE. |
| Records created or updated | attendancePolicies record created; audit event recorded. |
| Next screen | Record detail (/m/attendancePolicies/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | An attendance policy is stored. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-06-8"></a>
### AC-06.8 Review an attendance correction

Stage category: 20. First successful operational action

Select Attendance corrections  
-> Click Review on a pending request  
-> Compare Original and Requested  
-> Set Approved value and an optional Comment  
-> Click Approve  
-> The message Correction approved and attendance recalculated appears  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Attendance corrections |
| Route URL | `/corrections → /corrections/:id` |
| Buttons | Review; Approve; Reject; Reject request; Back |
| Form fields | Approved value (required); Comment (conditional on Reject). |
| Selection criteria | Pending corrections in scope. |
| Validation rules | Reject requires a comment. |
| Permissions and prerequisites | attendance.correction.approve. |
| Resulting system action | The correction is approved and attendance is recalculated. |
| Status changes | PENDING → APPROVED. |
| Records created or updated | attendanceCorrections and attendanceRecords updated. |
| Next screen | Attendance corrections (/corrections) |
| Next responsible actor | Employee |
| Completion condition | The correction is approved and attendance is recalculated. |

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-27
- **Source files:** src/pages/WorkforcePages.tsx
- **Known issues:** [BUG-007](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-007)

</details>

<a id="ac-06-9"></a>
### AC-06.9 Record and approve leave

Stage category: 20. First successful operational action

Select Leave in the sidebar  
-> Click Add leave  
-> Fill in the form: Employee, Leave type, Start date, End date, Reason (all required)  
-> Click Create  
-> The new record opens at /m/leaveRequests/:id  
-> Click Approve leave and confirm with OK  

| Item | Detail |
| --- | --- |
| Actor | HR / Workforce Admin |
| Starting screen | Leave |
| Navigation path | Sidebar → Leave → Add leave |
| Route URL | `/m/leaveRequests → /m/leaveRequests/new → /m/leaveRequests/:id` |
| Buttons | Add leave; Create |
| Form fields | Employee, Leave type, Start date, End date, Reason (all required). |
| Selection criteria | Leave type is Annual, Sick, Casual, or Unpaid. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | leave.manage; leave.approve. |
| Resulting system action | Leave is recorded and approved. |
| Status changes | PENDING → APPROVED. |
| Records created or updated | leaveRequests record created; audit event recorded. |
| Next screen | Record detail (/m/leaveRequests/:id) |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | Leave is recorded and approved. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-28; WF-30
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx
- **Known issues:** [LIM-31](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-31)

</details>

**Completion:** The HR administrator has registered an employee and completed a workforce operation.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Harborline persona operations verified (WF-28, WF-32); new-tenant HR path blocked
- **Source files:** src/auth/actors.ts; src/pages/WorkforcePages.tsx
- **Known issues:** [LIM-25](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-25), [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [BUG-007](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-007), [LIM-31](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-31)

</details>

[Back to index](#index)

<a id="ac-07"></a>
## AC-07 Attendance administrator

**Actor:** Attendance administrator  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding (role held by the First Customer Administrator)  
**Diagram:** [DG-18](ONBOARDING_FLOW_DIAGRAMS.md#dg-18)  

Attendance administrator is a configuration role held by the First Customer Administrator during attendance setup.

**Sequence**

[ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) Activate modules and submodules  
-> [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) Grant the administrator configuration authority  
-> [ST-16](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-16) Configure the attendance policy  
-> **[BLOCKED TRANSITION]** [ST-17](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-17) Register the minimum attendance employee  
-> [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** [ST-30](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-30) Check readiness and mark ready  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** [ST-31](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-31) Activate the workspace

<a id="ac-07-1"></a>
### AC-07.1 Activate modules and submodules

Shared stage [ST-14](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-14) · First Customer Administrator · `/businesses/:id/builder` · 12. Module activation

**In this journey:** Activate the shared services, MOD-031, and SUB-0046.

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

<a id="ac-07-2"></a>
### AC-07.2 Grant the administrator configuration authority

Shared stage [ST-15](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-15) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Apply setup allowlist, or save and assign Attendance administrator with attendance.employee.manage and attendance.policy.manage.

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

<a id="ac-07-3"></a>
### AC-07.3 Configure the attendance policy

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

<a id="ac-07-4"></a>
### AC-07.4 Register the minimum attendance employee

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

<a id="ac-07-5"></a>
### AC-07.5 Create an operational role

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

<a id="ac-07-6"></a>
### AC-07.6 Check readiness and mark ready (intended continuation)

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

<a id="ac-07-7"></a>
### AC-07.7 Activate the workspace (intended continuation)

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

**Completion:** Intended: the attendance workspace is ACTIVE.

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** Source inspection; configuration scenario A stopped after module activation
- **Source files:** src/pages/AccessPages.tsx; src/store/grants.ts
- **Known issues:** [LIM-17](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-17), [LIM-32](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-32), [BUG-017](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-017), [LIM-15](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-15), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-16](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-16), [LIM-01](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-01), [LIM-25](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-25), [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-07](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-07), [LIM-18](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-18)

</details>

[Back to index](#index)

<a id="ac-08"></a>
## AC-08 Reservation clerk

**Actor:** Reservation clerk  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-19](ONBOARDING_FLOW_DIAGRAMS.md#dg-19)  

An operational account whose effective role includes reservations.manage. The session title is Reservation clerk.

**Sequence**

[ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36) Open the reservation workspace

<a id="ac-08-1"></a>
### AC-08.1 Accept the operational invitation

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

<a id="ac-08-2"></a>
### AC-08.2 Assign the operational role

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

<a id="ac-08-3"></a>
### AC-08.3 Operational employee signs in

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

<a id="ac-08-4"></a>
### AC-08.4 Open the reservation workspace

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

**Completion:** The reservation clerk has opened the authorized reservation workspace.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-33 to CJ-36; WF-22
- **Source files:** src/pages/ReservationWorkspacePage.tsx; src/store/invitations.ts
- **Known issues:** [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

[Back to index](#index)

<a id="ac-09"></a>
## AC-09 Attendance clerk

**Actor:** Attendance clerk  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-20](ONBOARDING_FLOW_DIAGRAMS.md#dg-20)  

An operational account whose effective role includes attendance.clock.execute. The session title is Attendance clerk.

**Sequence**

[ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> **[BLOCKED TRANSITION]** [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) Clock in

<a id="ac-09-1"></a>
### AC-09.1 Accept the operational invitation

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

<a id="ac-09-2"></a>
### AC-09.2 Assign the operational role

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

<a id="ac-09-3"></a>
### AC-09.3 Operational employee signs in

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

<a id="ac-09-4"></a>
### AC-09.4 Clock in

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

**Completion:** The attendance clerk has recorded the first CLOCK_IN.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Clock-in verified on Harborline (WF-26); newly onboarded attendance clerk inferred
- **Source files:** src/pages/WorkforcePages.tsx; src/store/eligibility.ts
- **Known issues:** [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

[Back to index](#index)

<a id="ac-10"></a>
## AC-10 Front desk and housekeeping operational roles

**Actor:** Front desk, Housekeeping supervisor, or Housekeeping staff role holder  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-21](ONBOARDING_FLOW_DIAGRAMS.md#dg-21)  

These roles are named in SCR-B16 and their permissions can be saved. Their execution journeys are outside the hotel configuration tranche.

**Sequence**

[ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> **[BLOCKED TRANSITION]** [AC-10.5](#ac-10-5) Reach the operational workspace

<a id="ac-10-1"></a>
### AC-10.1 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Save Front desk with frontdesk.checkin, Housekeeping supervisor with housekeeping.assignment.assign and housekeeping.inspection.verify, or Housekeeping staff with housekeeping.cleaning.execute and ASSIGNED scope.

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

<a id="ac-10-2"></a>
### AC-10.2 Create and invite an operational user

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

<a id="ac-10-3"></a>
### AC-10.3 Accept the operational invitation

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

<a id="ac-10-4"></a>
### AC-10.4 Assign the operational role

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

<a id="ac-10-5"></a>
### AC-10.5 Reach the operational workspace

Stage category: 19. First authorized dashboard

Sign in with the operational account  
-> **[BLOCKED]** Sign-in opens /reservations and shows 403 Forbidden ([LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02))  
-> Click Back to My Dashboard  
-> Home is the only menu item  
-> **[OUTSIDE SIMULATION]** Check-in, cleaning, and inspection execution are outside Tranche B  

| Item | Detail |
| --- | --- |
| Actor | Operational employee |
| Starting screen | Sign in |
| Navigation path | Demo tools → Sign in |
| Route URL | `/sign-in → /` |
| Buttons | Sign in; Back to My Dashboard |
| Form fields | Email and Demo credential (required). |
| Selection criteria | An ACTIVE operational account. |
| Validation rules | Credential must match. |
| Permissions and prerequisites | The assigned role permission. |
| Resulting system action | The session opens without a dedicated workspace for these roles. |
| Status changes | Session kind operational. |
| Records created or updated | Browser session written. |
| Next screen | /sign-in → / |
| Next responsible actor | Operational employee |
| Completion condition | The session opens without a dedicated workspace for these roles. |

<details><summary>Technical notes: Intentionally outside the simulation</summary>

- **Verification status:** Intentionally outside the simulation
- **Evidence:** Source inspection
- **Source files:** src/layout/AppShell.tsx; src/pages/OperationsPages.tsx
- **Known issues:** [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-21](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-21)

</details>

**Completion:** The account is active with an effective role. Execution is outside this simulation.

<details><summary>Technical notes: Intentionally outside the simulation</summary>

- **Verification status:** Intentionally outside the simulation
- **Evidence:** V3.5 execution boundary; source inspection
- **Source files:** src/pages/AccessPages.tsx; src/layout/AppShell.tsx
- **Known issues:** [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-21](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-21)

</details>

[Back to index](#index)

<a id="ac-11"></a>
## AC-11 Custom-role user

**Actor:** Custom-role user  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-22](ONBOARDING_FLOW_DIAGRAMS.md#dg-22)  

Any operational account assigned a role built in the role editor. The session title is Reservation clerk, Attendance clerk, or Operational account depending on the permissions held.

**Sequence**

[ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) Create an operational role  
-> [ST-32](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-32) Create and invite an operational user  
-> [ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34) Assign the operational role  
-> **[BLOCKED TRANSITION]** [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35) Operational employee signs in  
-> **[BLOCKED TRANSITION]** [AC-11.6](#ac-11-6) Perform the permitted action

<a id="ac-11-1"></a>
### AC-11.1 Create an operational role

Shared stage [ST-29](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-29) · First Customer Administrator · `/m/roles` · 15. Roles, permissions and data scope

**In this journey:** Build the custom role from the permission matrix.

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

<a id="ac-11-2"></a>
### AC-11.2 Create and invite an operational user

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

<a id="ac-11-3"></a>
### AC-11.3 Accept the operational invitation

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

<a id="ac-11-4"></a>
### AC-11.4 Assign the operational role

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

<a id="ac-11-5"></a>
### AC-11.5 Operational employee signs in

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

<a id="ac-11-6"></a>
### AC-11.6 Perform the permitted action

Stage category: 20. First successful operational action

Open Home  
-> With reservations.manage, open Reservation workspace ([ST-36](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-36))  
-> With attendance.clock.execute, open the Clock status card and clock in ([ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37))  
-> With attendance.correction.create, open /attendance/correct and click Submit correction  
-> With attendance.correction.approve, open /corrections and review a request  
-> With a hotel configuration permission, open the matching /hotel route and save a record  
-> **[BLOCKED]** Routes other than Home and Reservation workspace are not listed in the operational menu ([LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03))  

| Item | Detail |
| --- | --- |
| Actor | Custom-role user |
| Starting screen | Home |
| Navigation path | Home, or the direct route for the granted permission |
| Route URL | `The route allowed by the granted permission` |
| Buttons | Depends on the permitted screen. |
| Form fields | Depends on the permitted screen. |
| Selection criteria | Only screens whose permission is granted. |
| Validation rules | Route access checks the effective permissions. |
| Permissions and prerequisites | The permissions on the assigned role. |
| Resulting system action | The permitted operation is recorded. |
| Status changes | Depends on the operation. |
| Records created or updated | Depends on the operation. |
| Next screen | The route allowed by the granted permission |
| Next responsible actor | Custom-role user |
| Completion condition | The permitted operation is recorded. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** ROLE-X06 verified access change on Harborline
- **Source files:** src/auth/access.ts; src/store/invitations.ts
- **Known issues:** [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34)

</details>

**Completion:** The custom-role user completes an action allowed by the role.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** ROLE-X06; configuration scenario J
- **Source files:** src/pages/AccessPages.tsx; src/store/grants.ts; src/store/invitations.ts
- **Known issues:** [LIM-05](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-05), [LIM-29](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-29), [LIM-30](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-30), [LIM-34](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-34), [LIM-13](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-13), [LIM-20](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-20), [LIM-28](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-28), [LIM-35](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-35), [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [LIM-06](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-06), [LIM-14](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-14), [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [LIM-12](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-12), [LIM-44](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-44), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008), [BUG-013](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-013)

</details>

[Back to index](#index)

<a id="ac-12"></a>
## AC-12 Returning authenticated user

**Actor:** Returning authenticated user  
**Workflow type:** Primary  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-23](ONBOARDING_FLOW_DIAGRAMS.md#dg-23)  

A first administrator or operational user who signs in again after onboarding.

**Sequence**

[ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38) Subsequent login and business switching  
-> [AC-12.2](#ac-12-2) Resume work

<a id="ac-12-1"></a>
### AC-12.1 Subsequent login and business switching

Shared stage [ST-38](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-38) · Returning authenticated user · `/sign-in` · 21. Subsequent login and business switching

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

<a id="ac-12-2"></a>
### AC-12.2 Resume work

Stage category: 21. Subsequent login and business switching

An administrator selects the next setup or management item in the sidebar  
-> An operational user opens Home or Reservation workspace  
-> Continue the permitted work  

| Item | Detail |
| --- | --- |
| Actor | Returning authenticated user |
| Starting screen | Landing page after sign-in |
| Navigation path | Sidebar |
| Route URL | `/ or the chosen business page` |
| Buttons | Sidebar items |
| Form fields | None. |
| Selection criteria | Items available to the account. |
| Validation rules | Route access is checked on each page. |
| Permissions and prerequisites | Active account. |
| Resulting system action | The user continues from saved data. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | / or the chosen business page |
| Next responsible actor | Returning authenticated user |
| Completion condition | The user continues from saved data. |

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Configuration scenario A
- **Source files:** src/layout/AppShell.tsx
- **Known issues:** [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012)

</details>

**Completion:** The returning user is working in the intended business.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-56; configuration scenario A
- **Source files:** src/pages/OnboardingPages.tsx; src/components/BusinessSwitcher.tsx
- **Known issues:** [BUG-006](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-006), [BUG-010](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-010), [BUG-012](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-012), [LIM-04](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-04), [LIM-36](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-36)

</details>

[Back to index](#index)

<a id="ac-13"></a>
## AC-13 Account pending a role

**Actor:** Account pending a role  
**Workflow type:** Alternative  
**Entry mode:** Simulated authenticated onboarding  
**Diagram:** [DG-24](ONBOARDING_FLOW_DIAGRAMS.md#dg-24)  

An operational user who accepted the invitation but has not yet been assigned a role.

**Sequence**

[ST-33](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-33) Accept the operational invitation  
-> [AC-13.2](#ac-13-2) Sign in before role assignment

<a id="ac-13-1"></a>
### AC-13.1 Accept the operational invitation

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

<a id="ac-13-2"></a>
### AC-13.2 Sign in before role assignment

Stage category: 19. First authorized dashboard

Enter Email and Demo credential and click Sign in  
-> Home opens with Role assignment is still pending  
-> Opening /reservations returns 403 Forbidden  
-> **[HANDOFF]** The administrator assigns the role ([ST-34](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-34))  
-> Sign in again to use the granted access  

| Item | Detail |
| --- | --- |
| Actor | Account pending a role |
| Starting screen | Sign in |
| Navigation path | Demo tools → Sign in |
| Route URL | `/sign-in → /` |
| Buttons | Sign in; Home |
| Form fields | Email and Demo credential (required). |
| Selection criteria | An ACTIVE operational account with grantEffective false. |
| Validation rules | Credential must match. |
| Permissions and prerequisites | No operational permissions. |
| Resulting system action | A session opens without operational access. |
| Status changes | Session kind operational. |
| Records created or updated | Browser session written. |
| Next screen | Home (/) |
| Next responsible actor | First Customer Administrator |
| Completion condition | A session opens without operational access. |

- Exception and recovery paths
  - [EX-48](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-48) Pending role assignment: An accepted operational user signs in before Assign role. -> Role assignment is still pending on Home. /reservations returns 403 Forbidden. -> Prevented: Operational access. -> Resolved by: First Customer Administrator -> Recovery: The administrator clicks Assign role → Confirm. The employee signs in again. -> Resumes at: [ST-35](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-35)

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-34; ROLE-X08
- **Source files:** src/pages/OnboardingPages.tsx; src/pages/DashboardPage.tsx
- **Known issues:** [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008)

</details>

**Completion:** The administrator assigns the role and the user continues as [AC-08](#ac-08), [AC-09](#ac-09), or [AC-11](#ac-11).

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** CJ-34; ROLE-X08
- **Source files:** src/store/invitations.ts; src/pages/DashboardPage.tsx
- **Known issues:** [BUG-009](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-009), [LIM-10](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-10), [LIM-11](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-11), [BUG-008](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-008)

</details>

[Back to index](#index)

<a id="ac-14"></a>
## AC-14 Employee (Harborline persona)

**Actor:** Employee  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-25](ONBOARDING_FLOW_DIAGRAMS.md#dg-25)  

Rafiul Islam is the general workforce persona in the Harborline demonstration.

**Sequence**

[AC-14.1](#ac-14-1) Enter as the demonstration persona  
-> [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) Clock in  
-> [AC-14.3](#ac-14-3) Request an attendance correction  
-> [AC-14.4](#ac-14-4) Complete an assigned task  
-> **[BLOCKED TRANSITION]** [AC-14.5](#ac-14-5) Request leave  
-> **[BLOCKED TRANSITION]** [AC-14.6](#ac-14-6) Create a service request  
-> [AC-14.7](#ac-14-7) Read an inbox notification

<a id="ac-14-1"></a>
### AC-14.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Employee · OWN  
-> The message Switched to Employee appears  
-> The Employee dashboard opens for Rafiul Islam  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Employee · OWN. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Employee menu, permissions, and OWN scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Employee dashboard (/) |
| Next responsible actor | Employee |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-14-2"></a>
### AC-14.2 Clock in

Shared stage [ST-37](MASTER_END_TO_END_ONBOARDING_FLOW.md#st-37) · Operational employee · `/ → /clock` · 20. First successful operational action

**In this journey:** The persona opens Clock in/out directly from the sidebar. Verified on Harborline by WF-26.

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

<a id="ac-14-3"></a>
### AC-14.3 Request an attendance correction

Stage category: 20. First successful operational action

Select My attendance  
-> Click Request correction or Correct on a row  
-> Enter Work date, Event, Requested time, and Reason  
-> Click Submit correction  
-> The message &lt;ref&gt; sent to HR appears  
-> **[HANDOFF]** HR reviews the correction ([AC-06](#ac-06))  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting screen | My Day |
| Navigation path | Sidebar → My attendance |
| Route URL | `/attendance → /attendance/correct` |
| Buttons | Request correction; Correct; Submit correction |
| Form fields | Work date (required); Event (required); Original time; Requested time (required); Reason (required). |
| Selection criteria | Event is Clock in, Break start, Break end, or Clock out. |
| Validation rules | Required fields; SUB-0047 active. |
| Permissions and prerequisites | attendance.correction.create. |
| Resulting system action | A correction request is sent to HR. |
| Status changes | Correction PENDING. |
| Records created or updated | attendanceCorrections created. |
| Next screen | /attendance → /attendance/correct |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | A correction request is sent to HR. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-27 submission
- **Source files:** src/pages/WorkforcePages.tsx

</details>

<a id="ac-14-4"></a>
### AC-14.4 Complete an assigned task

Stage category: 20. First successful operational action

Select My tasks  
-> Open an assigned task  
-> Click Start and confirm with OK  
-> Click Complete  
-> Finish the Checklist when required and confirm with OK  
-> The task becomes DONE, or PENDING_VERIFICATION when verification is required  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting screen | My Day |
| Navigation path | Sidebar → My tasks |
| Route URL | `/m/tasks → /m/tasks/:id` |
| Buttons | Start; Complete; Submit for verification; OK |
| Form fields | Comment (optional); Checklist (conditional). |
| Selection criteria | Tasks assigned to the employee. |
| Validation rules | Required checklist items must be complete. |
| Permissions and prerequisites | tasks.task.execute. |
| Resulting system action | The task is completed. |
| Status changes | OPEN → IN_PROGRESS → DONE or PENDING_VERIFICATION. |
| Records created or updated | tasks updated. |
| Next screen | /m/tasks → /m/tasks/:id |
| Next responsible actor | Employee |
| Completion condition | The task is completed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-68
- **Source files:** src/engines/StandardDetailPage.tsx; src/metadata/workflows.ts

</details>

<a id="ac-14-5"></a>
### AC-14.5 Request leave

Stage category: 20. First successful operational action

Select My schedule  
-> Click Request leave  
-> **[BLOCKED]** The leave form returns 403 Forbidden ([BUG-002](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-002))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** The employee enters Leave type, Start date, End date, and Reason and submits a pending request  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting screen | My Day |
| Navigation path | Sidebar → My schedule |
| Route URL | `/schedule → /m/leaveRequests/new` |
| Buttons | Request leave |
| Form fields | Leave type, Start date, End date, Reason (required). |
| Selection criteria | Own leave. |
| Validation rules | Required fields. |
| Permissions and prerequisites | leave.request. |
| Resulting system action | Intended: a pending leave request. |
| Status changes | Intended PENDING. |
| Records created or updated | Intended leaveRequests. |
| Next screen | /schedule → /m/leaveRequests/new |
| Next responsible actor | HR / Workforce Admin |
| Completion condition | Intended: a pending leave request. |

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** WF-29
- **Source files:** src/auth/access.ts
- **Known issues:** [BUG-002](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-002)

</details>

<a id="ac-14-6"></a>
### AC-14.6 Create a service request

Stage category: 20. First successful operational action

Select Requests  
-> Click Create request  
-> Enter Category, Issue, Details, and Priority  
-> **[BLOCKED]** Site and Location offer no choices, so the request cannot be created ([BUG-004](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-004))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** The employee selects Site and Location and clicks Create, sending the request to facility triage  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting screen | My Day |
| Navigation path | Sidebar → Requests |
| Route URL | `/m/serviceRequests → /m/serviceRequests/new` |
| Buttons | Create request; Create |
| Form fields | Category, Issue, Details, Site, Location, Priority (required); Asset; Preferred contact; Evidence. |
| Selection criteria | Categories Electrical, Plumbing, HVAC, Cleaning, General. |
| Validation rules | Required fields. |
| Permissions and prerequisites | facility.request.create. |
| Resulting system action | Intended: a new service request. |
| Status changes | Intended NEW. |
| Records created or updated | Intended serviceRequests. |
| Next screen | /m/serviceRequests → /m/serviceRequests/new |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | Intended: a new service request. |

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** WF-34
- **Source files:** src/metadata/forms.ts; src/store/scope.ts
- **Known issues:** [BUG-004](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-004)

</details>

<a id="ac-14-7"></a>
### AC-14.7 Read an inbox notification

Stage category: 20. First successful operational action

Select Inbox  
-> Click Mark read on a notification  
-> The notification becomes read  

| Item | Detail |
| --- | --- |
| Actor | Employee |
| Starting screen | My Day |
| Navigation path | Sidebar → Inbox |
| Route URL | `/inbox` |
| Buttons | Mark read; Mark unread; Open source |
| Form fields | None. |
| Selection criteria | The user's notifications. |
| Validation rules | None. |
| Permissions and prerequisites | inbox.view. |
| Resulting system action | The notification is marked read. |
| Status changes | UNREAD → READ. |
| Records created or updated | notifications updated. |
| Next screen | /inbox |
| Next responsible actor | Employee |
| Completion condition | The notification is marked read. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-46
- **Source files:** src/pages/CommunicationsPages.tsx

</details>

**Completion:** The employee has clocked in and completed an assigned task.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-26; WF-27; WF-29; WF-34; WF-46; WF-68
- **Source files:** src/pages/WorkforcePages.tsx
- **Known issues:** [LIM-02](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-02), [LIM-03](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-03), [BUG-002](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-002), [BUG-004](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-004)

</details>

[Back to index](#index)

<a id="ac-15"></a>
## AC-15 Team Leader / Department Manager

**Actor:** Team Leader / Department Manager  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-26](ONBOARDING_FLOW_DIAGRAMS.md#dg-26)  

Sadia Karim manages team work in the Harborline demonstration.

**Sequence**

[AC-15.1](#ac-15-1) Enter as the demonstration persona  
-> [AC-15.2](#ac-15-2) Review team attendance  
-> [AC-15.3](#ac-15-3) Assign a task  
-> [AC-15.4](#ac-15-4) Verify completed work  
-> [AC-15.5](#ac-15-5) Check team workload

<a id="ac-15-1"></a>
### AC-15.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Team Leader / Department Manager · TEAM/DEPARTMENT  
-> The message Switched to Team Leader / Department Manager appears  
-> The Team Leader / Department Manager dashboard opens for Sadia Karim  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Team Leader / Department Manager · TEAM/DEPARTMENT. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Team Leader / Department Manager menu, permissions, and TEAM/DEPARTMENT scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Team Leader / Department Manager dashboard (/) |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-15-2"></a>
### AC-15.2 Review team attendance

Stage category: 19. First authorized dashboard

Select Team attendance  
-> Review Date, Employee, Clock in, Clock out, and Status  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting screen | Team dashboard |
| Navigation path | Sidebar → Team attendance |
| Route URL | `/team-attendance` |
| Buttons | Team attendance |
| Form fields | None. |
| Selection criteria | Records of the assigned team. |
| Validation rules | None. |
| Permissions and prerequisites | attendance.record.view. |
| Resulting system action | Team attendance is displayed read-only. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /team-attendance |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | Team attendance is displayed read-only. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/WorkforcePages.tsx

</details>

<a id="ac-15-3"></a>
### AC-15.3 Assign a task

Stage category: 20. First successful operational action

Select Task assignment in the sidebar  
-> Click Create task  
-> Fill in the form: Task title (required); Description; Site; Department; Priority (required); Assignees; Start; Due; Requires verification; Checklist template; Checklist; Attachments  
-> Click Create  
-> The new record opens at /m/tasks/:id  
-> **[HANDOFF]** The assignee starts and completes the task ([AC-14](#ac-14))  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting screen | Task assignment |
| Navigation path | Sidebar → Task assignment → Create task |
| Route URL | `/m/tasks → /m/tasks/new → /m/tasks/:id` |
| Buttons | Create task; Create |
| Form fields | Task title (required); Description; Site; Department; Priority (required); Assignees; Start; Due; Requires verification; Checklist template; Checklist; Attachments. |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | tasks.task.create. |
| Resulting system action | A task is assigned to a team member. |
| Status changes | Task OPEN. |
| Records created or updated | tasks record created; audit event recorded. |
| Next screen | Record detail (/m/tasks/:id) |
| Next responsible actor | Employee |
| Completion condition | A task is assigned to a team member. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-15-4"></a>
### AC-15.4 Verify completed work

Stage category: 20. First successful operational action

Select Task verification  
-> Click Review on a waiting task  
-> Click Verify / Pass and confirm with OK  
-> The task becomes DONE  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting screen | Team dashboard |
| Navigation path | Sidebar → Task verification |
| Route URL | `/verification → /m/tasks/:id` |
| Buttons | Review; Verify / Pass; Rework; OK |
| Form fields | Comment (required for Rework). |
| Selection criteria | Tasks in PENDING_VERIFICATION. |
| Validation rules | Rework requires a comment. |
| Permissions and prerequisites | tasks.task.verify. |
| Resulting system action | The task is verified. |
| Status changes | PENDING_VERIFICATION → DONE. |
| Records created or updated | tasks updated. |
| Next screen | /verification → /m/tasks/:id |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | The task is verified. |

- Alternative paths
  - Rework returns the task to IN_PROGRESS.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/WorkforcePages.tsx; src/metadata/workflows.ts

</details>

<a id="ac-15-5"></a>
### AC-15.5 Check team workload

Stage category: 20. First successful operational action

Select Workload  
-> Review Open tasks, Overdue, and Awaiting verification per employee  

| Item | Detail |
| --- | --- |
| Actor | Team Leader / Department Manager |
| Starting screen | Team dashboard |
| Navigation path | Sidebar → Workload |
| Route URL | `/workload` |
| Buttons | Workload |
| Form fields | None. |
| Selection criteria | Assigned team. |
| Validation rules | None. |
| Permissions and prerequisites | tasks.task.view. |
| Resulting system action | Workload is displayed. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /workload |
| Next responsible actor | Team Leader / Department Manager |
| Completion condition | Workload is displayed. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/WorkforcePages.tsx

</details>

**Completion:** A team task has been assigned and verified.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/WorkforcePages.tsx; src/metadata/workflows.ts

</details>

[Back to index](#index)

<a id="ac-16"></a>
## AC-16 Property / Site Manager

**Actor:** Property / Site Manager  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-27](ONBOARDING_FLOW_DIAGRAMS.md#dg-27)  

Imran Chowdhury oversees Meridian Grand Dhaka in the Harborline demonstration.

**Sequence**

[AC-16.1](#ac-16-1) Enter as the demonstration persona  
-> **[BLOCKED TRANSITION]** [AC-16.2](#ac-16-2) Review site workforce and attendance  
-> [AC-16.3](#ac-16-3) Reassign a task  
-> [AC-16.4](#ac-16-4) Monitor housekeeping and facility

<a id="ac-16-1"></a>
### AC-16.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Property / Site Manager · SITE  
-> The message Switched to Property / Site Manager appears  
-> The Property / Site Manager dashboard opens for Imran Chowdhury  

| Item | Detail |
| --- | --- |
| Actor | Property / Site Manager |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Property / Site Manager · SITE. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Property / Site Manager menu, permissions, and SITE scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Property / Site Manager dashboard (/) |
| Next responsible actor | Property / Site Manager |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-16-2"></a>
### AC-16.2 Review site workforce and attendance

Stage category: 19. First authorized dashboard

Select Workforce overview  
-> Select Attendance exceptions and review Headcount, Present, Late, Absent, and Missing checkout  
-> Click Review on a pending correction  
-> **[BLOCKED]** The correction page is refused for this actor ([LIM-43](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-43))  

| Item | Detail |
| --- | --- |
| Actor | Property / Site Manager |
| Starting screen | Site dashboard |
| Navigation path | Sidebar → Workforce overview, Attendance exceptions |
| Route URL | `/site/workforce; /site/attendance` |
| Buttons | Review |
| Form fields | None. |
| Selection criteria | The assigned site. |
| Validation rules | None. |
| Permissions and prerequisites | site.dashboard.view. |
| Resulting system action | Site workforce and attendance are displayed. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /site/workforce; /site/attendance |
| Next responsible actor | Property / Site Manager |
| Completion condition | Site workforce and attendance are displayed. |

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** SCR-036 navigation; source inspection
- **Source files:** src/pages/SitePages.tsx
- **Known issues:** [LIM-43](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-43)

</details>

<a id="ac-16-3"></a>
### AC-16.3 Reassign a task

Stage category: 20. First successful operational action

Select Task oversight  
-> Filter by All tasks, Open tasks, Overdue, In progress, Pending verification, or Completed  
-> Click Inspect on a task  
-> Choose an employee in Select employee  
-> Click Reassign  
-> The message &lt;ref&gt; reassigned appears  

| Item | Detail |
| --- | --- |
| Actor | Property / Site Manager |
| Starting screen | Site dashboard |
| Navigation path | Sidebar → Task oversight |
| Route URL | `/site/tasks` |
| Buttons | Inspect; Reassign; Open task |
| Form fields | Select employee (required). |
| Selection criteria | Employees at the site. |
| Validation rules | An employee must be selected. Done or cancelled tasks cannot be reassigned. |
| Permissions and prerequisites | tasks.task.create. |
| Resulting system action | The task assignee changes. |
| Status changes | Task status unchanged. |
| Records created or updated | tasks updated. |
| Next screen | /site/tasks |
| Next responsible actor | Property / Site Manager |
| Completion condition | The task assignee changes. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/SitePages.tsx

</details>

<a id="ac-16-4"></a>
### AC-16.4 Monitor housekeeping and facility

Stage category: 20. First successful operational action

Select Housekeeping readiness to review room status  
-> Select Facility SLA to review Open service requests, Critical work orders, SLA at risk, and Assets out of service  

| Item | Detail |
| --- | --- |
| Actor | Property / Site Manager |
| Starting screen | Site dashboard |
| Navigation path | Sidebar → Housekeeping readiness, Facility SLA |
| Route URL | `/site/housekeeping; /site/facility` |
| Buttons | Show all; Open |
| Form fields | None. |
| Selection criteria | The assigned site. |
| Validation rules | None. |
| Permissions and prerequisites | site.dashboard.view. |
| Resulting system action | Site operations are displayed. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /site/housekeeping; /site/facility |
| Next responsible actor | Property / Site Manager |
| Completion condition | Site operations are displayed. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/SitePages.tsx

</details>

**Completion:** The site manager has reassigned a task.

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection; SCR-036 navigation only
- **Source files:** src/pages/SitePages.tsx
- **Known issues:** [LIM-43](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-43)

</details>

[Back to index](#index)

<a id="ac-17"></a>
## AC-17 Housekeeping Staff

**Actor:** Housekeeping Staff  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-28](ONBOARDING_FLOW_DIAGRAMS.md#dg-28)  

Mina Akter cleans assigned rooms in the Harborline demonstration.

**Sequence**

[AC-17.1](#ac-17-1) Enter as the demonstration persona  
-> [AC-17.2](#ac-17-2) Clean an assigned room  
-> [AC-17.3](#ac-17-3) Log a found item  
-> [AC-17.4](#ac-17-4) Save a shift handover

<a id="ac-17-1"></a>
### AC-17.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Housekeeping Staff · OWN/ASSIGNED  
-> The message Switched to Housekeeping Staff appears  
-> The Housekeeping Staff dashboard opens for Mina Akter  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Staff |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Housekeeping Staff · OWN/ASSIGNED. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Housekeeping Staff menu, permissions, and OWN/ASSIGNED scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Housekeeping Staff dashboard (/) |
| Next responsible actor | Housekeeping Staff |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-17-2"></a>
### AC-17.2 Clean an assigned room

Stage category: 20. First successful operational action

Select Today’s rooms  
-> Click Open on an assignment  
-> Click Accept  
-> Click Start cleaning  
-> Complete the Checklist and record Linen usage, Amenity usage, or Minibar notes  
-> Optionally turn on Issue found and enter Issue category and Issue details  
-> Click Submit inspection  
-> **[HANDOFF]** The Housekeeping Supervisor inspects the room ([AC-18](#ac-18))  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Staff |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Today’s rooms |
| Route URL | `/hk/rooms → /hk/rooms/:id` |
| Buttons | Open; Accept; Start cleaning; Save progress; Submit inspection |
| Form fields | Checklist; Linen usage; Amenity usage; Minibar notes; Issue found; Issue category and Issue details (conditional); Evidence (conditional on photo requirement); Cleaning notes. |
| Selection criteria | Rooms assigned to this staff member. |
| Validation rules | Accept before starting. A required photo must be attached. |
| Permissions and prerequisites | housekeeping.cleaning.execute. |
| Resulting system action | The cleaning is submitted for inspection. A reported issue creates a service request. |
| Status changes | ASSIGNED → ACCEPTED → IN_PROGRESS → PENDING_INSPECTION. |
| Records created or updated | housekeepingAssignments and rooms updated; serviceRequests created when an issue is reported. |
| Next screen | /hk/rooms → /hk/rooms/:id |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | The cleaning is submitted for inspection. A reported issue creates a service request. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-36; src/test/handoff.test.ts
- **Source files:** src/pages/OperationsPages.tsx

</details>

<a id="ac-17-3"></a>
### AC-17.3 Log a found item

Stage category: 20. First successful operational action

Select Lost & found in the sidebar  
-> Click Log found item  
-> Fill in the form: Room, Found time, Category, Description, Storage location (required); Found by (read-only); Photo  
-> Click Create  
-> The new record opens at /m/lostFound/:id  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Staff |
| Starting screen | Lost & found |
| Navigation path | Sidebar → Lost & found → Log found item |
| Route URL | `/m/lostFound → /m/lostFound/new → /m/lostFound/:id` |
| Buttons | Log found item; Create |
| Form fields | Room, Found time, Category, Description, Storage location (required); Found by (read-only); Photo. |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | housekeeping.lost_found.create. |
| Resulting system action | A found item is logged. |
| Status changes | FOUND. |
| Records created or updated | lostFound record created; audit event recorded. |
| Next screen | Record detail (/m/lostFound/:id) |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | A found item is logged. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** WF-45 verified the supervisor's store and claim steps
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-17-4"></a>
### AC-17.4 Save a shift handover

Stage category: 20. First successful operational action

Select Shift handover  
-> Enter Shift date, Handover notes, and optional Pending work  
-> Click Save handover  
-> The message &lt;ref&gt; saved appears  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Staff |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Shift handover |
| Route URL | `/hk/handover` |
| Buttons | Save handover |
| Form fields | Shift date (required); Handover notes (required); Pending work. |
| Selection criteria | The current shift. |
| Validation rules | Required fields. |
| Permissions and prerequisites | housekeeping.handover.manage. |
| Resulting system action | A handover note is stored. |
| Status changes | Handover LOGGED. |
| Records created or updated | handovers created. |
| Next screen | /hk/handover |
| Next responsible actor | Housekeeping Staff |
| Completion condition | A handover note is stored. |

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/pages/OperationsPages.tsx

</details>

**Completion:** A room cleaning has been submitted for inspection.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-36; WF-54
- **Source files:** src/pages/OperationsPages.tsx

</details>

[Back to index](#index)

<a id="ac-18"></a>
## AC-18 Housekeeping Supervisor

**Actor:** Housekeeping Supervisor  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-29](ONBOARDING_FLOW_DIAGRAMS.md#dg-29)  

Jahid Hasan assigns rooms and inspects cleaning in the Harborline demonstration.

**Sequence**

[AC-18.1](#ac-18-1) Enter as the demonstration persona  
-> [AC-18.2](#ac-18-2) Assign rooms  
-> [AC-18.3](#ac-18-3) Inspect a cleaned room  
-> [AC-18.4](#ac-18-4) Add a consumable  
-> [AC-18.5](#ac-18-5) Store and release a found item

<a id="ac-18-1"></a>
### AC-18.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Housekeeping Supervisor · DEPARTMENT/SITE  
-> The message Switched to Housekeeping Supervisor appears  
-> The Housekeeping Supervisor dashboard opens for Jahid Hasan  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Housekeeping Supervisor · DEPARTMENT/SITE. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Housekeeping Supervisor menu, permissions, and DEPARTMENT/SITE scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Housekeeping Supervisor dashboard (/) |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-18-2"></a>
### AC-18.2 Assign rooms

Stage category: 20. First successful operational action

Select Assign rooms  
-> Click Assign rooms  
-> Enter Service date and select Rooms and Service type  
-> Choose Housekeeper or Team and Priority  
-> Click Assign  
-> The message &lt;n&gt; room assignment created appears  
-> **[HANDOFF]** Housekeeping Staff cleans the room ([AC-17](#ac-17))  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Assign rooms |
| Route URL | `/hk/board` |
| Buttons | Assign rooms; Assign |
| Form fields | Service date, Rooms, Service type, Priority (required); Housekeeper or Team; Expected start; Instructions. |
| Selection criteria | Dirty rooms without an open assignment today and eligible staff. |
| Validation rules | Required fields. |
| Permissions and prerequisites | housekeeping.assignment.assign. |
| Resulting system action | Room assignments are created. |
| Status changes | Assignment ASSIGNED. |
| Records created or updated | housekeepingAssignments created. |
| Next screen | /hk/board |
| Next responsible actor | Housekeeping Staff |
| Completion condition | Room assignments are created. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-36
- **Source files:** src/pages/OperationsPages.tsx

</details>

<a id="ac-18-3"></a>
### AC-18.3 Inspect a cleaned room

Stage category: 20. First successful operational action

Select Inspection queue  
-> Click Inspect  
-> Choose Result Pass, Fail, or Rework  
-> Enter Inspection notes when failing or requesting rework  
-> Click Save inspection  
-> Pass makes the room READY  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Inspection queue |
| Route URL | `/hk/inspect → /hk/inspect/:id` |
| Buttons | Inspect; Save inspection |
| Form fields | Result (required); Score; Inspection checklist; Inspection notes (conditional); Evidence. |
| Selection criteria | Assignments pending inspection. |
| Validation rules | Notes are required for Fail or Rework. Score is 0 to 100. |
| Permissions and prerequisites | housekeeping.inspection.verify. |
| Resulting system action | The inspection result is stored. |
| Status changes | PENDING_INSPECTION → READY or REWORK. |
| Records created or updated | housekeepingAssignments and rooms updated. |
| Next screen | /hk/inspect → /hk/inspect/:id |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | The inspection result is stored. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-36
- **Source files:** src/pages/OperationsPages.tsx

</details>

<a id="ac-18-4"></a>
### AC-18.4 Add a consumable

Stage category: 20. First successful operational action

Select Consumables / linen in the sidebar  
-> Click Add stock item  
-> Fill in the form: Item, Category, Quantity, Unit (required); Reorder point  
-> Click Create  
-> The new record opens at /m/consumables/:id  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting screen | Consumables / linen |
| Navigation path | Sidebar → Consumables / linen → Add stock item |
| Route URL | `/m/consumables → /m/consumables/new → /m/consumables/:id` |
| Buttons | Add stock item; Create |
| Form fields | Item, Category, Quantity, Unit (required); Reorder point. |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | housekeeping.consumable.manage. |
| Resulting system action | A stock item is stored. |
| Status changes | Stock item stored. |
| Records created or updated | consumables record created; audit event recorded. |
| Next screen | Record detail (/m/consumables/:id) |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | A stock item is stored. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-58
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-18-5"></a>
### AC-18.5 Store and release a found item

Stage category: 20. First successful operational action

Select Lost & found and open the item  
-> Click Mark stored and confirm with OK  
-> Click Mark claimed and confirm with OK  

| Item | Detail |
| --- | --- |
| Actor | Housekeeping Supervisor |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Lost & found |
| Route URL | `/m/lostFound/:id` |
| Buttons | Mark stored; Mark claimed; Return item; Dispose; OK |
| Form fields | Comment (optional). |
| Selection criteria | Found items. |
| Validation rules | Actions follow the item status. |
| Permissions and prerequisites | housekeeping.lost_found.manage. |
| Resulting system action | The item lifecycle advances. |
| Status changes | FOUND → STORED → CLAIMED. |
| Records created or updated | lostFound updated. |
| Next screen | /m/lostFound/:id |
| Next responsible actor | Housekeeping Supervisor |
| Completion condition | The item lifecycle advances. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-45
- **Source files:** src/metadata/workflows.ts

</details>

**Completion:** A room has been assigned, cleaned, and passed inspection.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-36; WF-45; WF-58
- **Source files:** src/pages/OperationsPages.tsx

</details>

[Back to index](#index)

<a id="ac-19"></a>
## AC-19 Facility Technician

**Actor:** Facility Technician  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-30](ONBOARDING_FLOW_DIAGRAMS.md#dg-30)  

Tanvir Ahmed executes work orders in the Harborline demonstration.

**Sequence**

[AC-19.1](#ac-19-1) Enter as the demonstration persona  
-> [AC-19.2](#ac-19-2) Execute a work order  
-> [AC-19.3](#ac-19-3) Report an asset issue

<a id="ac-19-1"></a>
### AC-19.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Facility Technician · OWN/ASSIGNED  
-> The message Switched to Facility Technician appears  
-> The Facility Technician dashboard opens for Tanvir Ahmed  

| Item | Detail |
| --- | --- |
| Actor | Facility Technician |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Facility Technician · OWN/ASSIGNED. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Facility Technician menu, permissions, and OWN/ASSIGNED scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Facility Technician dashboard (/) |
| Next responsible actor | Facility Technician |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-19-2"></a>
### AC-19.2 Execute a work order

Stage category: 20. First successful operational action

Select My work orders  
-> Click Open  
-> Click Accept  
-> Click Arrive  
-> Click Start  
-> Record Checklist, Parts, Resolution, Photos, or Meter reading  
-> Click Submit complete  
-> **[HANDOFF]** The Facility Supervisor verifies the work ([AC-21](#ac-21))  

| Item | Detail |
| --- | --- |
| Actor | Facility Technician |
| Starting screen | Dashboard |
| Navigation path | Sidebar → My work orders |
| Route URL | `/fac/work → /fac/work/:id` |
| Buttons | Open; Accept; Arrive; Start; Hold; Resume; Save progress; Submit complete |
| Form fields | Checklist; Parts; Resolution; Hold reason (conditional on Hold); Photos; Meter reading. |
| Selection criteria | Work orders assigned to the technician. |
| Validation rules | Actions follow the work-order sequence. Hold requires a reason. |
| Permissions and prerequisites | facility.work_order.execute. |
| Resulting system action | The work order is submitted for verification. |
| Status changes | ASSIGNED → ACCEPTED → ARRIVED → IN_PROGRESS → PENDING_VERIFICATION. |
| Records created or updated | workOrders updated. |
| Next screen | /fac/work → /fac/work/:id |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | The work order is submitted for verification. |

- Alternative paths
  - Hold pauses work and Resume continues it.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-38
- **Source files:** src/pages/OperationsPages.tsx

</details>

<a id="ac-19-3"></a>
### AC-19.3 Report an asset issue

Stage category: 20. First successful operational action

Select Scan asset  
-> Click Simulate QR scan or enter Manual asset code and click Look up  
-> Enter Describe the issue  
-> Click Report issue  
-> The message &lt;ref&gt; sent to facility triage appears  

| Item | Detail |
| --- | --- |
| Actor | Facility Technician |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Scan asset |
| Route URL | `/fac/scan` |
| Buttons | Simulate QR scan; Look up; Report issue |
| Form fields | Manual asset code (conditional); Describe the issue (required). |
| Selection criteria | A known asset. |
| Validation rules | An issue description is required. |
| Permissions and prerequisites | facility.request.create. |
| Resulting system action | A service request is created for the asset. |
| Status changes | Service request NEW. |
| Records created or updated | serviceRequests created. |
| Next screen | /fac/scan |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | A service request is created for the asset. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-35
- **Source files:** src/pages/OperationsPages.tsx

</details>

**Completion:** A work order has been submitted for verification.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-35; WF-38
- **Source files:** src/pages/OperationsPages.tsx

</details>

[Back to index](#index)

<a id="ac-20"></a>
## AC-20 Demonstration persona switching

**Actor:** Any Harborline demonstration persona  
**Workflow type:** Alternative  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-31](ONBOARDING_FLOW_DIAGRAMS.md#dg-31)  

Persona switching lets a reviewer explore an already operating company. It is separate from simulated authenticated onboarding, which requires an invitation, acceptance, a credential, and a role grant.

**Sequence**

[AC-20.1](#ac-20-1) Enter as the demonstration persona  
-> [AC-20.2](#ac-20-2) Move between personas to follow a handoff

<a id="ac-20-1"></a>
### AC-20.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Company Admin · COMPANY  
-> The message Switched to Company Admin appears  
-> The Company Admin dashboard opens for Farah Rahman  

| Item | Detail |
| --- | --- |
| Actor | Company Admin |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Company Admin · COMPANY. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Company Admin menu, permissions, and COMPANY scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Company Admin dashboard (/) |
| Next responsible actor | Company Admin |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-20-2"></a>
### AC-20.2 Move between personas to follow a handoff

Stage category: 1. Discovery and entry

Complete an action as one persona  
-> Open the Actor selector and choose the next persona  
-> Open that persona's queue from the sidebar  
-> Continue the handoff  

| Item | Detail |
| --- | --- |
| Actor | Reviewer |
| Starting screen | Current persona dashboard |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector. |
| Selection criteria | The 14 Harborline personas. |
| Validation rules | None. |
| Permissions and prerequisites | Demonstration control. |
| Resulting system action | The next persona sees the record created by the previous one. |
| Status changes | Stored actor changes. |
| Records created or updated | workzenx.demo.actor updated. |
| Next screen | / |
| Next responsible actor | Reviewer |
| Completion condition | The next persona sees the record created by the previous one. |

- Alternative paths
  - Demo tools → Test Flows lists guided demonstration flows.
  - Demo tools → Guided journey shows a step guide.
  - Demo tools → Mobile View shows the field-worker mobile layout.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-36; WF-38; src/test/actors.test.tsx
- **Source files:** src/layout/AppShell.tsx; src/context/AppContext.tsx

</details>

**Completion:** The reviewer has followed a persona handoff.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts; src/demo/flows.ts

</details>

[Back to index](#index)

<a id="ac-21"></a>
## AC-21 Facility Supervisor / Manager

**Actor:** Facility Supervisor / Manager  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-32](ONBOARDING_FLOW_DIAGRAMS.md#dg-32)  

Laila Begum triages requests and dispatches work in the Harborline demonstration.

**Sequence**

[AC-21.1](#ac-21-1) Enter as the demonstration persona  
-> [AC-21.2](#ac-21-2) Triage a service request  
-> [AC-21.3](#ac-21-3) Dispatch a work order  
-> [AC-21.4](#ac-21-4) Verify completed work  
-> [AC-21.5](#ac-21-5) Add a preventive maintenance plan

<a id="ac-21-1"></a>
### AC-21.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Facility Supervisor / Manager · DEPARTMENT/SITE  
-> The message Switched to Facility Supervisor / Manager appears  
-> The Facility Supervisor / Manager dashboard opens for Laila Begum  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Facility Supervisor / Manager · DEPARTMENT/SITE. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Facility Supervisor / Manager menu, permissions, and DEPARTMENT/SITE scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Facility Supervisor / Manager dashboard (/) |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-21-2"></a>
### AC-21.2 Triage a service request

Stage category: 20. First successful operational action

Select Service request triage  
-> Click Triage  
-> Choose Confirmed category and Priority  
-> Set Decision to Convert to work order  
-> Click Apply decision  
-> A work order is created  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Service request triage |
| Route URL | `/fac/triage → /fac/triage/:id` |
| Buttons | Triage; Apply decision; Reject request |
| Form fields | Confirmed category, Priority, Decision (required); SLA policy; Team; Reason (conditional on Reject). |
| Selection criteria | Decision is Approve, Reject, or Convert to work order. |
| Validation rules | Reject requires a reason. |
| Permissions and prerequisites | facility.request.manage. |
| Resulting system action | The request is converted to a work order. |
| Status changes | Request CONVERTED; work order OPEN. |
| Records created or updated | serviceRequests updated; workOrders created. |
| Next screen | /fac/triage → /fac/triage/:id |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | The request is converted to a work order. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-37
- **Source files:** src/pages/OperationsPages.tsx

</details>

<a id="ac-21-3"></a>
### AC-21.3 Dispatch a work order

Stage category: 20. First successful operational action

Select Dispatch board  
-> Click Open  
-> Choose Technician or Team and the planned times  
-> Click Assign  
-> The message &lt;ref&gt; assigned appears  
-> **[HANDOFF]** The Facility Technician executes the work ([AC-19](#ac-19))  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Dispatch board |
| Route URL | `/fac/dispatch → /fac/dispatch/:id` |
| Buttons | Open; Assign |
| Form fields | Technician; Team; Planned start; Planned end. |
| Selection criteria | Technicians and teams. |
| Validation rules | Planned end must be on or after Planned start. |
| Permissions and prerequisites | facility.work_order.assign. |
| Resulting system action | The work order is assigned. |
| Status changes | OPEN → ASSIGNED. |
| Records created or updated | workOrders updated. |
| Next screen | /fac/dispatch → /fac/dispatch/:id |
| Next responsible actor | Facility Technician |
| Completion condition | The work order is assigned. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-38
- **Source files:** src/pages/OperationsPages.tsx

</details>

<a id="ac-21-4"></a>
### AC-21.4 Verify completed work

Stage category: 20. First successful operational action

Select Verification  
-> Click Verify  
-> Choose Verification result Pass  
-> Click Save verification  
-> The work order is CLOSED  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Verification |
| Route URL | `/fac/verify → /fac/verify/:id` |
| Buttons | Verify; Save verification |
| Form fields | Verification result (required); Verification notes (conditional on Rework). |
| Selection criteria | Work orders pending verification. |
| Validation rules | Rework requires notes. |
| Permissions and prerequisites | facility.work_order.verify. |
| Resulting system action | The work order is closed. |
| Status changes | PENDING_VERIFICATION → CLOSED. |
| Records created or updated | workOrders updated. |
| Next screen | /fac/verify → /fac/verify/:id |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | The work order is closed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-38; WF-39
- **Source files:** src/pages/OperationsPages.tsx

</details>

<a id="ac-21-5"></a>
### AC-21.5 Add a preventive maintenance plan

Stage category: 20. First successful operational action

Select Preventive maintenance in the sidebar  
-> Click Add PM plan  
-> Fill in the form: Plan, Asset, Frequency, Next due (all required)  
-> Click Create  
-> The new record opens at /m/pmPlans/:id  

| Item | Detail |
| --- | --- |
| Actor | Facility Supervisor / Manager |
| Starting screen | Preventive maintenance |
| Navigation path | Sidebar → Preventive maintenance → Add PM plan |
| Route URL | `/m/pmPlans → /m/pmPlans/new → /m/pmPlans/:id` |
| Buttons | Add PM plan; Create |
| Form fields | Plan, Asset, Frequency, Next due (all required). |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | facility.pm.manage. |
| Resulting system action | A maintenance plan is stored. |
| Status changes | Plan stored. |
| Records created or updated | pmPlans record created; audit event recorded. |
| Next screen | Record detail (/m/pmPlans/:id) |
| Next responsible actor | Facility Supervisor / Manager |
| Completion condition | A maintenance plan is stored. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

**Completion:** A service request has become a verified, closed work order.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-37; WF-38; WF-39
- **Source files:** src/pages/OperationsPages.tsx

</details>

[Back to index](#index)

<a id="ac-22"></a>
## AC-22 Meeting Organizer / Manager

**Actor:** Meeting Organizer / Manager  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-33](ONBOARDING_FLOW_DIAGRAMS.md#dg-33)  

Arif Hossain organizes meetings in the Harborline demonstration.

**Sequence**

[AC-22.1](#ac-22-1) Enter as the demonstration persona  
-> **[BLOCKED TRANSITION]** [AC-22.2](#ac-22-2) Create a meeting  
-> [AC-22.3](#ac-22-3) Record minutes and convert an action item

<a id="ac-22-1"></a>
### AC-22.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Meeting Organizer / Manager · OWN/TEAM  
-> The message Switched to Meeting Organizer / Manager appears  
-> The Meeting Organizer / Manager dashboard opens for Arif Hossain  

| Item | Detail |
| --- | --- |
| Actor | Meeting Organizer / Manager |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Meeting Organizer / Manager · OWN/TEAM. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Meeting Organizer / Manager menu, permissions, and OWN/TEAM scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Meeting Organizer / Manager dashboard (/) |
| Next responsible actor | Meeting Organizer / Manager |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-22-2"></a>
### AC-22.2 Create a meeting

Stage category: 20. First successful operational action

Select Create meeting  
-> Enter Meeting title, Start, End, Timezone, and Participants  
-> Open Meeting room  
-> **[BLOCKED]** The Meeting room list is empty ([BUG-003](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-003))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** The organizer selects a room and clicks Create meeting; an overlapping booking is refused  

| Item | Detail |
| --- | --- |
| Actor | Meeting Organizer / Manager |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Create meeting |
| Route URL | `/meetings/new` |
| Buttons | Create meeting |
| Form fields | Meeting title, Start, End, Timezone, Participants (required); Description; Meeting room; Virtual URL; Agenda; Attachments. |
| Selection criteria | Participants and meeting rooms. |
| Validation rules | Room availability is checked. |
| Permissions and prerequisites | meetings.meeting.create. |
| Resulting system action | Intended: a scheduled meeting. |
| Status changes | Intended SCHEDULED. |
| Records created or updated | Intended meetings. |
| Next screen | /meetings/new |
| Next responsible actor | Meeting Organizer / Manager |
| Completion condition | Intended: a scheduled meeting. |

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** WF-40
- **Source files:** src/pages/MeetingPages.tsx
- **Known issues:** [BUG-003](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-003)

</details>

<a id="ac-22-3"></a>
### AC-22.3 Record minutes and convert an action item

Stage category: 20. First successful operational action

Select Calendar and open a meeting  
-> Enter Minutes and click Save minutes  
-> Enter Action item title, Assignee, and due date  
-> Click Add action item  
-> Click Convert to Task  
-> The message &lt;ref&gt; created appears  

| Item | Detail |
| --- | --- |
| Actor | Meeting Organizer / Manager |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Calendar |
| Route URL | `/meetings → /meetings/:id` |
| Buttons | Save minutes; Add action item; Convert to Task; Open task |
| Form fields | Minutes; Action item title, Assignee, due date (required). |
| Selection criteria | Meetings owned by the organizer. |
| Validation rules | Action item fields are required. |
| Permissions and prerequisites | meetings.meeting.create; tasks.task.create. |
| Resulting system action | Minutes are saved and an action item becomes a task. |
| Status changes | Task OPEN. |
| Records created or updated | meetings updated; tasks created. |
| Next screen | /meetings → /meetings/:id |
| Next responsible actor | Meeting Organizer / Manager |
| Completion condition | Minutes are saved and an action item becomes a task. |

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-41; WF-42; WF-43
- **Source files:** src/pages/MeetingPages.tsx
- **Known issues:** [BUG-005](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-005)

</details>

**Completion:** Meeting minutes are saved and an action item is converted to a task.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-40 to WF-43
- **Source files:** src/pages/MeetingPages.tsx
- **Known issues:** [BUG-003](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-003), [BUG-005](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-005)

</details>

[Back to index](#index)

<a id="ac-23"></a>
## AC-23 Approver / Verifier

**Actor:** Approver / Verifier  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-34](ONBOARDING_FLOW_DIAGRAMS.md#dg-34)  

Shabnam Roy decides approval requests in the Harborline demonstration.

**Sequence**

[AC-23.1](#ac-23-1) Enter as the demonstration persona  
-> [AC-23.2](#ac-23-2) Decide an approval

<a id="ac-23-1"></a>
### AC-23.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Approver / Verifier · CONFIGURED  
-> The message Switched to Approver / Verifier appears  
-> The Approver / Verifier dashboard opens for Shabnam Roy  

| Item | Detail |
| --- | --- |
| Actor | Approver / Verifier |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Approver / Verifier · CONFIGURED. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Approver / Verifier menu, permissions, and CONFIGURED scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Approver / Verifier dashboard (/) |
| Next responsible actor | Approver / Verifier |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-23-2"></a>
### AC-23.2 Decide an approval

Stage category: 20. First successful operational action

Select My approvals  
-> Click Review  
-> Optionally click Open source preview  
-> Choose Approve or Reject  
-> Enter a Comment  
-> Click Submit decision  
-> The message &lt;ref&gt; approved or rejected appears  
-> Open Decision history to confirm  

| Item | Detail |
| --- | --- |
| Actor | Approver / Verifier |
| Starting screen | Dashboard |
| Navigation path | Sidebar → My approvals |
| Route URL | `/approvals → /approvals/:id` |
| Buttons | Review; Open source preview; Approve; Reject; Submit decision; Reject request; Back to queue |
| Form fields | Decision (required); Comment (conditional). |
| Selection criteria | Pending approvals in the configured scope. |
| Validation rules | Reject requires a comment and confirmation. |
| Permissions and prerequisites | *.approve. |
| Resulting system action | The approval and its source record are updated. |
| Status changes | PENDING → APPROVED or REJECTED. |
| Records created or updated | approvals and the source record updated. |
| Next screen | Decision history (/approvals/history) |
| Next responsible actor | Approver / Verifier |
| Completion condition | The approval and its source record are updated. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-44
- **Source files:** src/pages/ApprovalPages.tsx

</details>

**Completion:** An approval decision has been recorded.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-44
- **Source files:** src/pages/ApprovalPages.tsx

</details>

[Back to index](#index)

<a id="ac-24"></a>
## AC-24 Integration Admin / Developer

**Actor:** Integration Admin / Developer  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-35](ONBOARDING_FLOW_DIAGRAMS.md#dg-35)  

Nabil Hasan manages integrations in the Harborline demonstration.

**Sequence**

[AC-24.1](#ac-24-1) Enter as the demonstration persona  
-> [AC-24.2](#ac-24-2) Configure and activate an integration  
-> [AC-24.3](#ac-24-3) Create and revoke an API client  
-> [AC-24.4](#ac-24-4) Create a webhook  
-> [AC-24.5](#ac-24-5) Retry a failed event

<a id="ac-24-1"></a>
### AC-24.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Integration Admin / Developer · COMPANY  
-> The message Switched to Integration Admin / Developer appears  
-> The Integration Admin / Developer dashboard opens for Nabil Hasan  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Integration Admin / Developer · COMPANY. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Integration Admin / Developer menu, permissions, and COMPANY scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Integration Admin / Developer dashboard (/) |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-24-2"></a>
### AC-24.2 Configure and activate an integration

Stage category: 20. First successful operational action

Select Connected apps  
-> Click Configure integration  
-> Choose a connector  
-> Complete the Configure fields and click Save and continue  
-> Click Test connection  
-> Add mappings and click Continue  
-> Click Test sync  
-> Turn on Enabled  
-> The message &lt;ref&gt; is active appears  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Connected apps |
| Route URL | `/connect/apps → /connect/apps/new` |
| Buttons | Configure integration; Save and continue; Test connection; Add mapping; Continue; Test sync; Enabled; Open integration |
| Form fields | Integration name, System type, Connection method, Authentication, Scopes (required); Base URL (conditional); Credentials. |
| Selection criteria | Available connectors. |
| Validation rules | Activation requires a successful connection test and test sync. |
| Permissions and prerequisites | connect.integration.configure. |
| Resulting system action | The integration is active. |
| Status changes | Integration enabled. |
| Records created or updated | integrations created or updated. |
| Next screen | /connect/apps → /connect/apps/new |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The integration is active. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-52
- **Source files:** src/pages/ConnectPages.tsx

</details>

<a id="ac-24-3"></a>
### AC-24.3 Create and revoke an API client

Stage category: 20. First successful operational action

Select API clients  
-> Enter Client name and Least-privilege scopes  
-> Click Create client  
-> Copy the secret and click I have copied the secret  
-> To stop the client, click Revoke and confirm Revoke client  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting screen | Dashboard |
| Navigation path | Sidebar → API clients |
| Route URL | `/connect/clients` |
| Buttons | Create client; I have copied the secret; Revoke; Revoke client |
| Form fields | Client name; Least-privilege scopes. |
| Selection criteria | Available API scopes. |
| Validation rules | Client name and scopes are required. |
| Permissions and prerequisites | connect.integration.configure. |
| Resulting system action | An API client is created or revoked. |
| Status changes | ACTIVE → REVOKED. |
| Records created or updated | apiClients created or updated. |
| Next screen | /connect/clients |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | An API client is created or revoked. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-60
- **Source files:** src/pages/ConnectPages.tsx

</details>

<a id="ac-24-4"></a>
### AC-24.4 Create a webhook

Stage category: 20. First successful operational action

Select Webhooks  
-> Click Add webhook  
-> Enter Webhook URL and Subscribed events  
-> Click Create webhook  
-> Copy the signing secret  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Webhooks |
| Route URL | `/connect/webhooks → /connect/webhooks/new` |
| Buttons | Add webhook; Create webhook; I have copied the secret |
| Form fields | Webhook URL (required); Subscribed events (required); Active; Retry policy. |
| Selection criteria | Listed event types. |
| Validation rules | A valid URL is required. |
| Permissions and prerequisites | connect.webhook.manage. |
| Resulting system action | A webhook endpoint is stored. |
| Status changes | Webhook active. |
| Records created or updated | webhooks created. |
| Next screen | /connect/webhooks → /connect/webhooks/new |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | A webhook endpoint is stored. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-50
- **Source files:** src/pages/ConnectPages.tsx

</details>

<a id="ac-24-5"></a>
### AC-24.5 Retry a failed event

Stage category: 20. First successful operational action

Select Event logs  
-> Open a failed event  
-> Click Retry Event and confirm with OK  
-> The event becomes DELIVERED  

| Item | Detail |
| --- | --- |
| Actor | Integration Admin / Developer |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Event logs |
| Route URL | `/connect/events → /m/integrationEvents/:id` |
| Buttons | Retry Event; OK |
| Form fields | Comment (optional). |
| Selection criteria | FAILED or DEAD_LETTER events. |
| Validation rules | The connector must be healthy. |
| Permissions and prerequisites | connect.event.view. |
| Resulting system action | The event is delivered. |
| Status changes | FAILED or DEAD_LETTER → DELIVERED. |
| Records created or updated | integrationEvents updated. |
| Next screen | /connect/events → /m/integrationEvents/:id |
| Next responsible actor | Integration Admin / Developer |
| Completion condition | The event is delivered. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-51
- **Source files:** src/pages/ConnectPages.tsx

</details>

**Completion:** An integration is active and delivering events.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-50; WF-51; WF-52; WF-60
- **Source files:** src/pages/ConnectPages.tsx

</details>

[Back to index](#index)

<a id="ac-25"></a>
## AC-25 Security / Audit Admin

**Actor:** Security / Audit Admin  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-36](ONBOARDING_FLOW_DIAGRAMS.md#dg-36)  

Priya Sen reviews security and audit records in the Harborline demonstration.

**Sequence**

[AC-25.1](#ac-25-1) Enter as the demonstration persona  
-> [AC-25.2](#ac-25-2) Export the audit trail  
-> [AC-25.3](#ac-25-3) Revoke a session  
-> [AC-25.4](#ac-25-4) Wipe a device

<a id="ac-25-1"></a>
### AC-25.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose Security / Audit Admin · COMPANY/SYSTEM  
-> The message Switched to Security / Audit Admin appears  
-> The Security / Audit Admin dashboard opens for Priya Sen  

| Item | Detail |
| --- | --- |
| Actor | Security / Audit Admin |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | Security / Audit Admin · COMPANY/SYSTEM. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the Security / Audit Admin menu, permissions, and COMPANY/SYSTEM scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | Security / Audit Admin dashboard (/) |
| Next responsible actor | Security / Audit Admin |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-25-2"></a>
### AC-25.2 Export the audit trail

Stage category: 20. First successful operational action

Select Audit trail  
-> Optionally search or filter  
-> Click Export Audit (CSV)  
-> The message Audit export downloaded appears  

| Item | Detail |
| --- | --- |
| Actor | Security / Audit Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Audit trail |
| Route URL | `/security/audit` |
| Buttons | Export Audit (CSV) |
| Form fields | Search and filters (optional). |
| Selection criteria | Audit events in scope. |
| Validation rules | None. |
| Permissions and prerequisites | audit.export. |
| Resulting system action | An audit CSV is downloaded. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /security/audit |
| Next responsible actor | Security / Audit Admin |
| Completion condition | An audit CSV is downloaded. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-49
- **Source files:** src/pages/SecurityPages.tsx

</details>

<a id="ac-25-3"></a>
### AC-25.3 Revoke a session

Stage category: 20. First successful operational action

Select Sessions and open an active session  
-> Click Revoke Session and confirm  
-> Enter a Comment and click OK  
-> Confirm Revoke Session again  

| Item | Detail |
| --- | --- |
| Actor | Security / Audit Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Sessions |
| Route URL | `/m/sessions → /m/sessions/:id` |
| Buttons | Revoke Session; OK |
| Form fields | Comment (required). |
| Selection criteria | Active sessions. |
| Validation rules | A comment is required. |
| Permissions and prerequisites | security.view. |
| Resulting system action | The session is revoked. |
| Status changes | ACTIVE → REVOKED. |
| Records created or updated | sessions updated. |
| Next screen | /m/sessions → /m/sessions/:id |
| Next responsible actor | Security / Audit Admin |
| Completion condition | The session is revoked. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-55
- **Source files:** src/metadata/workflows.ts

</details>

<a id="ac-25-4"></a>
### AC-25.4 Wipe a device

Stage category: 20. First successful operational action

Select Devices and open a device  
-> Click Wipe Device and confirm  
-> Enter a Comment and click OK  
-> Confirm Wipe Device again  

| Item | Detail |
| --- | --- |
| Actor | Security / Audit Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Devices |
| Route URL | `/m/devices → /m/devices/:id` |
| Buttons | Wipe Device; OK |
| Form fields | Comment (required). |
| Selection criteria | Active or warning devices. |
| Validation rules | A comment is required. |
| Permissions and prerequisites | security.view. |
| Resulting system action | The device is wiped. |
| Status changes | ACTIVE or WARNING → WIPED. |
| Records created or updated | devices updated. |
| Next screen | /m/devices → /m/devices/:id |
| Next responsible actor | Security / Audit Admin |
| Completion condition | The device is wiped. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-61
- **Source files:** src/metadata/workflows.ts

</details>

**Completion:** A security action has been completed.

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-49; WF-55; WF-61
- **Source files:** src/pages/SecurityPages.tsx; src/metadata/workflows.ts

</details>

[Back to index](#index)

<a id="ac-26"></a>
## AC-26 System Super Admin (Harborline persona)

**Actor:** System Super Admin  
**Workflow type:** Primary  
**Entry mode:** Demonstration persona switching  
**Diagram:** [DG-37](ONBOARDING_FLOW_DIAGRAMS.md#dg-37)  

The Platform Operator persona administers the platform in the Harborline demonstration.

**Sequence**

[AC-26.1](#ac-26-1) Enter as the demonstration persona  
-> [AC-26.2](#ac-26-2) Suspend and restore a tenant  
-> [AC-26.3](#ac-26-3) Create a plan  
-> **[BLOCKED TRANSITION]** [AC-26.4](#ac-26-4) Add a platform user  
-> [AC-26.5](#ac-26-5) Create a feature flag  
-> **[BLOCKED TRANSITION]** [AC-26.6](#ac-26-6) Open global integration monitoring

<a id="ac-26-1"></a>
### AC-26.1 Enter as the demonstration persona

Stage category: 1. Discovery and entry

Open WorkzenX in the Harborline demonstration  
-> Open the Actor selector in the header  
-> Choose System Super Admin · SYSTEM  
-> The message Switched to System Super Admin appears  
-> The System Super Admin dashboard opens for Platform Operator  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting screen | Harborline demonstration |
| Navigation path | Header → Actor |
| Route URL | `/` |
| Buttons | Actor |
| Form fields | Actor selector (required). |
| Selection criteria | System Super Admin · SYSTEM. |
| Validation rules | None. Persona switching needs no invitation or credential. |
| Permissions and prerequisites | Demonstration control. Choosing a persona clears any signed-in session. |
| Resulting system action | The shell loads the System Super Admin menu, permissions, and SYSTEM scope. |
| Status changes | Stored actor changes. |
| Records created or updated | Browser key workzenx.demo.actor updated. |
| Next screen | System Super Admin dashboard (/) |
| Next responsible actor | System Super Admin |
| Completion condition | The persona dashboard is displayed. |

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** src/test/actors.test.tsx; WF-56
- **Source files:** src/layout/AppShell.tsx; src/auth/actors.ts

</details>

<a id="ac-26-2"></a>
### AC-26.2 Suspend and restore a tenant

Stage category: 2. Customer registration and SaaS provisioning

Select Tenant / company provisioning and open a tenant  
-> Click Suspend  
-> Enter Reason and confirm Suspend  
-> The message Tenant suspended appears  
-> Click Restore  
-> The message Tenant restored appears  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Tenant / company provisioning |
| Route URL | `/m/tenants/:id` |
| Buttons | Suspend; Restore |
| Form fields | Reason (required). |
| Selection criteria | An ACTIVE tenant. |
| Validation rules | A reason is required. |
| Permissions and prerequisites | platform.tenant.manage. |
| Resulting system action | The tenant lifecycle changes. |
| Status changes | ACTIVE → SUSPENDED → ACTIVE. |
| Records created or updated | tenants updated. |
| Next screen | /m/tenants/:id |
| Next responsible actor | System Super Admin |
| Completion condition | The tenant lifecycle changes. |

- Exception and recovery paths
  - [EX-14](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-14) Suspended or inactive tenant: The Platform Superadmin suspends the tenant with a reason. -> First-administrator sign-in fails. An operational clock command shows The tenant is not Active. -> Prevented: Administrator sign-in, company and business setup, and operational commands. -> Resolved by: Platform Superadmin -> Recovery: Click Restore on tenant detail. -> Resumes at: Sign in

<details><summary>Technical notes: Implemented and runtime-verified</summary>

- **Verification status:** Implemented and runtime-verified
- **Evidence:** WF-25
- **Source files:** src/pages/PlatformPages.tsx

</details>

<a id="ac-26-3"></a>
### AC-26.3 Create a plan

Stage category: 3. Commercial entitlement configuration

Select Plans & subscriptions in the sidebar  
-> Click Create plan  
-> Fill in the form: Plan name (required); Seats (required); Monthly fee; Included modules (required)  
-> Click Create  
-> The new record opens at /m/plans/:id  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting screen | Plans & subscriptions |
| Navigation path | Sidebar → Plans & subscriptions → Create plan |
| Route URL | `/m/plans → /m/plans/new → /m/plans/:id` |
| Buttons | Create plan; Create |
| Form fields | Plan name (required); Seats (required); Monthly fee; Included modules (required). |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | platform.plan.manage. |
| Resulting system action | A plan is stored. |
| Status changes | Plan DRAFT. |
| Records created or updated | plans record created; audit event recorded. |
| Next screen | Record detail (/m/plans/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | A plan is stored. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-26-4"></a>
### AC-26.4 Add a platform user

Stage category: 18. Operational employee onboarding

Select Platform users in the sidebar  
-> Click Add platform user  
-> Fill in the form: Login email, Display name, Platform roles (required); Send invite  
-> Click Create  
-> The new record opens at /m/platformUsers/:id  
-> Click Send invite and confirm with OK  
-> Click Activate and confirm with OK  
-> **[BLOCKED]** Platform users have no sign-in of their own ([LIM-22](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-22))  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting screen | Platform users |
| Navigation path | Sidebar → Platform users → Add platform user |
| Route URL | `/m/platformUsers → /m/platformUsers/new → /m/platformUsers/:id` |
| Buttons | Add platform user; Create |
| Form fields | Login email, Display name, Platform roles (required); Send invite. |
| Selection criteria | Platform roles are Platform support, Billing, and System Super Admin. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | platform.user.manage. |
| Resulting system action | A platform user record is created and activated. |
| Status changes | CREATED → INVITED → ACTIVE. |
| Records created or updated | platformUsers record created; audit event recorded. |
| Next screen | Record detail (/m/platformUsers/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | A platform user record is created and activated. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** Source inspection
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx
- **Known issues:** [LIM-22](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-22)

</details>

<a id="ac-26-5"></a>
### AC-26.5 Create a feature flag

Stage category: 20. First successful operational action

Select Feature flags in the sidebar  
-> Click Create flag  
-> Fill in the form: Flag name, Description, Audience (all required)  
-> Click Create  
-> The new record opens at /m/featureFlags/:id  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting screen | Feature flags |
| Navigation path | Sidebar → Feature flags → Create flag |
| Route URL | `/m/featureFlags → /m/featureFlags/new → /m/featureFlags/:id` |
| Buttons | Create flag; Create |
| Form fields | Flag name, Description, Audience (all required). |
| Selection criteria | Reference fields list records in the actor's scope. |
| Validation rules | Required fields must be completed. |
| Permissions and prerequisites | platform.flag.manage. |
| Resulting system action | A feature flag is stored. |
| Status changes | Flag DISABLED. |
| Records created or updated | featureFlags record created; audit event recorded. |
| Next screen | Record detail (/m/featureFlags/:id) |
| Next responsible actor | System Super Admin |
| Completion condition | A feature flag is stored. |

- Exception and recovery paths
  - [EX-52](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-52) Insufficient permissions: The user opens a route or action without the required permission. -> 403 Forbidden with Back to My Dashboard, or an Access denied alert. -> Prevented: Opening the page or performing the action. -> Resolved by: First Customer Administrator -> Recovery: Add the permission to the user's role or assign the appropriate role. -> Resumes at: The refused page
  - [EX-62](EXCEPTION_AND_RECOVERY_FLOWS.md#ex-62) Concurrent record change: Another change was saved after the record was opened. -> A message that the record changed since it was opened. -> Prevented: Overwriting the newer record. -> Resolved by: The same user -> Recovery: Reload the record and retry. -> Resumes at: The same screen

<details><summary>Technical notes: Implemented but not runtime-verified</summary>

- **Verification status:** Implemented but not runtime-verified
- **Evidence:** Source inspection
- **Source files:** src/metadata/forms.ts; src/pages/ModulePages.tsx; src/store/api.ts; src/engines/StandardDetailPage.tsx

</details>

<a id="ac-26-6"></a>
### AC-26.6 Open global integration monitoring

Stage category: 20. First successful operational action

Select Global integration monitoring  
-> **[BLOCKED]** The page returns 403 Forbidden ([BUG-001](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-001))  
-> **[INTENDED, NOT CURRENTLY VERIFIED]** The integration event list opens for the platform administrator  

| Item | Detail |
| --- | --- |
| Actor | System Super Admin |
| Starting screen | Dashboard |
| Navigation path | Sidebar → Global integration monitoring |
| Route URL | `/m/integrationEvents` |
| Buttons | Global integration monitoring |
| Form fields | None. |
| Selection criteria | Integration events. |
| Validation rules | Route access. |
| Permissions and prerequisites | platform.integration.monitor. |
| Resulting system action | Intended: integration events are listed. |
| Status changes | No status change. |
| Records created or updated | None. |
| Next screen | /m/integrationEvents |
| Next responsible actor | System Super Admin |
| Completion condition | Intended: integration events are listed. |

<details><summary>Technical notes: Blocked or incomplete</summary>

- **Verification status:** Blocked or incomplete
- **Evidence:** WF-64
- **Source files:** src/auth/access.ts
- **Known issues:** [BUG-001](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-001)

</details>

**Completion:** The platform administrator has completed a tenant lifecycle action.

<details><summary>Technical notes: Partially implemented</summary>

- **Verification status:** Partially implemented
- **Evidence:** WF-25; WF-64
- **Source files:** src/pages/PlatformPages.tsx; src/nav/menus.ts
- **Known issues:** [LIM-22](EXCEPTION_AND_RECOVERY_FLOWS.md#lim-22), [BUG-001](EXCEPTION_AND_RECOVERY_FLOWS.md#bug-001)

</details>

[Back to index](#index)
