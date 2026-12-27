import { readinessViewed } from './journey'
import type { ActorId, DemoDb, DemoRecord } from '../types/domain'

export type FlowStep = {
  id: string
  actorId: ActorId
  actorLabel: string
  instruction: string
  path: string
  done: (db: DemoDb, baseline: FlowBaseline) => boolean
}

export type DemoFlow = {
  id: string
  title: string
  steps: FlowStep[]
}

export type FlowBaseline = {
  capturedAt: string
  corrections: Record<string, string>
  assignments: Record<string, string>
  requests: Record<string, string>
  workOrders: Record<string, string>
  meetings: Record<string, string>
  tasks: string[]
  approvals: Record<string, string>
  auditExports: string[]
}

const BASELINE_KEY = 'workzenx.demo.flowBaseline'
const MANUAL_KEY = 'workzenx.demo.flowChecks'

function stamp(row: DemoRecord): string {
  return `${row.status}|${String(row.issueFound ?? '')}|${String(row.inspectionResult ?? '')}|${String(row.serviceRequestId ?? '')}|${String(row.verificationResult ?? '')}|${String(row.minutes ?? '')}|${actionTaskKey(row)}|${historyKey(row)}`
}

function actionTaskKey(row: DemoRecord): string {
  if (!Array.isArray(row.actionItems)) return ''
  return (row.actionItems as Array<{ id?: string; taskId?: string }>).map((item) => `${item.id ?? ''}:${item.taskId ?? ''}`).join(',')
}

function historyKey(row: DemoRecord): string {
  if (!Array.isArray(row.workflowHistory)) return ''
  return (row.workflowHistory as Array<{ action?: string }>).map((item) => String(item.action ?? '')).join(',')
}

export function captureBaseline(db: DemoDb): FlowBaseline {
  const map = (rows: DemoRecord[]) => Object.fromEntries(rows.map((row) => [row.id, stamp(row)]))
  return {
    capturedAt: new Date().toISOString(),
    corrections: map(db.collections.attendanceCorrections),
    assignments: map(db.collections.housekeepingAssignments),
    requests: map(db.collections.serviceRequests),
    workOrders: map(db.collections.workOrders),
    meetings: map(db.collections.meetings),
    tasks: db.collections.tasks.map((row) => row.id),
    approvals: map(db.collections.approvals),
    auditExports: db.collections.auditEvents.filter((row) => row.action === 'audit.export').map((row) => row.id),
  }
}

export function ensureBaseline(db: DemoDb): FlowBaseline {
  const raw = sessionStorage.getItem(BASELINE_KEY)
  if (raw) {
    try {
      return JSON.parse(raw) as FlowBaseline
    } catch {
      sessionStorage.removeItem(BASELINE_KEY)
    }
  }
  const baseline = captureBaseline(db)
  sessionStorage.setItem(BASELINE_KEY, JSON.stringify(baseline))
  return baseline
}

export function clearFlowSession(): void {
  sessionStorage.removeItem(BASELINE_KEY)
  sessionStorage.removeItem(MANUAL_KEY)
}

export function readManualChecks(): Record<string, boolean> {
  try {
    return JSON.parse(sessionStorage.getItem(MANUAL_KEY) || '{}') as Record<string, boolean>
  } catch {
    return {}
  }
}

export function writeManualChecks(value: Record<string, boolean>): void {
  sessionStorage.setItem(MANUAL_KEY, JSON.stringify(value))
}

function changed(baseline: Record<string, string>, row: DemoRecord): boolean {
  return baseline[row.id] !== stamp(row)
}

function historyHas(row: DemoRecord, action: string): boolean {
  return historyKey(row).toLowerCase().includes(action)
}

export type ReadinessStep = FlowStep & {
  page: string
  action: string
  expected: string
  recovery: string
  businessId: string
  recordHint: string
  auditAction: string
}

export type ReadinessFlow = {
  id: string
  title: string
  steps: ReadinessStep[]
}

function auditDone(db: DemoDb, action: string, businessId: string): boolean {
  return db.collections.auditEvents.some((row) => row.action === action && row.businessId === businessId)
}

