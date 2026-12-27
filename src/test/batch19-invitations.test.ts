import { beforeEach, describe, expect, it } from 'vitest'
import { selectBusiness } from '../store/context'
import { loadDb, resetDb } from '../store/db'
import { loadConfiguredHarborFixture } from '../store/harborFixtures'
import { acceptOperationalInvite, createOperationalUser, expireOperationalInvite, revokeOperationalInvite, sendOperationalInvite } from '../store/invitations'
import { firstAdminActor, readInvitation, registerCustomer, revokeInvitation } from '../store/onboarding'
import { getActor } from '../auth/actors'
import { HARBOR_ENTITLEMENT_REFS } from '../data/catalogMap'
import { publishModule } from '../store/onboarding'

function nadia() {
  const actor = firstAdminActor(loadDb(), 'admin-nadia')
  if (!actor) throw new Error('Nadia is not signed in')
  return actor
}

function inviteFarzana() {
  const employee = loadDb().collections.employees.find((row) => row.businessId === 'bus-2001' && String(row.employeeNo ?? row.ref) === 'EMP-222')
  const role = loadDb().collections.roles.find((row) => row.businessId === 'bus-2001' && row.title === 'Reservation clerk')
  if (!employee || !role) throw new Error('Harbor invitation setup is missing')
  const created = createOperationalUser(nadia(), { email: 'f.rahman@harbor.example', displayName: 'Farzana Rahman', employeeId: employee.id, businessId: 'bus-2001' })
  if (!created.ok) throw new Error(created.error.message)
  const invited = sendOperationalInvite(nadia(), created.data.id, 'bus-2001', role.id, 'SITE', ['site-hbr'])
  if (!invited.ok) throw new Error(invited.error.message)
  return { userId: created.data.id, token: String(invited.data.inviteToken) }
}

describe('Batch 19 invitation expiry and revoke', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDb('harbor')
    selectBusiness(nadia(), 'bus-2001')
    const loaded = loadConfiguredHarborFixture(nadia())
    if (!loaded.ok) throw new Error(loaded.error.message)
    selectBusiness(nadia(), 'bus-2001')
  })

  it('expires the operational invitation itself and refuses acceptance with the expiry reason', () => {
    const invite = inviteFarzana()
    const expired = expireOperationalInvite(nadia(), invite.userId)
    expect(expired.ok).toBe(true)
    const db = loadDb()
    const user = db.collections.users.find((row) => row.id === invite.userId)
    const invitation = db.collections.invitations.find((row) => row.token === invite.token)
    expect(user?.status).toBe('EXPIRED')
    expect(invitation?.status).toBe('EXPIRED')
    const accepted = acceptOperationalInvite(invite.token, { displayName: 'Farzana Rahman', credential: 'farzana-secret', confirm: 'farzana-secret' })
    expect(accepted.ok).toBe(false)
    if (accepted.ok) return
    expect(accepted.error.message).toBe('This invitation has expired. The administrator can resend it.')
    expect(loadDb().collections.users.find((row) => row.id === invite.userId)?.status).toBe('EXPIRED')
  })

  it('revokes an operational invitation and refuses the old link', () => {
    const invite = inviteFarzana()
    const revoked = revokeOperationalInvite(nadia(), invite.userId)
    expect(revoked.ok).toBe(true)
    expect(loadDb().collections.invitations.find((row) => row.token === invite.token)?.status).toBe('REVOKED')
    const accepted = acceptOperationalInvite(invite.token, { displayName: 'Farzana Rahman', credential: 'farzana-secret', confirm: 'farzana-secret' })
    expect(accepted.ok).toBe(false)
    if (accepted.ok) return
    expect(accepted.error.message).toBe('This invitation was revoked. The administrator can send a new invitation.')
    expect(loadDb().collections.users.find((row) => row.id === invite.userId)?.status).toBe('REVOKED')
  })

  it('revokes a first-administrator invitation and keeps the old link unusable', () => {
    resetDb('clean')
    const amina = { ...getActor('system_super_admin'), name: 'Amina Rahman', userId: 'user-amina' }
    for (const ref of HARBOR_ENTITLEMENT_REFS) {
      const module = loadDb().collections.catalogModules.find((row) => row.ref === ref)
      if (!module) throw new Error(`Missing ${ref}`)
      const published = publishModule(amina, module.id, module.version)
      if (!published.ok) throw new Error(published.error.message)
    }
    const registered = registerCustomer(amina, {
      customerName: 'Harbor Hotels',
      primaryContact: 'Nadia Islam',
      adminEmail: 'n.islam@harbor.example',
      moduleRefs: [...HARBOR_ENTITLEMENT_REFS],
      idempotencyKey: 'batch19-revoke',
    })
    expect(registered.ok).toBe(true)
    if (!registered.ok) return
    const tenantId = String(registered.data.id)
    const token = String(loadDb().collections.invitations.find((row) => row.tenantId === tenantId)?.token)
    const revoked = revokeInvitation(amina, tenantId)
    expect(revoked.ok).toBe(true)
    const opened = readInvitation(token)
    expect(opened.ok).toBe(false)
    if (opened.ok) return
    expect(opened.error.message).toBe('This invitation was revoked. The platform administrator can resend it.')
    expect(loadDb().collections.invitations.find((row) => row.token === token)?.status).toBe('REVOKED')
  })
})
