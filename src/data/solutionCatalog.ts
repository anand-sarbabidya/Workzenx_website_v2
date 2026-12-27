import { canonicalModuleRef } from './catalogMap'

export type CatalogKind = 'system' | 'module' | 'submodule' | 'service'

export type CatalogEntry = {
  id: string
  name: string
  kind: CatalogKind
  parentId: string | null
  systemIds: string[]
  required: string[]
  optional: string[]
  nav: string[]
  standalone: boolean
  unresolved?: boolean
  note?: string
}

export const SOLUTION_CATALOG: CatalogEntry[] = [
  { id: 'SYS-HOTEL', name: 'Hotel Property Management', kind: 'system', parentId: null, systemIds: ['SYS-HOTEL'], required: ['MOD-049', 'MOD-050'], optional: [], nav: ['Property setup'], standalone: false },
  { id: 'SYS-ATT', name: 'Attendance', kind: 'system', parentId: null, systemIds: ['SYS-ATT'], required: ['MOD-031'], optional: ['MOD-029'], nav: ['My Day', 'Attendance'], standalone: true },
  { id: 'SYS-HR', name: 'Human resources', kind: 'system', parentId: null, systemIds: ['SYS-HR'], required: ['MOD-029'], optional: [], nav: ['Employees'], standalone: true },
  { id: 'MOD-001', name: 'Hotel property management', kind: 'module', parentId: 'SYS-HOTEL', systemIds: ['SYS-HOTEL'], required: ['MOD-049', 'MOD-050'], optional: [], nav: ['Property setup'], standalone: false },
  { id: 'MOD-002', name: 'Room management', kind: 'module', parentId: 'SYS-HOTEL', systemIds: ['SYS-HOTEL'], required: ['MOD-001', 'MOD-050'], optional: [], nav: ['Rooms'], standalone: false },
  { id: 'MOD-003', name: 'Reservation management', kind: 'module', parentId: 'SYS-HOTEL', systemIds: ['SYS-HOTEL'], required: ['MOD-001', 'MOD-002'], optional: [], nav: ['Reservations'], standalone: false },
  { id: 'MOD-004', name: 'Front desk and night audit', kind: 'module', parentId: 'SYS-HOTEL', systemIds: ['SYS-HOTEL'], required: ['MOD-002', 'MOD-003'], optional: [], nav: ['Front desk'], standalone: false },
  { id: 'MOD-005', name: 'Guest folio and billing', kind: 'module', parentId: 'SYS-HOTEL', systemIds: ['SYS-HOTEL'], required: ['MOD-004'], optional: [], nav: ['Folio'], standalone: false },
  { id: 'MOD-006', name: 'Housekeeping management', kind: 'module', parentId: 'SYS-HOTEL', systemIds: ['SYS-HOTEL'], required: ['MOD-001'], optional: [], nav: ['Housekeeping'], standalone: false },
  { id: 'MOD-029', name: 'Human resources', kind: 'module', parentId: 'SYS-HR', systemIds: ['SYS-HR'], required: ['MOD-048', 'MOD-049'], optional: [], nav: ['Employees'], standalone: true, note: 'Optional for attendance. Not payroll.' },
  { id: 'MOD-031', name: 'Attendance', kind: 'module', parentId: 'SYS-ATT', systemIds: ['SYS-ATT'], required: ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057'], optional: ['MOD-029'], nav: ['My Day', 'Attendance'], standalone: true },
  { id: 'SUB-0046', name: 'Clock events', kind: 'submodule', parentId: 'MOD-031', systemIds: ['SYS-ATT'], required: ['MOD-031'], optional: [], nav: ['Clock in'], standalone: false },
  { id: 'SUB-0047', name: 'Attendance corrections', kind: 'submodule', parentId: 'MOD-031', systemIds: ['SYS-ATT'], required: ['MOD-031'], optional: [], nav: ['Corrections'], standalone: false },
  { id: 'MOD-048', name: 'Identity and access', kind: 'service', parentId: null, systemIds: [], required: [], optional: [], nav: ['Users'], standalone: true },
  { id: 'MOD-049', name: 'Organization structure', kind: 'service', parentId: null, systemIds: [], required: [], optional: [], nav: ['Organization'], standalone: true },
  { id: 'MOD-050', name: 'Sites and locations', kind: 'service', parentId: null, systemIds: ['SYS-HOTEL', 'SYS-ATT'], required: [], optional: [], nav: ['Sites'], standalone: true },
  { id: 'MOD-052', name: 'Notifications', kind: 'service', parentId: null, systemIds: [], required: [], optional: [], nav: ['Inbox'], standalone: true },
  { id: 'MOD-053', name: 'Audit history', kind: 'service', parentId: null, systemIds: [], required: [], optional: [], nav: ['Audit'], standalone: true },
  { id: 'MOD-057', name: 'Document storage', kind: 'service', parentId: null, systemIds: [], required: [], optional: [], nav: [], standalone: true },
]

const REVIEWED_MODULE_KEYS: Record<string, string> = {
  workforce: 'MOD-029',
  attendance: 'MOD-031',
  housekeeping: 'MOD-006',
  security: 'MOD-053',
}

const LEGACY_UNRESOLVED: Record<string, string> = {
  'mod-tasks': 'MOD-TASK',
  'MOD-TASK': 'MOD-TASK',
  tasks: 'MOD-TASK',
  'mod-fac': 'MOD-FAC',
  'MOD-FAC': 'MOD-FAC',
  facility: 'MOD-FAC',
  'mod-meet': 'MOD-MEET',
  'MOD-MEET': 'MOD-MEET',
  meetings: 'MOD-MEET',
  'mod-connect': 'MOD-CON',
  'MOD-CON': 'MOD-CON',
  connect: 'MOD-CON',
}

export function catalogEntry(id: string): CatalogEntry | undefined {
  return SOLUTION_CATALOG.find((entry) => entry.id === id)
}

export function resolveCatalogId(value: string): { id: string; unresolved: boolean } {
  const reviewed = REVIEWED_MODULE_KEYS[value]
  if (reviewed) return { id: reviewed, unresolved: false }
  const canonical = canonicalModuleRef(value)
  if (catalogEntry(canonical)) return { id: canonical, unresolved: false }
  const legacy = LEGACY_UNRESOLVED[value]
  if (legacy) return { id: legacy, unresolved: true }
  if (value.startsWith('MOD-') || value.startsWith('SUB-') || value.startsWith('SYS-')) return { id: value, unresolved: !catalogEntry(value) }
  return { id: value, unresolved: true }
}

export function modulesForSystems(systemIds: string[]): string[] {
  const ids = new Set<string>()
  for (const systemId of systemIds) {
    SOLUTION_CATALOG.filter((entry) => entry.kind === 'module' && entry.systemIds.includes(systemId)).forEach((entry) => ids.add(entry.id))
  }
  return [...ids]
}

export function requiredClosure(moduleIds: string[]): string[] {
  const needed = new Set(moduleIds)
  let changed = true
  while (changed) {
    changed = false
    for (const id of [...needed]) {
      const entry = catalogEntry(id)
      for (const dep of entry?.required ?? []) {
        if (!needed.has(dep)) {
          needed.add(dep)
          changed = true
        }
      }
    }
  }
  return [...needed]
}

export function previewNavigation(moduleIds: string[], submoduleIds: string[]): string[] {
  const items = new Set<string>()
  for (const id of [...moduleIds, ...submoduleIds]) {
    catalogEntry(id)?.nav.forEach((label) => items.add(label))
  }
  return [...items]
}

export const INDUSTRY_PREVIEWS = [
  {
    id: 'restaurant',
    name: 'Restaurant',
    note: 'No restaurant module is mapped in the reviewed catalog. Housekeeping MOD-006 is a hotel module and is not treated as a restaurant package.',
  },
  {
    id: 'software',
    name: 'Software',
    note: 'No software-delivery module is mapped in the reviewed catalog. Tasks, facility, meetings, and Connect stay unresolved legacy entries.',
  },
]
