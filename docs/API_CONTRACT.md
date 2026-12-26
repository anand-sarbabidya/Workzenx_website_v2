# WorkzenX Laravel API contract

The React app calls `src/services/api`. When `VITE_USE_MOCK_API` is not `false`, those methods run against the browser demo database. When it is `false`, the same methods call `VITE_API_BASE_URL` plus the paths below.

Every path is prefixed with `/api/v1`. Send `Accept: application/json` and `Content-Type: application/json`. Writes that retry a clock, cleaning submit, or work-order action also send `Idempotency-Key`.

Successful responses return the payload directly, or `{ "data": ... }`. Errors use:

| Status | Body |
| --- | --- |
| 422 | `{ "message": "...", "errors": { "field": ["..."] } }` |
| 403 | `{ "message": "..." }` |
| 409 | `{ "message": "Record changed—refresh before retry" }` or the specific conflict text |
| 404 | `{ "message": "Record not found." }` |

Laravel must apply the signed-in user's permission key and data scope (`OWN`, `OWN/ASSIGNED`, `OWN/TEAM`, `TEAM/DEPARTMENT`, `DEPARTMENT/SITE`, `SITE`, `COMPANY`, `COMPANY/SITE`, `COMPANY/SYSTEM`, `CONFIGURED`, `SYSTEM`) before returning rows. A list the user cannot view returns 403 and records a denied action. A record outside scope returns 403.

`expectedVersion` is required on updates and workflow actions. A stale version returns 409.

## Shared record API

| Method | Endpoint | Permission | Scope | Request | 422 / 403 / 409 |
| --- | --- | --- | --- | --- | --- |
| `listRecords` | `GET /api/v1/{collection}?page&pageSize&search&filters&sort` | View permission for that collection | Actor scope | Query only. `filters` is a JSON object. `sort` is `ops` or `newest`. | 403 when the actor cannot view the collection |
| `listAll` | `GET /api/v1/{collection}/all` | Same view permission | Actor scope | None | 403 when the actor cannot view the collection. An empty array is also valid when permission passes and scope has no rows |
| `getRecord` | `GET /api/v1/{collection}/{id}` | Same view permission | Actor scope | None | 403 permission or scope. 404 missing record |
| `optionsFor` | `GET /api/v1/options/{source}?dependsOn=` | Actor must be allowed to read the source collection | Actor scope | `source` is `sites`, `departments`, `teams`, `employees`, `roles`, `locations`, `rooms`, `assets`, or `shifts` | 403 when the source is outside the actor's access |
| `createRecord` | `POST /api/v1/{collection}` | Collection create permission, for example `workforce.employee.create`, `tasks.task.create`, `facility.request.create`, `meetings.meeting.create` | New record is stamped with the actor's company and site | Form payload. Server assigns `id`, `ref`, `version`, `status`, and audit fields | 422 field errors from required fields, inactive references, duplicate email, or a meeting room conflict. 403 missing create permission |
| `updateRecord` | `PUT /api/v1/{collection}/{id}` | Collection edit permission | Record must be in scope | Payload plus `expectedVersion` | 422 validation. 403 permission or scope. 409 stale version |
| `transitionRecord` | `POST /api/v1/{collection}/{id}/actions/{action}` | Workflow permission for that action | Record must be in scope | `{ comment, checklist, expectedVersion, approvedValue }` | 422 unknown action, missing comment, incomplete checklist, or missing approved timestamp. 403 permission or scope. 409 stale version or action not valid for the current status |

Collection view permissions used by list and detail:

| Collection | Permission keys, any one is enough |
| --- | --- |
| employees | `workforce.employee.view`, `workforce.employee.create` |
| sites | `core.tenant.configure`, `site.dashboard.view`, `workforce.employee.view`, `facility.request.create`, `tasks.task.create`, `attendance.clock.execute` |
| locations | `core.tenant.configure`, `site.dashboard.view`, `facility.request.create`, `meetings.meeting.view`, `meetings.meeting.create` |
| tasks | `tasks.task.view`, `tasks.task.execute`, `tasks.task.create` |
| rooms | `housekeeping.assignment.view`, `site.dashboard.view`, `housekeeping.assignment.assign` |
| assets | `assets.asset.view`, `facility.request.create` |
| serviceRequests | `facility.request.view`, `facility.request.create`, `facility.request.manage` |
| workOrders | `facility.work_order.view`, `facility.work_order.execute`, `facility.work_order.assign` |
| meetings | `meetings.meeting.view`, `meetings.meeting.create` |
| auditEvents | `audit.view` |
| attendanceRecords | `attendance.record.view`, `attendance.correction.approve` |
| attendanceCorrections | `attendance.correction.approve`, `attendance.correction.create`, `attendance.record.view` |

