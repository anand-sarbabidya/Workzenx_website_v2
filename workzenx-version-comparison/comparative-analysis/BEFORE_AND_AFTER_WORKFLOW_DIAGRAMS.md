# Before-and-after workflow diagrams

[Master index](../MASTER_INDEX.html) · [V1 guide](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html) · [V2 guide](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Interactive comparison](WORKZENX_V1_VS_V2_COMPARISON.html)

Each section compares one workflow in V1 and V2. Every diagram node carries a text label as well as a color.

| Color | Label | Meaning |
| --- | --- | --- |
| Blue | V1 | Original V1 workflow |
| Green | V2 | Enhanced V2 workflow |
| Amber | Decision | Decision or prerequisite |
| Red | Blocked | Blocked or defective transition |
| Gray | Deferred | Unimplemented or deferred functionality |

| ID | Workflow | Summary |
| --- | --- | --- |
| BA-01 | Master onboarding flow | V1 demonstrates an already operating company. V2 adds the path a new customer follows to reach that state. |
| BA-02 | Customer registration and tenant provisioning | Registration now creates a usable customer account instead of a lone tenant record. |
| BA-03 | Commercial entitlement | Entitlement is a separate, recorded decision. |
| BA-04 | Company setup and business creation | Each operating business gets its own configuration boundary. |
| BA-05 | Workspace configuration and solution builder | Customers assemble a solution in a draft before anything goes live. |
| BA-06 | Module deactivation and reactivation | Turning off attendance now stops new attendance actions. |
| BA-07 | Hotel property and room inventory | A hotel can describe its own property and inventory. |
| BA-08 | Rates, availability, and hotel policies | Commercial hotel configuration is captured before go-live. |
| BA-09 | Housekeeping configuration and handoff | Housekeeping rules are configurable and the handoff to facility is visible. |
| BA-10 | Attendance configuration and clock-in | Attendance setup is separated from HR, but the attendance-only path is blocked. |
| BA-11 | Readiness and workspace activation | Go-live is an explicit decision based on verified setup. |
| BA-12 | Employee invitation and role assignment | Employees join through their own acceptance and receive access only after a role is assigned. |
| BA-13 | Data scope and option lists | Stronger isolation introduced regressions in three Harborline forms. |
| BA-14 | Integration setup | A state-handling fix completes three integration flows. |

## BA-01 Master onboarding flow

V1 demonstrates an already operating company. V2 adds the path a new customer follows to reach that state.

