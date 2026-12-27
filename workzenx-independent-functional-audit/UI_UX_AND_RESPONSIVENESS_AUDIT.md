# UI/UX and responsiveness audit

Browser checks used headless Chrome. No screenshots or recordings were made. Layout findings are limited to measured overflow, visible controls, and page text.

## Viewports

| Viewport | Pages checked | Result |
| --- | --- | --- |
| 1440 desktop | Super Admin dashboard, tenants, reports; employee schedule; company employee list; meeting create | No page-level horizontal overflow on the measured pages. Register customer remained visible on tenants. |
| 1280 laptop | Same Super Admin pages and the later employee, employee-list, and meeting-create pages | No page-level horizontal overflow on the measured pages. |
| 768 tablet | Same set, plus an earlier employee-list check | No page-level horizontal overflow on the measured pages. |
| 390 mobile | Same set, plus housekeeping rooms and tenants | No page-level horizontal overflow on the measured pages. Register customer remained visible. |

The journey-audit-7 menu sweep recorded no page overflow on 157 actor menu screens at 1440. Table overflow inside cards was not measured separately from page overflow.

## Themes and session

Dark theme set `data-theme=dark` on the Super Admin shell. Dark theme on operational pages was not rechecked in this audit. Reload restored the selected HR actor. No sign-out control was present. See BUG-006.

## Interaction quality

Several journeys still depend on knowing the next record. Employee Request leave is visible and leads to 403. Meeting room and request location controls open and show No data, so the form looks available and cannot be completed. The new-business readiness page did state remaining checks, including the failed site check.

Confirmation dialogs are part of publish, tenant activation, suspension, and session revoke. Catalog publish on the module detail page uses a Comment and OK confirmation. Missing that confirmation leaves the module in DRAFT. That is a confirmation requirement.

## What still feels unfinished

- Platform integration monitoring is on the Super Admin menu and returns 403.
- Employee leave and request forms cannot complete their required selections.
- Meeting booking cannot select a room.
- Signed-in sessions have no sign-out action.
- Harborline hotel commercial screens have no Harborline property records. The empty state is expected for that seed, and the hotel demonstration depends on Harbor or a new business.
- Most list screens were opened. Search, sort, pagination, edit, and delete were not exercised on each list.

## Not tested

Keyboard traversal, focus order, 200% zoom, reduced motion, screen-reader names, and dark theme on every operational page were not executed in this audit. Firefox and Safari were not used. Sticky action visibility on long forms was not measured.
