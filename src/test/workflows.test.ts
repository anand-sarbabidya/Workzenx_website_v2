import { beforeEach, describe, expect, it } from 'vitest'
import { getActor } from '../auth/actors'
import { todayWorkDate } from '../store/attendance'
import { loadDb, resetDb } from '../store/db'
import {
  addActionItem,
  assignRooms,
  assignWorkOrder,
  convertActionItem,
  createRecord,
  getRecord,
  inspectRoom,
  roomConflict,
  runWorkAction,
  submitCleaning,
  submitCorrection,
  transitionRecord,
  triageRequest,
  verifyWorkOrder,
} from '../services/api'

function must<T>(result: { ok: true; data: T } | { ok: false; error: { message: string } }): T {
  if (!result.ok) throw new Error(result.error.message)
  return result.data
}

describe('operational workflow loops', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDb()
  })

  it('approves an employee attendance correction and appends the audit log', async () => {
    const employee = getActor('employee')
    const hr = getActor('hr_admin')
    const record = loadDb().collections.attendanceRecords.find((row) => row.id === 'ar-rafiul-yday')
    expect(record).toBeTruthy()
    const requested = `${String(record?.workDate)}T03:00:00.000Z`
    const submitted = must(await submitCorrection(employee, {
      workDate: record?.workDate,
      requestedEventType: 'CLOCK_IN',
      originalOccurredAt: record?.clockInAt,
      requestedOccurredAt: requested,
      reason: 'The lobby kiosk recorded the punch late.',
      attendanceRecordId: record?.id,
    }))
    expect(submitted.status).toBe('PENDING')
    const approved = must(await transitionRecord(hr, 'attendanceCorrections', submitted.id, 'approve', {
      approvedValue: requested,
      comment: 'Approved against the rostered start.',
      expectedVersion: submitted.version,
    }))
    expect(approved.status).toBe('APPROVED')
    const updated = loadDb().collections.attendanceRecords.find((row) => row.employeeId === 'emp-04' && row.workDate === record?.workDate)
    expect(updated?.clockInAt).toBe(requested)
    expect(loadDb().collections.auditEvents.some((row) => row.action === 'attendanceCorrections.approve' && row.targetId === submitted.id)).toBe(true)
  })

  it('runs the housekeeping loop through a service request, rework, and ready', async () => {
    const supervisor = getActor('housekeeping_supervisor')
    const staff = getActor('housekeeping_staff')
    const assigned = must(await assignRooms(supervisor, {
      serviceDate: todayWorkDate(),
      roomIds: ['room-804'],
      serviceType: 'CHECKOUT_CLEAN',
      employeeId: 'emp-06',
      priority: 'HIGH',
      notes: 'Checkout clean for room 804.',
    }))
    const assignmentId = assigned[0].id
    const accepted = must(await transitionRecord(staff, 'housekeepingAssignments', assignmentId, 'accept', { expectedVersion: assigned[0].version }))
    const started = must(await transitionRecord(staff, 'housekeepingAssignments', assignmentId, 'start', { expectedVersion: accepted.version }))
    const checklist = Object.fromEntries(((started.checklist as Array<{ id: string }>) ?? []).map((item) => [item.id, true]))
    const submitted = must(await submitCleaning(staff, assignmentId, {
      checklistResponses: checklist,
      issueFound: true,
      issueCategory: 'Plumbing',
      issueDescription: 'The bathroom tap is leaking onto the floor.',
      notes: 'Clean finished. Tap needs facilities.',
    }, started.version))
    expect(submitted.status).toBe('PENDING_INSPECTION')
    expect(submitted.serviceRequestId).toBeTruthy()
    const request = loadDb().collections.serviceRequests.find((row) => row.id === submitted.serviceRequestId)
    expect(request?.status).toBe('NEW')
    expect(request?.assignmentId).toBe(assignmentId)

    const reworked = must(await inspectRoom(supervisor, assignmentId, {
      result: 'REWORK',
      notes: 'Mirror still has streaks. Reclean before the next inspection.',
      expectedVersion: submitted.version,
    }))
    expect(reworked.status).toBe('REWORK')
    const restarted = must(await transitionRecord(staff, 'housekeepingAssignments', assignmentId, 'start', { expectedVersion: reworked.version }))
    const resubmitted = must(await submitCleaning(staff, assignmentId, {
      checklistResponses: checklist,
      issueFound: true,
      issueCategory: 'Plumbing',
      issueDescription: 'The bathroom tap is leaking onto the floor.',
      notes: 'Recleaned after rework.',
    }, restarted.version))
    const passed = must(await inspectRoom(supervisor, assignmentId, {
      result: 'PASS',
      notes: 'Room is ready.',
      expectedVersion: resubmitted.version,
    }))
    expect(passed.status).toBe('READY')
    expect(loadDb().collections.rooms.find((row) => row.id === 'room-804')?.status).toBe('READY')
  })

  it('converts a service request to a work order and closes it after verification', async () => {
    const supervisor = getActor('facility_supervisor')
    const technician = getActor('facility_technician')
    const request = loadDb().collections.serviceRequests.find((row) => row.id === 'sr-1')
    expect(request).toBeTruthy()
    const converted = must(await triageRequest(supervisor, 'sr-1', {
      categoryId: 'Electrical',
      priority: 'CRITICAL',
      slaPolicyId: 'sla-critical',
      teamId: 'team-fac-hvac',
      decision: 'CONVERT',
      expectedVersion: request!.version,
    }))
    expect(converted.status).toBe('CONVERTED')
    expect(converted.workOrderId).toBeTruthy()
    const workOrder = loadDb().collections.workOrders.find((row) => row.id === converted.workOrderId)
    expect(workOrder?.status).toBe('OPEN')
    const assigned = must(await assignWorkOrder(supervisor, workOrder!.id, {
      employeeId: 'emp-08',
      teamId: 'team-fac-hvac',
      expectedVersion: workOrder!.version,
    }))
    const accepted = must(await runWorkAction(technician, assigned.id, 'accept', {}, assigned.version))
    const arrived = must(await runWorkAction(technician, assigned.id, 'arrive', {}, accepted.version))
    const started = must(await runWorkAction(technician, assigned.id, 'start', { resolution: '' }, arrived.version))
    const checklist = Object.fromEntries(((started.checklist as Array<{ id: string; required: boolean }>) ?? []).filter((item) => item.required).map((item) => [item.id, true]))
    const completed = must(await runWorkAction(technician, assigned.id, 'submit_complete', {
      checklistResponses: checklist,
      resolution: 'Reset the lift controller and confirmed the car travels between floors.',
    }, started.version))
    expect(completed.status).toBe('PENDING_VERIFICATION')
    const closed = must(await verifyWorkOrder(supervisor, assigned.id, {
      result: 'PASS',
      notes: 'Lift is back in service.',
      expectedVersion: completed.version,
    }))
    expect(closed.status).toBe('CLOSED')
  })

  it('blocks a double-booked room and converts a meeting action item into a task', async () => {
    const organizer = getActor('meeting_organizer')
    expect(roomConflict('loc-mgd-lobby', '2026-12-27T03:40:00.000Z', '2026-12-27T03:50:00.000Z')).toBeTruthy()
    const blocked = await createRecord(organizer, 'meetings', 'meetings.meeting.create', {
      title: 'Overlapping lobby huddle',
      startsAt: '2026-12-27T03:40:00.000Z',
      endsAt: '2026-12-27T03:50:00.000Z',
      timezone: 'Asia/Dhaka',
      participantEmployeeIds: ['emp-10', 'emp-04'],
      locationId: 'loc-mgd-lobby',
      description: 'This booking overlaps the morning huddle.',
    })
    expect(blocked.ok).toBe(false)
    if (!blocked.ok) expect(blocked.error.fields?.locationId).toMatch(/already books this room/)

    const meeting = must(await createRecord(organizer, 'meetings', 'meetings.meeting.create', {
      title: 'Afternoon arrivals briefing',
      startsAt: '2026-12-27T08:00:00.000Z',
      endsAt: '2026-12-27T08:30:00.000Z',
      timezone: 'Asia/Dhaka',
      participantEmployeeIds: ['emp-10', 'emp-04'],
      locationId: 'loc-mgd-lobby',
      description: 'Walk the arrivals board and assign follow-ups.',
    }))
    const withItem = must(await addActionItem(organizer, meeting.id, {
      title: 'Send the VIP arrival note',
      assigneeEmployeeId: 'emp-04',
      dueAt: '2026-12-27T10:00:00.000Z',
    }, meeting.version))
    const item = (withItem.actionItems as Array<{ id: string }>)[0]
    const task = must(await convertActionItem(organizer, meeting.id, item.id, withItem.version))
    expect(task.title).toBe('Send the VIP arrival note')
    expect(loadDb().collections.tasks.some((row) => row.id === task.id && row.meetingId === meeting.id)).toBe(true)
  })

  it('lets the assigned approver open the leave and work-order sources on the queue', async () => {
    const approver = getActor('approver')
    const leave = await getRecord(approver, 'leaveRequests', 'lv-sumaiya-dec')
    const workOrder = await getRecord(approver, 'workOrders', 'wo-1')
    expect(leave.ok).toBe(true)
    expect(workOrder.ok).toBe(true)
    if (leave.ok) expect(leave.data.status).toBe('PENDING')
    if (workOrder.ok) expect(workOrder.data.ref).toBe('WO-5521')
  })
})