Area: FE-001 Initial application entry (Enhanced). V1: [V1-WF-001](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-001). V2: [MF-01](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#MF-01).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Open the seeded Harborline workspace"]:::v1
  a1["V1: Switch to System Super Admin"]:::v1
  a0 --> a1
  a2["V1: Provision and activate a tenant record"]:::v1
  a1 --> a2
  a3["Deferred: No company or administrator is created for that tenant"]:::g
  a2 --> a3
  a4["V1: Switch to Company Admin of the seeded company"]:::v1
  a3 --> a4
  a5["V1: Save company, sites, modules, roles"]:::v1
  a4 --> a5
  a6["V1: Register employees and create users"]:::v1
  a5 --> a6
  a7["Deferred: New users cannot operate"]:::g
  a6 --> a7
  a8["V1: Switch to operating personas and run daily work"]:::v1
  a7 --> a8
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Start clean onboarding"]:::v2
  b1["V2: Publish the catalog and register the customer"]:::v2
  b0 --> b1
  b2["V2: First administrator accepts and signs in"]:::v2
  b1 --> b2
  b3{"Decision: Tenant activated by the platform"}:::d
  b2 --> b3
  b4["V2: Save company, create business and site"]:::v2
  b3 --> b4
  b5{"Decision: Choose a template or start blank"}:::d
  b4 --> b5
  b6["V2: Select systems and modules and resolve dependencies"]:::v2
  b5 --> b6
  b7["V2: Activate modules and grant configuration authority"]:::v2
  b6 --> b7
  b8["V2: Configure hotel or attendance"]:::v2
  b7 --> b8
  b9["Blocked: Attendance-only minimum employee stays Pending"]:::r
  b8 --> b9
  b10{"Decision: Readiness passes"}:::d
  b9 --> b10
  b11["V2: Mark ready and activate the workspace"]:::v2
  b10 --> b11
  b12["V2: Invite employee, accept, assign role"]:::v2
  b11 --> b12
  b13["V2: Employee signs in and opens the reservation workspace"]:::v2
  b12 --> b13
  b14["Blocked: Other operational roles land on 403"]:::r
  b13 --> b14
  b15["Deferred: Reservation and check-in operations are deferred"]:::g
  b14 --> b15
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Open the application | Harborline opens as Company Admin | Demo tools → Start clean onboarding opens an empty tenant portfolio |
| Register customer | Tenants → Provision tenant → Create | Tenant portfolio → Register customer wizard |
| Customer administrator enters | Actor selector → Company Admin | Simulated invitation inbox → Accept invitation → Sign in |
| Company setup | Company setup → Save company | Company setup → Save company → Create business |
| Choose modules | Module configuration toggles | Configure workspace → Solution builder → Activate |
| Business configuration | HR and checklist screens | Property setup and hotel screens, or Attendance setup |
| Go live | No go-live step | Readiness → Mark ready → Activate workspace |
| Employees join | Users → Create user → Activate | Operational users → Create user → Send invitation → Accept invitation → Assign role |
| First operation | Switch to the Employee persona | Sign in as the invited employee |

### D. Newly introduced decision points

- Template or blank workspace
- Which management systems and modules to include
- Whether to mark ready and then activate

### E. Preserved existing functionality

- The full Harborline demonstration and its 14 personas remain available.

### F. Additional validation and recovery steps

- Each setup stage checks the previous one.
- Readiness failures link to the fixing screen.
- Interrupted onboarding resumes from saved records.

### G. Cross-actor handoffs

- HO-01 Platform to first administrator
- HO-02 First administrator back to platform
- HO-03 Platform to first administrator
- HO-06 to HO-08 Administrator and operational employee

### H. Known remaining limitations

- [LIM-01](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-01) Attendance minimum employee is stored as Pending: Save employee on Attendance setup requests ACTIVE, but the shared record builder always stores a new employee as PENDING. The table shows PENDING. The first administrator has no control to activate that employee.
- [LIM-02](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-02) Operational sign-in always opens the reservation workspace: After an effective grant, sign-in navigates every operational user to /reservations. A user without reservations.manage sees 403 Forbidden.
- [BUG-006](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-006) Application shell and first-administrator session: No Sign out or Log out control is present. Harborline personas can switch actors. The first-administrator session stays signed in.
- [LIM-35](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-35) Handoffs between actors use demonstration controls: Invitations are opened from the Simulated invitation inbox or a link on the administrator's screen. Returning to an administrator requires Demo tools → Sign in or the Actor switcher.


## BA-02 Customer registration and tenant provisioning

Registration now creates a usable customer account instead of a lone tenant record.

Area: FE-003 Customer registration (Enhanced). V1: [V1-WF-045](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-045), [V1-WF-047](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-047), [V1-WF-048](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-048). V2: [ST-02](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-02), [ST-03](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-03), [ST-04](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-04), [ST-05](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-05).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Add and publish a catalog module"]:::v1
  a1["Deferred: Publication has no downstream effect"]:::g
  a0 --> a1
  a2["V1: Provision tenant with name, email, region, plan"]:::v1
  a1 --> a2
  a3["V1: Activate tenant"]:::v1
  a2 --> a3
  a4["Deferred: No administrator or entitlement exists"]:::g
  a3 --> a4
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Publish catalog modules"]:::v2
  b1["V2: Register customer: details, entitlements, review"]:::v2
  b0 --> b1
  b2{"Decision: Required shared services included"}:::d
  b1 --> b2
  b3["V2: Tenant, entitlement, and invitation created together"]:::v2
  b2 --> b3
  b4["V2: First administrator accepts the invitation"]:::v2
  b3 --> b4
  b5{"Decision: Administrator state is ACTIVE"}:::d
  b4 --> b5
  b6["V2: Activate tenant"]:::v2
  b5 --> b6
  b7["Blocked: Missing shared services may be refused without naming MOD-052 and MOD-053"]:::r
  b6 --> b7
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Catalog | Module catalog → Add catalog module → Create → Publish | Module catalog → Preview → Publish |
| Start registration | Tenants → Provision tenant | Tenant portfolio → Register customer |
| Enter details | Company name, Contact email, Region, Plan → Create | Customer name, Primary contact, First administrator email, Plan reference → Continue |
| Entitlement | Not available | Published modules → Continue → Review → Register customer |
| Administrator | Not available | Demo tools → Simulated invitation inbox → Accept invitation |
| Activate | Activate tenant → OK | Activate tenant → confirm |

### D. Newly introduced decision points

- Which published modules the customer is entitled to
- Tenant activation waits for administrator acceptance

### E. Preserved existing functionality

- Legacy Provision tenant and legacy tenant detail remain in the Harborline demonstration.
- Plans remain available.

### F. Additional validation and recovery steps

- Unique customer name and valid email.
- Shared services required with hotel or attendance modules.
- Expired invitations can be reissued (RC-01).

### G. Cross-actor handoffs

- HO-01
- HO-02
- HO-03

### H. Known remaining limitations

- [BUG-015](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-015) Register customer: The review said shared services were included where required. Registration stayed on the review step with only the generic message Please correct the highlighted fields.
- [LIM-09](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-09) Tenant retirement is unavailable: Tenant detail shows Terminal deactivation is unresolved and offers no Retire action.
- [LIM-27](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-27) Tenant activation notice is not visible to the first administrator: Activate tenant stores an unread notification for the first administrator, but that account has no inbox.view permission.
- [LIM-33](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-33) Company setup milestone stays pending: On tenant detail, the Company setup milestone remains pending after the company profile is saved.


## BA-03 Commercial entitlement

Entitlement is a separate, recorded decision.

Area: FE-005 Commercial entitlement (Partially enhanced). V1: [V1-WF-046](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-046), [V1-WF-144](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-144). V2: [ST-03](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-03), [ST-39](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-39), [RC-06](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#RC-06).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Create a plan listing included modules"]:::v1
  a1["Deferred: Plan contents are not applied"]:::g
  a0 --> a1
  a2["V1: Seeded module has an entitled flag"]:::v1
  a1 --> a2
  a3["Blocked: Unentitled module cannot be activated and no grant exists"]:::r
  a2 --> a3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Entitlement recorded at registration"]:::v2
  b1{"Decision: Module entitled for this tenant"}:::d
  b0 --> b1
  b2["V2: Module can be activated"]:::v2
  b1 --> b2
  b3["V2: Later: tenant Entitlements → Grant module"]:::v2
  b2 --> b3
  b4["Blocked: A second later grant is not recorded"]:::r
  b3 --> b4
  b5["Deferred: Withdrawal is unavailable"]:::g
  b4 --> b5
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Initial entitlement | Seeded flag on module configuration | Register customer → Entitlements step |
| Later grant | Not available | Tenant detail → Entitlements → Published module, Reason → Grant module |
| Withdrawal | Not available | Withdraw selected module is blocked |

### D. Newly introduced decision points

- Whether to extend a customer’s entitlement

### E. Preserved existing functionality

- The entitlement refusal on legacy module configuration remains.

### F. Additional validation and recovery steps

- A reason is required.
- An already entitled module is refused.
- Granting does not activate.

### G. Cross-actor handoffs

- HO-09
- HO-10

### H. Known remaining limitations

- [BUG-016](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-016) Tenant entitlements: The page said Module entitled. It is not active. ENT-2002 still omitted MOD-029. The earlier MOD-031 grant receipt gained MOD-029.
- [LIM-08](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-08) Entitlement withdrawal is unavailable: Withdraw selected module always returns Withdrawal is blocked until Batch 14 handles active dependents. The entitlement history is unchanged.


## BA-04 Company setup and business creation

Each operating business gets its own configuration boundary.

Area: FE-011 Business creation (Newly introduced). V1: [V1-WF-053](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-053), [V1-WF-054](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-054), [V1-WF-055](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-055). V2: [ST-07](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-07), [ST-08](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-08), [ST-09](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-09), [ST-38](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-38).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Edit the seeded company profile"]:::v1
  a1["V1: Create a site"]:::v1
  a0 --> a1
  a2["V1: Add locations on site detail"]:::v1
  a1 --> a2
  a3["Deferred: No business level"]:::g
  a2 --> a3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0{"Decision: Tenant is ACTIVE"}:::d
  b1["V2: Save company profile and enable organization structure"]:::v2
  b0 --> b1
  b2["V2: Create business with a type"]:::v2
  b1 --> b2
  b3["V2: Business becomes the current context"]:::v2
  b2 --> b3
  b4{"Decision: Organization structure enabled"}:::d
  b3 --> b4
  b5["V2: Create a site and locations for this business"]:::v2
  b4 --> b5
  b6["V2: Switch business to work in another business"]:::v2
  b5 --> b6
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Company | Company setup → Save company | Company setup → Company name, Timezone, Enable organization structure → Save company |
| Business | Not available | Create business → Business name, Business type → Save business |
| Site | Sites & location hierarchy → Create site → Create | Business detail → New site → Create |
| Locations | Site detail → Add location | Organization → Locations → Add location |
| Switch | Not available | Header → Switch business |

### D. Newly introduced decision points

- Whether to enable organization structure
- Which business type to create
- Which business to work in

### E. Preserved existing functionality

- The site form and site detail hierarchy remain.
- Harborline keeps its original company form.

### F. Additional validation and recovery steps

- Business names are unique in the tenant.
- Site codes are unique per business.
- Location parents must be on the same site.

### G. Cross-actor handoffs

- HO-03

### H. Known remaining limitations

- [LIM-18](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-18) Business lifecycle status stays Setup: Workspace activation sets workspaceState to ACTIVE but leaves the business status at SETUP.
- [LIM-19](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-19) Existing site on business creation is only a reference: Choosing Existing site stores that site identifier on the new business. The site remains owned by its original business, so the new business still has no sites.
- [LIM-26](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-26) Business edit and deactivation are absent: The Businesses list opens a business but offers no Edit name or Deactivate business action.
- [LIM-04](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-04) Business switching opens an administrator-only page: Switch business always navigates to /businesses/:id or /businesses/:id/setup. Those routes require core.tenant.configure, so an operational user sees 403 Forbidden after the context changes.
- [LIM-36](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-36) Business context is lost when another user signs in: Only one business selection is stored. After another user selects a business, a returning administrator with several businesses has No business selected.


## BA-05 Workspace configuration and solution builder

Customers assemble a solution in a draft before anything goes live.

Area: FE-013 Workspace configuration (Newly introduced). V1: [V1-WF-056](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-056). V2: [ST-10](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-10), [ST-11](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-11), [ST-12](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-12), [ST-13](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-13), [ST-14](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-14).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Open Module configuration"]:::v1
  a1{"Decision: Module is entitled in seed data"}:::d
  a0 --> a1
  a2["V1: Activate or deactivate a module"]:::v1
  a1 --> a2
  a3["Deferred: Status is not enforced"]:::g
  a2 --> a3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Configure workspace"]:::v2
  b1{"Decision: Apply template or Start blank"}:::d
  b0 --> b1
  b2["V2: Select management systems"]:::v2
  b1 --> b2
  b3["V2: Select modules and submodules"]:::v2
  b2 --> b3
  b4{"Decision: Required dependencies selected"}:::d
  b3 --> b4
  b5["V2: Add required and Save draft"]:::v2
  b4 --> b5
  b6{"Decision: Module entitled and prerequisites active"}:::d
  b5 --> b6
  b7["V2: Activate in dependency order"]:::v2
  b6 --> b7
  b8["Blocked: Hotel template omits MOD-048 and MOD-057"]:::r
  b7 --> b8
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Open | Module configuration | Businesses → business → Configure workspace |
| Start | Not available | Apply template or Start blank |
| Systems | Not available | Solution builder → Select → Next |
| Modules | Activate module / Deactivate module | Include in draft → Next → Select submodule → Next |
| Dependencies | Not available | Add required → Save draft |
| Activate | Activate module | Review → Activation → Activate → Confirm |

### D. Newly introduced decision points

- Template or blank
- Systems to include
- Modules and submodules to include
- Whether to activate now or keep the draft

### E. Preserved existing functionality

- Harborline Module configuration remains and links to Configure solution.

### F. Additional validation and recovery steps

- Save draft refuses missing dependencies.
- Activation names the missing prerequisite.
- A stale draft can be reloaded.

### G. Cross-actor handoffs

- HO-09 when an entitlement is missing

### H. Known remaining limitations

- [BUG-018](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-018) Workspace setup: The hotel template draft contained MOD-001 through MOD-006, MOD-049, and MOD-050. MOD-048 and MOD-057 were absent. The dependency step reported Missing: None. The clean journey added MOD-048 and MOD-057 manually.
- [LIM-32](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-32) Activation panel uses the unsaved selection: The Activation panel is built from the current on-screen selection even when Save draft has not been clicked. Readiness reads the saved draft plus active modules.
- [LIM-17](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-17) Setup links point to pages the first administrator cannot open: Open setup for MOD-048 goes to /m/users and for MOD-029 to /m/employees. The Active tenant readiness fix goes to /m/tenants. The first administrator receives 403 Forbidden on those pages.
- [LIM-42](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-42) A workspace with only shared services cannot onboard an employee: Readiness passes when only MOD-048, MOD-049, MOD-050, and MOD-057 are active and a site exists. People requires a property and Attendance setup requires MOD-031, so no employee can be created.


## BA-06 Module deactivation and reactivation

Turning off attendance now stops new attendance actions.

Area: FE-017 Module and submodule activation (Partially enhanced). V1: [V1-WF-056](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-056), [V1-WF-071](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-071). V2: [AC-03.7](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-03.7), [BZ-09](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#BZ-09).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Deactivate Attendance"]:::v1
  a1["V1: Employee opens Clock in / out"]:::v1
  a0 --> a1
  a2["Blocked: CLOCK IN is still available"]:::r
  a1 --> a2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Deactivate a module"]:::v2
  b1{"Decision: No active dependents"}:::d
  b0 --> b1
  b2["V2: Confirm deactivation"]:::v2
  b1 --> b2
  b3["V2: New clock and correction actions stop"]:::v2
  b2 --> b3
  b4["V2: History remains readable"]:::v2
  b3 --> b4
  b5["V2: Reactivate the module"]:::v2
  b4 --> b5
  b6{"Decision: Reactivate SUB-0046 separately"}:::d
  b5 --> b6
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Deactivate | Deactivate module → confirm | Deactivate → Confirm deactivation |
| Effect | CLOCK IN remains | Clock page shows the reason and hides actions |
| Reactivate | Activate module | Reactivate → Confirm, then reactivate the submodule |

### D. Newly introduced decision points

- Whether dependents must be deactivated first

### E. Preserved existing functionality

- The Harborline module list remains.

### F. Additional validation and recovery steps

- Deactivation is refused while dependents are active.
- Queued clock actions are rechecked at sync.

### G. Cross-actor handoffs

- HO-11

### H. Known remaining limitations

- [LIM-40](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-40) Deactivating a module also clears its submodules: Deactivating MOD-031 removes its active submodules. Reactivating MOD-031 does not restore SUB-0046.
- [LIM-24](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-24) Menu items are not filtered by permission: The first-administrator sidebar always lists hotel and attendance setup items. Pages open for setup authority, and saves are refused until the matching grant exists. Only Charge types is hidden while MOD-005 is inactive.


## BA-07 Hotel property and room inventory

A hotel can describe its own property and inventory.

Area: FE-021 Room types and inventory (Newly introduced). V1: None. V2: [ST-15](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-15), [ST-18](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-18), [ST-19](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-19), [ST-20](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-20), [ST-21](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-21), [ST-22](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-22).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Create a site for the hotel"]:::v1
  a1["V1: Add Building, Floor, and Room locations"]:::v1
  a0 --> a1
  a2["Deferred: Rooms are seeded and cannot be created"]:::g
  a1 --> a2
  a3["Deferred: No room types or capacity"]:::g
  a2 --> a3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0{"Decision: MOD-001 active and setup authority granted"}:::d
  b1["V2: Create and activate the property"]:::v2
  b0 --> b1
  b2["V2: Add buildings and floors"]:::v2
  b1 --> b2
  b3["V2: Add accommodation types"]:::v2
  b2 --> b3
  b4{"Decision: MOD-002 active"}:::d
  b3 --> b4
  b5["V2: Create room types"]:::v2
  b4 --> b5
  b6{"Decision: Capacity values valid"}:::d
  b5 --> b6
  b7["V2: Save capacity"]:::v2
  b6 --> b7
  b8["V2: Create rooms and amenities"]:::v2
  b7 --> b8
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Authority | Not available | Roles & permissions → Apply setup allowlist |
| Property | Sites & location hierarchy → Create site | Property setup → Create → Save → Activate |
| Structure | Site detail → Add location | Hotel locations → Save location |
| Accommodation | Not available | Accommodation types → Save accommodation |
| Room type | Not available | Room types → Save room type → Complete capacity → Save capacity |
| Rooms | Seeded only | Rooms → Save room; Amenities → Save amenity → Save assignment |

### D. Newly introduced decision points

- Whether to enforce capacity
- Whether to override capacity for one room

### E. Preserved existing functionality

- Harborline seeded rooms remain.

### F. Additional validation and recovery steps

- Codes are unique in the property.
- Maximum occupancy cannot be below maximum adults.

### G. Cross-actor handoffs

- HO-04

### H. Known remaining limitations

- [LIM-38](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-38) Harbor sample values prefill new customers: Property name defaults to Harbor Court, the checklist defaults to KING departure clean, and several empty states mention Harbor.
- [LIM-45](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-45) Configuration authority on a second business: When the first administrator already holds a configuration role in another business, the property.configure allowlist grant is not applied in the new business. A configuration role must be created and assigned in that business.
- [BUG-019](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-019) Locations: The page said No building or floor exists for Harbor Court. Create the property first.
- [LIM-21](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-21) Front desk and housekeeping operational roles have no workspace: frontdesk.checkin can be saved on a role but no screen uses it. Housekeeping permissions can be saved, but the operational menu does not expose housekeeping screens and newly created rooms stay UNCONFIGURED, so no dirty room can be assigned.


## BA-08 Rates, availability, and hotel policies

Commercial hotel configuration is captured before go-live.

Area: FE-022 Rates and availability (Newly introduced). V1: None. V2: [ST-23](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-23), [ST-24](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-24), [ST-25](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-25), [ST-27](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-27).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["Deferred: No rate plans"]:::g
  a1["Deferred: No availability"]:::g
  a0 --> a1
  a2["Deferred: No hotel policies"]:::g
  a1 --> a2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0{"Decision: MOD-003 active"}:::d
  b1["V2: Create a draft rate plan"]:::v2
  b0 --> b1
  b2["V2: Save pricing for each room type"]:::v2
  b1 --> b2
  b3{"Decision: Every eligible type priced"}:::d
  b2 --> b3
  b4["V2: Activate the rate plan"]:::v2
  b3 --> b4
  b5["V2: Save a sell limit for the business date"]:::v2
  b4 --> b5
  b6["Blocked: Rates & availability crashes without a property"]:::r
  b5 --> b6
  b7["V2: Save reservation, group, and property policies"]:::v2
  b6 --> b7
  b8["Deferred: Policies are stored for later operations"]:::g
  b7 --> b8
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Rate plan | Not available | Rate plans → Create → Save draft |
| Pricing | Not available | Open → Pricing → Save pricing → Activate |
| Availability | Not available | Availability → Save sell limit; Save restriction |
| Policies | Not available | Reservation policies, Group inventory policy, Property policies → Save |
| Charges | Not available | Charge types → Save charge type |

### D. Newly introduced decision points

- Which room types a plan covers
- Which stay restrictions apply
- How not-ready arrivals are handled

### E. Preserved existing functionality

- No V1 counterpart.

### F. Additional validation and recovery steps

- Stay dates must sit inside the sell window.
- A rejected sell limit opens a configuration exception (RC-04).

### G. Cross-actor handoffs

- HO-05

### H. Known remaining limitations

- [BUG-014](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-014) Rates and availability: The page threw RangeError: Invalid time value and rendered no content.
- [LIM-37](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-37) Reservation policy cannot be saved unchanged: Save on Reservation policies and Property policies is disabled until a value changes, and Fields changeable after confirmation starts empty.


## BA-09 Housekeeping configuration and handoff

Housekeeping rules are configurable and the handoff to facility is visible.

Area: FE-024 Housekeeping configuration (Enhanced). V1: [V1-WF-063](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-063), [V1-WF-084](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-084), [V1-WF-085](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-085), [V1-WF-086](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-086), [V1-WF-093](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-093). V2: [ST-26](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-26), [ST-28](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-28), [AC-18.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-18.2), [AC-17.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-17.2), [AC-18.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-18.3), [AC-21.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-21.2).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Build one checklist template"]:::v1
  a1["V1: Assign dirty rooms"]:::v1
  a0 --> a1
  a2["V1: Clean the room and report an issue"]:::v1
  a1 --> a2
  a3["V1: Inspect the room"]:::v1
  a2 --> a3
  a4["V1: Facility triages the request without source context"]:::v1
  a3 --> a4
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Configure status codes, schedules, priorities"]:::v2
  b1["V2: Save a versioned room-type checklist"]:::v2
  b0 --> b1
  b2["V2: Make attendants eligible"]:::v2
  b1 --> b2
  b3{"Decision: Room has no hold and attendant is eligible"}:::d
  b2 --> b3
  b4["V2: Assign rooms with a frozen checklist"]:::v2
  b3 --> b4
  b5["V2: Clean and report an issue"]:::v2
  b4 --> b5
  b6["V2: Assignment shows the facility handoff"]:::v2
  b5 --> b6
  b7["V2: Inspect with timeline"]:::v2
  b6 --> b7
  b8{"Decision: Release after inspection is undecided on new businesses"}:::d
  b7 --> b8
  b9["V2: Triage shows source room context"]:::v2
  b8 --> b9
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Checklist | Checklist templates → Save checklist | Housekeeping checklists → Save checklist |
| Assign | Room board → Assign rooms | Today’s work → Assign rooms |
| Clean | Accept → Start → Submit inspection | Accept → Start cleaning → Submit inspection |
| Inspect | Inspect → Save inspection returns to queue | Inspect → Save inspection stays on the detail |
| Triage | Triage → Apply decision | Triage shows source assignment and room |

### D. Newly introduced decision points

- Whether inspection is required
- Which attendants are eligible

### E. Preserved existing functionality

- The Harborline cleaning loop is unchanged in sequence.

### F. Additional validation and recovery steps

- Required photos are enforced.
- A repeated issue reuses the existing service request.
- Conflicts offer Reload.

### G. Cross-actor handoffs

- Housekeeping staff to supervisor
- Housekeeping to facility

### H. Known remaining limitations

- [LIM-21](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-21) Front desk and housekeeping operational roles have no workspace: frontdesk.checkin can be saved on a role but no screen uses it. Housekeeping permissions can be saved, but the operational menu does not expose housekeeping screens and newly created rooms stay UNCONFIGURED, so no dirty room can be assigned.


## BA-10 Attendance configuration and clock-in

Attendance setup is separated from HR, but the attendance-only path is blocked.

Area: FE-026 Attendance policy configuration (Alternative implementation). V1: [V1-WF-069](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-069), [V1-WF-058](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-058), [V1-WF-059](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-059), [V1-WF-071](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-071). V2: [ST-16](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-16), [ST-17](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-17), [ST-37](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-37), [BZ-01](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#BZ-01).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Add an attendance policy"]:::v1
  a1["Deferred: Geofence setting is unused"]:::g
  a0 --> a1
  a2["V1: Register and activate an employee"]:::v1
  a1 --> a2
  a3["V1: Employee persona clocks in"]:::v1
  a2 --> a3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0{"Decision: MOD-031 and SUB-0046 active"}:::d
  b1["V2: Save attendance policy"]:::v2
  b0 --> b1
  b2["V2: Save minimum employee"]:::v2
  b1 --> b2
  b3["Blocked: Employee stays Pending and readiness fails"]:::r
  b2 --> b3
  b4["Deferred: Intended: active minimum employee"]:::g
  b3 --> b4
  b5["V2: Clock in with access checks"]:::v2
  b4 --> b5
  b6{"Decision: Coordinates when location is required"}:::d
  b5 --> b6
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Policy | Attendance policies → Add policy → Create | Attendance setup → Save policy |
| Employee | Employees → Add employee → Create → Activate | Attendance setup → Minimum employee → Save employee |
| Clock | Clock in/out → CLOCK IN | Home → Clock status → CLOCK IN |

### D. Newly introduced decision points

- Whether location is required

### E. Preserved existing functionality

- Harborline policy and employee forms remain.

### F. Additional validation and recovery steps

- Clock-in checks account, tenant, membership, workspace, permission, entitlement, module, and submodule state.
- Coordinates are range-checked.

### G. Cross-actor handoffs

- HO-11

### H. Known remaining limitations

- [LIM-01](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-01) Attendance minimum employee is stored as Pending: Save employee on Attendance setup requests ACTIVE, but the shared record builder always stores a new employee as PENDING. The table shows PENDING. The first administrator has no control to activate that employee.
- [LIM-16](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-16) Attendance policy form limits: Site timezone offers only Asia/Dhaka. Save policy always creates a new policy record. Allow correction and Expected sequence rules are stored but not read by later operations.
- [LIM-02](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-02) Operational sign-in always opens the reservation workspace: After an effective grant, sign-in navigates every operational user to /reservations. A user without reservations.manage sees 403 Forbidden.
- [LIM-25](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-25) Human resources module has no setup path for a new tenant: MOD-029 can be entitled and activated, but the role editor offers no workforce permissions and the first administrator cannot open /m/employees.


## BA-11 Readiness and workspace activation

Go-live is an explicit decision based on verified setup.

Area: FE-030 Operational readiness (Newly introduced). V1: None. V2: [ST-30](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-30), [ST-31](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-31), [RC-05](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#RC-05).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["Deferred: No readiness check"]:::g
  a1["V1: Operations are available immediately"]:::v1
  a0 --> a1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Open Readiness"]:::v2
  b1{"Decision: Every applicable check passes"}:::d
  b0 --> b1
  b2["V2: Fix failed checks and Recheck"]:::v2
  b1 --> b2
  b3["V2: Mark ready"]:::v2
  b2 --> b3
  b4{"Decision: Readiness still matches the fingerprint"}:::d
  b3 --> b4
  b5["V2: Activate workspace"]:::v2
  b4 --> b5
  b6["Blocked: Stale readiness cannot be re-marked from the screen"]:::r
  b5 --> b6
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Check | Not available | Readiness → Failed only |
| Fix | Not available | Fix <check> → correct record → Recheck |
| Ready | Not available | Mark ready → confirm |
| Activate | Not available | Activate workspace → confirm |

### D. Newly introduced decision points

- Whether to mark ready
- Whether to activate

### E. Preserved existing functionality

- No V1 counterpart.

### F. Additional validation and recovery steps

- Activation rechecks readiness.
- Each check names an owner.

### G. Cross-actor handoffs

- Checks owned by the platform administrator require that actor

### H. Known remaining limitations

- [LIM-07](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-07) Stale readiness cannot be marked ready again from the screen: When a workspace is READY and a record later changes, the screen says Mark ready again before activation but shows only Activate workspace, which is refused.
- [LIM-17](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-17) Setup links point to pages the first administrator cannot open: Open setup for MOD-048 goes to /m/users and for MOD-029 to /m/employees. The Active tenant readiness fix goes to /m/tenants. The first administrator receives 403 Forbidden on those pages.
- [LIM-18](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-18) Business lifecycle status stays Setup: Workspace activation sets workspaceState to ACTIVE but leaves the business status at SETUP.
- [LIM-39](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-39) Adding a module to an active workspace: An active workspace cannot be replaced by a template or blank start. Open proposed changes opens the builder, where a module can be added and activated. Readiness then reports Configuration changed after activation if new checks fail, while the workspace stays Active.


## BA-12 Employee invitation and role assignment

Employees join through their own acceptance and receive access only after a role is assigned.

Area: FE-027 Invitation lifecycle (Enhanced). V1: [V1-WF-057](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-057), [V1-WF-060](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-060), [V1-WF-061](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-061). V2: [ST-29](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-29), [ST-32](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-32), [ST-33](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-33), [ST-34](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-34), [ST-35](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#ST-35).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Create a role"]:::v1
  a1["Deferred: Role permissions are not enforced"]:::g
  a0 --> a1
  a2["V1: Create user with Send invite"]:::v1
  a1 --> a2
  a3["V1: Administrator clicks Activate"]:::v1
  a2 --> a3
  a4["Deferred: The new user cannot be selected"]:::g
  a3 --> a4
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Create a role in the role editor"]:::v2
  b1{"Decision: Workspace is ACTIVE"}:::d
  b0 --> b1
  b2["V2: Create user and Send invitation"]:::v2
  b1 --> b2
  b3["V2: Employee accepts the invitation"]:::v2
  b2 --> b3
  b4{"Decision: Role assigned"}:::d
  b3 --> b4
  b5["V2: Administrator assigns the role"]:::v2
  b4 --> b5
  b6["V2: Employee signs in with role permissions"]:::v2
  b5 --> b6
  b7["Blocked: Non-reservation roles land on 403"]:::r
  b6 --> b7
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Role | Roles & permissions → Create role → Create | Roles & permissions → role editor → Save role |
| User | Users → Create user → Create | Operational users → Create user |
| Invite | Create user stores INVITED | Intended role, Invitation scope → Send invitation |
| Accept | Administrator clicks Activate | Open simulated operational invitation → Accept invitation |
| Grant | Roles chosen on the user form | Assign role → Confirm |
| Sign in | Not available | Demo tools → Sign in |

### D. Newly introduced decision points

- Intended role and scope
- When to assign the role

### E. Preserved existing functionality

- The Harborline user and role forms remain.

### F. Additional validation and recovery steps

- Invitations require an active workspace.
- Expired or revoked invitations can be resent (RC-02).

### G. Cross-actor handoffs

- HO-06
- HO-07
- HO-08

### H. Known remaining limitations

- [BUG-009](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-009) Operational invitation acceptance: The operational user record stores a credential field in plaintext. Sign-in compares that field directly.
- [LIM-10](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-10) Invitation acceptance errors replace the form: If the two demo credentials differ, the acceptance form is replaced by an error alert. The user must reload the invitation link.
- [LIM-11](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-11) Resending an open operational invitation leaves the previous link usable: Resend on an Invited operational account creates a new invitation without closing the earlier INVITED invitation. Acceptance checks the invitation token and the account state, so the earlier link can still be accepted.
- [LIM-13](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-13) Operational account defaults: If Linked employee is empty, Create user links the first employee in the business. If Intended role is empty, Send invitation uses the first company role containing attendance.clock.execute. The email field starts with a sample address.
- [LIM-02](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-02) Operational sign-in always opens the reservation workspace: After an effective grant, sign-in navigates every operational user to /reservations. A user without reservations.manage sees 403 Forbidden.
- [LIM-06](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-06) First administrator cannot suspend or restore operational users: Suspend and Restore on Operational users require core.user.manage. The first administrator holds only core.user.create, so both actions are refused.


## BA-13 Data scope and option lists

Stronger isolation introduced regressions in three Harborline forms.

Area: FE-029 Data scope and isolation (Partially enhanced). V1: [V1-WF-092](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-092), [V1-WF-101](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-101), [V1-WF-102](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-102). V2: [AC-14.6](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-14.6), [AC-22.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-22.2), [AC-22.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-22.3).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Open a form"]:::v1
  a1["V1: Option lists show company and site records"]:::v1
  a0 --> a1
  a2["V1: Choose a site or meeting room and save"]:::v1
  a1 --> a2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Open a form"]:::v2
  b1{"Decision: Option lists filtered by the actor’s record scope"}:::d
  b0 --> b1
  b2["Blocked: Employee site and location lists are empty"]:::r
  b1 --> b2
  b3["Blocked: Meeting room list is empty, so no room can be booked"]:::r
  b2 --> b3
  b4["Blocked: Action-item assignees limited to the organizer"]:::r
  b3 --> b4
  b5["V2: Cross-business records stay hidden"]:::v2
  b4 --> b5
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Service request | Choose Site and Location → Create | Site and Location show No data |
| Meeting | Optionally choose Meeting room → Create meeting | Meeting room shows No data |
| Action item | Assign to an employee | Only the organizer is listed |

### D. Newly introduced decision points

- None.

### E. Preserved existing functionality

- List visibility for Harborline personas is unchanged.

### F. Additional validation and recovery steps

- Business isolation is added.

### G. Cross-actor handoffs

- None.

### H. Known remaining limitations

- [BUG-003](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-003) Create meeting: The room list shows No data. A room booking and the overlap check cannot be completed.
- [BUG-004](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-004) Service request create: Site and Location lists show No data. Location is required, so the employee form cannot be saved. Asset scan can still create a request.
- [BUG-005](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-005) Meeting detail action items: The assignee list contains only HL-010 Arif Hossain. An action item can be converted only for the organizer.


## BA-14 Integration setup

A state-handling fix completes three integration flows.

Area: FE-040 Integration setup completion (Enhanced). V1: [V1-WF-115](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-115), [V1-WF-116](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-116), [V1-WF-117](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-117). V2: [AC-24.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-24.2), [AC-24.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-24.3), [AC-24.4](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-24.4).

### A. Original V1 flowchart

```mermaid
flowchart TD
  a0["V1: Choose a connector and Save and continue"]:::v1
  a1["Blocked: Wizard returns to Choose connector"]:::r
  a0 --> a1
  a2["V1: Finish from Connected apps"]:::v1
  a1 --> a2
  a3["V1: Create an API client or webhook"]:::v1
  a2 --> a3
  a4["Blocked: Secret dialog never appears"]:::r
  a3 --> a4
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### B. Enhanced V2 flowchart

```mermaid
flowchart TD
  b0["V2: Choose a connector and Save and continue"]:::v2
  b1["V2: Wizard continues to Test connection"]:::v2
  b0 --> b1
  b2["V2: Create an API client or webhook"]:::v2
  b1 --> b2
  b3["V2: Secret dialog appears"]:::v2
  b2 --> b3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

### C. Side-by-side screen-level action sequences

| Step | V1 | V2 |
| --- | --- | --- |
| Wizard | Save and continue resets the wizard | Save and continue advances |
| API client | No secret shown | Copy the client secret now |
| Webhook | No secret shown | Signing secret |

### D. Newly introduced decision points

- None.

### E. Preserved existing functionality

- All integration screens are unchanged in code.

### F. Additional validation and recovery steps

- The page keeps its state after saving.

### G. Cross-actor handoffs

- None.

### H. Known remaining limitations

- None recorded.
