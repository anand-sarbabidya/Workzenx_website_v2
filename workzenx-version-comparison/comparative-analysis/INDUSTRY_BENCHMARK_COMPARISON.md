# Industry benchmark comparison

[Master index](../MASTER_INDEX.html) · [V1 guide](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html) · [V2 guide](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Interactive comparison](WORKZENX_V1_VS_V2_COMPARISON.html)

This document uses evidence already recorded in the WorkzenX research. Each comparison covers one principle. It does not claim that any vendor follows the same complete onboarding sequence as WorkzenX, and it does not describe vendor limitations beyond what the cited source states.

Industry nodes are labeled Industry and drawn with a dashed outline.

Products cited: ALICE, Apaleo, AppSheet, Cloud Identity and Google Workspace, Cloudbeds, Deputy, Dynamics 365, Dynamics 365 Finance, Dynamics 365 customer engagement, Google Workspace, Guestline Evo, Guestline PMS Rezlynx, Homebase, Jibble, Jira, Microsoft 365, Microsoft Entra ID, NetSuite, OPERA Cloud, OPERA Cloud Property Management, Odoo, Okta, Optii, Oracle OPERA Cloud, Power Platform, Process Street, SAP BTP, SAP Central Business Configuration, SAP S/4HANA Cloud Public Edition, SAP SuccessFactors, Salesforce, SiteMinder, Xero, Zoho People, monday.com.

| ID | Principle area | Reference products | V2 status |
| --- | --- | --- | --- |
| BM-01 | Customer container and registration | SAP BTP and Google Workspace | Implemented and runtime-verified (WF-03, WF-07). |
| BM-02 | Entitlement separate from activation | SAP BTP and Microsoft 365 | Partially implemented. Initial entitlement works; a second later grant is lost (BUG-016) and withdrawal is unavailable (LIM-08). |
| BM-03 | Initial administrator authority | SAP SuccessFactors | Implemented and runtime-verified (WF-04, WF-05). |
| BM-04 | Invitation acceptance | Odoo, monday.com, Xero, and Microsoft Entra ID | Implemented and runtime-verified (WF-16), with BUG-009, LIM-11, and LIM-28. |
| BM-05 | Sign-in and account states | Okta and Google Workspace | Partially implemented, with BUG-006, BUG-010, BUG-012, and LIM-06. |
| BM-06 | Company and organization structure | Zoho People, Odoo, and SAP S/4HANA Cloud | Implemented and runtime-verified (WF-08, WF-10). |
| BM-07 | Multiple businesses and context switching | Deputy, Odoo, and Power Platform | Implemented for the first administrator. WF-19 and WF-65 passed; SB-05 still requires additional evidence. LIM-04, LIM-20, and LIM-36 remain. |
| BM-08 | Templates and drafts | monday.com, Jira, and AppSheet | Implemented and runtime-verified (WF-11, WF-12), with BUG-018. |
| BM-09 | Selecting a subset of the product | Dynamics 365 and SAP Central Business Configuration | Implemented and runtime-verified (WF-13), with LIM-25. |
| BM-10 | Module dependencies | Odoo | Implemented and runtime-verified (WF-13, SB-06). |
| BM-11 | Turning services off | Google Workspace and Microsoft 365 | Implemented for attendance and housekeeping cleaning (WF-33, CP-09). |
| BM-12 | Configurable roles | Cloudbeds, SAP SuccessFactors, and Salesforce | Partially implemented (WF-62), with LIM-14, LIM-34, and LIM-41. |
| BM-13 | Scope and isolation | Power Platform and monday.com | Isolation implemented (WF-19, WF-65); regressions BUG-003, BUG-004, and BUG-005 remain. |
| BM-14 | Employee record separate from login | Odoo, Deputy, Homebase, and Jibble | Implemented for hotels; blocked for attendance-only (LIM-01). |
| BM-15 | Location-aware clocking | Homebase and Jibble | Implemented in source; the policy form is limited by LIM-16. |
| BM-16 | Property and business date | Oracle OPERA Cloud | Implemented and runtime-verified (WF-15). |
| BM-17 | Room inventory and amenities | Oracle OPERA Cloud and Cloudbeds | Implemented and runtime-verified (WF-15). |
| BM-18 | Rate plans and availability | Oracle OPERA Cloud, Apaleo, Cloudbeds, and SiteMinder | Implemented and runtime-verified (WF-15), with BUG-014. |
| BM-19 | Hotel operating policies | Oracle OPERA Cloud and Cloudbeds | Configuration implemented; consumption is outside the simulation. |
| BM-20 | Housekeeping configuration | Guestline Rezlynx, Optii, Cloudbeds, and Oracle OPERA Cloud | Implemented and runtime-verified (WF-20, WF-36). |
| BM-21 | Readiness and activation | SAP Central Business Configuration and AppSheet | Implemented and runtime-verified (WF-14, WF-15), with LIM-07. |
| BM-22 | Naming the failed check | Google Workspace | Implemented and runtime-verified (WF-31, WF-33). |
| BM-23 | Extending an existing configuration | SAP Central Business Configuration | Partially implemented, with BUG-016 and LIM-39. |

## BM-01 Customer container and registration

Area: FE-003 Customer registration. Reference: SAP BTP and Google Workspace.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Provision tenant stores one tenant record with company name, contact email, region, and plan. | SAP BTP: global account represents the contract. Subaccounts hold applications, members, and entitlements. Accounts are independent of user accounts. Google: the account corresponds to a tenant, not a user. | Register customer is a three-step wizard that creates the tenant, records its entitlement, and issues the first-administrator invitation in one operation. The legacy Provision tenant link remains in the Harborline demonstration. |

**V1**

