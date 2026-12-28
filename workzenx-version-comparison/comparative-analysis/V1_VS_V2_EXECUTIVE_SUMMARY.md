# WorkzenX V1 versus V2 executive summary

[Master index](../MASTER_INDEX.html) · [V1 guide](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html) · [V2 guide](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Interactive comparison](WORKZENX_V1_VS_V2_COMPARISON.html)

## Purpose

This comparison explains what the research-driven work changed between the original WorkzenX application (V1) and the enhanced application through Batch 19 (V2). Each material difference was checked against the source of both applications.

## Summary

V1 is a working demonstration of an already operating hospitality company. V2 keeps that demonstration and adds the path a new customer follows: registration, administrator onboarding, business setup, solution selection, hotel configuration, readiness, and the first authorized employee action. The main contribution is that setup decisions now have consequences. Entitlement, module state, roles, and readiness control what users can do.

V2 is not better everywhere. Three Harborline forms broke when option lists began following record scope, the attendance-only path stops before go-live, and 19 audit defects remain open.

## Principal improvements

| Area | V1 | V2 | Why it matters |
| --- | --- | --- | --- |
| Customer registration | Provision tenant stores one tenant record with company name, contact email, region, and plan. | Register customer is a three-step wizard that creates the tenant, records its entitlement, and issues the first-administrator invitation in one operation. The legacy Provision tenant link remains in the Harborline demonstration. | Registration produces a tenant that a named customer administrator can take over. |
| First administrator onboarding | No first-administrator concept. The visitor selects the Company Admin persona. | The invited first administrator accepts through a simulated invitation link, sets a demo credential, and signs in with setup-only permissions. | Customer setup is performed by an identified customer account with limited setup authority. |
| Business creation | One seeded company with sites. No business entity. | Create business adds a named business with a type under the tenant. The new business becomes the current context and starts in Setup. | Each operating business has its own configuration boundary. |
| Workspace configuration | No workspace concept. Configuration is a set of independent record forms. | Configure workspace opens a setup page where the administrator applies a template or starts blank, resumes a draft, or opens proposed changes for an active workspace. | Configuration can be prepared, saved, and resumed before anything goes live. |
| Optional and mandatory dependencies | No module dependency model. | The catalog records required and optional dependencies. Save draft refuses missing required dependencies, activation requires them to be active, and deactivation is refused while dependents are active. | Incomplete module combinations are blocked with a named reason. |
| Module and submodule activation | Module configuration toggles eight company modules. Navigation and operations ignore the status. | Modules and submodules are activated per business in dependency order. Clock, correction, and housekeeping cleaning commands check module state. Other Harborline modules remain unenforced. | Turning off attendance stops new clock events while history remains readable. |
| Hotel property configuration | No hotel property record. A hotel is represented only as a site. | Property setup creates a draft property on a site and activates it, initializing a read-only business date. Accommodation types belong to the property. | Hotel inventory and policies are attached to one property. |
| Rates and availability | No rate plans, pricing, or availability. | Rate plans are drafted, priced per room type, and activated only when pricing is complete. Packages attach to active plans. Sell limits and stay restrictions are stored per date. | Pricing and inventory limits are configured before reservations open. |
| Operational readiness | No readiness evaluation. | Readiness evaluates 27 checks, applies only those relevant to the selected modules, names an owner, and links each failure to its fix. | Missing setup is visible and actionable before go-live. |
| Invitation lifecycle | Create user stores INVITED and the administrator activates the record. | Operational invitations carry a business, intended role, and scope. They can be resent, cancelled, revoked, or expired, and the employee accepts through a link. | Each employee joins a specific business through a controlled invitation. |
| Roles and permissions | Roles store a choice of eight permissions. Access checks use only the fixed persona permissions. | A role editor matrix saves business-scoped roles. An operational user’s permissions come from the assigned role. Removal is unavailable and role deactivation is not enforced for operational users. | Access follows the role the administrator configured. |
| First authorized operations | The seeded Employee persona clocks in. Newly created users cannot operate. | A reservation clerk opens Reservation workspace and the first access is audited. Other operational roles land on a 403 page before reaching Home. | The administrator can confirm that a new employee reached their workspace. |

## Why these changes were introduced