export const READINESS_FLOWS: ReadinessFlow[] = [
  {
    id: 'clean-harbor',
    title: 'Start clean Harbor',
    steps: [
      { id: 'ch-ready', actorId: 'first_admin', actorLabel: 'Nadia Islam', instruction: 'Open Hotel readiness for Harbor, correct failing checks, then mark ready. Opening the page alone does not complete this step.', path: '/hotel/readiness', page: 'Hotel readiness', action: 'Mark ready', expected: 'A readiness.mark audit event is saved for Harbor.', recovery: 'Select Harbor, recheck, and mark ready only after every applicable check passes.', businessId: 'bus-2001', recordHint: 'bus-2001', auditAction: 'readiness.mark', done: (db) => auditDone(db, 'readiness.mark', 'bus-2001') },
      { id: 'ch-activate', actorId: 'first_admin', actorLabel: 'Nadia Islam', instruction: 'Mark ready, then activate the Harbor workspace. Do not create a reservation.', path: '/hotel/readiness', page: 'Hotel readiness', action: 'Activate workspace', expected: 'Harbor workspace is Active and an activation audit event is saved.', recovery: 'Recheck readiness. If the mark is stale, mark ready again.', businessId: 'bus-2001', recordHint: 'ws-2001', auditAction: 'workspace.activate', done: (db) => db.collections.workspaces.find((row) => row.businessId === 'bus-2001')?.state === 'ACTIVE' && auditDone(db, 'workspace.activate', 'bus-2001') },
      { id: 'ch-invite', actorId: 'first_admin', actorLabel: 'Nadia Islam', instruction: 'Create Laila Noor, l.noor@harbor.example, EMP-221, then send one SITE invitation for HBR and Reservation clerk.', path: '/users/operational', page: 'Operational users', action: 'Send invitation', expected: 'Laila is Invited, membership exists, and the grant is not effective.', recovery: 'Activate the workspace first. Refuse SYSTEM and River.', businessId: 'bus-2001', recordHint: 'EMP-221', auditAction: 'workspace.activate', done: (db) => db.collections.users.some((row) => String(row.email) === 'l.noor@harbor.example' && (row.status === 'INVITED' || row.status === 'ACTIVE')) && db.collections.memberships.some((row) => row.businessId === 'bus-2001' && db.collections.users.some((user) => user.id === row.userId && String(user.email) === 'l.noor@harbor.example')) },
      { id: 'ch-accept', actorId: 'first_admin', actorLabel: 'Laila Noor', instruction: 'Open the simulated invitation, keep the locked email and business, and accept with matching demo credentials.', path: '/platform/invitations', page: 'Simulated invitation', action: 'Accept invitation', expected: 'Laila is Active and the role is still pending.', recovery: 'Ask Nadia to resend if the link was cancelled.', businessId: 'bus-2001', recordHint: 'l.noor@harbor.example', auditAction: 'workspace.activate', done: (db) => db.collections.users.some((row) => String(row.email) === 'l.noor@harbor.example' && row.status === 'ACTIVE') },
      { id: 'ch-grant', actorId: 'first_admin', actorLabel: 'Nadia Islam', instruction: 'Assign the Reservation clerk role and confirm.', path: '/users/operational', page: 'Operational users', action: 'Assign role', expected: 'Laila has an active account, membership, a new version, and an effective grant.', recovery: 'Accept the invitation before assigning the role.', businessId: 'bus-2001', recordHint: 'l.noor@harbor.example', auditAction: 'role.assign', done: (db) => db.collections.users.some((row) => String(row.email) === 'l.noor@harbor.example' && row.grantEffective === true) && db.collections.auditEvents.some((row) => row.action === 'role.assign') },
      { id: 'ch-access', actorId: 'first_admin', actorLabel: 'Laila Noor', instruction: 'Sign in, select Harbor, and open the reservation workspace. Do not create a reservation.', path: '/sign-in', page: 'Sign in', action: 'Sign in as Laila', expected: 'The reservation workspace shows Harbor Court and the next responsibility.', recovery: 'If the role is pending, return to Nadia and assign it.', businessId: 'bus-2001', recordHint: 'prp-hbr', auditAction: 'workspace.access', done: (db) => db.collections.users.some((row) => String(row.email) === 'l.noor@harbor.example' && row.grantEffective === true && row.status === 'ACTIVE' && row.workspaceAccessedAt) && db.collections.auditEvents.some((row) => row.action === 'workspace.access' && row.businessId === 'bus-2001') },
    ],
  },
  {
    id: 'configured-harbor',
    title: 'Explore configured Harbor',
    steps: [
      { id: 'cfg-load', actorId: 'first_admin', actorLabel: 'Nadia Islam', instruction: 'Load Explore configured Harbor from Demo tools. The fixture uses the same saves as the clean journey.', path: '/hotel/readiness', page: 'Hotel readiness', action: 'Load configured Harbor', expected: 'Harbor is Active and Laila has an effective grant.', recovery: 'Start the Harbor scenario, then load the fixture again.', businessId: 'bus-2001', recordHint: 'bus-2001', auditAction: 'role.assign', done: (db) => db.collections.workspaces.find((row) => row.businessId === 'bus-2001')?.state === 'ACTIVE' && db.collections.users.some((row) => String(row.email) === 'l.noor@harbor.example' && row.grantEffective === true) },
      { id: 'cfg-river', actorId: 'first_admin', actorLabel: 'Nadia Islam', instruction: 'Switch to River and confirm Harbor readiness was not inherited.', path: '/hotel/readiness', page: 'Hotel readiness', action: 'Select River', expected: 'River cannot activate and Harbor records are absent.', recovery: 'Use the business switcher. River stays empty.', businessId: 'bus-river', recordHint: 'bus-river', auditAction: 'workspace.activate', done: (db) => readinessViewed(String(db.scenario), 'bus-river') && db.collections.workspaces.find((row) => row.businessId === 'bus-river')?.state !== 'ACTIVE' && !db.collections.properties.some((row) => row.businessId === 'bus-river' && row.ref === 'PRP-HBR') },
    ],
  },
  {
    id: 'attendance-only',
    title: 'Attendance only',
    steps: [
      { id: 'att-only', actorId: 'first_admin', actorLabel: 'Nadia Islam', instruction: 'Apply the labeled Attendance only scenario, then open Workspace readiness.', path: '/readiness', page: 'Workspace readiness', action: 'Open readiness', expected: 'Hotel prerequisites are Not applicable. Attendance checks use the selected business.', recovery: 'Reset the Harbor scenario if hotel records were loaded.', businessId: 'bus-2001', recordHint: 'MOD-031', auditAction: 'readiness.mark', done: (db) => {
        const draft = db.collections.workspaceDrafts.find((row) => row.businessId === 'bus-2001')
        const modules = Array.isArray(draft?.moduleIds) ? draft.moduleIds.map(String) : []
        return readinessViewed(String(db.scenario), 'bus-2001') && modules.includes('MOD-031') && !modules.includes('MOD-002')
      } },
    ],
  },
  {
    id: 'river-isolation',
    title: 'River isolation',
    steps: [
      { id: 'river-empty', actorId: 'first_admin', actorLabel: 'Nadia Islam', instruction: 'Select River and open readiness. River must not inherit Harbor rooms, capacity, or activation.', path: '/readiness', page: 'Workspace readiness', action: 'Select River', expected: 'River has no Harbor property and the workspace is not Active.', recovery: 'Switch back to Harbor. River records stay separate.', businessId: 'bus-river', recordHint: 'bus-river', auditAction: 'workspace.activate', done: (db) => readinessViewed(String(db.scenario), 'bus-river') && !db.collections.rooms.some((row) => row.businessId === 'bus-river') && db.collections.workspaces.find((row) => row.businessId === 'bus-river')?.state !== 'ACTIVE' },
    ],
  },
]

