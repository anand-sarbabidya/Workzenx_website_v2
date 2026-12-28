import type { Actor, CollectionName, DemoRecord } from '../types/domain'

export type ReportFilters = {
  from: string
  to: string
  siteId: string
  departmentId: string
}

export type ChartPoint = { name: string; value: number; late?: number; absent?: number }

export type ReportSection = {
  key: string
  title: string
  stats: Array<{ label: string; value: string }>
  charts: Array<{ title: string; kind: 'bar' | 'line' | 'pie'; data: ChartPoint[]; series?: string[] }>
  rows: Array<Record<string, string>>
}

function dayOf(record: DemoRecord): string {
  const raw = String(record.workDate ?? record.serviceDate ?? record.startsAt ?? record.dueAt ?? record.slaDueAt ?? record.occurredAt ?? record.updatedAt ?? record.createdAt ?? '')
  return raw.slice(0, 10)
}

export function inDateRange(record: DemoRecord, filters: ReportFilters): boolean {
  const day = dayOf(record)
  if (!day) return true
  return day >= filters.from && day <= filters.to
}

export function matchesOrg(record: DemoRecord, filters: ReportFilters): boolean {
  if (filters.siteId !== 'ALL' && record.siteId && record.siteId !== filters.siteId) return false
  if (filters.departmentId !== 'ALL' && record.departmentId && record.departmentId !== filters.departmentId) return false
  return true
}

function minutesBetween(start: unknown, end: unknown): number | null {
  const from = Date.parse(String(start ?? ''))
  const to = Date.parse(String(end ?? ''))
  if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) return null
  return Math.round((to - from) / 60000)
}

function countBy(rows: DemoRecord[], pick: (row: DemoRecord) => string): ChartPoint[] {
  const counts = new Map<string, number>()
  rows.forEach((row) => {
    const key = pick(row) || 'Unspecified'
    counts.set(key, (counts.get(key) ?? 0) + 1)
  })
  return [...counts.entries()].map(([name, value]) => ({ name, value }))
}

function labelOf(rows: DemoRecord[], id: unknown, fallback: string): string {
  const row = rows.find((item) => item.id === id)
  return row ? `${row.ref} · ${row.title}` : fallback
}

