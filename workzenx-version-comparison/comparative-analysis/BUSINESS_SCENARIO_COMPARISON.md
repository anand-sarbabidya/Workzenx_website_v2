# Business scenario comparison

[Master index](../MASTER_INDEX.html) · [V1 guide](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html) · [V2 guide](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Interactive comparison](WORKZENX_V1_VS_V2_COMPARISON.html)

These scenarios use fictional businesses and people. Each one gives V1 and V2 the same business objective. Expected outcomes are the intended result of the behavior; they are not measured customer results.

| ID | Scenario | Area | Diagram |
| --- | --- | --- | --- |
| SC-01 | A platform administrator registers a customer | Customer registration | BA-02 |
| SC-02 | A hotel owner establishes a new business | Business creation | BA-04 |
| SC-03 | A customer chooses an Attendance-only solution | Attendance policy configuration | BA-10 |
| SC-04 | A business owner starts from a blank workspace | Blank workspace configuration | BA-05 |
| SC-05 | A customer applies a hotel template | Industry templates | BA-05 |
| SC-06 | A hotel administrator selects Reservations without Room Management | Optional and mandatory dependencies | BA-05 |
| SC-07 | A hotel administrator configures room capacity | Room types and inventory | BA-07 |
| SC-08 | A hotel administrator configures rates | Rates and availability | BA-08 |
| SC-09 | A business attempts activation with missing data | Operational readiness | BA-11 |
| SC-10 | An employee accepts an invitation | Invitation lifecycle | BA-12 |
| SC-11 | An employee signs in before role assignment | Roles and permissions | BA-12 |
| SC-12 | A reservation clerk accesses the hotel workspace | First authorized operations | BA-01 |
| SC-13 | An employee attempts an unauthorized action | Exception handling | BA-12 |
| SC-14 | An administrator switches between businesses | Multi-business operation | BA-04 |
| SC-15 | A company adds a new module after onboarding | Module addition after onboarding | BA-05 |
| SC-16 | An administrator disables an existing module | Module and submodule activation | BA-06 |
| SC-17 | A housekeeping supervisor hands a room issue to facility | Housekeeping-to-facility handoff | BA-09 |
| SC-18 | An employee submits a service request | Data scope and isolation | BA-13 |

## SC-01 A platform administrator registers a customer

V1 workflows: [V1-WF-047](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-047), [V1-WF-048](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-048). V2 workflows: [ST-02](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-02), [ST-03](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-03), [ST-04](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-04), [ST-05](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-05).

### 1. Business context

The WorkzenX platform team has signed Riverbend Hospitality, a new customer that will use hotel management.

### 2. Named fictional actor

Amina Rahman, Platform Superadmin.

### 3. What the actor wants to accomplish

Register Riverbend Hospitality so that its own administrator can begin setup with the agreed modules.

### 4. How the actor proceeds in V1

Amina opens Tenants, clicks Provision tenant, enters Company name, Contact email, Region, and Plan, clicks Create, and then clicks Activate tenant.

### 5. What limitation or difficulty arises

Only a tenant record is stored. No administrator account or entitlement is created, and the plan’s included modules are not applied.

### 6. Relevant industry research

Google and SAP BTP documentation treat the customer account as separate from any user account. SAP BTP manages entitlements at the account level. FEAT-00216 and FEAT-00219 define tenant onboarding and entitlement recording.

