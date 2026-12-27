import { beforeEach, describe, expect, it } from 'vitest'
import { getActor } from '../auth/actors'
import { HARBOR_ENTITLEMENT_REFS } from '../data/catalogMap'
import { createSeed } from '../data/seed'
import { getStorageError, loadDb, resetDb, saveDb } from '../store/db'
import {
  acceptInvitation,
  activateTenant,
  expireInvitationFixture,
  publishModule,
  registerCustomer,
  resendInvitation,
  signInFirstAdmin,
  suspendTenant,
} from '../store/onboarding'

const amina = () => {
  const actor = getActor('system_super_admin')
  return { ...actor, name: 'Amina Rahman', userId: 'user-amina' }
}

function publishHarborCatalog() {
  const actor = amina()
  for (const ref of [...HARBOR_ENTITLEMENT_REFS, 'MOD-029', 'MOD-031']) {
    const module = loadDb().collections.catalogModules.find((row) => row.ref === ref)
    if (!module) throw new Error(`Missing ${ref}`)
    const published = publishModule(actor, module.id, module.version)
    if (!published.ok) throw new Error(published.error.message)
  }
}

function registerHarbor(key = 'reg-harbor') {
  return registerCustomer(amina(), {
    customerName: 'Harbor Hotels',
    primaryContact: 'Nadia Islam',
    adminEmail: 'n.islam@harbor.example',
    planId: 'plan-ent',
    moduleRefs: HARBOR_ENTITLEMENT_REFS,
    idempotencyKey: key,
  })
}

describe('storage guard', () => {
  beforeEach(() => {
    localStorage.clear()
    resetDb()
  })

  it('keeps a previously edited record after reload', () => {
    const db = loadDb()
    const tenant = db.collections.tenants.find((row) => row.id === 'ten-harbor')
    if (!tenant) throw new Error('missing harborline tenant')
    tenant.title = 'Harborline edited'
    saveDb(db)
    expect(loadDb().collections.tenants.find((row) => row.id === 'ten-harbor')?.title).toBe('Harborline edited')
  })

  it('migrates a version 9 database without changing tenant counts', () => {
    const legacy = createSeed()
    legacy.schemaVersion = 9
    delete (legacy.collections as { entitlements?: unknown }).entitlements
    localStorage.setItem('workzenx.demo.db.v1', JSON.stringify(legacy))
    const migrated = loadDb()
    expect(getStorageError()).toBeNull()
    expect(migrated.schemaVersion).toBe(10)
    expect(migrated.collections.tenants).toHaveLength(legacy.collections.tenants.length)
    expect(migrated.collections.tenants.find((row) => row.id === 'ten-harbor')?.planId).toBe('plan-ent')
  })

  it('keeps unreadable bytes and does not reseed', () => {
    localStorage.setItem('workzenx.demo.db.v1', '{not-json')
    loadDb()
    expect(getStorageError()).toMatch(/original bytes were kept/)
    expect(localStorage.getItem('workzenx.demo.db.v1')).toBe('{not-json')
  })

  it('keeps the original bytes when migration finds a broken plan link', () => {
    const legacy = createSeed()
    legacy.schemaVersion = 9
    const tenant = legacy.collections.tenants[0]
    tenant.planId = 'plan-missing'
    const raw = JSON.stringify(legacy)
    localStorage.setItem('workzenx.demo.db.v1', raw)
    loadDb()
    expect(getStorageError()).toMatch(/missing plan/)
    expect(localStorage.getItem('workzenx.demo.db.v1')).toBe(raw)
  })
})