export function buildReports(input: {
  actor: Actor
  filters: ReportFilters
  employees: DemoRecord[]
  departments: DemoRecord[]
  attendance: DemoRecord[]
  corrections: DemoRecord[]
  rooms: DemoRecord[]
  assignments: DemoRecord[]
  workOrders: DemoRecord[]
  assets: DemoRecord[]
  tasks: DemoRecord[]
  meetings: DemoRecord[]
  locations: DemoRecord[]
}): ReportSection[] {
  const { filters } = input
  const employees = input.employees.filter((row) => matchesOrg(row, filters))
  const attendance = input.attendance.filter((row) => matchesOrg(row, filters) && inDateRange(row, filters))
  const corrections = input.corrections.filter((row) => matchesOrg(row, filters) && inDateRange(row, filters))
  const rooms = input.rooms.filter((row) => matchesOrg(row, filters))
  const assignments = input.assignments.filter((row) => matchesOrg(row, filters) && inDateRange(row, filters))
  const workOrders = input.workOrders.filter((row) => matchesOrg(row, filters) && inDateRange(row, filters))
  const assets = input.assets.filter((row) => matchesOrg(row, filters))
  const tasks = input.tasks.filter((row) => matchesOrg(row, filters) && inDateRange(row, filters))
  const meetings = input.meetings.filter((row) => matchesOrg(row, filters) && inDateRange(row, filters))

  const days = [...new Set(attendance.map((row) => String(row.workDate)))].sort()
  const trend = days.map((day) => {
    const dayRows = attendance.filter((row) => row.workDate === day)
    return {
      name: day,
      value: dayRows.filter((row) => row.status === 'PRESENT').length,
      late: dayRows.filter((row) => row.status === 'LATE').length,
      absent: dayRows.filter((row) => row.status === 'ABSENT' || row.status === 'MISSING_CHECKOUT').length,
    }
  })

  const decided = corrections.filter((row) => row.status !== 'PENDING')
  const turnaround = decided
    .map((row) => minutesBetween(row.occurredAt ?? row.createdAt, row.updatedAt))
    .filter((value): value is number => value != null)
  const avgCorrection = turnaround.length ? Math.round(turnaround.reduce((sum, value) => sum + value, 0) / turnaround.length) : 0

  const cleaning = assignments.filter((row) => row.startedAt && row.completedAt)
  const cleaningMinutes = cleaning
    .map((row) => minutesBetween(row.startedAt, row.completedAt))
    .filter((value): value is number => value != null)
  const avgClean = cleaningMinutes.length ? Math.round(cleaningMinutes.reduce((sum, value) => sum + value, 0) / cleaningMinutes.length) : 0
  const reworkByStaff = countBy(assignments, (row) => labelOf(input.employees, row.assigneeEmployeeId, 'Unassigned'))
    .map((point) => {
      const staffRows = assignments.filter((row) => labelOf(input.employees, row.assigneeEmployeeId, 'Unassigned') === point.name)
      const rework = staffRows.filter((row) => row.status === 'REWORK' || row.inspectionResult === 'REWORK' || row.inspectionResult === 'FAIL').length
      return { name: point.name, value: staffRows.length ? Math.round((rework / staffRows.length) * 100) : 0 }
    })

  const closed = workOrders.filter((row) => row.status === 'CLOSED')
  const open = workOrders.filter((row) => row.status !== 'CLOSED')
  const slaEligible = workOrders.filter((row) => row.slaDueAt)
  const slaMet = slaEligible.filter((row) => {
    const doneAt = row.closedAt ?? row.verifiedAt ?? (row.status === 'CLOSED' ? row.updatedAt : null)
    if (!doneAt) return String(row.slaDueAt) >= new Date().toISOString()
    return String(doneAt) <= String(row.slaDueAt)
  })
  const repairMinutes = closed
    .map((row) => {
      const logs = Array.isArray(row.timeLogs) ? row.timeLogs as Array<{ startedAt?: string; endedAt?: string; minutes?: number }> : []
      const logged = logs.reduce((sum, log) => sum + (Number(log.minutes) || minutesBetween(log.startedAt, log.endedAt) || 0), 0)
      return logged || minutesBetween(row.createdAt, row.updatedAt)
    })
    .filter((value): value is number => value != null)
  const mttr = repairMinutes.length ? Math.round(repairMinutes.reduce((sum, value) => sum + value, 0) / repairMinutes.length) : 0

  const overdue = tasks.filter((row) => row.status === 'OVERDUE' || (row.dueAt && String(row.dueAt) < new Date().toISOString() && !['DONE', 'CANCELLED'].includes(row.status)))
  const completion = countBy(tasks, (row) => labelOf(input.departments, row.departmentId, 'No department')).map((point) => {
    const deptTasks = tasks.filter((row) => labelOf(input.departments, row.departmentId, 'No department') === point.name)
    const done = deptTasks.filter((row) => row.status === 'DONE').length
    return { name: point.name, value: deptTasks.length ? Math.round((done / deptTasks.length) * 100) : 0 }
  })
  const utilization = countBy(meetings.filter((row) => row.status !== 'CANCELLED'), (row) => labelOf(input.locations, row.locationId, 'Unassigned room'))

  return [
    {
      key: 'workforce',
      title: 'Workforce and attendance',
      stats: [
        { label: 'Headcount in scope', value: String(employees.length) },
        { label: 'Present rows', value: String(attendance.filter((row) => row.status === 'PRESENT').length) },
        { label: 'Late rows', value: String(attendance.filter((row) => row.status === 'LATE').length) },
        { label: 'Correction turnaround (min)', value: String(avgCorrection) },
      ],
      charts: [
        { title: 'Headcount by status', kind: 'pie', data: countBy(employees, (row) => row.status) },
        { title: 'Daily present, late, and absent', kind: 'line', data: trend, series: ['value', 'late', 'absent'] },
        { title: 'Corrections by status', kind: 'bar', data: countBy(corrections, (row) => row.status) },
      ],
      rows: attendance.length
        ? attendance.map((row) => ({
          Ref: row.ref,
          Employee: labelOf(input.employees, row.employeeId, row.title),
          Date: String(row.workDate ?? ''),
          Status: row.status,
          LateMinutes: String(row.lateMinutes ?? 0),
        }))
        : [{ Ref: '—', Employee: 'No attendance rows in this scope', Date: '', Status: input.actor.scope, LateMinutes: '' }],
    },
    {
      key: 'housekeeping',
      title: 'Housekeeping',
      stats: [
        { label: 'Rooms in scope', value: String(rooms.length) },
        { label: 'Ready rooms', value: String(rooms.filter((row) => row.status === 'READY').length) },
        { label: 'Average cleaning turnaround (min)', value: String(avgClean) },
        { label: 'Rework assignments', value: String(assignments.filter((row) => row.status === 'REWORK' || row.inspectionResult === 'REWORK').length) },
      ],
      charts: [
        { title: 'Room readiness', kind: 'pie', data: countBy(rooms, (row) => row.status) },
        { title: 'Rework rate by staff (%)', kind: 'bar', data: reworkByStaff },
      ],
      rows: assignments.length
        ? assignments.map((row) => ({
          Ref: row.ref,
          Assignment: row.title,
          Staff: labelOf(input.employees, row.assigneeEmployeeId, 'Unassigned'),
          Status: row.status,
          TurnaroundMin: String(minutesBetween(row.startedAt, row.completedAt) ?? ''),
        }))
        : [{ Ref: '—', Assignment: 'No housekeeping rows in this scope', Staff: '', Status: input.actor.scope, TurnaroundMin: '' }],
    },
    {
      key: 'facility',
      title: 'Facility and assets',
      stats: [
        { label: 'Open work orders', value: String(open.length) },
        { label: 'Closed work orders', value: String(closed.length) },
        { label: 'SLA compliance', value: slaEligible.length ? `${Math.round((slaMet.length / slaEligible.length) * 100)}%` : '—' },
        { label: 'MTTR (min)', value: String(mttr) },
        { label: 'Out-of-service assets', value: String(assets.filter((row) => row.status === 'OUT_OF_SERVICE').length) },
      ],
      charts: [
        { title: 'Open vs closed work orders', kind: 'bar', data: workOrders.length ? [{ name: 'Open', value: open.length }, { name: 'Closed', value: closed.length }] : [] },
        { title: 'Work orders by status', kind: 'pie', data: countBy(workOrders, (row) => row.status) },
      ],
      rows: workOrders.length || assets.some((row) => row.status === 'OUT_OF_SERVICE')
        ? [
          ...workOrders.map((row) => ({ Ref: row.ref, Record: row.title, Type: 'Work order', Status: row.status, SLA: String(row.slaDueAt ?? '') })),
          ...assets.filter((row) => row.status === 'OUT_OF_SERVICE').map((row) => ({ Ref: row.ref, Record: row.title, Type: 'Asset', Status: row.status, SLA: '' })),
        ]
        : [{ Ref: '—', Record: 'No facility rows in this scope', Type: '', Status: input.actor.scope, SLA: '' }],
    },
    {
      key: 'tasks',
      title: 'Tasks and meetings',
      stats: [
        { label: 'Overdue tasks', value: String(overdue.length) },
        { label: 'Tasks in range', value: String(tasks.length) },
        { label: 'Completion rate', value: tasks.length ? `${Math.round((tasks.filter((row) => row.status === 'DONE').length / tasks.length) * 100)}%` : '—' },
        { label: 'Meetings in range', value: String(meetings.length) },
      ],
      charts: [
        { title: 'Completion rate by department (%)', kind: 'bar', data: completion },
        { title: 'Room utilization', kind: 'bar', data: utilization },
      ],
      rows: tasks.length || meetings.length
        ? [
          ...tasks.map((row) => ({ Ref: row.ref, Record: row.title, Type: 'Task', Status: row.status, Department: labelOf(input.departments, row.departmentId, '—') })),
          ...meetings.map((row) => ({ Ref: row.ref, Record: row.title, Type: 'Meeting', Status: row.status, Department: labelOf(input.locations, row.locationId, '—') })),
        ]
        : [{ Ref: '—', Record: 'No task or meeting rows in this scope', Type: '', Status: input.actor.scope, Department: '' }],
    },
  ]
}

export function reportCsv(sections: ReportSection[]): string {
  const lines = ['Section,Metric,Value']
  sections.forEach((section) => {
    section.stats.forEach((stat) => lines.push([section.title, stat.label, stat.value].map(csvCell).join(',')))
    section.rows.forEach((row) => {
      Object.entries(row).forEach(([key, value]) => lines.push([section.title, key, value].map(csvCell).join(',')))
    })
  })
  return lines.join('\n')
}

function csvCell(value: string): string {
  return `"${value.replaceAll('"', '""')}"`
}

export const REPORT_COLLECTIONS: CollectionName[] = [
  'employees',
  'departments',
  'sites',
  'attendanceRecords',
  'attendanceCorrections',
  'rooms',
  'housekeepingAssignments',
  'workOrders',
  'assets',
  'tasks',
  'meetings',
  'locations',
]
