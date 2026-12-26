import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { getActor } from '../auth/actors'
import { routeAccess } from '../auth/access'
import { Root } from '../Root'
import { assignWorkOrder, createApiClient, createRecord, updateRecord } from '../services/api'
import { loadDb, resetDb } from '../store/db'

describe('hardening', () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem('workzenx.ui.welcome', 'seen')
    sessionStorage.clear()
    resetDb()
  })

  it('blocks cyclic managers, cyclic locations, and inverted dates', async () => {
    const hr = getActor('hr_admin')
    const employee = loadDb().collections.employees.find((row) => row.id === 'emp-04')
    expect(employee).toBeTruthy()
    const self = await updateRecord(hr, 'employees', 'emp-04', 'workforce.employee.update', { ...employee, managerEmployeeId: 'emp-04' }, employee!.version)
    expect(self.ok).toBe(false)
    if (!self.ok) expect(self.error.fields?.managerEmployeeId).toMatch(/themselves|cycle/)

    const badHire = await updateRecord(hr, 'employees', 'emp-04', 'workforce.employee.update', { ...employee, hireDate: '2026-12-10', terminationDate: '2026-12-01' }, employee!.version)
    expect(badHire.ok).toBe(false)
    if (!badHire.ok) expect(badHire.error.fields?.terminationDate).toMatch(/precede/)

    const invalid = await updateRecord(hr, 'employees', 'emp-04', 'workforce.employee.update', { ...employee, hireDate: 'not-a-date' }, employee!.version)
    expect(invalid.ok).toBe(false)
    if (!invalid.ok) expect(invalid.error.fields?.hireDate).toMatch(/valid hire date/)

    const admin = getActor('company_admin')
    const child = loadDb().collections.locations.find((row) => row.parentId)
    const parent = loadDb().collections.locations.find((row) => row.id === child?.parentId)
    expect(child && parent).toBeTruthy()
    const cycle = await updateRecord(admin, 'locations', parent!.id, 'core.tenant.configure', { ...parent, parentId: child!.id }, parent!.version)
    expect(cycle.ok).toBe(false)
    if (!cycle.ok) expect(cycle.error.fields?.parentId).toMatch(/cycle|own parent/)

    const leader = getActor('team_leader')
    const task = await createRecord(leader, 'tasks', 'tasks.task.create', {
      title: 'Inverted due time',
      startsAt: '2026-12-27T10:00:00.000Z',
      dueAt: '2026-12-27T09:00:00.000Z',
      siteId: 'site-mgd',
      assigneeEmployeeIds: ['emp-04'],
    })
    expect(task.ok).toBe(false)
    if (!task.ok) expect(task.error.fields?.dueAt).toMatch(/on or after/)

    const supervisor = getActor('facility_supervisor')
    const workOrder = loadDb().collections.workOrders.find((row) => row.status === 'OPEN')
    if (workOrder) {
      const planned = await assignWorkOrder(supervisor, workOrder.id, {
        employeeId: 'emp-08',
        plannedStartAt: '2026-12-27T12:00:00.000Z',
        plannedEndAt: '2026-12-27T11:00:00.000Z',
        expectedVersion: workOrder.version,
      })
      expect(planned.ok).toBe(false)
    }
  })

  it('keeps a new API client secret out of stored records', async () => {
    const admin = getActor('integration_admin')
    const created = await createApiClient(admin, { name: 'Night audit client', scopes: ['tasks.read'] })
    expect(created.ok).toBe(true)
    if (!created.ok) return
    const stored = JSON.stringify(loadDb())
    expect(stored.includes(created.data.secret)).toBe(false)
    expect(created.data.record.credentialMask).toBeTruthy()
    expect(String(created.data.record.credentialMask)).not.toBe(created.data.secret)
  })

  it('shows a 403 page when an employee opens the audit route', async () => {
    expect(routeAccess(getActor('employee'), '/admin/audit')).toBe('forbidden')
    expect(routeAccess(getActor('employee'), '/security/audit')).toBe('forbidden')
    expect(routeAccess(getActor('security_admin'), '/security/audit')).toBe('ok')
    expect(routeAccess(getActor('employee'), '/workforce-reports')).toBe('ok')
    expect(routeAccess(getActor('employee'), '/company')).toBe('forbidden')
    localStorage.setItem('workzenx.demo.actor', 'employee')
    window.history.pushState({}, '', '/admin/audit')
    render(<Root />)
    expect(await screen.findByText('403 Forbidden')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back to My Dashboard' })).toBeInTheDocument()
  })
})