describe('clean onboarding lifecycle', () => {
  beforeEach(() => {
    localStorage.clear()
    resetDb('clean')
  })

  it('seeds only Amina, plans, and a draft catalog', () => {
    const db = loadDb()
    expect(db.scenario).toBe('clean')
    expect(db.collections.tenants).toHaveLength(0)
    expect(db.collections.platformUsers.map((row) => row.title)).toEqual(['Amina Rahman'])
    expect(db.collections.plans.map((row) => row.ref)).toEqual(['PLN-OPS', 'PLN-ENT', 'PLN-LEG'])
    expect(db.collections.catalogModules.every((row) => row.status === 'DRAFT')).toBe(true)
  })

  it('publishes a module without changing the customer count', () => {
    const before = loadDb().collections.tenants.length
    const module = loadDb().collections.catalogModules.find((row) => row.ref === 'MOD-001')
    if (!module) throw new Error('missing module')
    expect(publishModule(getActor('company_admin'), module.id, module.version).ok).toBe(false)
    const published = publishModule(amina(), module.id, module.version)
    expect(published.ok).toBe(true)
    expect(loadDb().collections.tenants).toHaveLength(before)
  })

  it('registers Harbor Hotels once and retries without a second tenant', () => {
    publishHarborCatalog()
    const first = registerHarbor()
    expect(first.ok).toBe(true)
    if (!first.ok) return
    expect(first.data.ref).toBe('TNT-2001')
    expect(first.data.status).toBe('PROVISIONING')
    const retry = registerHarbor()
    expect(retry.ok).toBe(true)
    expect(loadDb().collections.tenants).toHaveLength(1)
    expect(loadDb().collections.invitations.filter((row) => row.status === 'INVITED')).toHaveLength(1)
    const duplicate = registerHarbor('reg-harbor-2')
    expect(duplicate.ok).toBe(false)
    expect(loadDb().collections.tenants).toHaveLength(1)
  })

  it('leaves no tenant when entitlement recording fails', () => {
    publishHarborCatalog()
    const failed = registerCustomer(amina(), {
      customerName: 'Harbor Hotels',
      primaryContact: 'Nadia Islam',
      adminEmail: 'n.islam@harbor.example',
      moduleRefs: HARBOR_ENTITLEMENT_REFS,
      idempotencyKey: 'reg-fail',
      simulateEntitlementFailure: true,
    })
    expect(failed.ok).toBe(false)
    expect(loadDb().collections.tenants).toHaveLength(0)
    expect(loadDb().collections.invitations).toHaveLength(0)
    const retry = registerHarbor('reg-after-fail')
    expect(retry.ok).toBe(true)
    expect(loadDb().collections.tenants).toHaveLength(1)
  })

  it('refuses sign-in before acceptance, expires, resends, and rejects replay', () => {
    publishHarborCatalog()
    const registered = registerHarbor()
    if (!registered.ok) throw new Error(registered.error.message)
    expect(signInFirstAdmin('n.islam@harbor.example', 'setup-secret').ok).toBe(false)
    const token = String(loadDb().collections.invitations[0]?.token)
    expireInvitationFixture(amina(), registered.data.id)
    expect(acceptInvitation(token, { email: 'n.islam@harbor.example', displayName: 'Nadia Islam', credential: 'setup-secret', confirm: 'setup-secret' }).ok).toBe(false)
    const resent = resendInvitation(amina(), registered.data.id)
    expect(resent.ok).toBe(true)
    expect(acceptInvitation(token, { email: 'n.islam@harbor.example', displayName: 'Nadia Islam', credential: 'setup-secret', confirm: 'setup-secret' }).ok).toBe(false)
    const nextToken = String(loadDb().collections.invitations[0]?.token)
    const accepted = acceptInvitation(nextToken, { email: 'n.islam@harbor.example', displayName: 'Nadia Islam', credential: 'setup-secret', confirm: 'setup-secret' })
    expect(accepted.ok).toBe(true)
    if (!accepted.ok) return
    expect(accepted.data.permissions).toEqual(['core.tenant.configure', 'core.user.create', 'core.role.manage'])
    expect(JSON.stringify(loadDb())).not.toContain('setup-secret')
    expect(acceptInvitation(nextToken, { email: 'n.islam@harbor.example', displayName: 'Nadia Islam', credential: 'setup-secret', confirm: 'setup-secret' }).ok).toBe(false)
    expect(loadDb().collections.invitations.filter((row) => row.status === 'INVITED')).toHaveLength(0)
  })

  it('activates only for the platform administrator and suspends an active session', () => {
    publishHarborCatalog()
    const registered = registerHarbor()
    if (!registered.ok) throw new Error(registered.error.message)
    const token = String(loadDb().collections.invitations[0]?.token)
    acceptInvitation(token, { email: 'n.islam@harbor.example', displayName: 'Nadia Islam', credential: 'setup-secret', confirm: 'setup-secret' })
    const tenant = loadDb().collections.tenants[0]
    expect(activateTenant(getActor('company_admin'), tenant.id, tenant.version).ok).toBe(false)
    const activated = activateTenant(amina(), tenant.id, loadDb().collections.tenants[0].version)
    expect(activated.ok).toBe(true)
    expect(loadDb().collections.tenants.filter((row) => row.status === 'ACTIVE')).toHaveLength(1)
    expect(loadDb().collections.tenantAdmins.filter((row) => row.status === 'ACTIVE')).toHaveLength(1)
    const entitlement = loadDb().collections.entitlements.find((row) => row.status === 'RECORDED')
    expect(entitlement?.businessModulesActive).toEqual([])
    expect(signInFirstAdmin('n.islam@harbor.example', 'setup-secret').ok).toBe(true)
    const current = loadDb().collections.tenants[0]
    expect(suspendTenant(amina(), current.id, current.version, 'Payment review').ok).toBe(true)
    expect(signInFirstAdmin('n.islam@harbor.example', 'setup-secret').ok).toBe(false)
  })

  it('registers a second customer with a distinct id and label', () => {
    publishHarborCatalog()
    registerHarbor()
    const second = registerCustomer(amina(), {
      customerName: 'Cedar Quay Hotels',
      primaryContact: 'Rina Das',
      adminEmail: 'r.das@cedarquay.example',
      moduleRefs: HARBOR_ENTITLEMENT_REFS,
      idempotencyKey: 'reg-cedar',
    })
    expect(second.ok).toBe(true)
    if (!second.ok) return
    expect(second.data.ref).not.toBe('TNT-2001')
    expect(second.data.title).toBe('Cedar Quay Hotels')
    expect(loadDb().collections.tenants).toHaveLength(2)
  })
})