| Batch | Objective |
| --- | --- |
| Batch 10.5 | Enterprise UI and interaction foundation: a consistent shell and a working room-to-work-order handoff. |
| Batch 11 | SaaS provisioning and tenant lifecycle: a customer is registered and the first administrator gains setup access without operational privileges. |
| Batch 12 | Company setup and business isolation: two businesses operate independently within one tenant, including after a refresh. |
| Batch 13 | Workspace templates and solution builder: a customer assembles a solution, inspects its effects, and resumes a saved draft. |
| Batch 14 | Activation, dependencies and permissions: an inactive module stops new actions while authorized history remains available. |
| Batch 15 | Property, room inventory and people: physical inventory is configured without subscribing to HR or Attendance. |
| Batch 16 | Rates, availability and reservation policies: policy values can be changed and a rejected sell limit can be recovered. |
| Batch 17 | Housekeeping, maintenance and personnel: hotel settings reach the room board, checklists, and staff eligibility controls. |
| Batch 18 | Readiness, user activation and guided demo: a verifiable handoff from registration to the reservation workspace. |
| Batch 19 | Integrated QA and regression correction: a repeatable review of which journeys work, fail, or remain outside scope. |

## Coverage of the comparison

| Classification | Crosswalk rows |
| --- | --- |
| Preserved unchanged | 78 |
| Enhanced | 56 |
| Newly introduced | 91 |
| Partially enhanced | 8 |
| Alternative implementation | 6 |
| Regression | 7 |
| Removed | 2 |
| Decision-dependent | 3 |
| Outside current simulation scope | 4 |
| Insufficient evidence | 1 |

Total crosswalk rows: 256. All 155 V1 workflows and all 151 V2 workflows are mapped.

| Mapping type | Rows |
| --- | --- |
| Newly introduced | 97 |
| Many-to-one | 67 |
| One-to-one | 34 |
| One-to-many | 31 |
| Retained in source | 23 |
| Additional difference | 4 |

## Measured results

| Measure | V1 | V2 |
| --- | --- | --- |
| Distinct onboarding journeys | 1 | 3 |
| Supported customer entry paths | 1 | 3 |
| Business configuration journeys | 1 | 6 |
| Configurable management-system selections | 0 | 3 |
| Module activation paths | 1 | 3 |
| Dependency checks | 0 | 18 |
| Readiness checks | 0 | 27 |
| Actor handoffs | 20 | 31 |
| Validation rules | 91 | 329 |
| Recovery paths | 6 | 13 |
| Distinct configurable records | 28 | 55 |
| Supported standalone configurations | 0 | 2 |
| Verified business outcomes | 14 | 27 |

Counting rules are in [MEASURABLE_RESEARCH_VALUE_REPORT.md](MEASURABLE_RESEARCH_VALUE_REPORT.md). No productivity or financial figures are claimed.

## What still needs attention

- Regressions in the employee service request, meeting room booking, and meeting action-item assignment (BUG-003, BUG-004, BUG-005).
- The attendance-only path cannot pass readiness because the minimum employee stays Pending (LIM-01).
- Session handling has no sign-out, and an unresolved session falls back to a demonstration persona (BUG-006, BUG-010).
- The operational demo credential is stored in readable form (BUG-009).
- A second later entitlement grant is not recorded (BUG-016).
- Non-reservation operational users land on a refused page (LIM-02).
- Module-state enforcement covers four commands. Other legacy modules remain unenforced.
- Reservation, check-in, and folio operations remain outside the simulation.

## How to demonstrate the value

- Run the clean onboarding journey from Start clean onboarding to the reservation workspace and confirm the workspace.access audit event.
- Deactivate Attendance in both versions and compare the clock page.
- Try to save a draft with Reservation management and without Room management.
- Open Readiness with a missing capacity and follow the Fix link.
- Sign in as an accepted employee before and after Assign role.

## Deliverables

- [V1_VS_V2_WORKFLOW_CROSSWALK.csv](V1_VS_V2_WORKFLOW_CROSSWALK.csv)
- [FUNCTIONAL_ENHANCEMENT_REGISTER.csv](FUNCTIONAL_ENHANCEMENT_REGISTER.csv)
- [BEFORE_AND_AFTER_WORKFLOW_DIAGRAMS.md](BEFORE_AND_AFTER_WORKFLOW_DIAGRAMS.md)
- [INDUSTRY_BENCHMARK_COMPARISON.md](INDUSTRY_BENCHMARK_COMPARISON.md)
- [BUSINESS_SCENARIO_COMPARISON.md](BUSINESS_SCENARIO_COMPARISON.md)
- [MEASURABLE_RESEARCH_VALUE_REPORT.md](MEASURABLE_RESEARCH_VALUE_REPORT.md)
- [FUNCTIONAL_PRESERVATION_AND_REGRESSION_REPORT.md](FUNCTIONAL_PRESERVATION_AND_REGRESSION_REPORT.md)
- [SOURCE_AND_CLAIM_REGISTER.csv](SOURCE_AND_CLAIM_REGISTER.csv)
- [WORKZENX_V1_VS_V2_COMPARISON.html](WORKZENX_V1_VS_V2_COMPARISON.html)
