/** Original Harborline catalog ids mapped to the canonical module refs used by the clean onboarding catalog. */
export const CATALOG_ID_MAP: Record<string, string> = {
  'mod-workforce': 'MOD-029',
  'mod-attendance': 'MOD-031',
  'mod-hk': 'MOD-006',
  'mod-sec': 'MOD-053',
  'MOD-WORK': 'MOD-029',
  'MOD-ATT': 'MOD-031',
  'MOD-HK': 'MOD-006',
  'MOD-SEC': 'MOD-053',
}

export const PLAN_ID_MAP: Record<string, string> = {
  'plan-ops': 'PLN-OPS',
  'plan-ent': 'PLN-ENT',
  'plan-legacy': 'PLN-LEG',
}

export const HOTEL_MODULE_REFS = ['MOD-001', 'MOD-002', 'MOD-003', 'MOD-004', 'MOD-005', 'MOD-006']
export const SHARED_SERVICE_REFS = ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-052', 'MOD-053', 'MOD-057']
export const HARBOR_ENTITLEMENT_REFS = [...HOTEL_MODULE_REFS, ...SHARED_SERVICE_REFS]

export function canonicalModuleRef(value: string): string {
  return CATALOG_ID_MAP[value] ?? value
}