The same view table in `src/store/api.ts` covers every other collection.

## Attendance

| Method | Endpoint | Permission | Scope | Request | 422 / 403 / 409 |
| --- | --- | --- | --- | --- | --- |
| `clockSnapshot` | `GET /api/v1/attendance/clock` | `attendance.clock.execute` | Own employee | None | 403 when the actor cannot clock |
| `executeClock` | `POST /api/v1/attendance/clock` | `attendance.clock.execute` | Own employee and permitted site | `{ action, siteId, latitude, longitude }` plus `Idempotency-Key`. `action` is `CLOCK_IN`, `CLOCK_OUT`, `BREAK_START`, or `BREAK_END` | 422 site not permitted or attendance not required. 403 no employee link. 409 action not valid for the current clock state. Replaying the same idempotency key returns the original result. Reusing a key for a different request returns 409 |
| `submitCorrection` | `POST /api/v1/attendance/corrections` | `attendance.correction.create` | Own employee | Work date, requested event type, requested time, reason, and optional attendance record or event id | 422 missing required correction fields. 403 missing permission |

## Communications and admin builders

| Method | Endpoint | Permission | Scope | Request | 422 / 403 / 409 |
| --- | --- | --- | --- | --- | --- |
| `markNotificationRead` | `POST /api/v1/notifications/{id}/read` | `inbox.view` | Recipient only | None | 403 inbox permission or another user's notification. 404 missing |
| `markNotificationUnread` | `POST /api/v1/notifications/{id}/unread` | `inbox.view` | Recipient only | None | 403 inbox permission or another user's notification. 404 missing |
| `visibleAnnouncements` | `GET /api/v1/announcements/visible` | `inbox.view` or `communications.announcement.manage` | Published audience for the actor | None | 403 when the actor cannot open announcements |
| `saveAnnouncement` | `POST /api/v1/announcements` | `communications.announcement.manage` | Company | `{ id?, title, body, audience, targetSiteId?, targetDepartmentId?, targetRoleId? }` | 422 missing title, body, or audience target. 403 missing permission |
| `publishAnnouncement` | `POST /api/v1/announcements/{id}/publish` | `communications.announcement.manage` | Company | None | 403 missing permission. 409 already published. 404 missing |
| `saveTemplate` | `POST /api/v1/notification-templates` | `communications.template.manage` | Company | `{ id?, title, channel, subject, body }` | 422 missing name or body, or an unknown `{{placeholder}}`. 403 missing permission |
| `savePreferences` | `PUT /api/v1/notification-preferences` | `inbox.view` or `communications.preferences.manage` | Own user | `{ inApp, email, push }` | 422 when every channel is off. 403 missing permission |
| `saveChecklistTemplate` | `POST /api/v1/checklist-templates` | `checklist.template.manage` | Company | `{ id?, title, appliesTo, items }` | 422 missing name, module, or items. 403 missing permission |
| `saveApprovalRule` | `POST /api/v1/approval-rules` | `approval.rule.manage` | Company | `{ id?, title, moduleAction, approverRoleId, thresholdDays, siteId? }` | 422 missing rule fields. 403 missing permission |

`renderTemplate` and `checklistFor` run in the browser from already loaded templates. Laravel should still store the template body and checklist items those helpers read.

## Approvals, tasks, and meetings

| Method | Endpoint | Permission | Scope | Request | 422 / 403 / 409 |
| --- | --- | --- | --- | --- | --- |
| `approvalQueue` | `GET /api/v1/approvals/queue` | `approval.view` or `*.approve` | Items assigned to the actor, plus source records waiting on that actor | None | Return an empty queue when the actor cannot approve |
| `decisionHistory` | `GET /api/v1/approvals/history` | `approval.view` or `*.approve` | Decisions by the actor | None | Empty list when the actor has no history |
| `decideQueueItem` | `POST /api/v1/approvals/{queueId}/decide` | `*.approve` | Queue item must belong to the actor | `{ decision: "APPROVE" \| "REJECT", comment, attachments }` | 422 reject without a comment, or a configured approval without a comment. 403 missing approve permission. 404 item no longer pending. Source workflow conflicts return 409 |
| `reassignTask` | `POST /api/v1/tasks/{taskId}/reassign` | `tasks.task.create` | Task in scope | `{ assigneeEmployeeId, expectedVersion }` | 422 inactive assignee or assignee outside the site. 403 permission or scope. 409 stale version or completed task |
| `roomConflict` | `POST /api/v1/meetings/conflict` | `meetings.meeting.create` or `meetings.meeting.view` | Meetings the actor can see | `{ locationId, startsAt, endsAt, ignoreId }` | Return the conflicting meeting, or null |
| `saveMeetingNotes` | `PUT /api/v1/meetings/{meetingId}/notes` | `meetings.meeting.create` | Meeting in scope | `{ minutes, expectedVersion }` | 422 empty minutes. 403 permission or scope. 409 stale version |
| `addActionItem` | `POST /api/v1/meetings/{meetingId}/actions` | `meetings.meeting.create` | Meeting in scope | `{ title, assigneeEmployeeId, dueAt, expectedVersion }` | 422 missing title, assignee, or due date. 403 permission or scope. 409 stale version |
| `convertActionItem` | `POST /api/v1/meetings/{meetingId}/actions/{actionItemId}/convert` | `tasks.task.create` | Meeting in scope | `{ expectedVersion }` | 403 permission or scope. 404 meeting or action item. 409 stale version or action item already linked to a task |

