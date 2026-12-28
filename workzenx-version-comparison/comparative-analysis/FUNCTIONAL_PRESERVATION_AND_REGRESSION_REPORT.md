# Functional preservation and regression report

[Master index](../MASTER_INDEX.html) · [V1 guide](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html) · [V2 guide](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html) · [Interactive comparison](WORKZENX_V1_VS_V2_COMPARISON.html)

V2 keeps every V1 source file. Most Harborline workflows behave as before. Some improved, some moved, and a few broke. No defect was corrected during this comparison.

| Classification of V1 workflow stages | Count |
| --- | --- |
| Preserved unchanged | 54 |
| Enhanced | 27 |
| Alternative implementation | 4 |
| Partially enhanced | 4 |
| Regression | 4 |

## Remains available in V2

| Comparison | V1 | Workflow | V2 | Note |
| --- | --- | --- | --- | --- |
| CMP-040 | [V1-WF-040](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-040) | Switch demonstration actor | [AC-20.1](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-20.1) | The Actor selector still switches among the 14 Harborline personas. Choosing a persona now also clears any signed-in session. |
| CMP-046 | [V1-WF-046](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-046) | Create and activate a subscription plan | [AC-26.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-26.3) | Plan creation and activation are unchanged. Registration can reference a plan. |
| CMP-049 | [V1-WF-049](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-049) | Add and activate a platform user | [AC-26.4](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-26.4) | Platform user creation is unchanged. |
| CMP-050 | [V1-WF-050](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-050) | Create and enable a feature flag | [AC-26.5](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-26.5) | Feature flags remain stored without effect. |
| CMP-051 | [V1-WF-051](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-051) | Acknowledge a system health issue | [AC-26](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-26) | System health acknowledgment is unchanged. |
| CMP-052 | [V1-WF-052](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-052) | Review subscriptions and platform audit | [AC-26](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-26) | Subscriptions remain seeded read-only records. |
| CMP-059 | [V1-WF-059](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-059) | Activate an employee | [AC-06.5](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-06.5) | Employee activation on the Harborline record is unchanged. New tenants have no equivalent for the PENDING attendance employee. |
| CMP-062 | [V1-WF-062](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-062) | Add an approval rule | [AC-03.8](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-03.8) | Approval rule configuration is unchanged. |
| CMP-064 | [V1-WF-064](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-064) | Review company integrations | [AC-03](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-03) | Company integration review is unchanged. |
| CMP-065 | [V1-WF-065](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-065) | View the company audit log | [AC-03](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-03) | The company audit log view is unchanged; new events carry a business. |
| CMP-066 | [V1-WF-066](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-066) | Add a department | [AC-06.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-06.3) | Department creation is unchanged. |
| CMP-067 | [V1-WF-067](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-067) | Add a team | [AC-06.4](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-06.4) | Team creation is unchanged. |
| CMP-068 | [V1-WF-068](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-068) | Add a shift template | [AC-06.6](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-06.6) | Shift templates are unchanged. |
| CMP-070 | [V1-WF-070](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-070) | Add a roster entry | [AC-06.6](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-06.6) | Roster entries are unchanged. |
| CMP-072 | [V1-WF-072](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-072) | View my schedule | [AC-14.5](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-14.5) | My schedule is unchanged, including the refused Request leave link. |
| CMP-074 | [V1-WF-074](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-074) | Review an attendance correction | [AC-06.8](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-06.8) | Correction review is unchanged apart from the module-state check. Recalculation still drops shift context. |
| CMP-075 | [V1-WF-075](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-075) | Record leave for an employee | [AC-06.9](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-06.9) | Recording leave is unchanged. |
| CMP-076 | [V1-WF-076](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-076) | Approve a leave request | [AC-06.9](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-06.9) | Leave approval is unchanged and still leaves the roster as scheduled. |
| CMP-077 | [V1-WF-077](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-077) | View my profile | [AC-14](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-14) | Profile remains read-only. |
| CMP-078 | [V1-WF-078](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-078) | Review team attendance | [AC-15.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-15.2) | Team attendance review is unchanged. |
| CMP-080 | [V1-WF-080](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-080) | Execute a task | [AC-14.4](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-14.4) | Task execution is unchanged. |
| CMP-081 | [V1-WF-081](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-081) | Verify a completed task | [AC-15.4](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-15.4) | Task verification is unchanged. |
| CMP-082 | [V1-WF-082](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-082) | Review team workload | [AC-15.5](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-15.5) | Team workload is unchanged. |
| CMP-083 | [V1-WF-083](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-083) | View approvals as a manager | [AC-15](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-15) | Manager approval viewing is unchanged and remains view-only. |
| CMP-088 | [V1-WF-088](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-088) | Log a shift handover | [AC-17.4](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-17.4) | Shift handover is unchanged. |
| CMP-089 | [V1-WF-089](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-089) | Log a lost and found item | [AC-17.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-17.3) | Lost and found logging is unchanged. |
| CMP-090 | [V1-WF-090](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-090) | Process a lost and found item | [AC-18.5](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-18.5) | Lost and found processing is unchanged. |
| CMP-091 | [V1-WF-091](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-091) | Add a consumable stock item | [AC-18.4](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-18.4) | Consumable stock is unchanged. |
| CMP-094 | [V1-WF-094](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-094) | Dispatch a work order | [AC-21.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-21.3) | Dispatch is unchanged. |
| CMP-095 | [V1-WF-095](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-095) | Execute a work order | [AC-19.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-19.2) | Work order execution is unchanged. |
| CMP-096 | [V1-WF-096](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-096) | Verify a work order | [AC-21.4](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-21.4) | Verification is unchanged. A notice explains that verification does not clear a room hold. |
| CMP-097 | [V1-WF-097](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-097) | Scan an asset and report an issue | [AC-19.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-19.3) | Asset scan is unchanged. |
| CMP-098 | [V1-WF-098](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-098) | View assets | [AC-19](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-19) | Assets remain seeded read-only records. |
| CMP-099 | [V1-WF-099](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-099) | Add a preventive maintenance plan | [AC-21.5](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-21.5) | Preventive maintenance plans are unchanged. |
| CMP-100 | [V1-WF-100](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-100) | Monitor SLA and technician workload | [AC-21](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-21) | SLA and technician workload monitoring are unchanged. |
| CMP-103 | [V1-WF-103](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-103) | View a meeting as a participant | [AC-14](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-14) | Viewing a meeting as a participant is unchanged. |
| CMP-104 | [V1-WF-104](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-104) | Decide an approval | [AC-23.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-23.2) | Approval decisions are unchanged. |
| CMP-105 | [V1-WF-105](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-105) | Review decision history | [AC-23](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-23) | Decision history is unchanged. |
| CMP-106 | [V1-WF-106](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-106) | Review site workforce and attendance | [AC-16.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-16.2) | Site oversight is unchanged, including the refused correction link. |
| CMP-107 | [V1-WF-107](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-107) | Reassign a site task | [AC-16.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-16.3) | Task reassignment is unchanged. |
| CMP-110 | [V1-WF-110](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-110) | Publish an announcement | [AC-03.10](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-03.10) | Announcements are unchanged. |
| CMP-111 | [V1-WF-111](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-111) | Read announcements | [AC-14](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-14) | Reading announcements is unchanged. |
| CMP-112 | [V1-WF-112](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-112) | Maintain notification templates | [AC-03](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-03) | Notification templates are unchanged. |
| CMP-113 | [V1-WF-113](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-113) | Set notification preferences | [AC-14](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-14) | Notification preferences are unchanged. |
| CMP-114 | [V1-WF-114](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-114) | Review delivery logs | [AC-03](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-03) | Delivery logs are unchanged. |
| CMP-118 | [V1-WF-118](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-118) | Add a field mapping | [AC-24](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-24) | Field mappings remain stored but unused. |
| CMP-119 | [V1-WF-119](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-119) | Add a sync rule | [AC-24](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-24) | Sync rules remain stored but unused. |
| CMP-120 | [V1-WF-120](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-120) | Retry an integration event | [AC-24.5](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-24.5) | Event retry is unchanged. |
| CMP-121 | [V1-WF-121](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-121) | Review API usage | [AC-24](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-24) | API usage is unchanged. |
| CMP-122 | [V1-WF-122](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-122) | Review and export the audit trail | [AC-25.2](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-25.2) | Audit review and export are unchanged. |
| CMP-123 | [V1-WF-123](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-123) | Revoke a session | [AC-25.3](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-25.3) | Revoking a seeded session is unchanged. |
| CMP-124 | [V1-WF-124](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-124) | Wipe a device | [AC-25.4](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-25.4) | Device wipe is unchanged. |
| CMP-125 | [V1-WF-125](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-125) | Review security events, conflicts, and denied actions | [AC-25](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-25) | Security review lists are unchanged. |
| CMP-126 | [V1-WF-126](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-126) | Run and export reports | [AC-03.11](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#AC-03.11) | Reporting behavior is unchanged; only chart colors changed. |

## Improved in V2

| Comparison | V1 | Workflow | Classification | Change |
| --- | --- | --- | --- | --- |
| CMP-039 | [V1-WF-039](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-039) | Open the application for the first time | Enhanced | The Harborline first visit is kept. Demo tools adds clean and Harbor starting scenarios. |
| CMP-041 | [V1-WF-041](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-041) | Use the actor dashboard | Alternative implementation | KPI cards remain. The yesterday trend is removed and Company Admin sees Needs attention first. |
| CMP-042 | [V1-WF-042](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-042) | Return to the workspace | Enhanced | The stored persona and data are still restored. A signed-in session is also restored. |
| CMP-043 | [V1-WF-043](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-043) | Find and open a record in a list | Enhanced | Search, page, and sort persist in the address; Clear filters, a result count, and Retry are added. |
| CMP-044 | [V1-WF-044](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-044) | Edit an existing record | Enhanced | Cancel asks before discarding edits, the first invalid field receives focus, and a stale business context is refused. |
| CMP-045 | [V1-WF-045](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-045) | Add and publish a catalog module | Partially enhanced | Publication now gates entitlement. Add catalog module is no longer offered on the catalog page. |
| CMP-047 | [V1-WF-047](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-047) | Provision a tenant | Enhanced | Register customer replaces the main path. The legacy Provision tenant form remains linked in the Harborline demonstration. |
| CMP-048 | [V1-WF-048](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-048) | Activate a tenant | Enhanced | New SaaS tenants activate only after the first administrator accepts. Legacy Harborline tenants keep the original detail page. |
| CMP-053 | [V1-WF-053](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-053) | Save the company profile | Enhanced | Harborline keeps the original form. New tenants use a company profile that gates later setup. |
| CMP-054 | [V1-WF-054](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-054) | Create a site | Enhanced | The same site form is used. Codes are unique per business and organization structure must be enabled. |
| CMP-055 | [V1-WF-055](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-055) | Add a location to a site | Enhanced | The site detail hierarchy remains and reads scoped locations. Organization and Hotel locations add further entry points. |
| CMP-056 | [V1-WF-056](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-056) | Review and toggle company modules | Partially enhanced | Deactivating Attendance now stops clock and correction actions. Other legacy modules remain unenforced. |
| CMP-057 | [V1-WF-057](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-057) | Create a role | Partially enhanced | A role editor matrix is added above the legacy Create role form. |
| CMP-058 | [V1-WF-058](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-058) | Register an employee | Alternative implementation | The Harborline employee form is unchanged. New tenants use minimum person records. |
| CMP-060 | [V1-WF-060](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-060) | Create and invite a user | Enhanced | The Harborline user form remains. Operational users adds a real invitation lifecycle. |
| CMP-061 | [V1-WF-061](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-061) | Activate a user | Enhanced | Harborline direct activation remains. Operational users activate by accepting an invitation. |
| CMP-063 | [V1-WF-063](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-063) | Build a checklist template | Enhanced | Checklist items gain order, Move up, Remove, and Photo required. Templates are versioned and blank required items are refused. |
| CMP-069 | [V1-WF-069](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-069) | Add an attendance policy | Alternative implementation | The Harborline policy form is unchanged. Attendance setup adds a separate policy form for new tenants. |
| CMP-071 | [V1-WF-071](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-071) | Clock in and out | Enhanced | Clock actions now check account, tenant, workspace, entitlement, module, and submodule state. |
| CMP-073 | [V1-WF-073](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-073) | Request an attendance correction | Enhanced | New corrections are closed while Attendance is inactive. |
| CMP-084 | [V1-WF-084](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-084) | Assign rooms for cleaning | Enhanced | The room board adds a floor filter, list view, room detail, staff eligibility, and hold checks. The menu label changed from Room board to Today’s work. |
| CMP-085 | [V1-WF-085](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-085) | Clean an assigned room | Enhanced | Cleaning shows the checklist version, enforces required photos, offers Reload on conflict, and shows the facility handoff. Start is relabeled Start cleaning. |
| CMP-086 | [V1-WF-086](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-086) | Inspect a cleaned room | Enhanced | The inspection queue gains search and filters. After saving, the detail stays open with a timeline. On new businesses a pass sets INSPECTED. |
| CMP-087 | [V1-WF-087](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-087) | Review housekeeping workload | Enhanced | Workload adds unassigned and open counts and an Eligible column. |
| CMP-093 | [V1-WF-093](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-093) | Triage a service request | Enhanced | Triage shows the source assignment and the room’s cleaning, occupancy, and hold state. |
| CMP-108 | [V1-WF-108](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-108) | Monitor site housekeeping and facility | Enhanced | Site housekeeping monitoring adds the room inventory board. |
| CMP-109 | [V1-WF-109](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-109) | Handle inbox notifications | Enhanced | The header adds an Inbox link with an unread count. |
| CMP-115 | [V1-WF-115](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-115) | Configure and enable an integration | Enhanced | The wizard continues after Save and continue. |
| CMP-116 | [V1-WF-116](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-116) | Create an API client | Enhanced | The one-time client secret dialog now appears. |
| CMP-117 | [V1-WF-117](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-117) | Register a webhook | Enhanced | The signing secret dialog now appears. |
| CMP-127 | [V1-WF-127](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-127) | Search across records | Enhanced | Open search results refresh when data changes. |
| CMP-128 | [V1-WF-128](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-128) | Use Mobile View | Partially enhanced | The field layout is kept. Mobile View moves into Demo tools on most widths, and the field layout duplicates Test Flows and omits Reset Demo Data. |
| CMP-129 | [V1-WF-129](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-129) | Follow a guided test flow | Enhanced | Test Flows moves into Demo tools and adds readiness scenarios and a Guided journey. |
| CMP-130 | [V1-WF-130](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-130) | Work offline and sync | Enhanced | Queued actions are bound to a business and rechecked against module state. Sync warnings include the reason. |
| CMP-131 | [V1-WF-131](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-WF-131) | Reset demonstration data | Alternative implementation | Reset Demo Data moves into Demo tools and clears only the confirmed scenario. |

## Harder to access

| Function | Change | Evidence |
| --- | --- | --- |
| Test Flows, Mobile View, and Reset Demo Data | Moved from the header into the Demo tools menu. | CP-14 |
| Legacy Provision tenant | Available only as a secondary link in the Harborline demonstration. | CP-02 |
| Legacy role form | Sits below the new role editor. | CP-12 |
| Returning to the inspection queue | Saving an inspection stays on the detail page. | src/pages/OperationsPages.tsx |
| Reset Demo Data in the field layout | No longer present in the field layout toolbar. | src/layout/AppShell.tsx |

## Partially broken

| Function | Reference | Effect |
| --- | --- | --- |
| Employee service request | [BUG-004](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-004) | Site and Location lists are empty. |
| Meeting room booking | [BUG-003](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-003) | Meeting room list is empty. |
| Meeting action-item assignment | [BUG-005](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-005) | Only the organizer can be chosen. |
| Task checklist template choice | Source comparison | The optional Checklist template list is empty for the Team Leader. The task still saves with the active task template. |
| Field layout toolbar | Source comparison | Test Flows appears twice. |

## Missing in V2

| Function | Detail |
| --- | --- |
| Add catalog module | The button is absent from the catalog page. The route /m/catalogModules/new remains but is not linked. |
| Dashboard trend indicator | Removed deliberately because the comparison was misleading. |

## V1 boundaries and their state in V2

| V1 boundary | Topic | V1 classification | State in V2 | Detail |
| --- | --- | --- | --- | --- |
| [V1-FB-001](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-001) | Authentication and sign-in | Available through an alternative V1 mechanism | Improved in V2 | Simulated sign-in exists; sign-out and session handling remain defective. |
| [V1-FB-002](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-002) | Clean onboarding scenario | Not implemented in V1 | Improved in V2 | Start clean onboarding is available. |
| [V1-FB-003](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-003) | Tenant provisioning creates only a tenant record | Partially implemented in V1 | Improved in V2 | Registration creates entitlement and a first administrator. |
| [V1-FB-004](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-004) | Customer entitlement configuration | Demonstration-only behavior | Improved in V2 | Entitlement is recorded; later grants are defective and withdrawal is unavailable. |
| [V1-FB-005](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-005) | Module catalog publication | Partially implemented in V1 | Improved in V2 | Publication gates entitlement. Adding a catalog module is no longer linked. |
| [V1-FB-006](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-006) | User invitation and acceptance | Partially implemented in V1 | Improved in V2 | Operational invitations have a lifecycle. |
| [V1-FB-007](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-007) | Operating as a newly created user | Not implemented in V1 | Improved in V2 | Operational users can sign in. |
| [V1-FB-008](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-008) | Role permissions and assignment | Partially implemented in V1 | Improved in V2 | Role permissions drive operational access. |
| [V1-FB-009](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-009) | Businesses and multiple businesses | Not implemented in V1 | Improved in V2 | Businesses and switching exist. |
| [V1-FB-010](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-010) | Workspace templates, systems, submodules, and dependencies | Not implemented in V1 | Improved in V2 | Solution builder exists. |
| [V1-FB-011](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-011) | Module activation enforcement | Partially implemented in V1 | Improved in V2 | Enforced for four mapped commands. |
| [V1-FB-012](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-012) | Readiness checks and workspace activation | Not implemented in V1 | Improved in V2 | Readiness and activation exist. |
| [V1-FB-013](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-013) | Hotel property and reservation configuration | Not implemented in V1 | Improved in V2 | Hotel configuration exists; operations remain outside scope. |
| [V1-FB-014](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-014) | Rooms, assets, and SLA policies are seeded | Demonstration-only behavior | Improved in V2 | Rooms can be created. Assets and SLA policies remain seeded. |
| [V1-FB-015](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-015) | Building and floor hierarchy | Available through an alternative V1 mechanism | Improved in V2 | Organization and Hotel locations extend the hierarchy. |
| [V1-FB-016](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-016) | Workforce structure configuration | Available through an alternative V1 mechanism | Remains available in V2 | Harborline HR screens remain. New tenants have no HR path. |
| [V1-FB-017](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-017) | Attendance policy effect | Partially implemented in V1 | Improved in V2 | Require location is enforced on the new policy form. |
| [V1-FB-018](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-018) | Clock-in availability | Partially implemented in V1 | Improved in V2 | Operational users with the permission can clock in. |
| [V1-FB-019](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-019) | Employee leave request | Partially implemented in V1 | Requires further development | Inherited as BUG-002. |
| [V1-FB-020](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-020) | User and tenant status enforcement | Partially implemented in V1 | Improved in V2 | Suspended users cannot clock and suspended tenants block first-administrator sign-in. |
| [V1-FB-021](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-021) | Feature flags | Demonstration-only behavior | Requires further development | Unchanged in V2. |
| [V1-FB-022](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-022) | Subscriptions | Demonstration-only behavior | Requires further development | Unchanged in V2. |
| [V1-FB-023](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-023) | Global integration monitoring | Partially implemented in V1 | Requires further development | Inherited as BUG-001. |
| [V1-FB-024](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-024) | Site manager and team leader approvals | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-025](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-025) | Approver source preview link | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-026](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-026) | Approval rule routing | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-027](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-027) | Page state resets after each save | Partially implemented in V1 | Improved in V2 | Saves no longer remount the page. |
| [V1-FB-028](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-028) | Integration execution | Demonstration-only behavior | Requires further development | Unchanged in V2. |
| [V1-FB-029](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-029) | Email and push delivery | Demonstration-only behavior | Requires further development | Unchanged in V2. |
| [V1-FB-030](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-030) | Attachments | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-031](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-031) | Security events, conflicts, and denied actions | Demonstration-only behavior | Requires further development | Unchanged in V2. |
| [V1-FB-032](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-032) | Preventive maintenance scheduling | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-033](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-033) | Task execution by other personas | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-034](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-034) | Fixed notification recipients | Demonstration-only behavior | Requires further development | Unchanged in V2. |
| [V1-FB-035](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-035) | Company profile | Partially implemented in V1 | Improved in V2 | The company profile gates setup and the scope chip shows the saved name. |
| [V1-FB-036](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-036) | Backend API mode | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-037](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-037) | Configuration authority grants | Available through an alternative V1 mechanism | Improved in V2 | Configuration authority is granted explicitly. |
| [V1-FB-038](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-038) | Returning user | Available through an alternative V1 mechanism | Improved in V2 | Signed-in sessions are restored. |
| [V1-FB-039](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-039) | Self-service profile editing | Not implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-040](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-040) | Intended production behavior | Unable to establish from available evidence | Requires further development | Both versions are frontend demonstrations. |
| [V1-FB-041](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-041) | Global search destinations | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-042](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-042) | Shift and stock configuration values | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-043](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-043) | New notification templates | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-044](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-044) | Offline conflicts | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-045](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-045) | Room turnover | Partially implemented in V1 | Requires further development | Unchanged in V2. |
| [V1-FB-046](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-046) | Duplicate tenant and roster detection | Not implemented in V1 | Improved in V2 | Duplicate customer names are refused. Duplicate roster entries remain unchecked. |
| [V1-FB-047](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-047) | Invitation expiry, readiness, and entitlement recovery | Not implemented in V1 | Improved in V2 | New recovery paths exist; RC-09 is blocked. |
| [V1-FB-048](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-048) | Resuming interrupted setup | Available through an alternative V1 mechanism | Improved in V2 | Drafts can be resumed. |
| [V1-FB-049](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-049) | Preconfigured demonstration records | Demonstration-only behavior | Improved in V2 | The clean scenario starts without customer records. |
| [V1-FB-050](../v1-documentation/V1_COMPLETE_ONBOARDING_GUIDE.html#V1-FB-050) | Decision notification links | Partially implemented in V1 | Requires further development | Unchanged in V2. |

## V1 strengths retained

| Strength | Detail |
| --- | --- |
| Consistent metadata-driven screens | Lists, forms, detail pages, and workflow actions share one engine, so every record type behaves the same way. |
| Fourteen role-specific workspaces | Each persona has its own menu, dashboard, data scope, and action set. |
| Closed-loop operations | Housekeeping, facility, task, attendance correction, and meeting workflows pass work between actors and update linked records. |
| Workflow-only status changes | Status cannot be edited on a form. Actions require permission, a valid starting state, and comments where configured. |
| Concurrency and idempotency handling | Updates check expectedVersion, and clock, cleaning, and work-order actions use idempotency keys. |
| Automatic audit trail | Creates, updates, and workflow actions write audit events, which can be filtered and exported. |
| Offline queue | Field actions can be queued offline and replayed once. |
| Field mobile layout | Employee, Housekeeping Staff, and Facility Technician have a phone layout with quick actions. |
| Scoped reporting and search | Reports and global search follow the current actor's data scope. |
| Guided demonstration and QA tools | Test Flows, the demo guide, and the Dev / QA toolbar support walkthroughs and state checks. |

## Outstanding audit defects

| Defect | Severity | Origin | Screen | Observed behavior |
| --- | --- | --- | --- | --- |
| [BUG-001](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-001) | High P1 | Inherited from V1 | Global integration monitoring | The page returns 403 Forbidden. The actor remains outside the list. |
| [BUG-002](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-002) | High P1 | Inherited from V1 | My schedule and leave create | The schedule shows Request leave. The destination returns 403 Forbidden. |
| [BUG-003](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-003) | High P1 | Regression introduced in V2 | Create meeting | The room list shows No data. A room booking and the overlap check cannot be completed. |
| [BUG-004](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-004) | High P1 | Regression introduced in V2 | Service request create | Site and Location lists show No data. Location is required, so the employee form cannot be saved. Asset scan can still create a request. |
| [BUG-005](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-005) | High P1 | Regression introduced in V2 | Meeting detail action items | The assignee list contains only HL-010 Arif Hossain. An action item can be converted only for the organizer. |
| [BUG-006](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-006) | Medium P2 | New in V2 functionality | Application shell and first-administrator session | No Sign out or Log out control is present. Harborline personas can switch actors. The first-administrator session stays signed in. |
| [BUG-007](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-007) | Medium P2 | Inherited from V1 | Attendance correction approval | clockInAt became 2026-12-27T09:30:00.000Z. status stayed LATE. shiftId and rosterId became null. lateMinutes became 375. |
| [BUG-008](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-008) | Medium P2 | New in V2 functionality | Operational dashboard and reservation workspace | The dashboard and reservation page used Harbor reservation wording, including Harbor Court reservations. |
| [BUG-009](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-009) | High P1 | New in V2 functionality | Operational invitation acceptance | The operational user record stores a credential field in plaintext. Sign-in compares that field directly. |
| [BUG-010](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-010) | High P1 | New in V2 functionality | Application shell | The page showed the Company Admin demonstration persona. |
| [BUG-011](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-011) | Medium P2 | New in V2 functionality | Administrator ready page | The page said Attendance stays unavailable because Attendance was not entitled. |
| [BUG-012](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-012) | Medium P2 | New in V2 functionality | Sign in | Sign-in always navigated to /onboarding/ready. |
| [BUG-013](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-013) | Low P3 | New in V2 functionality | Sign in | The page says to use the first administrator email. |
| [BUG-014](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-014) | High P1 | New in V2 functionality | Rates and availability | The page threw RangeError: Invalid time value and rendered no content. |
| [BUG-015](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-015) | Medium P2 | New in V2 functionality | Register customer | The review said shared services were included where required. Registration stayed on the review step with only the generic message Please correct the highlighted fields. |
| [BUG-016](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-016) | High P1 | New in V2 functionality | Tenant entitlements | The page said Module entitled. It is not active. ENT-2002 still omitted MOD-029. The earlier MOD-031 grant receipt gained MOD-029. |
| [BUG-017](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-017) | Medium P2 | New in V2 functionality | Roles and permissions | The button and success message say Assign to Nadia and Role assigned to Nadia. |
| [BUG-018](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-018) | Medium P2 | New in V2 functionality | Workspace setup | The hotel template draft contained MOD-001 through MOD-006, MOD-049, and MOD-050. MOD-048 and MOD-057 were absent. The dependency step reported Missing: None. The clean journey added MOD-048 and MOD-057 manually. |
| [BUG-019](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-BUG-019) | Low P3 | New in V2 functionality | Locations | The page said No building or floor exists for Harbor Court. Create the property first. |

## Documented V2 limitations

| Limitation | Topic | Current behavior |
| --- | --- | --- |
| [LIM-01](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-01) | Attendance minimum employee is stored as Pending | Save employee on Attendance setup requests ACTIVE, but the shared record builder always stores a new employee as PENDING. The table shows PENDING. The first administrator has no control to activate that employee. |
| [LIM-02](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-02) | Operational sign-in always opens the reservation workspace | After an effective grant, sign-in navigates every operational user to /reservations. A user without reservations.manage sees 403 Forbidden. |
| [LIM-03](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-03) | Operational navigation is limited to Home and Reservation workspace | An operational session shows only Home, plus Reservation workspace when reservations.manage is held. Clock in/out is reachable through the Clock status card on Home. |
| [LIM-04](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-04) | Business switching opens an administrator-only page | Switch business always navigates to /businesses/:id or /businesses/:id/setup. Those routes require core.tenant.configure, so an operational user sees 403 Forbidden after the context changes. |
| [LIM-05](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-05) | TEAM scope and DEPARTMENT scope on a new business | The role editor offers TEAM but has no team target picker, so saving fails with Select a named target for this scope. DEPARTMENT has a picker, but a new business has no department until housekeeping eligibility creates one. |
| [LIM-06](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-06) | First administrator cannot suspend or restore operational users | Suspend and Restore on Operational users require core.user.manage. The first administrator holds only core.user.create, so both actions are refused. |
| [LIM-07](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-07) | Stale readiness cannot be marked ready again from the screen | When a workspace is READY and a record later changes, the screen says Mark ready again before activation but shows only Activate workspace, which is refused. |
| [LIM-08](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-08) | Entitlement withdrawal is unavailable | Withdraw selected module always returns Withdrawal is blocked until Batch 14 handles active dependents. The entitlement history is unchanged. |
| [LIM-09](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-09) | Tenant retirement is unavailable | Tenant detail shows Terminal deactivation is unresolved and offers no Retire action. |
| [LIM-10](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-10) | Invitation acceptance errors replace the form | If the two demo credentials differ, the acceptance form is replaced by an error alert. The user must reload the invitation link. |
| [LIM-11](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-11) | Resending an open operational invitation leaves the previous link usable | Resend on an Invited operational account creates a new invitation without closing the earlier INVITED invitation. Acceptance checks the invitation token and the account state, so the earlier link can still be accepted. |
| [LIM-12](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-12) | Operational sign-in does not check tenant status | Operational sign-in checks only account state and credential. A user of a suspended tenant can open a session. Clock commands are still refused with TENANT_INACTIVE. |
| [LIM-13](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-13) | Operational account defaults | If Linked employee is empty, Create user links the first employee in the business. If Intended role is empty, Send invitation uses the first company role containing attendance.clock.execute. The email field starts with a sample address. |
| [LIM-14](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-14) | Role removal is unavailable | Operational users offers Assign role only. There is no unassign control. |
| [LIM-15](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-15) | Configuration role assignment replaces allowlist grants | Assign to Nadia rebuilds the administrator's permissions from core.* permissions plus assigned roles. Allowlist grants such as property.configure or attendance.policy.manage are dropped unless the assigned role includes them. |
| [LIM-16](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-16) | Attendance policy form limits | Site timezone offers only Asia/Dhaka. Save policy always creates a new policy record. Allow correction and Expected sequence rules are stored but not read by later operations. |
| [LIM-17](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-17) | Setup links point to pages the first administrator cannot open | Open setup for MOD-048 goes to /m/users and for MOD-029 to /m/employees. The Active tenant readiness fix goes to /m/tenants. The first administrator receives 403 Forbidden on those pages. |
| [LIM-18](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-18) | Business lifecycle status stays Setup | Workspace activation sets workspaceState to ACTIVE but leaves the business status at SETUP. |
| [LIM-19](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-19) | Existing site on business creation is only a reference | Choosing Existing site stores that site identifier on the new business. The site remains owned by its original business, so the new business still has no sites. |
| [LIM-20](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-20) | One operational account belongs to one business | An operational account is created in one business. Send invitation is refused once the account is Active, so an existing user cannot be added to a second business. |
| [LIM-21](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-21) | Front desk and housekeeping operational roles have no workspace | frontdesk.checkin can be saved on a role but no screen uses it. Housekeeping permissions can be saved, but the operational menu does not expose housekeeping screens and newly created rooms stay UNCONFIGURED, so no dirty room can be assigned. |
| [LIM-22](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-22) | Platform administrator has no sign-in | The platform administrator is reached through the Actor switcher or Start clean onboarding. The sign-in page accepts only first administrators and operational users. |
| [LIM-23](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-23) | Attendance-only demo fixture uses an unknown system | Demo tools → Attendance only writes system SYS-WORKFORCE into the Harbor draft. The catalog does not contain that system, so Save draft later reports Unknown identifier SYS-WORKFORCE. |
| [LIM-24](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-24) | Menu items are not filtered by permission | The first-administrator sidebar always lists hotel and attendance setup items. Pages open for setup authority, and saves are refused until the matching grant exists. Only Charge types is hidden while MOD-005 is inactive. |
| [LIM-25](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-25) | Human resources module has no setup path for a new tenant | MOD-029 can be entitled and activated, but the role editor offers no workforce permissions and the first administrator cannot open /m/employees. |
| [LIM-26](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-26) | Business edit and deactivation are absent | The Businesses list opens a business but offers no Edit name or Deactivate business action. |
| [LIM-27](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-27) | Tenant activation notice is not visible to the first administrator | Activate tenant stores an unread notification for the first administrator, but that account has no inbox.view permission. |
| [LIM-28](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-28) | Operational invitation has no timed expiry | Operational invitations expire only through Apply expiry fixture. First-administrator invitations use a 72-hour demonstration expiry. |
| [LIM-29](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-29) | Role editor stays in edit mode after saving | After Save role, the editor keeps that role selected in Edit role. Entering a new name and saving again overwrites the same role unless Edit role is cleared. |
| [LIM-30](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-30) | Legacy role form and Harborline user form | Create role below the role editor opens the legacy role form, which stores no scope. Users created on /m/users are activated directly by the administrator and have no credential, so they cannot sign in. |
| [LIM-31](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-31) | Approved leave does not change the roster | After leave approval, the overlapping roster entry remains SCHEDULED. |
| [LIM-32](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-32) | Activation panel uses the unsaved selection | The Activation panel is built from the current on-screen selection even when Save draft has not been clicked. Readiness reads the saved draft plus active modules. |
| [LIM-33](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-33) | Company setup milestone stays pending | On tenant detail, the Company setup milestone remains pending after the company profile is saved. |
| [LIM-34](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-34) | Operational role deactivation is not enforced | Deactivate role on the legacy role detail sets INACTIVE, but an operational user's permissions are read from assigned roles regardless of role status. |
| [LIM-35](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-35) | Handoffs between actors use demonstration controls | Invitations are opened from the Simulated invitation inbox or a link on the administrator's screen. Returning to an administrator requires Demo tools → Sign in or the Actor switcher. |
| [LIM-36](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-36) | Business context is lost when another user signs in | Only one business selection is stored. After another user selects a business, a returning administrator with several businesses has No business selected. |
| [LIM-37](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-37) | Reservation policy cannot be saved unchanged | Save on Reservation policies and Property policies is disabled until a value changes, and Fields changeable after confirmation starts empty. |
| [LIM-38](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-38) | Harbor sample values prefill new customers | Property name defaults to Harbor Court, the checklist defaults to KING departure clean, and several empty states mention Harbor. |
| [LIM-39](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-39) | Adding a module to an active workspace | An active workspace cannot be replaced by a template or blank start. Open proposed changes opens the builder, where a module can be added and activated. Readiness then reports Configuration changed after activation if new checks fail, while the workspace stays Active. |
| [LIM-40](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-40) | Deactivating a module also clears its submodules | Deactivating MOD-031 removes its active submodules. Reactivating MOD-031 does not restore SUB-0046. |
| [LIM-41](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-41) | Administrative permissions cannot be delegated through the role editor | The role editor matrix offers attendance and hotel permissions only. core.tenant.configure, core.user.create, core.role.manage, and core.module.configure cannot be placed on a role from that editor. |
| [LIM-42](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-42) | A workspace with only shared services cannot onboard an employee | Readiness passes when only MOD-048, MOD-049, MOD-050, and MOD-057 are active and a site exists. People requires a property and Attendance setup requires MOD-031, so no employee can be created. |
| [LIM-43](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-43) | Site manager correction link is refused | Review on Attendance exceptions opens /corrections/:id, which requires attendance.correction.approve. The Property / Site Manager does not hold that permission. |
| [LIM-44](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-44) | Operational dashboard cards lead to unavailable modules | An operational session uses the employee dashboard, which shows Open tasks, Next meeting, and Requests. Those modules are not part of a newly onboarded tenant and their routes are refused without the matching permissions. |
| [LIM-45](../../workzenx-onboarding-documentation/WORKZENX_COMPLETE_ONBOARDING_GUIDE.html#note-LIM-45) | Configuration authority on a second business | When the first administrator already holds a configuration role in another business, the property.configure allowlist grant is not applied in the new business. A configuration role must be created and assigned in that business. |

## Open decisions

- `HRS-DEC-001` Must a required not-ready room hard-block check-in, or may an authorized user record a continuation?
- `HRS-DEC-003` Is inspection required before room release?
- `WFM-DEC-002` Confirm the minimum employee record.
- `WFM-DEC-004` Decide whether leave approval must require a shift decision when scheduling is active, and whether an audited override remains.
- `WFM-DEC-007` MBD-004 and MBD-006: employee membership and cross-business workflows.
- `PX-DEC-001` What acceptance window applies to an invitation?
- `PX-DEC-005` May a customer upgrade a workspace to a new template version automatically?
- `PX-DEC-006` Is an empty workspace allowed for every business type?
- `PX-DEC-007` When a module is removed, which historical records must remain visible?