export const DEMO_FLOWS: DemoFlow[] = [
  {
    id: 'attendance',
    title: 'Attendance correction loop',
    steps: [
      {
        id: 'att-submit',
        actorId: 'employee',
        actorLabel: 'Employee',
        instruction: 'Open Request correction and submit a missed or late punch for Rafiul Islam.',
        path: '/attendance/correct',
        done: (db, baseline) => db.collections.attendanceCorrections.some((row) => row.employeeId === 'emp-04' && !baseline.corrections[row.id]),
      },
      {
        id: 'att-decide',
        actorId: 'hr_admin',
        actorLabel: 'HR / Workforce Admin',
        instruction: 'Open the correction queue and approve or reject Rafiul Islam’s new request with a comment.',
        path: '/corrections',
        done: (db, baseline) => db.collections.attendanceCorrections.some((row) => row.employeeId === 'emp-04' && (row.status === 'APPROVED' || row.status === 'REJECTED') && changed(baseline.corrections, row)),
      },
      {
        id: 'att-result',
        actorId: 'employee',
        actorLabel: 'Employee',
        instruction: 'Return to My attendance and confirm the decided correction is no longer pending.',
        path: '/attendance',
        done: (db, baseline) => db.collections.attendanceCorrections.some((row) => row.employeeId === 'emp-04' && (row.status === 'APPROVED' || row.status === 'REJECTED') && changed(baseline.corrections, row)),
      },
    ],
  },
  {
    id: 'housekeeping',
    title: 'Housekeeping inspection and issue loop',
    steps: [
      {
        id: 'hk-assign',
        actorId: 'housekeeping_supervisor',
        actorLabel: 'Housekeeping Supervisor',
        instruction: 'Mina already has open rooms. Assign another dirty room only if you need a fresh checkout clean, then continue.',
        path: '/hk/board',
        done: (db, baseline) => db.collections.housekeepingAssignments.some((row) => row.assigneeEmployeeId === 'emp-06' && !baseline.assignments[row.id]),
      },
      {
        id: 'hk-issue',
        actorId: 'housekeeping_staff',
        actorLabel: 'Housekeeping Staff',
        instruction: 'Accept and start an assigned room if needed, mark Issue found, and submit inspection so a facility request opens.',
        path: '/hk/rooms',
        done: (db, baseline) => db.collections.housekeepingAssignments.some((row) => row.assigneeEmployeeId === 'emp-06' && row.issueFound === true && row.serviceRequestId && changed(baseline.assignments, row)),
      },
      {
        id: 'hk-rework',
        actorId: 'housekeeping_supervisor',
        actorLabel: 'Housekeeping Supervisor',
        instruction: 'Inspect the submitted room and return it for rework with notes.',
        path: '/hk/inspect',
        done: (db, baseline) => db.collections.housekeepingAssignments.some((row) => row.inspectionResult === 'REWORK' && changed(baseline.assignments, row)),
      },
      {
        id: 'hk-pass',
        actorId: 'housekeeping_supervisor',
        actorLabel: 'Housekeeping Supervisor',
        instruction: 'After staff resubmits the reworked room, inspect again and pass it to Ready.',
        path: '/hk/inspect',
        done: (db, baseline) => db.collections.housekeepingAssignments.some((row) => row.issueFound === true && row.inspectionResult === 'PASS' && row.status === 'READY' && changed(baseline.assignments, row)),
      },
      {
        id: 'hk-triage',
        actorId: 'facility_supervisor',
        actorLabel: 'Facility Supervisor / Manager',
        instruction: 'Open triage and approve, reject, or convert the service request created by the housekeeping issue.',
        path: '/fac/triage',
        done: (db, baseline) => db.collections.serviceRequests.some((row) => row.requesterEmployeeId === 'emp-06' && row.assignmentId && row.status !== 'NEW' && (!baseline.requests[row.id] || changed(baseline.requests, row))),
      },
    ],
  },
  {
    id: 'facility',
    title: 'Facility work order loop',
    steps: [
      {
        id: 'fac-request',
        actorId: 'employee',
        actorLabel: 'Employee',
        instruction: 'Create a new service request. SR-1182 is already waiting if you want to reuse an open request instead, then mark this step yourself.',
        path: '/m/serviceRequests/new',
        done: (db, baseline) => db.collections.serviceRequests.some((row) => row.requesterEmployeeId === 'emp-04' && !baseline.requests[row.id]),
      },
      {
        id: 'fac-convert',
        actorId: 'facility_supervisor',
        actorLabel: 'Facility Supervisor / Manager',
        instruction: 'Triage a new request, convert it to a work order, and dispatch Tanvir Ahmed.',
        path: '/fac/triage',
        done: (db, baseline) => db.collections.workOrders.some((row) => row.requestId && row.assigneeEmployeeId === 'emp-08' && ['ASSIGNED', 'ACCEPTED', 'ARRIVED', 'IN_PROGRESS', 'ON_HOLD', 'PENDING_VERIFICATION', 'CLOSED'].includes(row.status) && (!baseline.workOrders[row.id] || changed(baseline.workOrders, row))),
      },
      {
        id: 'fac-execute',
        actorId: 'facility_technician',
        actorLabel: 'Facility Technician',
        instruction: 'On the dispatched work order, accept, arrive, start, hold with a reason, resume, and submit completion.',
        path: '/fac/work',
        done: (db, baseline) => db.collections.workOrders.some((row) => row.assigneeEmployeeId === 'emp-08' && ['PENDING_VERIFICATION', 'CLOSED'].includes(row.status) && historyHas(row, 'hold') && historyHas(row, 'submit') && changed(baseline.workOrders, row)),
      },
      {
        id: 'fac-verify',
        actorId: 'facility_supervisor',
        actorLabel: 'Facility Supervisor / Manager',
        instruction: 'Verify the completed work order with Pass.',
        path: '/fac/verify',
        done: (db, baseline) => db.collections.workOrders.some((row) => row.status === 'CLOSED' && historyHas(row, 'pass') && changed(baseline.workOrders, row)),
      },
    ],
  },
  {
    id: 'meeting',
    title: 'Meeting to task loop',
    steps: [
      {
        id: 'mtg-book',
        actorId: 'meeting_organizer',
        actorLabel: 'Meeting Organizer / Manager',
        instruction: 'Create a meeting. Try the same room and time again to confirm the conflict check blocks the second booking.',
        path: '/meetings/new',
        done: (db, baseline) => db.collections.meetings.some((row) => row.organizerEmployeeId === 'emp-10' && !baseline.meetings[row.id]),
      },
      {
        id: 'mtg-minutes',
        actorId: 'meeting_organizer',
        actorLabel: 'Meeting Organizer / Manager',
        instruction: 'Open the meeting, save minutes, add an action item for Rafiul Islam, and convert it to a task.',
        path: '/meetings/actions',
        done: (db, baseline) => db.collections.meetings.some((row) => {
          const converted = Array.isArray(row.actionItems) && (row.actionItems as Array<{ taskId?: string }>).some((item) => Boolean(item.taskId))
          return Boolean(String(row.minutes ?? '').trim()) && converted && changed(baseline.meetings, row)
        }),
      },
      {
        id: 'mtg-task',
        actorId: 'employee',
        actorLabel: 'Employee',
        instruction: 'Open My tasks and confirm the converted action item is assigned to you.',
        path: '/m/tasks',
        done: (db, baseline) => db.collections.tasks.some((row) => !baseline.tasks.includes(row.id) && Array.isArray(row.assigneeEmployeeIds) && row.assigneeEmployeeIds.includes('emp-04') && row.createdBy === 'user-arif'),
      },
    ],
  },
  {
    id: 'approval',
    title: 'Unified approval and audit loop',
    steps: [
      {
        id: 'apr-decide',
        actorId: 'approver',
        actorLabel: 'Approver / Verifier',
        instruction: 'Open My approvals and approve or reject a pending item with a comment.',
        path: '/approvals',
        done: (db, baseline) => db.collections.approvals.some((row) => row.approverUserId === 'user-shabnam' && row.status !== 'PENDING' && changed(baseline.approvals, row)),
      },
      {
        id: 'apr-audit',
        actorId: 'security_admin',
        actorLabel: 'Security / Audit Admin',
        instruction: 'Open the audit trail and export the filtered rows as CSV.',
        path: '/security/audit',
        done: (db, baseline) => db.collections.auditEvents.some((row) => row.action === 'audit.export' && !baseline.auditExports.includes(row.id)),
      },
    ],
  },
]
