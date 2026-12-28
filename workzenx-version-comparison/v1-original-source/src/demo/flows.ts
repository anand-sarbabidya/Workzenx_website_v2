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
