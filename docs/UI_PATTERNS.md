# Shared UI patterns

Batch 10.5 keeps the existing WorkzenX shell, routes, and actor workflows. New surfaces reuse these patterns.

- The desktop rail is 232 px and the header is one 60 px row. Actor switching, search, inbox count, profile, and Test Flows stay visible. Demo tools holds secondary controls when the width is limited.
- Lists show a Search label, filter chips, Clear filters, a result count, sortable headings, and 25 rows unless the address says otherwise. Empty scope, no matching filters, load failure, and denied access stay separate. Retry reloads a failed list.
- A record address survives refresh and is checked again for the current actor. Back keeps the list query, page, and selected row.
- Quick inspection uses the existing inspection page. A short decision uses the existing confirmation. Unsaved form values ask before discard, and the first invalid field receives focus. A stale save keeps the entered values and offers Reload. A save that fails for the whole form shows that failure instead of a field-correction summary.
- Dashboard totals open their filtered source. A trend is shown only when a comparable earlier total exists. Company Admin sees Needs attention above the chart, using pending approvals, failed integrations, and outstanding invitations.
- The room handoff uses one assignment. Inspection rework returns that assignment to the housekeeper. A reported issue creates one facility request. Facility can open triage. Other actors see the next team and handoff state without a triage link.
- HRS-DEC-003 is not decided in this batch. The existing inspection pass still follows the current room release rule for the demo fixture.