Meeting create uses `POST /api/v1/meetings`. The server must reject an overlapping booking for the same location with 422 and a field error on the time or room.

## Housekeeping and facility

| Method | Endpoint | Permission | Scope | Request | 422 / 403 / 409 |
| --- | --- | --- | --- | --- | --- |
| `assignRooms` | `POST /api/v1/housekeeping/assign` | `housekeeping.assignment.assign` | Rooms on the actor's site | `{ serviceDate, roomIds, serviceType, employeeId, teamId, priority, expectedStartAt, notes }` | 422 missing date, rooms, or assignee, DND or OOO room, inactive housekeeper. 403 room outside the site. 409 room already has an open assignment that day |
| `saveCleaningDraft` | `PUT /api/v1/housekeeping/{id}/draft` | `housekeeping.cleaning.execute` | Assigned room | Checklist, notes, usage, issue fields, `expectedVersion` | 403 not the assignee. 409 stale version or room not in progress |
| `submitCleaning` | `POST /api/v1/housekeeping/{id}/submit` | `housekeeping.cleaning.execute` | Assigned room | Same draft fields plus `expectedVersion` and `Idempotency-Key` | 422 issue found without category or description, or incomplete required checklist. 409 not in progress or stale version. An issue creates a `NEW` service request |
| `inspectRoom` | `POST /api/v1/housekeeping/{id}/inspect` | `housekeeping.inspection.verify` | Site housekeeping | `{ result: "PASS" \| "FAIL" \| "REWORK", score, checklist, notes, evidence, expectedVersion }` | 422 score outside 0–100, or fail/rework without notes. 403 missing permission. 409 stale version or wrong status |
| `triageRequest` | `POST /api/v1/service-requests/{id}/triage` | `facility.request.manage` | Site facility | `{ categoryId, priority, slaPolicyId, teamId, decision: "APPROVE" \| "REJECT" \| "CONVERT", reason, expectedVersion }` | 422 missing category or priority, or reject without a reason. 403 permission or scope. 409 stale version. `CONVERT` creates a work order |
| `assignWorkOrder` | `POST /api/v1/work-orders/{id}/assign` | `facility.work_order.assign` | Site facility | `{ employeeId, teamId, plannedStartAt, plannedEndAt, expectedVersion }` | 422 missing assignee or end before start. 403 missing permission. 409 stale version |
| `saveWorkDraft` | `PUT /api/v1/work-orders/{id}/draft` | `facility.work_order.execute` | Assigned work order | Resolution, checklist, parts, meter, time, `expectedVersion` | 403 not the assignee. 409 stale version |
| `runWorkAction` | `POST /api/v1/work-orders/{id}/actions/{action}` | `facility.work_order.execute` | Assigned work order | `{ action, payload, expectedVersion }` plus `Idempotency-Key`. Actions: `accept`, `arrive`, `start`, `hold`, `resume`, `submit_complete` | 422 hold without a reason, complete without a resolution, or incomplete required checklist. 409 stale version or action not valid for the status |
| `verifyWorkOrder` | `POST /api/v1/work-orders/{id}/verify` | `facility.work_order.verify` | Site facility | `{ result: "PASS" \| "REWORK", notes, expectedVersion }` | 422 rework without notes. 403 missing permission. 409 stale version or work order not pending verification. Pass closes the work order |
| `lookupAsset` | `GET /api/v1/assets/lookup?code=` | `assets.asset.view` | Site assets | Asset code or QR value | 422 empty code. 403 missing permission. 404 unknown code |
| `reportAssetIssue` | `POST /api/v1/assets/{assetId}/issues` | `facility.request.create` | Site asset | `{ description }` | 422 empty description. 403 missing permission. 404 missing asset |