- [SEB-SRC-004](https://docs.cloud.google.com/architecture/identity/overview-google-authentication) Cloud Identity and Google Workspace: Overview of Google identity management
- [SEB-SRC-029](https://help.sap.com/docs/BTP/df50977d8bfa4c9a8a063ddb37113c43/2db81f42f5194454beecde6cd4994dda.html) SAP BTP: Setting up your account model
- [SEB-SRC-030](https://help.sap.com/doc/bd6250c40c9c4c5391e3009a6f26dc3b/Cloud/en-US/SAP_Cloud_Platform.pdf) SAP BTP: Basic platform concepts, official platform PDF
- [SEB-SRC-033](https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/c8248745dde24afb91479361de336111.html) SAP BTP: Managing entitlements and quotas
- `FEAT-00216` Onboard a tenant (PROPOSED)
- `FEAT-00219` Record customer module entitlement (PROPOSED)
- `SEB-PRN-001` Keep the customer container distinct from a user account

### 7. How V2 handles the same situation

Registration creates the tenant, its entitlement, and the first-administrator invitation in one operation. The tenant can be activated only after that administrator accepts.

### 8. Exact V2 screens, buttons and actions

1. Module catalog: Preview and Publish each required module and shared service.
2. Tenant / company provisioning: click Register customer.
3. Customer details: enter Customer name, Primary contact, and First administrator email, then click Continue.
4. Entitlements: select Published modules and click Continue.
5. Review: click Register customer.
6. After the customer administrator accepts, open the tenant and click Activate tenant.

### 9. Expected business outcome

Riverbend exists as an active tenant with a recorded entitlement and an identified administrator.

### 10. What would happen without the improvement

The platform team would hold a tenant record that nobody at the customer could use.

### 11. Remaining defect or limitation

A missing shared service can be refused without naming MOD-052 and MOD-053. The activation notice is not visible to the first administrator, and the Company setup milestone stays pending.

References: [BUG-015](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-015), [LIM-27](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-27), [LIM-33](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-33)

### 12. How the improvement can be measured

Count the records created by one registration and the number of tenants activated before administrator acceptance.


## SC-02 A hotel owner establishes a new business

V1 workflows: [V1-WF-053](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-053), [V1-WF-054](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-054). V2 workflows: [ST-04](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-04), [ST-06](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-06), [ST-07](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-07), [ST-08](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-08), [ST-09](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-09).

### 1. Business context

Riverbend Hospitality is opening Riverbend Court, its first hotel.

### 2. Named fictional actor

Nadia Karim, owner and First Customer Administrator.

### 3. What the actor wants to accomplish

Set up the company and create Riverbend Court as its own business with a site.

### 4. How the actor proceeds in V1

The visitor switches to the Company Admin persona, edits the seeded Harborline company profile, and creates a site under Sites & location hierarchy.

### 5. What limitation or difficulty arises

The work happens inside the seeded Harborline company. There is no business entity, so the hotel can only be a site.

### 6. Relevant industry research

Deputy documents adding another business to an account. Odoo distinguishes companies from branches. SAP S/4HANA Cloud separates the client from the company code. PX-SOL-002 keeps company, business, and workspace distinct.

- [SRC-000540](https://help.deputy.com/hc/en-au/articles/5024207981199-Add-another-business-in-Deputy) Deputy: Add another business in Deputy
- [PX-SRC-003](https://www.odoo.com/documentation/20.0/applications/general/companies.html) Odoo: Companies
- [SEB-SRC-023](https://help.sap.com/docs/SAP_S4HANA_CLOUD_PE/7b24a64d9d0941bda1afa753263d9e39/838ac95360267214e10000000a174cb4.html) SAP S/4HANA Cloud Public Edition: Organizational structure help, client and company code
- [SRC-000537](https://help.zoho.com/portal/en/kb/people/administrator-guide/settings/manage-accounts/articles/organization-structure-zoho-people) Zoho People: Organization Structure
- `FEAT-00217` Create a business inside an existing tenant (PROPOSED)
- `FEAT-00184` Add another business to an account (VERIFIED)
- `PX-SOL-002` Company, legal entity, branch, business, and workspace are treated as the same record
- `C-09` Tenant, company, business, location, and legal entity stay distinct.

### 7. How V2 handles the same situation

Nadia accepts her invitation, signs in, saves the company profile, creates the business, and adds a site owned by that business.

### 8. Exact V2 screens, buttons and actions

1. Demo tools → Simulated invitation inbox → Open simulated invitation → Accept invitation → Continue to sign in.
2. Sign in → Open company setup.
3. Company setup: enter Company name and Timezone, turn on Enable organization structure, click Save company.
4. Company overview: click Create business, enter Business name, choose Business type Hotel, click Save business.
5. Business detail: click New site and Create.

### 9. Expected business outcome

Riverbend Court exists as a separate business with its own site and workspace.

### 10. What would happen without the improvement

The hotel would be modeled as a site of a single company and share that company’s configuration.

### 11. Remaining defect or limitation

The business status stays Setup after activation, and a business cannot be renamed or deactivated.

References: [LIM-18](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-18), [LIM-19](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-19), [LIM-26](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-26)

### 12. How the improvement can be measured

Confirm that the new site carries the business identifier and that business creation is refused before the company profile is saved.


## SC-03 A customer chooses an Attendance-only solution

V1 workflows: [V1-WF-056](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-056), [V1-WF-069](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-069), [V1-WF-058](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-058). V2 workflows: [BZ-01](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#BZ-01), [ST-11](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-11), [ST-16](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-16), [ST-17](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-17).

### 1. Business context

Northgate Logistics wants only clock-in and clock-out tracking for its warehouse staff.

### 2. Named fictional actor

Farid Hasan, operations manager and First Customer Administrator.

### 3. What the actor wants to accomplish

Run Attendance without hotel or HR modules.

### 4. How the actor proceeds in V1

The visitor uses the seeded Harborline company, where Attendance sits alongside every other module. HR adds an attendance policy and registers employees.

### 5. What limitation or difficulty arises

There is no way to choose an attendance-only solution. Deactivating other modules does not hide them.

### 6. Relevant industry research

Homebase, Deputy, and Jibble allow a minimal employee record. DEP-0005 makes HR optional for attendance and names a minimum local employee record as the fallback. Dynamics 365 documents choosing one, some, or all applications.

- [WFM-SRC-002](https://support.joinhomebase.com/s/article/Step-2-Adding-Your-Team-to-Homebase) Homebase: How to Add Your Team
- [WFM-SRC-011](https://help.deputy.com/hc/en-au/articles/4657767244303-Adding-team-members) Deputy: Adding team members
- [WFM-SRC-021](https://www.jibble.io/help/add-or-invite-team-members) Jibble: Add or invite team members
- [SEB-SRC-011](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index) Dynamics 365: What is Dynamics 365?
- `DEP-0005` MOD-031 depends on MOD-029 (optional). Fallback: Use the minimum local employee record.
- `FEAT-00196` Register or import the minimum employee data required for attendance (PROPOSED)
- `FEAT-00197` Configure attendance policies (PROPOSED)
- `C-05` Attendance can operate with a minimum employee record when HR is absent.
- `WFM-DEC-002` Confirm the minimum employee record.

### 7. How V2 handles the same situation

Farid applies the Attendance only template and activates only attendance and shared services. Hotel readiness checks are not applicable. The path stops at the minimum employee.

### 8. Exact V2 screens, buttons and actions

1. Create business with Business type Attendance only.
2. Configure workspace → Apply template on Attendance only.
3. Solution builder: Save draft, then Activate MOD-048, MOD-049, MOD-050, MOD-057, MOD-031, and SUB-0046.
4. Roles & permissions → Apply setup allowlist.
5. Attendance setup → Save policy.
6. Minimum employee → Save employee.
7. Readiness: Minimum employee remains failed.

### 9. Expected business outcome

Intended: an attendance-only workspace reaches its first clock-in. Currently the workspace cannot be marked ready.

### 10. What would happen without the improvement

An attendance customer would receive the full combined workspace.

### 11. Remaining defect or limitation

The minimum employee is stored as Pending and cannot be activated by the first administrator. The policy form offers only Asia/Dhaka, and hotel menus remain visible.

References: [LIM-01](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-01), [LIM-16](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-16), [LIM-24](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-24)

### 12. How the improvement can be measured

Check whether the Minimum employee readiness check passes after Save employee and whether an attendance-only workspace can be activated.


## SC-04 A business owner starts from a blank workspace

V1 workflows: [V1-WF-056](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-056). V2 workflows: [BZ-05](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#BZ-05), [ST-10](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-10), [ST-11](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-11), [ST-12](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-12), [ST-13](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-13).

### 1. Business context

Cedar Lane Services wants to assemble a custom workspace and decide each module itself.

### 2. Named fictional actor

Imtiaz Chowdhury, business owner.

### 3. What the actor wants to accomplish

Begin with an empty workspace and choose only what the business needs.

### 4. How the actor proceeds in V1

The visitor opens Module configuration in the seeded company and toggles the eight existing modules.

### 5. What limitation or difficulty arises

There is no empty starting point and no draft. The seeded configuration is always present.

### 6. Relevant industry research

Dynamics 365 documents choosing a subset of applications. SAP Central Business Configuration documents scoping and draft checks. SEB-PRN-004 allows a smaller selection than the full catalog.

- [SEB-SRC-011](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index) Dynamics 365: What is Dynamics 365?
- [SEB-SRC-024](https://help.sap.com/doc/sap-central-business-configuration-overview/SHIP3.0/en-US/SAP_Central_Business_Configuration_Overview.pdf) SAP Central Business Configuration: Overview, December 2026
- `SEB-PRN-004` Allow a smaller selection than the full catalog
- `SEB-PRN-007` Keep draft or template configuration separate from the live workspace
- `PX-DEC-006` Is an empty workspace allowed for every business type?

### 7. How V2 handles the same situation

Start blank opens Solution builder with an empty selection. The owner selects systems and modules and saves a draft without changing live access.

### 8. Exact V2 screens, buttons and actions

1. Businesses → business → Configure workspace → Start blank.
2. Solution builder: Select a system and click Next.
3. Check Include in draft for modules and the shared services MOD-048, MOD-049, MOD-050, and MOD-057.
4. Dependencies: click Add required if needed, then Save draft.
5. Review → Activation → Activate → Confirm.

### 9. Expected business outcome

A custom selection is saved as a draft and activated deliberately.

### 10. What would happen without the improvement

The owner would start from a fixed, preconfigured set of modules.

### 11. Remaining defect or limitation

A workspace with only shared services can be activated but cannot onboard an employee. The activation panel uses the unsaved selection.

References: [LIM-42](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-42), [LIM-32](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-32)

### 12. How the improvement can be measured

Confirm that a saved blank-start draft leaves the active module set unchanged until activation.


## SC-05 A customer applies a hotel template

V1 workflows: None. V2 workflows: [BZ-06](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#BZ-06), [ST-10](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-10), [ST-12](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-12), [ST-13](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-13), [ST-40](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-40).

### 1. Business context

Riverbend Hospitality wants a standard hotel starting point for Riverbend Court.

### 2. Named fictional actor

Nadia Karim, First Customer Administrator.

### 3. What the actor wants to accomplish

Start from a reviewed hotel configuration and adjust it.

### 4. How the actor proceeds in V1

No template exists. The visitor works with the seeded Harborline modules.

### 5. What limitation or difficulty arises

There is no reusable starting configuration.

### 6. Relevant industry research

monday.com documents creating a new workspace from a saved template. PX-SOL-006 keeps the template separate from the live workspace.

- [PX-SRC-013](https://support.monday.com/hc/en-us/articles/28869384701586-Workspace-settings-and-customization) monday.com: Workspace settings
- [PX-SRC-021](https://www.process.st/help/docs/updates-to-workflow-runs/) Process Street: What updates when I publish
- `PX-SOL-006` A template change rewrites a live workspace without a decision
- `SEB-PRN-007` Keep draft or template configuration separate from the live workspace
- `PX-DEC-005` May a customer upgrade a workspace to a new template version automatically?

### 7. How V2 handles the same situation

Applying the Hotel template copies its modules into an editable draft. Nothing is activated by the copy.

### 8. Exact V2 screens, buttons and actions

1. Configure workspace → Start from template.
2. Click Preview on Hotel, then Cancel preview.
3. Click Apply template.
4. Solution builder modules step: also include MOD-048 and MOD-057.
5. Click Save draft and activate modules in dependency order.

### 9. Expected business outcome

The hotel starts from a predefined selection that the customer can edit.

### 10. What would happen without the improvement

Every hotel customer would assemble the same module set by hand.

### 11. Remaining defect or limitation

The Hotel template omits MOD-048 and MOD-057, which readiness later requires.

References: [BUG-018](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-018)

### 12. How the improvement can be measured

Count modules activated by applying a template (expected zero) and list shared services missing from the copied draft.


## SC-06 A hotel administrator selects Reservations without Room Management

V1 workflows: [V1-WF-056](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-056). V2 workflows: [ST-12](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-12), [ST-13](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-13), [ST-14](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-14), [EX-23](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-23), [EX-25](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-25).

### 1. Business context

Riverbend Court wants to take reservations.

### 2. Named fictional actor

Nadia Karim, acting as hotel administrator.

### 3. What the actor wants to accomplish

Turn on Reservation management.

### 4. How the actor proceeds in V1

V1 has no reservation module. In Module configuration any entitled module can be activated regardless of other modules.

### 5. What limitation or difficulty arises

Nothing checks whether a module has the modules it relies on.

### 6. Relevant industry research

Odoo documents that installing an app can install required dependencies. PX-SOL-001 and SEB-PRN-008 require dependency checks before activation.

- [PX-SRC-001](https://www.odoo.com/documentation/20.0/applications/general/apps_modules.html) Odoo: Apps and modules
- [SEB-SRC-024](https://help.sap.com/doc/sap-central-business-configuration-overview/SHIP3.0/en-US/SAP_Central_Business_Configuration_Overview.pdf) SAP Central Business Configuration: Overview, December 2026
- `PX-SOL-001` A customer can be given a module they are not allowed to use, or a module can be activated without its dependency
- `SEB-PRN-008` Check required dependencies before activation
- `DEP-0046` MOD-004 depends on MOD-002 (required). Fallback: Block room assignment and record the missing room context.
- `DEP-0056` MOD-002 depends on MOD-050 (required). Fallback: Block room operations and record the missing property context.

### 7. How V2 handles the same situation

MOD-003 requires MOD-001 and MOD-002. Save draft refuses the incomplete selection, and activation requires the dependencies to be active plus an active property and a room type.

### 8. Exact V2 screens, buttons and actions

1. Solution builder modules step: check Include in draft for MOD-003 Reservation management.
2. Click Save draft and read the missing dependency message.
3. Open dependencies and click Add required.
4. Confirm Missing shows None and click Save draft.
5. Activate MOD-002 first, create a room type, then Activate MOD-003.

### 9. Expected business outcome

Reservation management is activated only when room management and a room type exist.

### 10. What would happen without the improvement

Reservations could be enabled with no rooms to sell.

### 11. Remaining defect or limitation

Some Open setup links lead to pages the first administrator cannot open.

References: [LIM-17](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-17), [LIM-32](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-32)

### 12. How the improvement can be measured

Count blocked activations that name the missing dependency.


## SC-07 A hotel administrator configures room capacity

V1 workflows: [V1-WF-055](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-055). V2 workflows: [ST-21](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-21), [ST-22](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-22), [EX-35](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-35).

### 1. Business context

Riverbend Court sells Deluxe King rooms for up to three guests.

### 2. Named fictional actor

Nadia Karim, acting as Hotel Configuration Administrator.

### 3. What the actor wants to accomplish

Record how many guests a room type can hold.

### 4. How the actor proceeds in V1

The visitor can add a location of type Room on site detail. Housekeeping rooms are seeded with a text room type.

### 5. What limitation or difficulty arises

No room type or capacity can be created or edited.

### 6. Relevant industry research

OPERA Cloud documents room types as part of booking. FEAT-00266 and BR-00208 are proposed research items for occupancy capacity. The research records no competitor source for FEAT-00266 and marks that evidence incomplete.

- [SRC-000362](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/G62506_01.pdf) OPERA Cloud Property Management: OPERA Cloud Services User Guide Release 26.5
- `FEAT-00263` Define room types and categories (PROPOSED)
- `FEAT-00266` Set room occupancy capacity (PROPOSED)
- `BR-00208` A reservation or check-in that exceeds configured occupancy capacity is refused or flagged according to property policy. (PROPOSED)

### 7. How V2 handles the same situation

The administrator creates a room type and then saves its capacity. Readiness requires capacity on every active room type.

### 8. Exact V2 screens, buttons and actions

1. Activate MOD-002 and add rooms.configure to the configuration role.
2. Room types: enter Room type code, Name, Category, and Accommodation type, then click Save room type.
3. Click Complete capacity.
4. Enter Maximum adults, Maximum children, and Maximum occupancy, set Enforce capacity, and click Save capacity.

### 9. Expected business outcome

Each room type has a validated occupancy capacity.

### 10. What would happen without the improvement

Guest limits would be unknown to the system.

### 11. Remaining defect or limitation

Capacity is stored but not yet applied to a booking, because reservations are outside the simulation.

References: [LIM-21](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-21)

### 12. How the improvement can be measured

Count active room types without capacity and confirm that occupancy below maximum adults is refused.


## SC-08 A hotel administrator configures rates

V1 workflows: None. V2 workflows: [ST-23](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-23), [ST-24](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-24), [EX-36](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-36), [EX-38](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-38).

### 1. Business context

Riverbend Court is setting its standard nightly rate for the coming season.

### 2. Named fictional actor

Nadia Karim, acting as Hotel Configuration Administrator.

### 3. What the actor wants to accomplish

Publish a priced rate plan and set how many rooms can be sold.

### 4. How the actor proceeds in V1

V1 offers no screen for rates or availability.

### 5. What limitation or difficulty arises

Pricing cannot be recorded.

### 6. Relevant industry research

OPERA Cloud separates a rate code definition from its pricing schedules. Apaleo documents creating a rate plan after unit groups exist. Cloudbeds documents stay restriction kinds.

- [TB-SRC-01](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/t_creating_a_new_rate_code.htm) Oracle OPERA Cloud: Configuring Rate Codes (including Rate Code Definition, Pricing Schedules, and Package Inclusions)
- [SRC-000478](https://apaleo.zendesk.com/hc/en-us/articles/28502507778972-Create-a-Rate-Plan) Apaleo: Create a Rate Plan
- [TB-SRC-03](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/360046222013-Rate-Plans-and-Packages-Restrictions-Overview) Cloudbeds: Rate Plans and Packages Restrictions Overview
- [SRC-000362](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/G62506_01.pdf) OPERA Cloud Property Management: OPERA Cloud Services User Guide Release 26.5
- `FEAT-00092` Create a rate plan (VERIFIED)
- `FEAT-00066` Set availability, restrictions, and sell limits (VERIFIED)
- `CLM-000411` The Apaleo rate-plan article documents creating and saving a rate plan after unit groups and policies exist.
- `CLM-000329` The user guide says Sell Limits set booking limits for a date period at house, room class, or room type level, including overbooking or underbooking.

### 7. How V2 handles the same situation

A rate plan is drafted, priced per room type, and activated only when every eligible type has pricing. Sell limits and restrictions are stored per date.

### 8. Exact V2 screens, buttons and actions

1. Activate MOD-003 and add rates.configure to the configuration role.
2. Rate plans → Create: enter code, name, Sell from, Sell to, and Eligible room types, then Save draft.
3. Open → Pricing: enter Room type, Stay from, Stay to, and Nightly amount, then Save pricing.
4. Click Activate and confirm.
5. Availability: select Room type, enter the business date and Sell limit, and click Save sell limit.

### 9. Expected business outcome

An active, fully priced rate plan and a reviewable sell limit exist.

### 10. What would happen without the improvement

The hotel would have no pricing configuration in WorkzenX.

### 11. Remaining defect or limitation

Rates & availability crashes when no business date exists. A zero nightly amount is accepted, while V3.5 specifies an amount above zero.

References: [BUG-014](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-014)

### 12. How the improvement can be measured

Count rate plans activated without complete pricing (expected zero).


## SC-09 A business attempts activation with missing data

V1 workflows: None. V2 workflows: [ST-30](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-30), [ST-31](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-31), [RC-05](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#RC-05), [EX-42](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-42).

### 1. Business context

Riverbend Court is preparing to open, but one room type has no capacity.

### 2. Named fictional actor

Nadia Karim, First Customer Administrator.

### 3. What the actor wants to accomplish

Activate the workspace.

### 4. How the actor proceeds in V1

V1 has no activation step. Operations are available from the start.

### 5. What limitation or difficulty arises

Incomplete setup is never detected.

### 6. Relevant industry research

SAP Central Business Configuration documents draft checks and a separate activation after deployment. AppSheet documents features that wait for deployment.

- [SEB-SRC-024](https://help.sap.com/doc/sap-central-business-configuration-overview/SHIP3.0/en-US/SAP_Central_Business_Configuration_Overview.pdf) SAP Central Business Configuration: Overview, December 2026
- [SEB-SRC-025](https://help.sap.com/doc/c38e987da8cf471f8888d703938f2ef1/SHIP3.0/en-US/SAPCentralBusinessConfiguration_ProjectExperience_en-US.pdf) SAP Central Business Configuration: Project experience
- [SEB-SRC-007](https://support.google.com/appsheet/answer/10104495) AppSheet: Deploy: The Essentials
- `SEB-PRN-007` Keep draft or template configuration separate from the live workspace
- `SEB-PRN-008` Check required dependencies before activation
- `SEB-PRN-003` Name the failed check

### 7. How V2 handles the same situation

Readiness lists the failed check, names its owner, and links to the fix. Mark ready is available only when every applicable check passes.

### 8. Exact V2 screens, buttons and actions

1. Readiness → Failed only.
2. Click Fix <check> on the failed check.
3. Correct the record and return to Readiness.
4. Click Recheck.
5. Click Mark ready and confirm.
6. Click Activate workspace and confirm.

### 9. Expected business outcome

The workspace goes live only after the missing data is supplied.

### 10. What would happen without the improvement

The business would begin operating with incomplete configuration.

### 11. Remaining defect or limitation

If readiness becomes stale after Mark ready, the screen cannot mark it ready again. Some fix links are refused for the first administrator.

References: [LIM-07](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-07), [LIM-17](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-17)

### 12. How the improvement can be measured

Count workspaces activated while a check fails (expected zero).


## SC-10 An employee accepts an invitation

V1 workflows: [V1-WF-060](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-060), [V1-WF-061](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-061). V2 workflows: [ST-32](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-32), [ST-33](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-33), [BZ-10](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#BZ-10).

### 1. Business context

Riverbend Court has hired a reservation clerk.

### 2. Named fictional actor

Laila Noor, newly hired reservation clerk.

### 3. What the actor wants to accomplish

Join the Riverbend Court workspace.

### 4. How the actor proceeds in V1

The Company Admin creates a user record and clicks Activate. The employee takes no action.

### 5. What limitation or difficulty arises

The employee cannot accept an invitation or use the account.

### 6. Relevant industry research

Odoo, monday.com, and Xero require invitation acceptance. Microsoft Entra ID records a pending acceptance state for invited guests.

- [PX-SRC-002](https://www.odoo.com/documentation/20.0/applications/general/users.html) Odoo: Users
- [PX-SRC-012](https://support.monday.com/hc/en-us/articles/360002430099-How-to-invite-users-to-join-an-account) monday.com: Invite users
- [PX-SRC-022](https://central.xero.com/s/article/Add-a-new-user-to-your-organisation) Xero: Add a new user
- [SEB-SRC-016](https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users) Microsoft Entra ID: Create, invite, and delete users
- `FEAT-00218` Invite a user into a tenant and business (PROPOSED)
- `PX-SOL-003` An invited person is treated as an active operator
- `SEB-PRN-013` A pending invitee does not receive operational rights

### 7. How V2 handles the same situation

The administrator sends an invitation for the business. Laila opens the link, sets a demo credential, and her account becomes active.

### 8. Exact V2 screens, buttons and actions

1. Operational users: the administrator clicks Create user, chooses Intended role and Invitation scope, and clicks Send invitation.
2. Click Open simulated operational invitation.
3. Accept operational invitation: enter Display name, Demo credential, and Confirm demo credential.
4. Click Accept invitation, then Continue to sign in.

### 9. Expected business outcome

Laila holds an active account in Riverbend Court.

### 10. What would happen without the improvement

Accounts would be activated by an administrator without the employee’s involvement.

### 11. Remaining defect or limitation

The operational demo credential is readable in browser storage. A credential mismatch replaces the form. Resending leaves the earlier link usable, and operational invitations have no timed expiry.

References: [BUG-009](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-009), [LIM-10](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-10), [LIM-11](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-11), [LIM-28](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-28)

### 12. How the improvement can be measured

Count accounts activated without an accepted invitation (expected zero).


## SC-11 An employee signs in before role assignment

V1 workflows: [V1-WF-060](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-060), [V1-WF-061](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-061). V2 workflows: [AC-13](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-13), [EX-48](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-48), [ST-34](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-34).

### 1. Business context

Laila has accepted her invitation, but the administrator has not yet assigned her role.

### 2. Named fictional actor

Laila Noor, reservation clerk.

### 3. What the actor wants to accomplish

Sign in and see what she can access.

### 4. How the actor proceeds in V1

V1 has no sign-in. Roles are attached on the user form and do not affect access.

### 5. What limitation or difficulty arises

There is no distinction between an accepted account and an authorized one.

### 6. Relevant industry research

Power Platform documents that an environment role does not grant database access. monday.com separates workspace membership from board subscription. PX-SOL-004 keeps account status, membership, and role separate.

- [SEB-SRC-017](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview) Power Platform: Environments overview
- [PX-SRC-014](https://support.monday.com/hc/en-us/articles/360019180359-Workspace-permissions) monday.com: Workspace permissions
- [PX-SRC-010](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-end-user-states.htm) Okta: User account status
- `PX-SOL-004` Account status, module activation, workspace membership, and role are collapsed into one access flag
- `SEB-PRN-002` Keep entitlement, sign-in, membership, module availability, and role as separate checks
- `SEB-PRN-013` A pending invitee does not receive operational rights

### 7. How V2 handles the same situation

Laila can sign in, sees that role assignment is pending, and cannot open operational screens.

### 8. Exact V2 screens, buttons and actions

1. Sign in: enter Email and Demo credential and click Sign in.
2. Home shows Role assignment is still pending.
3. Opening /reservations shows 403 Forbidden.
4. The administrator opens Operational users and clicks Assign role → Confirm.
5. Laila signs in again.

### 9. Expected business outcome

No operational access is granted before the administrator assigns the role.

### 10. What would happen without the improvement

An accepted invitee could receive access before anyone confirmed their responsibilities.

### 11. Remaining defect or limitation

A role cannot be removed once assigned.

References: [LIM-14](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-14)

### 12. How the improvement can be measured

Count operational actions available to users without an effective grant (expected zero).


## SC-12 A reservation clerk accesses the hotel workspace

V1 workflows: [V1-WF-040](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-040), [V1-WF-071](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-071). V2 workflows: [AC-08](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-08), [ST-35](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-35), [ST-36](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-36).

### 1. Business context

Riverbend Court is live and its reservation clerk starts work.

### 2. Named fictional actor

Laila Noor, reservation clerk.

### 3. What the actor wants to accomplish

Open the reservation workspace for Riverbend Court.

### 4. How the actor proceeds in V1

V1 has no reservation clerk. The visitor switches to a seeded persona such as Employee.

### 5. What limitation or difficulty arises

A newly created employee cannot operate, and no reservation workspace exists.

### 6. Relevant industry research

Cloudbeds documents assigning privileges through roles. OPERA Cloud documents a dedicated reservation sales screen. FEAT-00222 defines business-specific roles.

- [SRC-000429](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/218512377-Add-edit-or-delete-roles) Cloudbeds: Add, edit or delete roles
- [SRC-000362](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/G62506_01.pdf) OPERA Cloud Property Management: OPERA Cloud Services User Guide Release 26.5
- `FEAT-00222` Assign a business-specific role (PROPOSED)
- `FEAT-00013` Configure roles and permissions (VERIFIED)

### 7. How V2 handles the same situation

With reservations.manage granted, Laila lands on Reservation workspace and her first access is recorded.

### 8. Exact V2 screens, buttons and actions

1. Demo tools → Sign in.
2. Enter Email and Demo credential and click Sign in.
3. Reservation workspace shows the employee, business, property, and business date.
4. The administrator checks Readiness → Management summary → First authorized access.

### 9. Expected business outcome

The clerk reaches the workspace and the administrator can confirm first use.

### 10. What would happen without the improvement

The end of onboarding could not be observed for a real new user.

### 11. Remaining defect or limitation

The dashboard and reservation page use Harbor reservation wording. Creating a reservation is outside the simulation.

References: [BUG-008](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-008), [LIM-03](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-03), [LIM-44](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-44)

### 12. How the improvement can be measured

Confirm that a workspace.access audit event exists for the invited user.


## SC-13 An employee attempts an unauthorized action

V1 workflows: [V1-WF-133](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-133), [V1-WF-136](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-136). V2 workflows: [EX-52](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-52), [RC-08](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#RC-08).

### 1. Business context

A reservation clerk tries to open company administration.

### 2. Named fictional actor

Laila Noor, reservation clerk.

### 3. What the actor wants to accomplish

Open a screen her role does not include.

### 4. How the actor proceeds in V1

The visitor, acting as a seeded persona, opens a restricted route and sees 403 Forbidden. The only recovery is to switch persona.

### 5. What limitation or difficulty arises

Access is fixed per persona, so an administrator cannot grant or adjust it.

### 6. Relevant industry research

SAP SuccessFactors documents permission roles and target populations. Dynamics 365 requires a security role. Cloudbeds assigns privileges through roles.

- [SEB-SRC-028](https://help.sap.com/doc/f9186ad17db5498a964ed12c847a6770/2611/en-US/SF_RBP_Impl.pdf) SAP SuccessFactors: Implementing Role-Based Permissions, 2611
- [SEB-SRC-012](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/security-strategy-product-ce) Dynamics 365 customer engagement: Secure customer engagement apps
- [SRC-000429](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/218512377-Add-edit-or-delete-roles) Cloudbeds: Add, edit or delete roles
- `FEAT-00223` Enforce tenant-level and business-level authorization (PROPOSED)
- `SEB-PRN-003` Name the failed check
- `PX-SOL-004` Account status, module activation, workspace membership, and role are collapsed into one access flag

### 7. How V2 handles the same situation

The route is refused in the same way. The administrator can add the permission to the role, and the change takes effect for the user.

### 8. Exact V2 screens, buttons and actions

1. Open a restricted route and see 403 Forbidden.
2. Click Back to My Dashboard.
3. If access is intended, the administrator opens Roles & permissions, selects the role in Edit role, adds the permission, and clicks Save role → Save.
4. Check Preview as user.
5. The employee retries.

### 9. Expected business outcome

Unauthorized access is refused and legitimate access can be granted through the role.

### 10. What would happen without the improvement

Access changes would require choosing a different demonstration persona.

### 11. Remaining defect or limitation

Deactivating a role does not remove an operational user’s access.

References: [LIM-34](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-34), [LIM-14](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-14)

### 12. How the improvement can be measured

Confirm that adding a permission to a role opens the previously refused page for its holder.


## SC-14 An administrator switches between businesses

V1 workflows: [V1-WF-054](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-054). V2 workflows: [ST-38](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-38), [BZ-07](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#BZ-07), [EX-56](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-56).

### 1. Business context

Riverbend Hospitality now runs Riverbend Court and a second hotel, Riverbend Garden.

### 2. Named fictional actor

Nadia Karim, First Customer Administrator.

### 3. What the actor wants to accomplish

Move from one hotel’s configuration to the other’s.

### 4. How the actor proceeds in V1

The visitor opens different sites of the same company.

### 5. What limitation or difficulty arises

All sites share one configuration and there is no business context.

### 6. Relevant industry research

Deputy documents switching between businesses. Odoo documents company-specific records. Power Platform documents environments as separate boundaries.

- [SRC-000540](https://help.deputy.com/hc/en-au/articles/5024207981199-Add-another-business-in-Deputy) Deputy: Add another business in Deputy
- [PX-SRC-004](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) Odoo: Multi-company
- [SEB-SRC-017](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview) Power Platform: Environments overview
- `FEAT-00235` Select an authorized business context after sign-in (PROPOSED)
- `PX-SOL-010` A new business in an existing tenant inherits another business's modules
- `C-08` Cross-business membership alternatives remain unapproved.

### 7. How V2 handles the same situation

The Switch business selector changes the working context. Records, modules, and roles follow the selected business.

### 8. Exact V2 screens, buttons and actions

1. Header: open Switch business.
2. Choose the other business.
3. If edits are unsaved, choose Keep editing or Discard and switch.
4. Business detail or Workspace setup opens for the chosen business.

### 9. Expected business outcome

The administrator works in one business at a time without mixing records.

### 10. What would happen without the improvement

Configuration for both hotels would be combined.

### 11. Remaining defect or limitation

Switching opens an administrator-only page for other users. The selected business is lost after another user signs in. An operational account belongs to one business.

References: [LIM-04](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-04), [LIM-36](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-36), [LIM-20](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-20), [LIM-45](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-45)

### 12. How the improvement can be measured

Count records from one business visible while the other is selected (expected zero).


## SC-15 A company adds a new module after onboarding

V1 workflows: [V1-WF-056](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-056). V2 workflows: [BZ-08](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#BZ-08), [ST-39](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-39).

### 1. Business context

After opening, Riverbend Court decides to track staff attendance.

### 2. Named fictional actor

Nadia Karim, First Customer Administrator.

### 3. What the actor wants to accomplish

Add Attendance to the active hotel workspace.

### 4. How the actor proceeds in V1

The visitor clicks Activate module on an inactive seeded module in Module configuration.

### 5. What limitation or difficulty arises

Only the eight seeded modules exist, and activation has no effect.

### 6. Relevant industry research

SAP Central Business Configuration documents scope extension. SEB-PRN-014 says later extension should not redefine existing records.

- [SEB-SRC-024](https://help.sap.com/doc/sap-central-business-configuration-overview/SHIP3.0/en-US/SAP_Central_Business_Configuration_Overview.pdf) SAP Central Business Configuration: Overview, December 2026
- [SEB-SRC-031](https://help.sap.com/docs/CENTRAL_BUSINESS_CONFIGURATION/55c9333eed324cd284f6c4e5dab8462f/ccb365bc4d5a46b2a0c7bf3dc23d7ac5.html) SAP Central Business Configuration: Tips and tricks
- [SEB-SRC-033](https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/c8248745dde24afb91479361de336111.html) SAP BTP: Managing entitlements and quotas
- `SEB-PRN-014` Later extension should not redefine records already created
- `FEAT-00220` Activate or deactivate a module for a business (PROPOSED)

### 7. How V2 handles the same situation

The platform grants the entitlement if needed. The administrator opens proposed changes, adds and activates the module, and completes its setup.

### 8. Exact V2 screens, buttons and actions

1. Tenant detail → Entitlements → Grant module (platform administrator, if needed).
2. Configure workspace → Open proposed changes.
3. Select Attendance, include MOD-031 and SUB-0046, and Save draft.
4. Activate MOD-031 and SUB-0046.
5. Grant attendance.policy.manage and save an attendance policy.
6. Readiness → Recheck.

### 9. Expected business outcome

Attendance is added without rebuilding the hotel workspace.

### 10. What would happen without the improvement

Expansion would be limited to toggling seeded modules with no effect.

### 11. Remaining defect or limitation

A second later entitlement grant is lost. The workspace stays active while new checks fail, and the re-validation rule is undecided.

References: [BUG-016](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-016), [LIM-39](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-39)

### 12. How the improvement can be measured

Confirm that existing hotel records are unchanged after the module is added.


## SC-16 An administrator disables an existing module

V1 workflows: [V1-WF-056](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-056), [V1-WF-071](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-071). V2 workflows: [BZ-09](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#BZ-09), [AC-03.7](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-03.7), [EX-53](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-53), [EX-60](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#EX-60).

### 1. Business context

Riverbend Court pauses attendance tracking during a policy review.

### 2. Named fictional actor

Nadia Karim, First Customer Administrator.

### 3. What the actor wants to accomplish

Stop new attendance actions while keeping history.

### 4. How the actor proceeds in V1

The visitor clicks Deactivate module on Attendance and confirms. The Employee persona can still clock in.

### 5. What limitation or difficulty arises

Deactivation changes only a status label.

### 6. Relevant industry research

Google Workspace documents that signed-in users have only the services turned on. Microsoft 365 documents turning apps off inside a license. Odoo documents that uninstalling an app deletes its records, which WorkzenX does not follow.

- [SEB-SRC-002](https://knowledge.workspace.google.com/admin/users/advanced/turn-a-service-on-or-off-for-google-workspace-users) Google Workspace: Turn a service on or off
- [SEB-SRC-015](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users) Microsoft 365: Assign or unassign licenses
- [PX-SRC-001](https://www.odoo.com/documentation/20.0/applications/general/apps_modules.html) Odoo: Apps and modules
- `FEAT-00220` Activate or deactivate a module for a business (PROPOSED)
- `PX-DEC-007` When a module is removed, which historical records must remain visible?
- `SEB-PRN-009` Preserve history when access is suspended or deactivated

### 7. How V2 handles the same situation

Deactivating MOD-031 stops new clock and correction actions. History remains readable. Deactivation is refused while dependents are active.

### 8. Exact V2 screens, buttons and actions

1. Solution builder → review → Activation.
2. Click Deactivate on MOD-031.
3. Read the impact and click Confirm deactivation.
4. The employee’s Clock in / out page shows the reason and View attendance history.
5. To restore, click Reactivate on MOD-031 and then on SUB-0046.

### 9. Expected business outcome

New attendance actions stop and earlier records remain available.

### 10. What would happen without the improvement

Employees would continue recording attendance in a module the business had turned off.

### 11. Remaining defect or limitation

Reactivating MOD-031 does not restore SUB-0046. Sidebar items are not filtered by module state.

References: [LIM-40](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-40), [LIM-24](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-24)

### 12. How the improvement can be measured

Count clock events recorded while MOD-031 is inactive (expected zero).


## SC-17 A housekeeping supervisor hands a room issue to facility

V1 workflows: [V1-WF-085](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-085), [V1-WF-086](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-086), [V1-WF-093](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-093). V2 workflows: [AC-17.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-17.2), [AC-18.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-18.3), [AC-21.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-21.2).

### 1. Business context

At Meridian Grand Dhaka, a housekeeper finds a leaking tap while cleaning.

### 2. Named fictional actor

Jahid Hasan, Housekeeping Supervisor.

### 3. What the actor wants to accomplish

See whether the reported issue has reached facility.

### 4. How the actor proceeds in V1

The housekeeper turns on Issue found and submits. A service request is created, but the assignment does not show it.

### 5. What limitation or difficulty arises

Neither team can see the link between the cleaning assignment and the request.

### 6. Relevant industry research

Optii documents creating maintenance requests from housekeeping. ALICE documents internal request tickets. SEB-PRN-010 keeps the operational record with its owning module.

- [SRC-000364](https://help.optiisolutions.com/optii-housekeeping-general-introduction) Optii: Optii Housekeeping General Introduction
- [HR-SRC-014](https://actabl-alicehelp.zendesk.com/hc/en-us/articles/46446767357595-AL-How-to-Create-and-Manage-Tickets) ALICE: Create and manage tickets
- `SEB-PRN-010` The owning module keeps the operational record
- `DEP-0053` MOD-006 depends on MOD-027 (optional). Fallback: Store a local maintenance referral and room restriction.

### 7. How V2 handles the same situation

The assignment shows the linked request and next team, and triage shows the source room.

### 8. Exact V2 screens, buttons and actions

1. Housekeeping Staff: Accept → Start cleaning → Issue found → Submit inspection.
2. Housekeeping Supervisor: open the assignment and read the handoff note.
3. Facility Supervisor: open the request in Service request triage and read Source assignment and Room.

### 9. Expected business outcome

Both teams see the same issue and its origin.

### 10. What would happen without the improvement

Supervisors would search separately for the related request.

### 11. Remaining defect or limitation

This loop runs in the Harborline demonstration. New hotel businesses have no housekeeping operational workspace.

### 12. How the improvement can be measured

Count cleaning issues that create exactly one linked service request.


## SC-18 An employee submits a service request

V1 workflows: [V1-WF-092](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-092). V2 workflows: [AC-14.6](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-14.6).

### 1. Business context

An employee at Meridian Grand Dhaka notices a broken light.

### 2. Named fictional actor

Rafiul Islam, Employee.

### 3. What the actor wants to accomplish

Submit a service request for the location.

### 4. How the actor proceeds in V1

Rafiul opens Requests, clicks Create request, chooses Site and Location, and clicks Create.

### 5. What limitation or difficulty arises

V1 completes this task. Its option lists were broader than the employee’s record scope.

### 6. Relevant industry research

FEAT-00223 requires tenant-level and business-level authorization. No industry source is cited for emptying these option lists.

- `FEAT-00223` Enforce tenant-level and business-level authorization (PROPOSED)

### 7. How V2 handles the same situation

Option lists now follow record scope, and the Employee’s Site and Location lists are empty.

### 8. Exact V2 screens, buttons and actions

1. Requests → Create request.
2. Open Site and Location: both show No data.
3. The form cannot be saved because Location is required.

### 9. Expected business outcome

This is a regression. The employee cannot submit the request.

### 10. What would happen without the improvement

Without the scope change, the V1 behavior would remain available.

### 11. Remaining defect or limitation

BUG-004 remains open. Asset scan can still create a request.

References: [BUG-004](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-004)

### 12. How the improvement can be measured

Count selectable sites and locations for the Employee persona.