```mermaid
flowchart TD
  a0["V1: Provision tenant stores one tenant record with company name, contact email, region, and plan."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: SAP BTP: global account represents the contract"]:::i
  i1["Industry: Subaccounts hold applications, members, and entitlements"]:::i
  i0 --> i1
  i2["Industry: Accounts are independent of user accounts"]:::i
  i1 --> i2
  i3["Industry: Google: the account corresponds to a tenant, not a user"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Register customer is a three-step wizard that creates the tenant, records its entitlement, and issues the fir…"]:::v2
  b1["Blocked: Remaining: BUG-015"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | The customer container is distinct from a user account. |
| Business problem addressed | A registered tenant was an isolated record with no administrator and no entitlement. |
| What workzenX adopted | A tenant record separate from the administrator account. |
| What workzenX adapted | Registration also records entitlement and issues the first-administrator invitation in the same operation. |
| Where workzenX differs | WorkzenX has no directory layer and uses a single tenant with businesses beneath it. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-03, WF-07). |

Sources:

- [SEB-SRC-029](https://help.sap.com/docs/BTP/df50977d8bfa4c9a8a063ddb37113c43/2db81f42f5194454beecde6cd4994dda.html) SAP BTP, Setting up your account model: Global account is the contract. Directories organize subaccounts. Subaccounts hold applications, members, authorizations, and entitlements
- [SEB-SRC-030](https://help.sap.com/doc/bd6250c40c9c4c5391e3009a6f26dc3b/Cloud/en-US/SAP_Cloud_Platform.pdf) SAP BTP, Basic platform concepts, official platform PDF: Subaccounts are independent. Global accounts and subaccounts are independent of user accounts. Entitlements are service plans
- [SEB-SRC-004](https://docs.cloud.google.com/architecture/identity/overview-google-authentication) Cloud Identity and Google Workspace, Overview of Google identity management: Account corresponds to a tenant and is not a user account. Shared platform. User in one OU. Groups recommended for access

Research references:

- `SEB-PRN-001` Keep the customer container distinct from a user account
- `FEAT-00216` Onboard a tenant (PROPOSED)


## BM-02 Entitlement separate from activation

Area: FE-005 Commercial entitlement. Reference: SAP BTP and Microsoft 365.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Plans list included modules and each seeded module carries an entitled flag. No screen grants an entitlement. | SAP BTP: entitlements managed at the global account. Subaccounts consume those entitlements. Microsoft 365: a user can be added without a license. Apps can be turned on or off inside a license. | Entitlement is recorded at registration and can be extended later with Grant module. Granting does not activate the module. A second later grant is lost (BUG-016) and withdrawal is unavailable (LIM-08). |

**V1**

```mermaid
flowchart TD
  a0["V1: Plans list included modules and each seeded module carries an entitled flag. No screen grants an entitlement."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: SAP BTP: entitlements managed at the global account"]:::i
  i1["Industry: Subaccounts consume those entitlements"]:::i
  i0 --> i1
  i2["Industry: Microsoft 365: a user can be added without a license"]:::i
  i1 --> i2
  i3["Industry: Apps can be turned on or off inside a license"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Entitlement is recorded at registration and can be extended later with Grant module. Granting does not activa…"]:::v2
  b1["Blocked: Remaining: BUG-016, LIM-08"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | What a customer may use is separate from what is switched on. |
| Business problem addressed | Entitlement was display-only seed data. |
| What workzenX adopted | Entitlement is recorded before activation and does not activate anything. |
| What workzenX adapted | Entitlement is a list of modules on the tenant, extended with a reason. |
| Where workzenX differs | WorkzenX does not model quotas or per-user licenses. |
| Is the V2 behavior implemented? | Partially implemented. Initial entitlement works; a second later grant is lost (BUG-016) and withdrawal is unavailable (LIM-08). |

Sources:

- [SEB-SRC-033](https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/c8248745dde24afb91479361de336111.html) SAP BTP, Managing entitlements and quotas: Entitlements managed at global account and consumed by subaccounts
- [SEB-SRC-014](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/add-users) Microsoft 365, Add users and assign licenses: Account required. License and apps. User can be added without an available license. Synced users need licenses. Unlicensed migrated mailbox disabled after 30 days
- [SEB-SRC-015](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users) Microsoft 365, Assign or unassign licenses: Apps and services can be turned on or off inside a license. Exchange data held 30 days after license removal. OneDrive not deleted by license removal alone

Research references:

- `PX-SOL-001` A customer can be given a module they are not allowed to use, or a module can be activated without its dependency
- `SEB-PRN-002` Keep entitlement, sign-in, membership, module availability, and role as separate checks
- `FEAT-00219` Record customer module entitlement (PROPOSED)


## BM-03 Initial administrator authority

Area: FE-006 First administrator onboarding. Reference: SAP SuccessFactors.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| No first-administrator concept. The visitor selects the Company Admin persona. | A super administrator exists before role-based permissions. After enablement only super administrators can log in. Permission roles are then assigned to populations. | The invited first administrator accepts through a simulated invitation link, sets a demo credential, and signs in with setup-only permissions. |

**V1**

```mermaid
flowchart TD
  a0["V1: No first-administrator concept. The visitor selects the Company Admin persona."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: A super administrator exists before role-based permissions"]:::i
  i1["Industry: After enablement only super administrators can log in"]:::i
  i0 --> i1
  i2["Industry: Permission roles are then assigned to populations"]:::i
  i1 --> i2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: The invited first administrator accepts through a simulated invitation link, sets a demo credential, and sign…"]:::v2
  b1["Blocked: Remaining: LIM-10, LIM-35"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | An initial administrator sets up access for everyone else. |
| Business problem addressed | There was no way for a customer’s own administrator to enter the product. |
| What workzenX adopted | A designated first administrator performs setup. |
| What workzenX adapted | The first administrator receives only setup permissions and grants configuration authority explicitly. |
| Where workzenX differs | WorkzenX does not use the SuccessFactors population model. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-04, WF-05). |

Sources:

- [SEB-SRC-028](https://help.sap.com/doc/f9186ad17db5498a964ed12c847a6770/2611/en-US/SF_RBP_Impl.pdf) SAP SuccessFactors, Implementing Role-Based Permissions, 2611: Permission role, access population, target population, role assignment. Super administrator before RBP. After enablement only super administrators can log in

Research references:

- `SEB-PRN-013` A pending invitee does not receive operational rights
- `PX-SOL-003` An invited person is treated as an active operator


## BM-04 Invitation acceptance

Area: FE-027 Invitation lifecycle. Reference: Odoo, monday.com, Xero, and Microsoft Entra ID.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Create user stores INVITED and the administrator activates the record. | Administrator invites a person by email. Invitation remains pending. Invitee accepts. Account becomes active. Pending invitations can be resent. | Operational invitations carry a business, intended role, and scope. They can be resent, cancelled, revoked, or expired, and the employee accepts through a link. |

**V1**

```mermaid
flowchart TD
  a0["V1: Create user stores INVITED and the administrator activates the record."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Administrator invites a person by email"]:::i
  i1["Industry: Invitation remains pending"]:::i
  i0 --> i1
  i2["Industry: Invitee accepts"]:::i
  i1 --> i2
  i3["Industry: Account becomes active"]:::i
  i2 --> i3
  i4["Industry: Pending invitations can be resent"]:::i
  i3 --> i4
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Operational invitations carry a business, intended role, and scope. They can be resent, cancelled, revoked, o…"]:::v2
  b1["Blocked: Remaining: BUG-009, LIM-10, LIM-11, LIM-13"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | A pending invitee does not receive operational rights. |
| Business problem addressed | Invitations were a status label. |
| What workzenX adopted | Invitation, acceptance, and resend. |
| What workzenX adapted | Acceptance activates the account, and the role is assigned in a separate administrator step. |
| Where workzenX differs | Invitations are simulated in the browser. Operational invitations have no timed expiry. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-16), with BUG-009, LIM-11, and LIM-28. |

Sources:

- [PX-SRC-002](https://www.odoo.com/documentation/20.0/applications/general/users.html) Odoo, Users: A user is invited by email and must accept to create a login. Access rights follow installed apps. A user can belong to one or more companies. Archive deactivates the user. Unconfirmed invitation can be resent. Confirmed user can receive password reset.
- [PX-SRC-012](https://support.monday.com/hc/en-us/articles/360002430099-How-to-invite-users-to-join-an-account) monday.com, Invite users: Users join by invitation or authorized domain. Pending invitation is not full activation. Pending invitations unused for 90 days are deleted. Invitation can be resent or cancelled.
- [PX-SRC-022](https://central.xero.com/s/article/Add-a-new-user-to-your-organisation) Xero, Add a new user: An organisation user is invited with a role. The invite expires after 14 days and can be resent. The invitee must accept or decline.
- [SEB-SRC-016](https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users) Microsoft Entra ID, Create, invite, and delete users: Account enabled. Guest invitation and PendingAcceptance. Resend. Deleted user recoverable 30 days. License freed on delete

Research references:

- `PX-SOL-003` An invited person is treated as an active operator
- `SEB-PRN-013` A pending invitee does not receive operational rights
- `FEAT-00218` Invite a user into a tenant and business (PROPOSED)


## BM-05 Sign-in and account states

Area: FE-008 Authentication and session behavior. Reference: Okta and Google Workspace.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| No sign-in. Identity is chosen in the Actor selector and restored on the next visit. | Okta: staged, pending, active, suspended, deactivated states. Suspension removes access and keeps memberships. Google: suspension blocks access and keeps data. Restore is available. | A simulated Sign in page creates a first-administrator or operational session. Persona switching remains for the demonstration. There is no Sign out control, and an unresolved session falls back to a demonstration persona. |

**V1**

```mermaid
flowchart TD
  a0["V1: No sign-in. Identity is chosen in the Actor selector and restored on the next visit."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Okta: staged, pending, active, suspended, deactivated states"]:::i
  i1["Industry: Suspension removes access and keeps memberships"]:::i
  i0 --> i1
  i2["Industry: Google: suspension blocks access and keeps data"]:::i
  i1 --> i2
  i3["Industry: Restore is available"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: A simulated Sign in page creates a first-administrator or operational session. Persona switching remains for…"]:::v2
  b1["Blocked: Remaining: BUG-006, BUG-009, BUG-010, BUG-011"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Account state controls access, and suspension preserves data. |
| Business problem addressed | Anyone could act as any persona without credentials. |
| What workzenX adopted | Credentials are checked and inactive accounts are refused. |
| What workzenX adapted | Sign-in is a simulated browser session. |
| Where workzenX differs | There is no identity provider, no sign-out, and the first administrator cannot suspend operational users. |
| Is the V2 behavior implemented? | Partially implemented, with BUG-006, BUG-010, BUG-012, and LIM-06. |

Sources:

- [PX-SRC-010](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-end-user-states.htm) Okta, User account status: States include Staged, Pending user action, Active, Recovery, Suspended, and Deactivated. Suspension keeps app assignments. Deactivation removes app assignments and the password.
- [PX-SRC-011](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-suspend.htm) Okta, Suspend and unsuspend users: Suspended users lose access. App and group memberships are kept and restored on unsuspend.
- [SEB-SRC-006](https://knowledge.workspace.google.com/admin/users/suspend-a-user-temporarily) Google Workspace, Suspend a user temporarily: Suspension blocks access, keeps data, and remains charged. Restore is available
- [SEB-SRC-001](https://knowledge.workspace.google.com/admin/users/add-an-account-for-a-new-user) Google Workspace, Add an account for a new user: Domain-verified add, email-verified invitation, license block, 24-hour service delay, 48-hour password link, 20-day restore for data transfer

Research references:

- `PX-SOL-004` Account status, module activation, workspace membership, and role are collapsed into one access flag
- `PX-SOL-005` Suspension and deactivation are treated as deletion
- `SEB-PRN-009` Preserve history when access is suspended or deactivated


## BM-06 Company and organization structure

Area: FE-009 Company setup. Reference: Zoho People, Odoo, and SAP S/4HANA Cloud.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Company setup edits the seeded Harborline company. Saved values are not used elsewhere. | Zoho People: legal entities, business units, and divisions in one account. Odoo: companies and branches are distinct. SAP: company code is an independent accounting unit. | A new tenant’s administrator creates the company profile after tenant activation. The profile gates business creation, and Enable organization structure gates site creation. The scope chip shows the saved company name. |

**V1**

```mermaid
flowchart TD
  a0["V1: Company setup edits the seeded Harborline company. Saved values are not used elsewhere."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Zoho People: legal entities, business units, and divisions in one account"]:::i
  i1["Industry: Odoo: companies and branches are distinct"]:::i
  i0 --> i1
  i2["Industry: SAP: company code is an independent accounting unit"]:::i
  i1 --> i2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: A new tenant’s administrator creates the company profile after tenant activation. The profile gates business…"]:::v2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Legal identity and operating structure are distinct. |
| Business problem addressed | Company setup was a static form with no downstream effect. |
| What workzenX adopted | An optional legal entity and an organization structure switch. |
| What workzenX adapted | The switch gates site creation. |
| Where workzenX differs | WorkzenX does not model accounting or tax behavior for legal entities. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-08, WF-10). |

Sources:

- [SRC-000537](https://help.zoho.com/portal/en/kb/people/administrator-guide/settings/manage-accounts/articles/organization-structure-zoho-people) Zoho People, Organization Structure: Documents legal entities, business units, and divisions in one Zoho People account, and the steps to enable the structure and tag those entities to an employee.
- [PX-SRC-003](https://www.odoo.com/documentation/20.0/applications/general/companies.html) Odoo, Companies: A company is an independent business entity with its own legal identity. Branches are subdivisions under a parent company. Independent subsidiaries should be companies, not branches. A parent company cannot later be converted into a branch.
- [SEB-SRC-023](https://help.sap.com/docs/SAP_S4HANA_CLOUD_PE/7b24a64d9d0941bda1afa753263d9e39/838ac95360267214e10000000a174cb4.html) SAP S/4HANA Cloud Public Edition, Organizational structure help, client and company code: Client generally represents a group. Company code is an independent accounting unit
- [SEB-SRC-013](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/organization-administration/organizations-organizational-hierarchies) Dynamics 365 Finance, Organizations and organizational hierarchies overview: Company is the current legal entity and data-security boundary. Operating units. Shared master data. Establishments from 10.0.48

Research references:

- `FEAT-00119` Enable organization structure inside one account (VERIFIED)
- `PX-SOL-002` Company, legal entity, branch, business, and workspace are treated as the same record
- `SEB-PRN-005` Keep legal or accounting identity distinct from the operating workspace


## BM-07 Multiple businesses and context switching

Area: FE-012 Multi-business operation. Reference: Deputy, Odoo, and Power Platform.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Multiple properties are sites of the single Harborline company. | Deputy: add another business from the global profile. Switch between businesses. Odoo: records can be company-specific. Power Platform: apps connect only inside their environment. | Each business has its own sites, draft, active modules, roles, and readiness. The Switch business selector changes context and warns about unsaved edits. |

**V1**

```mermaid
flowchart TD
  a0["V1: Multiple properties are sites of the single Harborline company."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Deputy: add another business from the global profile"]:::i
  i1["Industry: Switch between businesses"]:::i
  i0 --> i1
  i2["Industry: Odoo: records can be company-specific"]:::i
  i1 --> i2
  i3["Industry: Power Platform: apps connect only inside their environment"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Each business has its own sites, draft, active modules, roles, and readiness. The Switch business selector ch…"]:::v2
  b1["Blocked: Remaining: LIM-04, LIM-20, LIM-36, LIM-41"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Each business keeps its own records and the user selects a context. |
| Business problem addressed | One company-wide configuration applied to every property. |
| What workzenX adopted | Business creation and a business switcher. |
| What workzenX adapted | Each business has its own draft, active modules, roles, and readiness. |
| Where workzenX differs | An operational account belongs to only one business. |
| Is the V2 behavior implemented? | Implemented for the first administrator. WF-19 and WF-65 passed; SB-05 still requires additional evidence. LIM-04, LIM-20, and LIM-36 remain. |

Sources:

- [SRC-000540](https://help.deputy.com/hc/en-au/articles/5024207981199-Add-another-business-in-Deputy) Deputy, Add another business in Deputy: Documents adding another Deputy business from the global profile and switching between businesses. The country selected at creation cannot later be changed.
- [PX-SRC-004](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) Odoo, Multi-company: Several companies can share one database. Records can be shared or company-specific. A new company does not automatically receive a warehouse.
- [SEB-SRC-017](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview) Power Platform, Environments overview: Environment under Entra tenant, geo-bound. App connects only inside the environment. Environment role does not grant database access. Default environment per tenant

Research references:

- `FEAT-00184` Add another business to an account (VERIFIED)
- `FEAT-00235` Select an authorized business context after sign-in (PROPOSED)
- `PX-SOL-010` A new business in an existing tenant inherits another business's modules


## BM-08 Templates and drafts

Area: FE-014 Industry templates. Reference: monday.com, Jira, and AppSheet.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| No templates. | monday.com: save a workspace as a template. Apply the template to create a new workspace. Jira: edits stay draft until published. AppSheet: some features wait for deployment. | Published Hotel and Attendance only templates can be previewed and copied into an editable draft. The platform administrator can author and publish more templates. Restaurant and Software are preview-only. |

**V1**

```mermaid
flowchart TD
  a0["V1: No templates."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: monday.com: save a workspace as a template"]:::i
  i1["Industry: Apply the template to create a new workspace"]:::i
  i0 --> i1
  i2["Industry: Jira: edits stay draft until published"]:::i
  i1 --> i2
  i3["Industry: AppSheet: some features wait for deployment"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Published Hotel and Attendance only templates can be previewed and copied into an editable draft. The platfor…"]:::v2
  b1["Blocked: Remaining: BUG-018"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Draft or template configuration stays separate from the live workspace. |
| Business problem addressed | Every setup would otherwise be assembled from scratch. |
| What workzenX adopted | Templates are copied and edits are held in a draft. |
| What workzenX adapted | The copy never activates modules; activation is a later per-module step. |
| Where workzenX differs | Templates carry module selections only. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-11, WF-12), with BUG-018. |

Sources:

- [PX-SRC-013](https://support.monday.com/hc/en-us/articles/28869384701586-Workspace-settings-and-customization) monday.com, Workspace settings: A workspace can be saved as a template. Only Main boards are carried over. Applying a template creates a new workspace from the Template Center.
- [PX-SRC-019](https://support.atlassian.com/jira-software-cloud/docs/how-to-create-workflows/) Jira, Create workflows for business spaces: A workflow has statuses and transitions. Edits stay draft until published. Publishing a new workflow can migrate existing work items. A shared workflow change affects every space that uses it.
- [SEB-SRC-007](https://support.google.com/appsheet/answer/10104495) AppSheet, Deploy: The Essentials: Some features wait for deployment. Pause, undeploy to prototype, delete

Research references:

- `PX-SOL-006` A template change rewrites a live workspace without a decision
- `SEB-PRN-007` Keep draft or template configuration separate from the live workspace


## BM-09 Selecting a subset of the product

Area: FE-016 Management system selection. Reference: Dynamics 365 and SAP Central Business Configuration.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| No management-system selection. | Dynamics 365: choose one, some, or all applications. SAP: scope by processes and capabilities. Scenarios depend on licenses. | Solution builder offers Hotel Property Management, Attendance, and Human resources. Unentitled systems are disabled. Selecting a system adds its modules to the draft. |

**V1**

```mermaid
flowchart TD
  a0["V1: No management-system selection."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Dynamics 365: choose one, some, or all applications"]:::i
  i1["Industry: SAP: scope by processes and capabilities"]:::i
  i0 --> i1
  i2["Industry: Scenarios depend on licenses"]:::i
  i1 --> i2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Solution builder offers Hotel Property Management, Attendance, and Human resources. Unentitled systems are di…"]:::v2
  b1["Blocked: Remaining: LIM-25"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | A customer can select less than the full catalog. |
| Business problem addressed | Customers could not choose a subset of the product. |
| What workzenX adopted | System and module selection. |
| What workzenX adapted | Unentitled systems are disabled in the builder. |
| Where workzenX differs | The catalog has three systems, and HR has no setup path on a new tenant. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-13), with LIM-25. |

Sources:

- [SEB-SRC-011](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index) Dynamics 365, What is Dynamics 365?: Choose one, some, or all applications
- [SEB-SRC-024](https://help.sap.com/doc/sap-central-business-configuration-overview/SHIP3.0/en-US/SAP_Central_Business_Configuration_Overview.pdf) SAP Central Business Configuration, Overview, December 2026: Scope by countries, languages, processes, and capabilities. Organizational structure. Draft and checks. License-dependent scenarios. Scope extension. One-time fiscal year and group currency on the activity description in the recovered overview text

Research references:

- `SEB-PRN-004` Allow a smaller selection than the full catalog


## BM-10 Module dependencies

Area: FE-018 Optional and mandatory dependencies. Reference: Odoo.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| No module dependency model. | Install an app. Required dependencies are installed. Uninstalling deletes the app’s records. Dependent apps can be uninstalled too. | The catalog records required and optional dependencies. Save draft refuses missing required dependencies, activation requires them to be active, and deactivation is refused while dependents are active. |

**V1**

```mermaid
flowchart TD
  a0["V1: No module dependency model."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Install an app"]:::i
  i1["Industry: Required dependencies are installed"]:::i
  i0 --> i1
  i2["Industry: Uninstalling deletes the app’s records"]:::i
  i1 --> i2
  i3["Industry: Dependent apps can be uninstalled too"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: The catalog records required and optional dependencies. Save draft refuses missing required dependencies, act…"]:::v2
  b1["Blocked: Remaining: BUG-018"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Required dependencies are checked before activation. |
| Business problem addressed | A module could be switched on without the modules it relies on. |
| What workzenX adopted | Dependency checks and an action to add required dependencies. |
| What workzenX adapted | WorkzenX blocks deactivation while dependents are active and keeps history. |
| Where workzenX differs | WorkzenX does not delete records or cascade removal. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-13, SB-06). |

Sources:

- [PX-SRC-001](https://www.odoo.com/documentation/20.0/applications/general/apps_modules.html) Odoo, Apps and modules: Installing an app can install required dependencies. Uninstalling an app deletes its records and can uninstall dependent apps. Restaurant requires Point of Sale.

Research references:

- `PX-SOL-001` A customer can be given a module they are not allowed to use, or a module can be activated without its dependency
- `SEB-PRN-008` Check required dependencies before activation
- `DEP-0005` MOD-031 depends on MOD-029 (optional). Fallback: Use the minimum local employee record.


## BM-11 Turning services off

Area: FE-017 Module and submodule activation. Reference: Google Workspace and Microsoft 365.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Module configuration toggles eight company modules. Navigation and operations ignore the status. | Administrator turns a service on or off. Signed-in users have only services turned on. Microsoft 365: apps can be turned off inside a license. Data is retained for a period after license removal. | Modules and submodules are activated per business in dependency order. Clock, correction, and housekeeping cleaning commands check module state. Other Harborline modules remain unenforced. |

**V1**

```mermaid
flowchart TD
  a0["V1: Module configuration toggles eight company modules. Navigation and operations ignore the status."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Administrator turns a service on or off"]:::i
  i1["Industry: Signed-in users have only services turned on"]:::i
  i0 --> i1
  i2["Industry: Microsoft 365: apps can be turned off inside a license"]:::i
  i1 --> i2
  i3["Industry: Data is retained for a period after license removal"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Modules and submodules are activated per business in dependency order. Clock, correction, and housekeeping cl…"]:::v2
  b1["Blocked: Remaining: LIM-32, LIM-40, LIM-17"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Turning a service off removes access to it. |
| Business problem addressed | Deactivating a module did not stop its use. |
| What workzenX adopted | Deactivation stops new actions. |
| What workzenX adapted | Authorized history remains readable. |
| Where workzenX differs | Enforcement covers four mapped commands; other legacy modules are unenforced. |
| Is the V2 behavior implemented? | Implemented for attendance and housekeeping cleaning (WF-33, CP-09). |

Sources:

- [SEB-SRC-002](https://knowledge.workspace.google.com/admin/users/advanced/turn-a-service-on-or-off-for-google-workspace-users) Google Workspace, Turn a service on or off: Signed-in users have only services turned on. Organizational unit or access group. Changes can take up to 24 hours
- [SEB-SRC-015](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users) Microsoft 365, Assign or unassign licenses: Apps and services can be turned on or off inside a license. Exchange data held 30 days after license removal. OneDrive not deleted by license removal alone

Research references:

- `FEAT-00220` Activate or deactivate a module for a business (PROPOSED)
- `PX-DEC-007` When a module is removed, which historical records must remain visible?


## BM-12 Configurable roles

Area: FE-028 Roles and permissions. Reference: Cloudbeds, SAP SuccessFactors, and Salesforce.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Roles store a choice of eight permissions. Access checks use only the fixed persona permissions. | Cloudbeds: create and edit roles and assign privileges. SAP SuccessFactors: permission role and target population. Salesforce: a user requires a profile. | A role editor matrix saves business-scoped roles. An operational user’s permissions come from the assigned role. Removal is unavailable and role deactivation is not enforced for operational users. |

**V1**

```mermaid
flowchart TD
  a0["V1: Roles store a choice of eight permissions. Access checks use only the fixed persona permissions."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Cloudbeds: create and edit roles and assign privileges"]:::i
  i1["Industry: SAP SuccessFactors: permission role and target population"]:::i
  i0 --> i1
  i2["Industry: Salesforce: a user requires a profile"]:::i
  i1 --> i2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: A role editor matrix saves business-scoped roles. An operational user’s permissions come from the assigned ro…"]:::v2
  b1["Blocked: Remaining: LIM-05, LIM-14, LIM-29, LIM-30"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Access follows a configurable role. |
| Business problem addressed | Editing a role changed nothing for any user. |
| What workzenX adopted | A role editor and role assignment. |
| What workzenX adapted | Roles are scoped to one business. |
| Where workzenX differs | The editor covers attendance and hotel permissions only. |
| Is the V2 behavior implemented? | Partially implemented (WF-62), with LIM-14, LIM-34, and LIM-41. |

Sources:

- [SRC-000429](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/218512377-Add-edit-or-delete-roles) Cloudbeds, Add, edit or delete roles: CLM-000369: The roles article documents creating, editing, and deleting roles and assigning privileges. The Roles and Permissions privilege is required.
- [SEB-SRC-028](https://help.sap.com/doc/f9186ad17db5498a964ed12c847a6770/2611/en-US/SF_RBP_Impl.pdf) SAP SuccessFactors, Implementing Role-Based Permissions, 2611: Permission role, access population, target population, role assignment. Super administrator before RBP. After enablement only super administrators can log in
- [PX-SRC-008](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&language=en_US&type=5) Salesforce, Add a single user: Creating a user requires a license with remaining seats, a profile, and optionally a role. The username must be unique across Salesforce orgs.
- [SEB-SRC-032](https://help.sap.com/doc/7c9e0bbbd1664c2581b2038a1c7ae4b3/2608.500/en-US/FSD_CE2608.pdf) SAP S/4HANA Cloud Public Edition, Feature scope description 2608: Business roles, lock and unlock, role templates, deleted business users. Custom workflow steps for legal transactions

Research references:

- `FEAT-00013` Configure roles and permissions (VERIFIED)
- `FEAT-00222` Assign a business-specific role (PROPOSED)
- `PX-SOL-004` Account status, module activation, workspace membership, and role are collapsed into one access flag


## BM-13 Scope and isolation

Area: FE-029 Data scope and isolation. Reference: Power Platform and monday.com.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Records are filtered by company and the persona’s scope. Form option lists are filtered only by company and site. | Power Platform: environment under a tenant. Environment role does not grant database access. monday.com: account restrictions take precedence. | Records also carry a business and are filtered by the current business. Form option lists now use the same scope filter, which empties several lists for own-scoped personas. |

**V1**

```mermaid
flowchart TD
  a0["V1: Records are filtered by company and the persona’s scope. Form option lists are filtered only by company and s…"]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Power Platform: environment under a tenant"]:::i
  i1["Industry: Environment role does not grant database access"]:::i
  i0 --> i1
  i2["Industry: monday.com: account restrictions take precedence"]:::i
  i1 --> i2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Records also carry a business and are filtered by the current business. Form option lists now use the same sc…"]:::v2
  b1["Blocked: Remaining: BUG-003, BUG-004, BUG-005"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Membership and permission are separate, bounded checks. |
| Business problem addressed | There was no isolation between businesses. |
| What workzenX adopted | Business-level isolation of records. |
| What workzenX adapted | The same scope filter is applied to form option lists. |
| Where workzenX differs | Applying the filter to option lists broke three Harborline forms. |
| Is the V2 behavior implemented? | Isolation implemented (WF-19, WF-65); regressions BUG-003, BUG-004, and BUG-005 remain. |

Sources:

- [SEB-SRC-017](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview) Power Platform, Environments overview: Environment under Entra tenant, geo-bound. App connects only inside the environment. Environment role does not grant database access. Default environment per tenant
- [PX-SRC-014](https://support.monday.com/hc/en-us/articles/360019180359-Workspace-permissions) monday.com, Workspace permissions: Workspace roles are owner, member, and non-member. Account-level restrictions take precedence over workspace permissions. Closed workspace membership is separate from board subscription.
- [SEB-SRC-012](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/security-strategy-product-ce) Dynamics 365 customer engagement, Secure customer engagement apps: Dataverse business unit is not necessarily the operating business unit. Security role required. Environment security group

Research references:

- `FEAT-00223` Enforce tenant-level and business-level authorization (PROPOSED)
- `SEB-PRN-002` Keep entitlement, sign-in, membership, module availability, and role as separate checks


## BM-14 Employee record separate from login

Area: FE-025 Employee registration. Reference: Odoo, Deputy, Homebase, and Jibble.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| A full employee form creates a PENDING employee, which the administrator then activates. | Odoo: employee record and user login are separate. Deputy: first name, last name, and main location required. Jibble: a member can be created by name only. | The Harborline form remains. New tenants use a minimum People record for hotels or a minimum employee on Attendance setup. The attendance-only minimum employee stays PENDING and blocks readiness. |

**V1**

```mermaid
flowchart TD
  a0["V1: A full employee form creates a PENDING employee, which the administrator then activates."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Odoo: employee record and user login are separate"]:::i
  i1["Industry: Deputy: first name, last name, and main location required"]:::i
  i0 --> i1
  i2["Industry: Jibble: a member can be created by name only"]:::i
  i1 --> i2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: The Harborline form remains. New tenants use a minimum People record for hotels or a minimum employee on Atte…"]:::v2
  b1["Blocked: Remaining: LIM-01, LIM-25, LIM-42"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | An employee record can exist without a login. |
| Business problem addressed | Standalone modules needed a person record without the full HR module. |
| What workzenX adopted | Minimum person records without a login. |
| What workzenX adapted | Hotels use People; attendance uses a minimum employee form. |
| Where workzenX differs | The attendance minimum employee stays Pending. |
| Is the V2 behavior implemented? | Implemented for hotels; blocked for attendance-only (LIM-01). |

Sources:

- [PX-SRC-005](https://www.odoo.com/documentation/20.0/applications/hr/employees/new_employee.html) Odoo, New employees: Employee record and user login are separate. An employee can be invited and linked to a user. Statuses include Not Invited, Invited, Confirmed, and Archived.
- [WFM-SRC-011](https://help.deputy.com/hc/en-au/articles/4657767244303-Adding-team-members) Deputy, Adding team members: Required fields are first name, last name, and main location. Invite is optional at creation.
- [WFM-SRC-002](https://support.joinhomebase.com/s/article/Step-2-Adding-Your-Team-to-Homebase) Homebase, How to Add Your Team: A first name can save an employee. Phone or email is recommended for an invite. Employees can be imported from POS or payroll. Updated 2025-08-28.
- [WFM-SRC-021](https://www.jibble.io/help/add-or-invite-team-members) Jibble, Add or invite team members: A member can be invited, or created by name only for kiosk clock-in.

Research references:

- `FEAT-00196` Register or import the minimum employee data required for attendance (PROPOSED)
- `DEP-0005` MOD-031 depends on MOD-029 (optional). Fallback: Use the minimum local employee record.
- `C-05` Attendance can operate with a minimum employee record when HR is absent.
- `WFM-DEC-002` Confirm the minimum employee record.


## BM-15 Location-aware clocking

Area: FE-026 Attendance policy configuration. Reference: Homebase and Jibble.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| HR creates attendance policies with grace minutes, geofence required, and missing checkout hours. Only grace minutes is used. | Homebase: GPS snapshots and geofence setup. Jibble: clock in, break, and clock out. | The Harborline policy form remains. Attendance setup adds Require location, which makes clock-in demand coordinates. Allow correction and sequence rules are stored but unused. |

**V1**

```mermaid
flowchart TD
  a0["V1: HR creates attendance policies with grace minutes, geofence required, and missing checkout hours. Only grace…"]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Homebase: GPS snapshots and geofence setup"]:::i
  i1["Industry: Jibble: clock in, break, and clock out"]:::i
  i0 --> i1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: The Harborline policy form remains. Attendance setup adds Require location, which makes clock-in demand coord…"]:::v2
  b1["Blocked: Remaining: LIM-16"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Clock events can carry a location. |
| Business problem addressed | Policy settings mostly had no effect on clocking. |
| What workzenX adopted | A policy that requires coordinates at clock-in. |
| What workzenX adapted | Coordinates are typed into the form. |
| Where workzenX differs | No geofence boundary is evaluated. |
| Is the V2 behavior implemented? | Implemented in source; the policy form is limited by LIM-16. |

Sources:

- [SRC-000371](https://support.joinhomebase.com/s/article/Mobile-Time-Clock-Set-Up) Homebase, How to Set Up the Mobile Time Clock: CLM-000243: The Homebase mobile time clock article documents GPS snapshots and geofence setup.
- [SRC-000504](https://www.jibble.io/help/different-ways-to-track-time) Jibble, What are the different ways to track time?: CLM-000436: Jibble help documents clocking in by selecting the clock-in button, choosing an activity and project if needed, and saving.
- [WFM-SRC-022](https://www.jibble.io/help/different-ways-to-track-time) Jibble, Ways to track time: Clock in, break, and clock out on web, mobile, desktop, kiosk, and selected chat tools.

Research references:

- `FEAT-00197` Configure attendance policies (PROPOSED)
- `FEAT-00023` Clock in and clock out (VERIFIED)


## BM-16 Property and business date

Area: FE-020 Hotel property configuration. Reference: Oracle OPERA Cloud.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| No hotel property record. A hotel is represented only as a site. | OPERA Cloud: end of day closes the business day. End of day stops for unresolved departures and open folios. | Property setup creates a draft property on a site and activates it, initializing a read-only business date. Accommodation types belong to the property. |

**V1**

```mermaid
flowchart TD
  a0["V1: No hotel property record. A hotel is represented only as a site."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: OPERA Cloud: end of day closes the business day"]:::i
  i1["Industry: End of day stops for unresolved departures and open folios"]:::i
  i0 --> i1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Property setup creates a draft property on a site and activates it, initializing a read-only business date. A…"]:::v2
  b1["Blocked: Remaining: LIM-38, BUG-019"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Each property has its own business date. |
| Business problem addressed | Hotel-specific configuration had no home. |
| What workzenX adopted | A property record with its own business date. |
| What workzenX adapted | The date is initialized once and shown read-only. |
| Where workzenX differs | End-of-day processing is outside the simulation. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-15). |

Sources:

- [HR-SRC-012](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.3/ocsuh/c_endofday_procedures.htm) OPERA Cloud, About End of Day: End of day stops for unresolved departures, scheduled room moves, open folios, and configured deposit balances. Business date then advances.
- [SRC-000362](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/G62506_01.pdf) OPERA Cloud Property Management, OPERA Cloud Services User Guide Release 26.5: CLM-000216: The OPERA Cloud Services User Guide documents Look to Book as the sales screen used to book future-date or walk-in reservations and to show room type and pricing options. CLM-000217: The user guide documents cancelling a reservation with a cancel reason and reinstating a cancelled reservation, including a new room and rate selection when the original combination is unavailable. CLM-000225: The user guide documents End of Day as a sequenced close of the business date, including business-date update, charge posting, ledger balancing, statistics, exports, and reports. CLM-000227: The user guide documents Role Manager creation of chain roles from Identity Manager and assignment of tasks to those roles. CLM-000261: From Manage Billing, a user selects Post Charge, chooses a billing window and charge code, and posts the charge to the reservation account. CLM-000267: Out of order rooms are removed from inventory for the selected dates and cannot receive reservations. The procedure selects rooms and records a reason and dates. CLM-000327: The user guide documents viewing and adding inventory restrictions, including house-level restrictions. CLM-000329: The user guide says Sell Limits set booking limits for a date period at house, room class, or room type level, including overbooking or underbooking.

Research references:

- `FEAT-00252` Configure a hotel property (PROPOSED)
- `FEAT-00255` Maintain the property business date (PROPOSED)
- `BR-00197` Each property has its own business date. Advancing one property date does not advance another property date. (PROPOSED)


## BM-17 Room inventory and amenities

Area: FE-021 Room types and inventory. Reference: Oracle OPERA Cloud and Cloudbeds.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Nine seeded housekeeping rooms with a text room type. No create or edit form. | OPERA Cloud: room types are used in booking. Cloudbeds: amenities are property or accommodation attributes. Amenities are not occupancy. | Room types, occupancy capacity, physical rooms, and amenities are created by the administrator. A room inventory board filters rooms by floor, type, and state. |

**V1**

```mermaid
flowchart TD
  a0["V1: Nine seeded housekeeping rooms with a text room type. No create or edit form."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: OPERA Cloud: room types are used in booking"]:::i
  i1["Industry: Cloudbeds: amenities are property or accommodation attributes"]:::i
  i0 --> i1
  i2["Industry: Amenities are not occupancy"]:::i
  i1 --> i2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Room types, occupancy capacity, physical rooms, and amenities are created by the administrator. A room invent…"]:::v2
  b1["Blocked: Remaining: LIM-21"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Room types, rooms, and amenities are separate records. |
| Business problem addressed | Rooms could not be added or described. |
| What workzenX adopted | Separate room type, room, and amenity records. |
| What workzenX adapted | Capacity is a required setup step for each room type. |
| Where workzenX differs | Capacity rules are proposed research without a cited competitor source. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-15). |

Sources:

- [SRC-000362](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/G62506_01.pdf) OPERA Cloud Property Management, OPERA Cloud Services User Guide Release 26.5: CLM-000216: The OPERA Cloud Services User Guide documents Look to Book as the sales screen used to book future-date or walk-in reservations and to show room type and pricing options. CLM-000217: The user guide documents cancelling a reservation with a cancel reason and reinstating a cancelled reservation, including a new room and rate selection when the original combination is unavailable. CLM-000225: The user guide documents End of Day as a sequenced close of the business date, including business-date update, charge posting, ledger balancing, statistics, exports, and reports. CLM-000227: The user guide documents Role Manager creation of chain roles from Identity Manager and assignment of tasks to those roles. CLM-000261: From Manage Billing, a user selects Post Charge, chooses a billing window and charge code, and posts the charge to the reservation account. CLM-000267: Out of order rooms are removed from inventory for the selected dates and cannot receive reservations. The procedure selects rooms and records a reason and dates. CLM-000327: The user guide documents viewing and adding inventory restrictions, including house-level restrictions. CLM-000329: The user guide says Sell Limits set booking limits for a date period at house, room class, or room type level, including overbooking or underbooking.
- [TB-SRC-04](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/217997578-Setup-your-Amenities-in-the-Property-Page) Cloudbeds, Setup your Amenities in the Property Page: Amenities are property or accommodation attributes and can be shown to guests. They are not occupancy.

Research references:

- `FEAT-00263` Define room types and categories (PROPOSED)
- `FEAT-00264` Maintain physical room inventory (PROPOSED)
- `FEAT-00265` Configure room amenities (PROPOSED)
- `BR-00207` Amenities describe a room or room type. They do not change occupancy by themselves. (PROPOSED)


## BM-18 Rate plans and availability

Area: FE-022 Rates and availability. Reference: Oracle OPERA Cloud, Apaleo, Cloudbeds, and SiteMinder.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| No rate plans, pricing, or availability. | OPERA Cloud: define a rate code with sell dates and room types. Pricing schedules are separate. Package items attach to a rate code. Cloudbeds: minimum stay, maximum stay, closed to arrival or departure. | Rate plans are drafted, priced per room type, and activated only when pricing is complete. Packages attach to active plans. Sell limits and stay restrictions are stored per date. |

**V1**

```mermaid
flowchart TD
  a0["V1: No rate plans, pricing, or availability."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: OPERA Cloud: define a rate code with sell dates and room types"]:::i
  i1["Industry: Pricing schedules are separate"]:::i
  i0 --> i1
  i2["Industry: Package items attach to a rate code"]:::i
  i1 --> i2
  i3["Industry: Cloudbeds: minimum stay, maximum stay, closed to arrival or departure"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Rate plans are drafted, priced per room type, and activated only when pricing is complete. Packages attach to…"]:::v2
  b1["Blocked: Remaining: BUG-014"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Rate definition, pricing, and restrictions are separate. |
| Business problem addressed | The product had no commercial hotel configuration. |
| What workzenX adopted | Rate plans, pricing schedules, packages, sell limits, and restriction kinds. |
| What workzenX adapted | Activation requires pricing for every eligible room type. |
| Where workzenX differs | A zero price is accepted. Distribution channels are not modeled. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-15), with BUG-014. |

Sources:

- [TB-SRC-01](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/t_creating_a_new_rate_code.htm) Oracle OPERA Cloud, Configuring Rate Codes (including Rate Code Definition, Pricing Schedules, and Package Inclusions): A rate code has a property, alphanumeric code, sell start and end dates, description, and eligible room types. Pricing schedules are separate from the rate-code definition. Package items are attached to a rate code. Room types and package codes are prerequisites.
- [SRC-000478](https://apaleo.zendesk.com/hc/en-us/articles/28502507778972-Create-a-Rate-Plan) Apaleo, Create a Rate Plan: CLM-000411: The Apaleo rate-plan article documents creating and saving a rate plan after unit groups and policies exist.
- [TB-SRC-03](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/360046222013-Rate-Plans-and-Packages-Restrictions-Overview) Cloudbeds, Rate Plans and Packages Restrictions Overview: Named restriction kinds include minimum length of stay, maximum length of stay, closed to arrival, and closed to departure.
- [SRC-000535](https://help-platform.siteminder.com/en/articles/8674045-update-rates-availability-and-restrictions-in-the-inventory-grid) SiteMinder, Update rates, availability, and restrictions in the inventory grid: Documents bulk update of rates, availability, and restrictions from Distribution, Inventory. A connected two-way PMS, RMS, or CRS should receive inventory updates in the connected system because manual updates are overwritten.

Research references:

- `FEAT-00092` Create a rate plan (VERIFIED)
- `FEAT-00066` Set availability, restrictions, and sell limits (VERIFIED)
- `CLM-000329` The user guide says Sell Limits set booking limits for a date period at house, room class, or room type level, including overbooking or underbooking.
- `CLM-000411` The Apaleo rate-plan article documents creating and saving a rate plan after unit groups and policies exist.


## BM-19 Hotel operating policies

Area: FE-023 Hotel operational policies. Reference: Oracle OPERA Cloud and Cloudbeds.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| No reservation, group, or property policies. | OPERA Cloud: cancelled reservations can be reinstated. Cloudbeds: a dirty-room check can block or warn at check-in. OPERA Cloud: transaction codes carry an optional default price. | Reservation, group inventory, and property policies are saved for later operations. Charge types are configured when folio is active. |

**V1**

```mermaid
flowchart TD
  a0["V1: No reservation, group, or property policies."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: OPERA Cloud: cancelled reservations can be reinstated"]:::i
  i1["Industry: Cloudbeds: a dirty-room check can block or warn at check-in"]:::i
  i0 --> i1
  i2["Industry: OPERA Cloud: transaction codes carry an optional default price"]:::i
  i1 --> i2
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Reservation, group inventory, and property policies are saved for later operations. Charge types are configur…"]:::v2
  b1["Blocked: Remaining: LIM-37"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Operating rules are property settings. |
| Business problem addressed | Hotel operating rules could not be recorded. |
| What workzenX adopted | Reinstatement, not-ready arrival handling, and charge types. |
| What workzenX adapted | Policies are stored for later use. |
| Where workzenX differs | No reservation, check-in, or posting consumes them yet. |
| Is the V2 behavior implemented? | Configuration implemented; consumption is outside the simulation. |

Sources:

- [SRC-000362](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/G62506_01.pdf) OPERA Cloud Property Management, OPERA Cloud Services User Guide Release 26.5: CLM-000216: The OPERA Cloud Services User Guide documents Look to Book as the sales screen used to book future-date or walk-in reservations and to show room type and pricing options. CLM-000217: The user guide documents cancelling a reservation with a cancel reason and reinstating a cancelled reservation, including a new room and rate selection when the original combination is unavailable. CLM-000225: The user guide documents End of Day as a sequenced close of the business date, including business-date update, charge posting, ledger balancing, statistics, exports, and reports. CLM-000227: The user guide documents Role Manager creation of chain roles from Identity Manager and assignment of tasks to those roles. CLM-000261: From Manage Billing, a user selects Post Charge, chooses a billing window and charge code, and posts the charge to the reservation account. CLM-000267: Out of order rooms are removed from inventory for the selected dates and cannot receive reservations. The procedure selects rooms and records a reason and dates. CLM-000327: The user guide documents viewing and adding inventory restrictions, including house-level restrictions. CLM-000329: The user guide says Sell Limits set booking limits for a date period at house, room class, or room type level, including overbooking or underbooking.
- [HR-SRC-003](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/58533598047771-Set-up-and-use-the-Check-in-Validation-Checklist) Cloudbeds, Check-in Validation Checklist: A required dirty-room check blocks check-in. A warn check can be bypassed and recorded. API and bulk check-in are outside the checklist. Updated 2026-11-11.
- [HR-SRC-013](https://docs.oracle.com/en/industries/hospitality/opera-cloud/25.4/ocsuh/t_arrivals_in-house_adding_reservation_to_queue.htm) OPERA Cloud, Reservation queue: If the room is occupied or dirty, check-in can be stopped and queued, or the agent can be prompted to continue.
- [TB-SRC-02](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/t_admin_financial_cashiering_adding_transaction_codes.htm) Oracle OPERA Cloud, Configuring Transaction Codes: A sales charge code has a code, description, and optional default price. Posting uses the configured code.

Research references:

- `BR-00132` Cancellation releases the reservation's claim on availability. Whether a cancelled reservation may be reinstated, and until when, is property policy. (VERIFIED)
- `BR-00196` Check-in, check-out, hold, and sell-limit policies are property settings. No numeric policy value is approved by this draft. (PROPOSED)
- `HRS-DEC-001` Must a required not-ready room hard-block check-in, or may an authorized user record a continuation?
- `FEAT-00303` Configure charge types (PROPOSED)


## BM-20 Housekeeping configuration

Area: FE-024 Housekeeping configuration. Reference: Guestline Rezlynx, Optii, Cloudbeds, and Oracle OPERA Cloud.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| The first active housekeeping checklist template is applied to every cleaning assignment. Room statuses are fixed. | Rezlynx: housekeeping status codes and cleaning schedules. Optii: optional or mandatory checklists. Cloudbeds: Dirty, Clean, and Inspected are distinct. OPERA Cloud: out-of-order rooms leave inventory. | Status codes, cleaning schedules, priorities, versioned room-type checklists with photo requirements, staff eligibility, and maintenance holds are configurable. Assignments freeze the checklist version. |

**V1**

```mermaid
flowchart TD
  a0["V1: The first active housekeeping checklist template is applied to every cleaning assignment. Room statuses are f…"]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Rezlynx: housekeeping status codes and cleaning schedules"]:::i
  i1["Industry: Optii: optional or mandatory checklists"]:::i
  i0 --> i1
  i2["Industry: Cloudbeds: Dirty, Clean, and Inspected are distinct"]:::i
  i1 --> i2
  i3["Industry: OPERA Cloud: out-of-order rooms leave inventory"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Status codes, cleaning schedules, priorities, versioned room-type checklists with photo requirements, staff e…"]:::v2
  b1["Blocked: Remaining: LIM-21, LIM-38"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Housekeeping states, schedules, and checklists are configurable. |
| Business problem addressed | Housekeeping rules were fixed in code and one checklist served every room. |
| What workzenX adopted | Status codes, schedules, checklists, and room holds. |
| What workzenX adapted | Checklists are versioned and frozen on each assignment. |
| Where workzenX differs | WorkzenX allows new status codes; Rezlynx documents a fixed set. Release after inspection is undecided. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-20, WF-36). |

Sources:

- [SRC-000458](https://help-guestline.theaccessgroup.com/en/articles/13116661-guestline-pms-housekeeping-status-overview) Guestline PMS Rezlynx, Guestline PMS: Housekeeping Status overview: CLM-000396: The Guestline housekeeping status article documents editing housekeeping status codes and states that new status codes cannot be added beyond the set created at go-live.
- [SRC-000459](https://help-guestline.theaccessgroup.com/en/articles/13116679-guestline-pms-create-edit-and-use-cleaning-schedules) Guestline PMS Rezlynx, Guestline PMS: Create, edit and use Cleaning Schedules: CLM-000397: The Guestline cleaning schedule article documents adding a cleaning schedule, setting daily statuses, and saving it for use during the guest stay.
- [SRC-000364](https://help.optiisolutions.com/optii-housekeeping-general-introduction) Optii, Optii Housekeeping General Introduction: CLM-000234: The Optii housekeeping help article documents optional or mandatory checklists for cleaning jobs. CLM-000235: The Optii housekeeping help article documents creating maintenance requests through the service module.
- [HR-SRC-004](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/216540808-Housekeeping-room-conditions) Cloudbeds, Housekeeping room conditions: Dirty, Clean, and Inspected are distinct. Dirty rooms remain bookable unless blocked. Inspected is not enabled by default. Completing a Whistle ticket does not update Cloudbeds room condition. Updated 2026-07-23.
- [HR-SRC-010](https://docs.oracle.com/en/industries/hospitality/opera-cloud/25.5/ocsuh/t_housekeeping_out_of_order.htm) OPERA Cloud, Managing Out of Order Rooms: Out-of-order rooms are removed from inventory and cannot be allocated. The room returns during end of day on the through date if status is not changed earlier.

Research references:

- `FEAT-00095` Configure housekeeping status codes and cleaning schedules (PARTIALLY VERIFIED)
- `FEAT-00270` Apply a maintenance restriction to a room (PROPOSED)
- `BR-00212` An active maintenance restriction removes the room from assignment until the restriction is cleared. (PROPOSED)
- `HRS-DEC-003` Is inspection required before room release?


## BM-21 Readiness and activation

Area: FE-030 Operational readiness. Reference: SAP Central Business Configuration and AppSheet.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| No readiness evaluation. | SAP: draft configuration and checks. Deployment completes. Activation is still required. AppSheet: some features wait for deployment. | Readiness evaluates 27 checks, applies only those relevant to the selected modules, names an owner, and links each failure to its fix. |

**V1**

```mermaid
flowchart TD
  a0["V1: No readiness evaluation."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: SAP: draft configuration and checks"]:::i
  i1["Industry: Deployment completes"]:::i
  i0 --> i1
  i2["Industry: Activation is still required"]:::i
  i1 --> i2
  i3["Industry: AppSheet: some features wait for deployment"]:::i
  i2 --> i3
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Readiness evaluates 27 checks, applies only those relevant to the selected modules, names an owner, and links…"]:::v2
  b1["Blocked: Remaining: LIM-07, LIM-17"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Completed configuration is checked and then activated separately. |
| Business problem addressed | Nothing showed whether a business was ready to operate. |
| What workzenX adopted | A check list followed by a separate activation. |
| What workzenX adapted | Mark ready stores a fingerprint that activation rechecks. |
| Where workzenX differs | Checks are specific to the selected WorkzenX modules. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-14, WF-15), with LIM-07. |

Sources:

- [SEB-SRC-024](https://help.sap.com/doc/sap-central-business-configuration-overview/SHIP3.0/en-US/SAP_Central_Business_Configuration_Overview.pdf) SAP Central Business Configuration, Overview, December 2026: Scope by countries, languages, processes, and capabilities. Organizational structure. Draft and checks. License-dependent scenarios. Scope extension. One-time fiscal year and group currency on the activity description in the recovered overview text
- [SEB-SRC-025](https://help.sap.com/doc/c38e987da8cf471f8888d703938f2ef1/SHIP3.0/en-US/SAPCentralBusinessConfiguration_ProjectExperience_en-US.pdf) SAP Central Business Configuration, Project experience: Deployment completed still requires activation. Primary finance settings cannot be changed after save
- [SEB-SRC-007](https://support.google.com/appsheet/answer/10104495) AppSheet, Deploy: The Essentials: Some features wait for deployment. Pause, undeploy to prototype, delete

Research references:

- `SEB-PRN-007` Keep draft or template configuration separate from the live workspace
- `SEB-PRN-008` Check required dependencies before activation
- `SEB-PRN-012` Show an irreversible choice before it is confirmed


## BM-22 Naming the failed check

Area: FE-035 Exception handling. Reference: Google Workspace.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Validation, permission, scope, and conflict errors are shown. Module and tenant state are not checked. | A user cannot be added when licenses are exhausted. Users have only services turned on. | Refusals name the failed control, such as MODULE_INACTIVE or NOT_ENTITLED. A rejected sell limit opens a configuration exception. |

**V1**

```mermaid
flowchart TD
  a0["V1: Validation, permission, scope, and conflict errors are shown. Module and tenant state are not checked."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: A user cannot be added when licenses are exhausted"]:::i
  i1["Industry: Users have only services turned on"]:::i
  i0 --> i1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Refusals name the failed control, such as MODULE_INACTIVE or NOT_ENTITLED. A rejected sell limit opens a conf…"]:::v2
  b1["Blocked: Remaining: BUG-015"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | A refusal should name the failed check. |
| Business problem addressed | Users could not tell which access control failed. |
| What workzenX adopted | Reason codes for each access condition. |
| What workzenX adapted | Each refusal includes a recovery link. |
| Where workzenX differs | Only mapped commands use these reason codes. |
| Is the V2 behavior implemented? | Implemented and runtime-verified (WF-31, WF-33). |

Sources:

- [SEB-SRC-001](https://knowledge.workspace.google.com/admin/users/add-an-account-for-a-new-user) Google Workspace, Add an account for a new user: Domain-verified add, email-verified invitation, license block, 24-hour service delay, 48-hour password link, 20-day restore for data transfer
- [SEB-SRC-002](https://knowledge.workspace.google.com/admin/users/advanced/turn-a-service-on-or-off-for-google-workspace-users) Google Workspace, Turn a service on or off: Signed-in users have only services turned on. Organizational unit or access group. Changes can take up to 24 hours

Research references:

- `SEB-PRN-003` Name the failed check
- `PX-SOL-004` Account status, module activation, workspace membership, and role are collapsed into one access flag


## BM-23 Extending an existing configuration

Area: FE-043 Module addition after onboarding. Reference: SAP Central Business Configuration.

| Original workzenX V1 | Documented industry workflow | Enhanced workzenX V2 |
| --- | --- | --- |
| Only the eight seeded modules can be toggled. | Scope can be extended later. Saved scope cannot be removed. | Open proposed changes lets an administrator add a module to an active workspace. Readiness reports new failing checks while the workspace stays active. |

**V1**

```mermaid
flowchart TD
  a0["V1: Only the eight seeded modules can be toggled."]:::v1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**Industry reference**

```mermaid
flowchart TD
  i0["Industry: Scope can be extended later"]:::i
  i1["Industry: Saved scope cannot be removed"]:::i
  i0 --> i1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

**V2**

```mermaid
flowchart TD
  b0["V2: Open proposed changes lets an administrator add a module to an active workspace. Readiness reports new failin…"]:::v2
  b1["Blocked: Remaining: BUG-016, LIM-39"]:::r
  b0 --> b1
  classDef v1 fill:#dbeafe,stroke:#1d4ed8,color:#0f172a
  classDef v2 fill:#dcfce7,stroke:#15803d,color:#0f172a
  classDef d fill:#fef3c7,stroke:#b45309,color:#0f172a
  classDef r fill:#fee2e2,stroke:#b91c1c,color:#0f172a
  classDef g fill:#e5e7eb,stroke:#6b7280,color:#111827
  classDef i fill:#ffffff,stroke:#334155,color:#0f172a,stroke-dasharray:4 3
```

| Question | Answer |
| --- | --- |
| Industry principle observed | Later extension should not redefine existing records. |
| Business problem addressed | A business could not grow its configuration after setup. |
| What workzenX adopted | Adding modules to an active workspace. |
| What workzenX adapted | Proposed changes are shown beside the active configuration. |
| Where workzenX differs | WorkzenX allows later deactivation. |
| Is the V2 behavior implemented? | Partially implemented, with BUG-016 and LIM-39. |

Sources:

- [SEB-SRC-024](https://help.sap.com/doc/sap-central-business-configuration-overview/SHIP3.0/en-US/SAP_Central_Business_Configuration_Overview.pdf) SAP Central Business Configuration, Overview, December 2026: Scope by countries, languages, processes, and capabilities. Organizational structure. Draft and checks. License-dependent scenarios. Scope extension. One-time fiscal year and group currency on the activity description in the recovered overview text
- [SEB-SRC-031](https://help.sap.com/docs/CENTRAL_BUSINESS_CONFIGURATION/55c9333eed324cd284f6c4e5dab8462f/ccb365bc4d5a46b2a0c7bf3dc23d7ac5.html) SAP Central Business Configuration, Tips and tricks: Primary finance settings cannot be changed. Scope cannot be removed after save. Confirmed organizational units cannot be deleted. Contents list names plant, sales organization, retail site, and purchasing organization

Research references:

- `SEB-PRN-014` Later extension should not redefine records already created


## Evidence index

| ID | Product | Source | Status |
| --- | --- | --- | --- |
| HR-SRC-003 | Cloudbeds | [Check-in Validation Checklist](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/58533598047771-Set-up-and-use-the-Check-in-Validation-Checklist) | Verified |
| HR-SRC-004 | Cloudbeds | [Housekeeping room conditions](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/216540808-Housekeeping-room-conditions) | Verified |
| HR-SRC-010 | OPERA Cloud | [Managing Out of Order Rooms](https://docs.oracle.com/en/industries/hospitality/opera-cloud/25.5/ocsuh/t_housekeeping_out_of_order.htm) | Verified |
| HR-SRC-011 | OPERA Cloud | [Housekeeping Board](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/t_housekeeping_using_the_housekeeping_board.htm) | Verified |
| HR-SRC-012 | OPERA Cloud | [About End of Day](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.3/ocsuh/c_endofday_procedures.htm) | Verified |
| HR-SRC-013 | OPERA Cloud | [Reservation queue](https://docs.oracle.com/en/industries/hospitality/opera-cloud/25.4/ocsuh/t_arrivals_in-house_adding_reservation_to_queue.htm) | Verified |
| HR-SRC-014 | ALICE | [Create and manage tickets](https://actabl-alicehelp.zendesk.com/hc/en-us/articles/46446767357595-AL-How-to-Create-and-Manage-Tickets) | Verified |
| PX-SRC-001 | Odoo | [Apps and modules](https://www.odoo.com/documentation/20.0/applications/general/apps_modules.html) | Verified |
| PX-SRC-002 | Odoo | [Users](https://www.odoo.com/documentation/20.0/applications/general/users.html) | Verified |
| PX-SRC-003 | Odoo | [Companies](https://www.odoo.com/documentation/20.0/applications/general/companies.html) | Verified |
| PX-SRC-004 | Odoo | [Multi-company](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) | Verified |
| PX-SRC-005 | Odoo | [New employees](https://www.odoo.com/documentation/20.0/applications/hr/employees/new_employee.html) | Verified |
| PX-SRC-008 | Salesforce | [Add a single user](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&language=en_US&type=5) | Verified |
| PX-SRC-010 | Okta | [User account status](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-end-user-states.htm) | Verified |
| PX-SRC-011 | Okta | [Suspend and unsuspend users](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-suspend.htm) | Verified |
| PX-SRC-012 | monday.com | [Invite users](https://support.monday.com/hc/en-us/articles/360002430099-How-to-invite-users-to-join-an-account) | Verified |
| PX-SRC-013 | monday.com | [Workspace settings](https://support.monday.com/hc/en-us/articles/28869384701586-Workspace-settings-and-customization) | Verified |
| PX-SRC-014 | monday.com | [Workspace permissions](https://support.monday.com/hc/en-us/articles/360019180359-Workspace-permissions) | Verified |
| PX-SRC-015 | NetSuite | [Subsidiaries in OneWorld](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N268563.html) | Verified |
| PX-SRC-019 | Jira | [Create workflows for business spaces](https://support.atlassian.com/jira-software-cloud/docs/how-to-create-workflows/) | Verified |
| PX-SRC-021 | Process Street | [What updates when I publish](https://www.process.st/help/docs/updates-to-workflow-runs/) | Verified |
| PX-SRC-022 | Xero | [Add a new user](https://central.xero.com/s/article/Add-a-new-user-to-your-organisation) | Verified from the official article text returned in search. Direct page render timed out in this pass. |
| SEB-SRC-001 | Google Workspace | [Add an account for a new user](https://knowledge.workspace.google.com/admin/users/add-an-account-for-a-new-user) | Verified. Page updated 2026-12-17 |
| SEB-SRC-002 | Google Workspace | [Turn a service on or off](https://knowledge.workspace.google.com/admin/users/advanced/turn-a-service-on-or-off-for-google-workspace-users) | Verified |
| SEB-SRC-004 | Cloud Identity and Google Workspace | [Overview of Google identity management](https://docs.cloud.google.com/architecture/identity/overview-google-authentication) | Verified. Last reviewed 2024-06-26 |
| SEB-SRC-005 | Google Workspace | [How the organizational structure works](https://knowledge.workspace.google.com/admin/users/advanced/how-the-organizational-structure-works) | Verified |
| SEB-SRC-006 | Google Workspace | [Suspend a user temporarily](https://knowledge.workspace.google.com/admin/users/suspend-a-user-temporarily) | Verified |
| SEB-SRC-007 | AppSheet | [Deploy: The Essentials](https://support.google.com/appsheet/answer/10104495) | Verified |
| SEB-SRC-009 | AppSheet | [Require sign-in: The Essentials](https://support.google.com/appsheet/answer/10104975) | Verified |
| SEB-SRC-011 | Dynamics 365 | [What is Dynamics 365?](https://learn.microsoft.com/en-us/dynamics365/get-started/intro-crossapp-index) | Verified |
| SEB-SRC-012 | Dynamics 365 customer engagement | [Secure customer engagement apps](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/security-strategy-product-ce) | Verified. Page updated 2024-01-23 |
| SEB-SRC-013 | Dynamics 365 Finance | [Organizations and organizational hierarchies overview](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/organization-administration/organizations-organizational-hierarchies) | Verified. Recheck of SRC-000499 |
| SEB-SRC-014 | Microsoft 365 | [Add users and assign licenses](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/add-users) | Verified |
| SEB-SRC-015 | Microsoft 365 | [Assign or unassign licenses](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users) | Verified |
| SEB-SRC-016 | Microsoft Entra ID | [Create, invite, and delete users](https://learn.microsoft.com/en-us/entra/fundamentals/how-to-create-delete-users) | Verified |
| SEB-SRC-017 | Power Platform | [Environments overview](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview) | Verified |
| SEB-SRC-023 | SAP S/4HANA Cloud Public Edition | [Organizational structure help, client and company code](https://help.sap.com/docs/SAP_S4HANA_CLOUD_PE/7b24a64d9d0941bda1afa753263d9e39/838ac95360267214e10000000a174cb4.html) | Verified from official help text recovered after an earlier timeout |
| SEB-SRC-024 | SAP Central Business Configuration | [Overview, December 2026](https://help.sap.com/doc/sap-central-business-configuration-overview/SHIP3.0/en-US/SAP_Central_Business_Configuration_Overview.pdf) | Verified |
| SEB-SRC-025 | SAP Central Business Configuration | [Project experience](https://help.sap.com/doc/c38e987da8cf471f8888d703938f2ef1/SHIP3.0/en-US/SAPCentralBusinessConfiguration_ProjectExperience_en-US.pdf) | Verified from official PDF text |
| SEB-SRC-028 | SAP SuccessFactors | [Implementing Role-Based Permissions, 2611](https://help.sap.com/doc/f9186ad17db5498a964ed12c847a6770/2611/en-US/SF_RBP_Impl.pdf) | Verified |
| SEB-SRC-029 | SAP BTP | [Setting up your account model](https://help.sap.com/docs/BTP/df50977d8bfa4c9a8a063ddb37113c43/2db81f42f5194454beecde6cd4994dda.html) | Verified |
| SEB-SRC-030 | SAP BTP | [Basic platform concepts, official platform PDF](https://help.sap.com/doc/bd6250c40c9c4c5391e3009a6f26dc3b/Cloud/en-US/SAP_Cloud_Platform.pdf) | Verified from official PDF text |
| SEB-SRC-031 | SAP Central Business Configuration | [Tips and tricks](https://help.sap.com/docs/CENTRAL_BUSINESS_CONFIGURATION/55c9333eed324cd284f6c4e5dab8462f/ccb365bc4d5a46b2a0c7bf3dc23d7ac5.html) | Verified for the tips text and contents names. Unit procedures were not examined |
| SEB-SRC-032 | SAP S/4HANA Cloud Public Edition | [Feature scope description 2608](https://help.sap.com/doc/7c9e0bbbd1664c2581b2038a1c7ae4b3/2608.500/en-US/FSD_CE2608.pdf) | Verified |
| SEB-SRC-033 | SAP BTP | [Managing entitlements and quotas](https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/c8248745dde24afb91479361de336111.html) | Direct fetch timed out. Not used as the sole source. SEB-SRC-030 carries the entitlement claim |
| SRC-000362 | OPERA Cloud Property Management | [OPERA Cloud Services User Guide Release 26.5](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/G62506_01.pdf) | VERIFIED |
| SRC-000364 | Optii | [Optii Housekeeping General Introduction](https://help.optiisolutions.com/optii-housekeeping-general-introduction) | VERIFIED |
| SRC-000371 | Homebase | [How to Set Up the Mobile Time Clock](https://support.joinhomebase.com/s/article/Mobile-Time-Clock-Set-Up) | VERIFIED |
| SRC-000429 | Cloudbeds | [Add, edit or delete roles](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/218512377-Add-edit-or-delete-roles) | VERIFIED |
| SRC-000458 | Guestline PMS Rezlynx | [Guestline PMS: Housekeeping Status overview](https://help-guestline.theaccessgroup.com/en/articles/13116661-guestline-pms-housekeeping-status-overview) | VERIFIED |
| SRC-000459 | Guestline PMS Rezlynx | [Guestline PMS: Create, edit and use Cleaning Schedules](https://help-guestline.theaccessgroup.com/en/articles/13116679-guestline-pms-create-edit-and-use-cleaning-schedules) | VERIFIED |
| SRC-000460 | Guestline Evo | [Guestline Evo: Get started with Access Evo](https://help-guestline.theaccessgroup.com/en/articles/15991689-guestline-evo-get-started-with-access-evo) | VERIFIED |
| SRC-000478 | Apaleo | [Create a Rate Plan](https://apaleo.zendesk.com/hc/en-us/articles/28502507778972-Create-a-Rate-Plan) | VERIFIED |
| SRC-000504 | Jibble | [What are the different ways to track time?](https://www.jibble.io/help/different-ways-to-track-time) | VERIFIED |
| SRC-000535 | SiteMinder | [Update rates, availability, and restrictions in the inventory grid](https://help-platform.siteminder.com/en/articles/8674045-update-rates-availability-and-restrictions-in-the-inventory-grid) | VERIFIED |
| SRC-000537 | Zoho People | [Organization Structure](https://help.zoho.com/portal/en/kb/people/administrator-guide/settings/manage-accounts/articles/organization-structure-zoho-people) | VERIFIED |
| SRC-000540 | Deputy | [Add another business in Deputy](https://help.deputy.com/hc/en-au/articles/5024207981199-Add-another-business-in-Deputy) | VERIFIED |
| TB-SRC-01 | Oracle OPERA Cloud | [Configuring Rate Codes (including Rate Code Definition, Pricing Schedules, and Package Inclusions)](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/t_creating_a_new_rate_code.htm) | Named in Tranche B research notes; URL located for this comparison |
| TB-SRC-02 | Oracle OPERA Cloud | [Configuring Transaction Codes](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.5/ocsuh/t_admin_financial_cashiering_adding_transaction_codes.htm) | Named in Tranche B research notes; URL located for this comparison |
| TB-SRC-03 | Cloudbeds | [Rate Plans and Packages Restrictions Overview](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/360046222013-Rate-Plans-and-Packages-Restrictions-Overview) | Named in Tranche B research notes; URL located for this comparison |
| TB-SRC-04 | Cloudbeds | [Setup your Amenities in the Property Page](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/217997578-Setup-your-Amenities-in-the-Property-Page) | Named in Tranche B research notes; URL located for this comparison |
| WFM-SRC-002 | Homebase | [How to Add Your Team](https://support.joinhomebase.com/s/article/Step-2-Adding-Your-Team-to-Homebase) | Official capability |
| WFM-SRC-011 | Deputy | [Adding team members](https://help.deputy.com/hc/en-au/articles/4657767244303-Adding-team-members) | Official capability |
| WFM-SRC-021 | Jibble | [Add or invite team members](https://www.jibble.io/help/add-or-invite-team-members) | Official capability |
| WFM-SRC-022 | Jibble | [Ways to track time](https://www.jibble.io/help/different-ways-to-track-time) | Official capability |

TB-SRC identifiers were assigned in this comparison to the four sources named in the Tranche B research notes. Those notes give titles only; the links point to the matching official pages.