`defaultCleanChecklist` is a browser fallback used when no housekeeping checklist template is active.

## Integrations and audit

| Method | Endpoint | Permission | Scope | Request | 422 / 403 / 409 |
| --- | --- | --- | --- | --- | --- |
| `saveIntegration` | `POST /api/v1/integrations` | `connect.integration.configure` | Company | Connector draft: name, type, method, base URL, auth type, credentials, scopes | 422 missing name, blocked or private URL, or missing credentials. 403 missing permission |
| `testConnection` | `POST /api/v1/integrations/{id}/test-connection` | `connect.integration.configure` | Company | None | 403 missing permission. 404 missing integration. Failed credentials stay on the record as an error result |
| `testSync` | `POST /api/v1/integrations/{id}/test-sync` | `connect.integration.configure` | Company | None | 409 or 422 when the connection has not succeeded. 403 missing permission |
| `activateIntegration` | `POST /api/v1/integrations/{id}/activate` | `connect.integration.configure` | Company | None | 422 connection test has not succeeded. 403 missing permission. 409 stale activation |
| `retryIntegrationEvent` | `POST /api/v1/integration-events/{id}/retry` | `connect.event.view` or configure | Company | `{ expectedVersion }` | 403 missing permission. 409 stale version or event not retryable |
| `saveWebhook` | `POST /api/v1/webhooks` | `connect.webhook.manage` | Company | Name, URL, events, active flag | 422 invalid or private URL. 403 missing permission. Response includes the signing secret once |
| `rotateWebhookSecret` | `POST /api/v1/webhooks/{id}/rotate` | `connect.webhook.manage` | Company | None | 403 missing permission. 404 missing webhook. Response includes the new secret once |
| `createApiClient` | `POST /api/v1/api-clients` | `connect.integration.configure` | Company | `{ name, scopes }` | 422 missing name or scopes. 403 missing permission. Response includes the client secret once |
| `revokeApiClient` | `POST /api/v1/api-clients/{id}/revoke` | `connect.integration.configure` | Company | `{ expectedVersion }` | 403 missing permission. 409 stale version or already revoked |
| `saveMapping` | `POST /api/v1/field-mappings` | `connect.integration.configure` | Company | `{ id?, integrationId, title, sourceField, targetField, transform }` | 422 missing fields. 403 missing permission |
| `saveSyncRule` | `POST /api/v1/sync-rules` | `connect.integration.configure` | Company | `{ id?, integrationId, title, direction, schedule, enabled }` | 422 missing fields. 403 missing permission |
| `exportAuditCsv` | `POST /api/v1/audit/export` | `audit.export` | Audit scope | `{ search, filters }` | 403 missing export permission. Success returns CSV text and writes an `audit.export` event |

Session revoke and device wipe are workflow or dedicated security actions already covered by the record API and the security screens. Laravel should return 403 when the actor lacks `security.view`.

## Reports and search

| Method | Endpoint | Permission | Scope | Request | 422 / 403 / 409 |
| --- | --- | --- | --- | --- | --- |
| `listForReport` | `GET /api/v1/reports/{collection}` | Same view permission as the collection. A `SYSTEM` actor may read operational collections for platform reporting | Actor scope. `SYSTEM` returns every tenant row the platform report is allowed to aggregate | Optional `from`, `to`, `siteId`, `departmentId` | 403 when the actor cannot view that collection and is not a system reporter |
| `globalSearch` | `GET /api/v1/search?q=` | View permission of each searched collection | Actor scope only | Query string. Search employees, sites, locations, tasks, rooms, assets, service requests, work orders, meetings, and audit events | 403 is not used for the combined search. Omit collections the actor cannot view. Return at most 20 hits: `{ collection, id, ref, title, path }` |

Report CSV and Print / Save PDF are produced in the browser from the scoped report rows. Laravel does not need a separate export endpoint for those buttons.

## Browser-only helpers

These methods do not call Laravel: `listCached`, `getCachedRecord`, `readDb`, `readCachedDb`, `clockCached`, `queueCached`, `historyCached`, `labelsFor`, `displayRecordValue`, `siteLabel`, `actorScopeLabel`, `downloadCsv`, `roomConflictSync`, `optionsCached`, `todayWorkDate`, `clearRetryKey`, `newIdempotencyKey`, `retryKey`, `getQaMode`, `setQaMode`, `subscribeQaMode`, and `mockApiEnabled`.

`readDb` loads the demo snapshot. A Laravel deployment should not expose that snapshot. Each screen already calls the record, queue, and report endpoints above.
