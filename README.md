# WorkzenX

One Platform. Every Operation.

WorkzenX is a frontend-only operations workspace. This first slice includes the shared metadata engines, a localStorage demo database, the actor switcher, and the System Super Admin and Company Admin workspaces.

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on `http://127.0.0.1:4317`.

## How to use the demo

- Use the Actor dropdown in the top bar to switch among the 14 WorkzenX actors. The sidebar, dashboard, data scope, and action buttons follow the selected actor.
- Company Admin starts as the default actor and can manage company setup, sites and locations, users, roles, employees, module configuration, approval rules, integrations, reports, and audit.
- Switch to System Super Admin for tenant provisioning, plans, the module catalog, platform users, system health, feature flags, global integration monitoring, and audit.
- Status is never edited from a dropdown. Open a record and use the workflow buttons. Required comments are enforced, and each action writes an audit entry.
- Reset Demo Data restores the seeded Harborline Hospitality workspace.

## Data

All creates, edits, workflow transitions, and audit events persist in `localStorage` under `workzenx.demo.db.v1`. There is no backend in this slice. Sample data covers two sites, departments, teams, employees, rooms, assets, tasks, service requests, work orders, meetings, approvals, integrations, and audit events.

## Stack

React, TypeScript, Vite, Ant Design, React Router, and Recharts.
