import type { DemoRecord } from '../types/domain'

const stamp = '2026-12-27T04:00:00.000Z'

function template(partial: Partial<DemoRecord> & Pick<DemoRecord, 'id' | 'ref' | 'title' | 'status'>): DemoRecord {
  return {
    companyId: null,
    siteId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: 'seed',
    version: 1,
    proposal: 'Template editing and version rules are demonstration proposals.',
    ...partial,
  }
}

export function seedWorkspaceTemplates(): DemoRecord[] {
  return [
    template({
      id: 'tpl-hotel-v1',
      ref: 'TPL-HOTEL',
      title: 'Hotel',
      status: 'PUBLISHED',
      industry: 'Hotel',
      templateVersion: 1,
      description: 'Hotel Property Management with the shared services that system requires.',
      systemIds: ['SYS-HOTEL'],
      moduleIds: ['MOD-001', 'MOD-002', 'MOD-003', 'MOD-004', 'MOD-005', 'MOD-006', 'MOD-049', 'MOD-050'],
      submoduleIds: [],
      includedSystems: ['Hotel Property Management'],
    }),
    template({
      id: 'tpl-attendance-v1',
      ref: 'TPL-ATT',
      title: 'Attendance only',
      status: 'PUBLISHED',
      industry: 'Attendance only',
      templateVersion: 1,
      description: 'Attendance MOD-031 and Clock events SUB-0046 with the required shared services.',
      systemIds: ['SYS-ATT'],
      moduleIds: ['MOD-031', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-057'],
      submoduleIds: ['SUB-0046'],
      includedSystems: ['Attendance'],
    }),
  ]
}
