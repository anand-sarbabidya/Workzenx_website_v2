import type { DemoDb, DemoRecord } from '../types/domain'

export type ClockAction = 'CLOCK_IN' | 'BREAK_START' | 'BREAK_END' | 'CLOCK_OUT'

const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000

export function workDateOf(iso: string): string {
  return new Date(new Date(iso).getTime() + DHAKA_OFFSET_MS).toISOString().slice(0, 10)
}

export function todayWorkDate(now = new Date()): string {
  return new Date(now.getTime() + DHAKA_OFFSET_MS).toISOString().slice(0, 10)
}

export function localMinutes(iso: string): number {
  const local = new Date(new Date(iso).getTime() + DHAKA_OFFSET_MS)
  return local.getUTCHours() * 60 + local.getUTCMinutes()
}

export function parseHm(value: unknown): number {
  const [hour, minute] = String(value ?? '09:00').split(':').map((part) => Number(part))
  return (hour || 0) * 60 + (minute || 0)
}

export function eventsFor(db: DemoDb, employeeId: string, workDate: string): DemoRecord[] {
  return db.collections.attendanceEvents
    .filter((event) => event.employeeId === employeeId && workDateOf(String(event.occurredAt ?? event.createdAt)) === workDate)
    .sort((a, b) => String(a.occurredAt).localeCompare(String(b.occurredAt)))
}

export function clockState(events: DemoRecord[]): 'OUT' | 'IN' | 'BREAK' | 'DONE' {
  const last = events.at(-1)
  if (!last) return 'OUT'
  if (last.eventType === 'CLOCK_OUT') return 'DONE'
  if (last.eventType === 'BREAK_START') return 'BREAK'
  return 'IN'
}

export function allowedClockActions(state: ReturnType<typeof clockState>): ClockAction[] {
  if (state === 'OUT') return ['CLOCK_IN']
  if (state === 'IN') return ['BREAK_START', 'CLOCK_OUT']
  if (state === 'BREAK') return ['BREAK_END']
  return []
}

export function rosterFor(db: DemoDb, employeeId: string, workDate: string): DemoRecord | undefined {
  return db.collections.rosters.find((row) => row.employeeId === employeeId && row.workDate === workDate && row.status !== 'CANCELLED')
}

export function shiftFor(db: DemoDb, roster: DemoRecord | undefined): DemoRecord | undefined {
  if (!roster?.shiftId) return undefined
  return db.collections.shifts.find((row) => row.id === roster.shiftId)
}

export function policyFor(db: DemoDb, siteId: unknown): DemoRecord | undefined {
  return db.collections.attendancePolicies.find((row) => row.status === 'ACTIVE' && (!row.siteId || row.siteId === siteId))
    ?? db.collections.attendancePolicies.find((row) => row.status === 'ACTIVE')
}

export function leaveCovers(db: DemoDb, employeeId: string, workDate: string): boolean {
  return db.collections.leaveRequests.some((row) => {
    if (row.employeeId !== employeeId || row.status !== 'APPROVED') return false
    return String(row.startDate) <= workDate && String(row.endDate) >= workDate
  })
}

export function recalculateAttendance(db: DemoDb, employeeId: string, workDate: string): DemoRecord {
  const employee = db.collections.employees.find((row) => row.id === employeeId)
  const events = eventsFor(db, employeeId, workDate)
  const roster = rosterFor(db, employeeId, workDate)
  const shift = shiftFor(db, roster)
  const policy = policyFor(db, employee?.siteId ?? roster?.siteId)
  const clockIn = events.find((event) => event.eventType === 'CLOCK_IN')
  const clockOut = [...events].reverse().find((event) => event.eventType === 'CLOCK_OUT')
  const grace = Number(policy?.graceMinutes ?? 15)
  const shiftStart = parseHm(shift?.startTime ?? '09:00')
  const shiftEnd = parseHm(shift?.endTime ?? '18:00')
  const onLeave = employee?.status === 'ON_LEAVE' || leaveCovers(db, employeeId, workDate)

  let status = 'ABSENT'
  let lateMinutes = 0
  if (onLeave) status = 'ON_LEAVE'
  else if (clockIn) {
    lateMinutes = Math.max(0, localMinutes(String(clockIn.occurredAt)) - (shiftStart + grace))
    status = lateMinutes > 0 ? 'LATE' : 'PRESENT'
    if (!clockOut) {
      const today = todayWorkDate()
      const nowMinutes = localMinutes(new Date().toISOString())
      if (workDate < today || (workDate === today && nowMinutes > shiftEnd)) status = 'MISSING_CHECKOUT'
    }
  } else if (workDate > todayWorkDate() || (workDate === todayWorkDate() && localMinutes(new Date().toISOString()) < shiftStart)) {
    status = roster ? 'SCHEDULED' : 'ABSENT'
  }

  const existing = db.collections.attendanceRecords.find((row) => row.employeeId === employeeId && row.workDate === workDate)
  const stamp = new Date().toISOString()
  const next: DemoRecord = {
    id: existing?.id ?? `ar-${employeeId}-${workDate}`,
    companyId: employee?.companyId ?? 'co-harborline',
    siteId: (employee?.siteId as string) ?? (roster?.siteId as string) ?? null,
    departmentId: (employee?.departmentId as string) ?? null,
    teamId: (employee?.teamId as string) ?? null,
    createdAt: existing?.createdAt ?? stamp,
    updatedAt: stamp,
    createdBy: existing?.createdBy ?? 'system',
    version: (existing?.version ?? 0) + 1,
    status,
    ref: existing?.ref ?? `ATT-${employeeId.replace('emp-', '')}-${workDate.replaceAll('-', '')}`,
    title: `${employee?.title ?? employeeId} · ${workDate}`,
    employeeId,
    workDate,
    shiftId: shift?.id ?? null,
    rosterId: roster?.id ?? null,
    clockInAt: clockIn?.occurredAt ?? null,
    clockOutAt: clockOut?.occurredAt ?? null,
    lateMinutes,
    eventIds: events.map((event) => event.id),
    occurredAt: clockIn?.occurredAt ?? `${workDate}T03:00:00.000Z`,
    activity: existing?.activity ?? [],
    workflowHistory: existing?.workflowHistory ?? [],
  }

  if (existing) {
    const index = db.collections.attendanceRecords.findIndex((row) => row.id === existing.id)
    db.collections.attendanceRecords[index] = next
  } else {
    db.collections.attendanceRecords.unshift(next)
  }
  return next
}
