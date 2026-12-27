import type { CollectionName, DemoDb, DemoRecord } from '../types/domain'
import { seedWorkspaceTemplates } from './templateSeed'

const CO = 'co-harborline'
const MGD = 'site-mgd'
const HRC = 'site-hrc'

function rec(
  partial: Partial<DemoRecord> & Pick<DemoRecord, 'id' | 'ref' | 'title' | 'status'>,
): DemoRecord {
  return {
    companyId: CO,
    siteId: null,
    departmentId: null,
    teamId: null,
    createdAt: '2026-12-01T04:00:00.000Z',
    updatedAt: '2026-12-26T10:00:00.000Z',
    createdBy: 'user-farah',
    version: 1,
    ...partial,
  }
}

const empty = (): Record<CollectionName, DemoRecord[]> => ({
  tenants: [],
  plans: [],
  subscriptions: [],
  catalogModules: [],
  platformUsers: [],
  healthServices: [],
  featureFlags: [],
  companies: [],
  sites: [],
  locations: [],
  departments: [],
  teams: [],
  employees: [],
  users: [],
  roles: [],
  moduleConfigs: [],
  approvalRules: [],
  integrations: [],
  webhooks: [],
  integrationEvents: [],
  tasks: [],
  serviceRequests: [],
  workOrders: [],
  rooms: [],
  housekeepingAssignments: [],
  assets: [],
  meetings: [],
  approvals: [],
  auditEvents: [],
  sessions: [],
  devices: [],
  securityEvents: [],
  deniedActions: [],
  syncConflicts: [],
  attendanceEvents: [],
  shifts: [],
  rosters: [],
  attendancePolicies: [],
  attendanceRecords: [],
  attendanceCorrections: [],
  leaveRequests: [],
  notifications: [],
  lostFound: [],
  handovers: [],
  consumables: [],
  slaPolicies: [],
  pmPlans: [],
  apiClients: [],
  fieldMappings: [],
  syncRules: [],
  announcements: [],
  notificationTemplates: [],
  deliveryLogs: [],
  notificationPreferences: [],
  checklistTemplates: [],
  entitlements: [],
  invitations: [],
  tenantAdmins: [],
  businesses: [],
  memberships: [],
  workspaces: [],
  legalEntities: [],
  workspaceTemplates: [],
  workspaceDrafts: [],
  properties: [],
  accommodationTypes: [],
  roomTypes: [],
  occupancyCapacities: [],
  amenities: [],
  amenityAssignments: [],
  ratePlans: [],
  rateSchedules: [],
  ratePackages: [],
  sellLimits: [],
  stayRestrictions: [],
  reservationPolicies: [],
  groupPolicies: [],
  propertyPolicies: [],
  configurationExceptions: [],
  housekeepingStatuses: [],
  cleaningSchedules: [],
  housekeepingPriorities: [],
  roomRestrictions: [],
  housekeepingEligibility: [],
  chargeTypes: [],
})

function dhakaDate(offsetDays = 0): string {
  const now = new Date(Date.now() + 6 * 3600000)
  now.setUTCDate(now.getUTCDate() + offsetDays)
  return now.toISOString().slice(0, 10)
}

function dhakaIso(offsetDays: number, hour: number, minute = 0): string {
  const date = dhakaDate(offsetDays)
  const utcHour = hour - 6
  const stamp = new Date(`${date}T00:00:00.000Z`)
  stamp.setUTCHours(utcHour, minute, 0, 0)
  return stamp.toISOString()
}

export function createSeed(): DemoDb {
  const collections = empty()

  collections.plans = [
    rec({
      id: 'plan-ops',
      companyId: null,
      ref: 'PLN-OPS',
      title: 'Operations',
      status: 'ACTIVE',
      seats: 80,
      monthlyFee: 420,
      modules: ['workforce', 'attendance', 'tasks', 'housekeeping', 'facility'],
    }),
    rec({
      id: 'plan-ent',
      companyId: null,
      ref: 'PLN-ENT',
      title: 'Enterprise',
      status: 'ACTIVE',
      seats: 400,
      monthlyFee: 1800,
      modules: ['workforce', 'attendance', 'tasks', 'housekeeping', 'facility', 'meetings', 'connect', 'security'],
    }),
    rec({
      id: 'plan-legacy',
      companyId: null,
      ref: 'PLN-LEG',
      title: 'Legacy starter',
      status: 'RETIRED',
      seats: 25,
      monthlyFee: 90,
      modules: ['tasks'],
    }),
  ]

  collections.tenants = [
    rec({
      id: 'ten-harbor',
      companyId: CO,
      ref: 'TEN-1001',
      title: 'Harborline Hospitality Group',
      status: 'ACTIVE',
      planId: 'plan-ent',
      region: 'South Asia',
      contactEmail: 'admin@harborline.example',
      activatedAt: '2026-03-12T04:00:00.000Z',
    }),
    rec({
      id: 'ten-delta',
      companyId: 'co-delta',
      ref: 'TEN-1002',
      title: 'Delta Bay Resorts',
      status: 'PROVISIONING',
      planId: 'plan-ops',
      region: 'South Asia',
      contactEmail: 'ops@deltabay.example',
    }),
    rec({
      id: 'ten-cedar',
      companyId: 'co-cedar',
      ref: 'TEN-1003',
      title: 'Cedar Court Hotels',
      status: 'SUSPENDED',
      planId: 'plan-ops',
      region: 'Middle East',
      contactEmail: 'finance@cedarcourt.example',
    }),
    rec({
      id: 'ten-north',
      companyId: 'co-north',
      ref: 'TEN-1004',
      title: 'North Pier Suites',
      status: 'ACTIVE',
      planId: 'plan-ent',
      region: 'Europe',
      contactEmail: 'it@northpier.example',
    }),
  ]

  collections.subscriptions = [
    rec({
      id: 'sub-harbor',
      companyId: CO,
      ref: 'SUB-1001',
      title: 'Harborline Enterprise',
      status: 'ACTIVE',
      tenantId: 'ten-harbor',
      planId: 'plan-ent',
      renewsAt: '2027-03-12T00:00:00.000Z',
    }),
    rec({
      id: 'sub-delta',
      companyId: 'co-delta',
      ref: 'SUB-1002',
      title: 'Delta Bay Operations',
      status: 'PENDING',
      tenantId: 'ten-delta',
      planId: 'plan-ops',
      renewsAt: '2027-01-15T00:00:00.000Z',
    }),
    rec({
      id: 'sub-cedar',
      companyId: 'co-cedar',
      ref: 'SUB-1003',
      title: 'Cedar Court Operations',
      status: 'SUSPENDED',
      tenantId: 'ten-cedar',
      planId: 'plan-ops',
      renewsAt: '2026-11-01T00:00:00.000Z',
    }),
  ]

  collections.catalogModules = [
    ['mod-workforce', 'MOD-WORK', 'Workforce', 'PUBLISHED', 'People records, departments, and teams'],
    ['mod-attendance', 'MOD-ATT', 'Attendance', 'PUBLISHED', 'Clock events, corrections, and policies'],
    ['mod-tasks', 'MOD-TASK', 'Tasks', 'PUBLISHED', 'Assignable work with checklists and verification'],
    ['mod-hk', 'MOD-HK', 'Housekeeping', 'PUBLISHED', 'Room cleaning, inspection, and lost and found'],
    ['mod-fac', 'MOD-FAC', 'Facility', 'PUBLISHED', 'Service requests, work orders, and SLA'],
    ['mod-meet', 'MOD-MEET', 'Meetings', 'PUBLISHED', 'Calendar, rooms, minutes, and action items'],
    ['mod-connect', 'MOD-CON', 'WorkzenX Connect', 'PUBLISHED', 'Integrations, webhooks, and sync'],
    ['mod-sec', 'MOD-SEC', 'Security and audit', 'DRAFT', 'Sessions, denied actions, and audit export'],
  ].map(([id, ref, title, status, description]) =>
    rec({
      id: String(id),
      companyId: null,
      ref: String(ref),
      title: String(title),
      status: String(status),
      description,
      category: 'Business module',
    }),
  )

  collections.platformUsers = [
    rec({
      id: 'pu-operator',
      companyId: null,
      ref: 'PU-001',
      title: 'Platform Operator',
      status: 'ACTIVE',
      email: 'platform@workzenx.example',
      displayName: 'Platform Operator',
      roles: ['System Super Admin'],
      scopeType: 'SYSTEM',
    }),
    rec({
      id: 'pu-support',
      companyId: null,
      ref: 'PU-002',
      title: 'Support Analyst',
      status: 'INVITED',
      email: 'support@workzenx.example',
      displayName: 'Support Analyst',
      roles: ['Platform support'],
      scopeType: 'SYSTEM',
    }),
    rec({
      id: 'pu-billing',
      companyId: null,
      ref: 'PU-003',
      title: 'Billing Reviewer',
      status: 'SUSPENDED',
      email: 'billing@workzenx.example',
      displayName: 'Billing Reviewer',
      roles: ['Billing'],
      scopeType: 'SYSTEM',
    }),
  ]

  collections.healthServices = [
    rec({ id: 'hs-api', companyId: null, ref: 'SVC-API', title: 'Public API', status: 'HEALTHY', latencyMs: 84, errorRate: 0.2, region: 'Global' }),
    rec({ id: 'hs-auth', companyId: null, ref: 'SVC-AUTH', title: 'Identity', status: 'HEALTHY', latencyMs: 41, errorRate: 0.0, region: 'Global' }),
    rec({ id: 'hs-jobs', companyId: null, ref: 'SVC-JOB', title: 'Workflow jobs', status: 'DEGRADED', latencyMs: 640, errorRate: 2.4, region: 'South Asia' }),
    rec({ id: 'hs-notify', companyId: null, ref: 'SVC-NTF', title: 'Notifications', status: 'HEALTHY', latencyMs: 120, errorRate: 0.4, region: 'Global' }),
    rec({ id: 'hs-sync', companyId: null, ref: 'SVC-SYNC', title: 'Integration sync', status: 'ERROR', latencyMs: 2100, errorRate: 11.8, region: 'South Asia' }),
  ]

  collections.featureFlags = [
    rec({ id: 'ff-offline', companyId: null, ref: 'FLG-OFF', title: 'Mobile offline queue', status: 'ENABLED', description: 'Queue supported clock and cleaning actions while offline.', audience: 'All tenants' }),
    rec({ id: 'ff-geo', companyId: null, ref: 'FLG-GEO', title: 'Geofenced clock-in', status: 'ENABLED', description: 'Require site coordinates when the attendance policy enables geofence.', audience: 'Hospitality tenants' }),
    rec({ id: 'ff-ai', companyId: null, ref: 'FLG-SUM', title: 'Operations summary', status: 'DISABLED', description: 'Show assisted summaries on manager dashboards.', audience: 'Enterprise plan' }),
    rec({ id: 'ff-qr', companyId: null, ref: 'FLG-QR', title: 'Asset QR scan', status: 'ENABLED', description: 'Resolve public asset codes from the technician workspace.', audience: 'Facility module' }),
  ]

  collections.companies = [
    rec({
      id: CO,
      companyId: CO,
      ref: 'CO-HL',
      title: 'Harborline Hospitality Group',
      status: 'ACTIVE',
      legalName: 'Harborline Hospitality Group Ltd.',
      tradeName: 'Harborline',
      timezone: 'Asia/Dhaka',
      currency: 'BDT',
      contactEmail: 'admin@harborline.example',
      contactPhone: '+8801711002200',
      address: 'Level 12, Meridian Tower, Gulshan Avenue, Dhaka',
      registrationNo: 'C-184422',
    }),
  ]

  collections.sites = [
    rec({
      id: MGD,
      siteId: MGD,
      ref: 'MGD',
      title: 'Meridian Grand Dhaka',
      status: 'ACTIVE',
      siteCode: 'MGD',
      name: 'Meridian Grand Dhaka',
      timezone: 'Asia/Dhaka',
      currency: 'BDT',
      address: '18 Gulshan Avenue, Dhaka 1212',
      isActive: true,
    }),
    rec({
      id: HRC,
      siteId: HRC,
      ref: 'HRC',
      title: 'Harborline Resort Cox\'s Bazar',
      status: 'ACTIVE',
      siteCode: 'HRC',
      name: 'Harborline Resort Cox\'s Bazar',
      timezone: 'Asia/Dhaka',
      currency: 'BDT',
      address: 'Marine Drive, Kolatoli, Cox\'s Bazar',
      isActive: true,
    }),
  ]

  collections.locations = [
    rec({ id: 'loc-mgd-a', siteId: MGD, ref: 'MGD-A', title: 'Tower A', status: 'ACTIVE', locationType: 'BUILDING', parentId: null, siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-f8', siteId: MGD, ref: 'MGD-F8', title: 'Floor 8', status: 'ACTIVE', locationType: 'FLOOR', parentId: 'loc-mgd-a', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-801', siteId: MGD, ref: 'MGD-801', title: 'Room 801', status: 'ACTIVE', locationType: 'ROOM', parentId: 'loc-mgd-f8', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-802', siteId: MGD, ref: 'MGD-802', title: 'Room 802', status: 'ACTIVE', locationType: 'ROOM', parentId: 'loc-mgd-f8', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-803', siteId: MGD, ref: 'MGD-803', title: 'Room 803', status: 'ACTIVE', locationType: 'ROOM', parentId: 'loc-mgd-f8', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-804', siteId: MGD, ref: 'MGD-804', title: 'Room 804', status: 'ACTIVE', locationType: 'ROOM', parentId: 'loc-mgd-f8', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-f9', siteId: MGD, ref: 'MGD-F9', title: 'Floor 9', status: 'ACTIVE', locationType: 'FLOOR', parentId: 'loc-mgd-a', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-805', siteId: MGD, ref: 'MGD-805', title: 'Room 805', status: 'ACTIVE', locationType: 'ROOM', parentId: 'loc-mgd-f8', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-901', siteId: MGD, ref: 'MGD-901', title: 'Room 901', status: 'ACTIVE', locationType: 'ROOM', parentId: 'loc-mgd-f9', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-902', siteId: MGD, ref: 'MGD-902', title: 'Room 902', status: 'ACTIVE', locationType: 'ROOM', parentId: 'loc-mgd-f9', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-lobby', siteId: MGD, ref: 'MGD-LBY', title: 'Lobby', status: 'ACTIVE', locationType: 'SPACE', parentId: 'loc-mgd-a', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-board', siteId: MGD, ref: 'MGD-BRD', title: 'Boardroom', status: 'ACTIVE', locationType: 'SPACE', parentId: 'loc-mgd-a', siteCode: 'MGD' }),
    rec({ id: 'loc-mgd-plant', siteId: MGD, ref: 'MGD-PLT', title: 'Plant room', status: 'ACTIVE', locationType: 'ZONE', parentId: 'loc-mgd-a', siteCode: 'MGD' }),
    rec({ id: 'loc-hrc-lodge', siteId: HRC, ref: 'HRC-LDG', title: 'Main lodge', status: 'ACTIVE', locationType: 'BUILDING', parentId: null, siteCode: 'HRC' }),
    rec({ id: 'loc-hrc-f1', siteId: HRC, ref: 'HRC-F1', title: 'Floor 1', status: 'ACTIVE', locationType: 'FLOOR', parentId: 'loc-hrc-lodge', siteCode: 'HRC' }),
    rec({ id: 'loc-hrc-101', siteId: HRC, ref: 'HRC-101', title: 'Suite 101', status: 'ACTIVE', locationType: 'ROOM', parentId: 'loc-hrc-f1', siteCode: 'HRC' }),
    rec({ id: 'loc-hrc-102', siteId: HRC, ref: 'HRC-102', title: 'Suite 102', status: 'ACTIVE', locationType: 'ROOM', parentId: 'loc-hrc-f1', siteCode: 'HRC' }),
    rec({ id: 'loc-hrc-pool', siteId: HRC, ref: 'HRC-POOL', title: 'Pool deck', status: 'ACTIVE', locationType: 'SPACE', parentId: 'loc-hrc-lodge', siteCode: 'HRC' }),
  ]

  collections.departments = [
    rec({ id: 'dept-admin', siteId: MGD, departmentId: 'dept-admin', ref: 'DEP-ADM', title: 'Administration', status: 'ACTIVE' }),
    rec({ id: 'dept-fo', siteId: MGD, departmentId: 'dept-fo', ref: 'DEP-FO', title: 'Front Office', status: 'ACTIVE' }),
    rec({ id: 'dept-hk', siteId: MGD, departmentId: 'dept-hk', ref: 'DEP-HK', title: 'Housekeeping', status: 'ACTIVE' }),
    rec({ id: 'dept-fac', siteId: MGD, departmentId: 'dept-fac', ref: 'DEP-FAC', title: 'Facilities', status: 'ACTIVE' }),
    rec({ id: 'dept-hr', siteId: MGD, departmentId: 'dept-hr', ref: 'DEP-HR', title: 'Human Resources', status: 'ACTIVE' }),
    rec({ id: 'dept-finance', siteId: MGD, departmentId: 'dept-finance', ref: 'DEP-FIN', title: 'Finance', status: 'ACTIVE' }),
    rec({ id: 'dept-hk-hrc', siteId: HRC, departmentId: 'dept-hk-hrc', ref: 'DEP-HK-HRC', title: 'Housekeeping Cox\'s Bazar', status: 'ACTIVE' }),
    rec({ id: 'dept-fac-hrc', siteId: HRC, departmentId: 'dept-fac-hrc', ref: 'DEP-FAC-HRC', title: 'Facilities Cox\'s Bazar', status: 'ACTIVE' }),
  ]

  collections.teams = [
    rec({ id: 'team-fo-mgd', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'TM-FO', title: 'Front Office Day', status: 'ACTIVE' }),
    rec({ id: 'team-hk-floor8', siteId: MGD, departmentId: 'dept-hk', teamId: 'team-hk-floor8', ref: 'TM-HK8', title: 'Housekeeping Floor 8', status: 'ACTIVE' }),
    rec({ id: 'team-hk-public', siteId: MGD, departmentId: 'dept-hk', teamId: 'team-hk-public', ref: 'TM-HKP', title: 'Housekeeping Public Areas', status: 'ACTIVE' }),
    rec({ id: 'team-fac-hvac', siteId: MGD, departmentId: 'dept-fac', teamId: 'team-fac-hvac', ref: 'TM-HVAC', title: 'Facilities HVAC', status: 'ACTIVE' }),
    rec({ id: 'team-fac-elec', siteId: MGD, departmentId: 'dept-fac', teamId: 'team-fac-elec', ref: 'TM-ELC', title: 'Facilities Electrical', status: 'ACTIVE' }),
    rec({ id: 'team-hr', siteId: MGD, departmentId: 'dept-hr', teamId: 'team-hr', ref: 'TM-HR', title: 'People Operations', status: 'ACTIVE' }),
    rec({ id: 'team-hk-hrc', siteId: HRC, departmentId: 'dept-hk-hrc', teamId: 'team-hk-hrc', ref: 'TM-HK-HRC', title: 'Resort Housekeeping', status: 'ACTIVE' }),
  ]

  const employees: Array<[string, string, string, string, string, string, string, string, string, string]> = [
    ['emp-01', 'HL-001', 'Farah', 'Rahman', 'Company Admin', 'dept-admin', '', MGD, 'user-farah', 'ACTIVE'],
    ['emp-02', 'HL-002', 'Imran', 'Chowdhury', 'Site Manager', 'dept-fo', 'team-fo-mgd', MGD, 'user-imran', 'ACTIVE'],
    ['emp-03', 'HL-003', 'Nusrat', 'Jahan', 'HR Admin', 'dept-hr', 'team-hr', MGD, 'user-nusrat', 'ACTIVE'],
    ['emp-04', 'HL-004', 'Rafiul', 'Islam', 'Guest Service Agent', 'dept-fo', 'team-fo-mgd', MGD, 'user-rafiul', 'ACTIVE'],
    ['emp-05', 'HL-005', 'Sadia', 'Karim', 'Front Office Team Leader', 'dept-fo', 'team-fo-mgd', MGD, 'user-sadia', 'ACTIVE'],
    ['emp-06', 'HL-006', 'Mina', 'Akter', 'Housekeeping Attendant', 'dept-hk', 'team-hk-floor8', MGD, 'user-mina', 'ACTIVE'],
    ['emp-07', 'HL-007', 'Jahid', 'Hasan', 'Housekeeping Supervisor', 'dept-hk', 'team-hk-floor8', MGD, 'user-jahid', 'ACTIVE'],
    ['emp-08', 'HL-008', 'Tanvir', 'Ahmed', 'HVAC Technician', 'dept-fac', 'team-fac-hvac', MGD, 'user-tanvir', 'ACTIVE'],
    ['emp-09', 'HL-009', 'Laila', 'Begum', 'Facility Supervisor', 'dept-fac', 'team-fac-hvac', MGD, 'user-laila', 'ACTIVE'],
    ['emp-10', 'HL-010', 'Arif', 'Hossain', 'Operations Coordinator', 'dept-admin', '', MGD, 'user-arif', 'ACTIVE'],
    ['emp-11', 'HL-011', 'Shabnam', 'Roy', 'Finance Approver', 'dept-finance', '', MGD, 'user-shabnam', 'ACTIVE'],
    ['emp-12', 'HL-012', 'Nabil', 'Hasan', 'Integration Admin', 'dept-admin', '', MGD, 'user-nabil', 'ACTIVE'],
    ['emp-13', 'HL-013', 'Priya', 'Sen', 'Security Admin', 'dept-admin', '', MGD, 'user-priya', 'ACTIVE'],
    ['emp-14', 'HL-014', 'Karim', 'Uddin', 'Housekeeping Attendant', 'dept-hk-hrc', 'team-hk-hrc', HRC, 'user-karim', 'ACTIVE'],
    ['emp-15', 'HL-015', 'Sumaiya', 'Akhter', 'HR Coordinator', 'dept-hr', 'team-hr', HRC, 'user-sumaiya', 'ON_LEAVE'],
    ['emp-16', 'HL-016', 'Habib', 'Rahman', 'Electrician', 'dept-fac', 'team-fac-elec', MGD, 'user-habib', 'ACTIVE'],
  ]

  collections.employees = employees.map(([id, employeeNo, first, last, job, dept, team, site, , status]) =>
    rec({
      id,
      ref: employeeNo,
      title: `${first} ${last}`,
      status,
      employeeNo,
      firstName: first,
      lastName: last,
      workEmail: `${first.toLowerCase()}.${last.toLowerCase()}@harborline.example`,
      workPhone: '+88017' + employeeNo.replace(/\D/g, '').padStart(8, '0').slice(-8),
      employmentType: id === 'emp-16' ? 'CONTRACT' : 'FULL_TIME',
      employmentStatus: status,
      jobTitle: job,
      primarySiteId: site,
      siteId: site,
      departmentId: dept,
      teamId: team || null,
      managerEmployeeId: id === 'emp-01' || id === 'emp-02' ? null : id === 'emp-04' ? 'emp-05' : dept === 'dept-hk' ? 'emp-07' : dept === 'dept-fac' ? 'emp-09' : 'emp-02',
      hireDate: '2024-06-01',
      attendanceRequired: true,
    }),
  )

  collections.roles = [
    rec({ id: 'role-company-admin', ref: 'ROLE-CA', title: 'Company Admin', status: 'ACTIVE', grantable: true, permissions: companyPerms(), description: 'Full customer administration for the tenant.' }),
    rec({ id: 'role-site-manager', ref: 'ROLE-SM', title: 'Site Manager', status: 'ACTIVE', grantable: true, permissions: ['site.dashboard.view', 'tasks.task.view'], description: 'Operational oversight for one property.' }),
    rec({ id: 'role-hr', ref: 'ROLE-HR', title: 'HR Admin', status: 'ACTIVE', grantable: true, permissions: ['workforce.employee.create', 'workforce.employee.update'], description: 'Workforce records and attendance review.' }),
    rec({ id: 'role-employee', ref: 'ROLE-EMP', title: 'Employee', status: 'ACTIVE', grantable: true, permissions: ['attendance.clock.execute', 'tasks.task.execute'], description: 'Self-service workforce access.' }),
    rec({ id: 'role-hk', ref: 'ROLE-HK', title: 'Housekeeping Staff', status: 'ACTIVE', grantable: true, permissions: ['housekeeping.cleaning.execute'], description: 'Assigned room cleaning.' }),
    rec({ id: 'role-fac', ref: 'ROLE-FAC', title: 'Facility Technician', status: 'ACTIVE', grantable: true, permissions: ['facility.work_order.execute'], description: 'Assigned maintenance work.' }),
    rec({ id: 'role-approver', ref: 'ROLE-APR', title: 'Approver', status: 'ACTIVE', grantable: true, permissions: ['*.approve'], description: 'Configured approval decisions.' }),
    rec({ id: 'role-platform', ref: 'ROLE-SYS', title: 'System Super Admin', status: 'ACTIVE', grantable: false, permissions: ['platform.tenant.manage'], description: 'Platform role. Company Admin cannot grant this role.' }),
  ]

  const userRows: Array<[string, string, string, string, string, string[], string, string[] | null, string]> = [
    ['user-farah', 'USR-01', 'Farah Rahman', 'farah.rahman@harborline.example', 'emp-01', ['role-company-admin'], 'COMPANY', [], 'ACTIVE'],
    ['user-imran', 'USR-02', 'Imran Chowdhury', 'imran.chowdhury@harborline.example', 'emp-02', ['role-site-manager'], 'SITE', [MGD], 'ACTIVE'],
    ['user-nusrat', 'USR-03', 'Nusrat Jahan', 'nusrat.jahan@harborline.example', 'emp-03', ['role-hr'], 'COMPANY', [], 'ACTIVE'],
    ['user-rafiul', 'USR-04', 'Rafiul Islam', 'rafiul.islam@harborline.example', 'emp-04', ['role-employee'], 'OWN', [], 'ACTIVE'],
    ['user-sadia', 'USR-05', 'Sadia Karim', 'sadia.karim@harborline.example', 'emp-05', ['role-employee'], 'TEAM', ['team-fo-mgd'], 'ACTIVE'],
    ['user-mina', 'USR-06', 'Mina Akter', 'mina.akter@harborline.example', 'emp-06', ['role-hk'], 'OWN', [], 'ACTIVE'],
    ['user-jahid', 'USR-07', 'Jahid Hasan', 'jahid.hasan@harborline.example', 'emp-07', ['role-hk'], 'SITE', [MGD], 'ACTIVE'],
    ['user-tanvir', 'USR-08', 'Tanvir Ahmed', 'tanvir.ahmed@harborline.example', 'emp-08', ['role-fac'], 'OWN', [], 'ACTIVE'],
    ['user-laila', 'USR-09', 'Laila Begum', 'laila.begum@harborline.example', 'emp-09', ['role-fac'], 'SITE', [MGD], 'ACTIVE'],
    ['user-arif', 'USR-10', 'Arif Hossain', 'arif.hossain@harborline.example', 'emp-10', ['role-employee'], 'TEAM', [], 'ACTIVE'],
    ['user-shabnam', 'USR-11', 'Shabnam Roy', 'shabnam.roy@harborline.example', 'emp-11', ['role-approver'], 'COMPANY', [], 'ACTIVE'],
    ['user-nabil', 'USR-12', 'Nabil Hasan', 'nabil.hasan@harborline.example', 'emp-12', ['role-company-admin'], 'COMPANY', [], 'ACTIVE'],
    ['user-priya', 'USR-13', 'Priya Sen', 'priya.sen@harborline.example', 'emp-13', ['role-company-admin'], 'COMPANY', [], 'ACTIVE'],
    ['user-karim', 'USR-14', 'Karim Uddin', 'karim.uddin@harborline.example', 'emp-14', ['role-hk'], 'OWN', [], 'INVITED'],
    ['user-sumaiya', 'USR-15', 'Sumaiya Akhter', 'sumaiya.akhter@harborline.example', 'emp-15', ['role-hr'], 'SITE', [HRC], 'SUSPENDED'],
    ['user-new', 'USR-16', 'Pending Starter', 'starter@harborline.example', '', ['role-employee'], 'OWN', [], 'CREATED'],
  ]

  collections.users = userRows.map(([id, ref, title, email, employeeId, roles, scopeType, scopeIds, status]) =>
    rec({
      id,
      ref,
      title,
      status,
      email,
      displayName: title,
      employeeId: employeeId || null,
      roles,
      scopeType,
      scopeIds: scopeIds ?? [],
      sendInvite: status === 'INVITED' || status === 'CREATED',
      siteId: scopeIds && scopeIds[0] && String(scopeIds[0]).startsWith('site-') ? scopeIds[0] : MGD,
    }),
  )

  collections.moduleConfigs = [
    ['workforce', 'Workforce', true, true],
    ['attendance', 'Attendance', true, true],
    ['tasks', 'Tasks', true, true],
    ['housekeeping', 'Housekeeping', true, true],
    ['facility', 'Facility', true, true],
    ['meetings', 'Meetings', true, true],
    ['connect', 'WorkzenX Connect', true, true],
    ['security', 'Security and audit', true, false],
  ].map(([key, title, entitled, active], index) =>
    rec({
      id: `mc-${key}`,
      ref: `MC-${String(index + 1).padStart(2, '0')}`,
      title: String(title),
      status: active ? 'ACTIVE' : 'INACTIVE',
      moduleKey: key,
      entitled,
      activated: active,
      membershipRoleIds: ['role-company-admin', 'role-employee'],
      permissionNotes: 'Entitlement comes from the plan. Activation is a company switch. Membership and permission stay separate.',
    }),
  )

  collections.approvalRules = [
    rec({
      id: 'ar-leave',
      ref: 'AR-01',
      title: 'Leave over 3 days',
      status: 'ACTIVE',
      module: 'Leave',
      trigger: 'Leave request longer than 3 days',
      moduleAction: 'LEAVE',
      thresholdDays: 3,
      approverRoleId: 'role-approver',
      siteId: null,
    }),
    rec({
      id: 'ar-wo',
      ref: 'AR-02',
      title: 'Task verification',
      status: 'ACTIVE',
      module: 'Tasks',
      trigger: 'Task submitted for verification',
      moduleAction: 'TASK_VERIFICATION',
      thresholdDays: 0,
      approverRoleId: 'role-approver',
      siteId: MGD,
    }),
    rec({
      id: 'ar-user',
      ref: 'AR-03',
      title: 'Attendance correction review',
      status: 'ACTIVE',
      module: 'Attendance',
      trigger: 'Attendance correction submitted',
      moduleAction: 'ATTENDANCE_CORRECTION',
      thresholdDays: 0,
      approverRoleId: 'role-approver',
      siteId: null,
    }),
  ]

  collections.integrations = [
    rec({
      id: 'int-pms',
      ref: 'INT-PMS',
      title: 'Opera Cloud PMS',
      status: 'HEALTHY',
      integrationType: 'PMS',
      connectionMethod: 'REST_API',
      baseUrl: 'https://pms.harborline.example/api',
      authType: 'OAUTH2',
      credentialSet: true,
      credentialMask: '••••pms1',
      scopes: ['rooms.read', 'reservations.read'],
      enabled: true,
      lastTestOk: true,
      lastSyncOk: true,
      lastSyncAt: dhakaIso(0, 8, 10),
    }),
    rec({
      id: 'int-bio',
      ref: 'INT-BIO',
      title: 'Lobby biometric clocks',
      status: 'WARNING',
      integrationType: 'BIOMETRIC',
      connectionMethod: 'PLUGIN',
      baseUrl: '',
      authType: 'API_KEY',
      credentialSet: true,
      credentialMask: '••••bio4',
      scopes: ['attendance.write'],
      enabled: true,
      lastTestOk: true,
      lastSyncOk: true,
      lastSyncAt: dhakaIso(0, 7, 40),
    }),
    rec({
      id: 'int-payroll',
      ref: 'INT-PAY',
      title: 'Payroll bridge',
      status: 'ERROR',
      integrationType: 'PAYROLL',
      connectionMethod: 'SFTP',
      baseUrl: 'sftp://payroll.harborline.example',
      authType: 'BASIC',
      credentialSet: true,
      credentialMask: '••••pay9',
      scopes: ['workforce.read'],
      enabled: false,
      lastTestOk: false,
      lastSyncOk: false,
      lastSyncAt: '2026-12-25T02:00:00.000Z',
    }),
  ]

  collections.webhooks = [
    rec({
      id: 'wh-ops',
      ref: 'WH-01',
      title: 'Operations callback',
      status: 'ACTIVE',
      url: 'https://ops.harborline.example/hooks/workzenx',
      events: ['task.completed', 'work_order.closed'],
      isActive: true,
      retryPolicy: 'EXPONENTIAL',
      signingSecretHint: 'whsec_••••91c2',
    }),
  ]

  collections.integrationEvents = [
    rec({ id: 'ie-1', ref: 'EVT-901', title: 'Room status sync', status: 'DELIVERED', direction: 'INBOUND', integrationId: 'int-pms', siteId: MGD, occurredAt: dhakaIso(0, 8, 10), detail: '42 room states updated from PMS.', attempts: 1 }),
    rec({ id: 'ie-2', ref: 'EVT-902', title: 'Biometric batch', status: 'RETRYING', direction: 'INBOUND', integrationId: 'int-bio', siteId: MGD, occurredAt: dhakaIso(0, 7, 40), detail: '3 punches arrived without a registered device.', attempts: 2 }),
    rec({ id: 'ie-3', ref: 'EVT-903', title: 'Payroll export', status: 'FAILED', direction: 'OUTBOUND', integrationId: 'int-payroll', siteId: MGD, occurredAt: dhakaIso(0, 6, 4), detail: 'SFTP authentication rejected.', attempts: 3 }),
    rec({ id: 'ie-4', ref: 'EVT-904', title: 'Resort occupancy pull', status: 'RETRYING', direction: 'INBOUND', integrationId: 'int-pms', siteId: HRC, occurredAt: dhakaIso(0, 9, 2), detail: 'Timeout on page 2. Retry scheduled.', attempts: 2 }),
    rec({ id: 'ie-5', ref: 'EVT-905', title: 'Webhook task.completed', status: 'DEAD_LETTER', direction: 'OUTBOUND', integrationId: 'int-pms', siteId: MGD, occurredAt: dhakaIso(-1, 21, 15), detail: 'Operations callback returned HTTP 500 until the retry budget was exhausted.', attempts: 5 }),
    rec({ id: 'ie-6', ref: 'EVT-906', title: 'Attendance corrected delivery', status: 'DELIVERED', direction: 'OUTBOUND', integrationId: 'int-bio', siteId: MGD, occurredAt: dhakaIso(0, 10, 5), detail: 'attendance.corrected delivered to the operations callback.', attempts: 1 }),
  ]

  collections.apiClients = [
    rec({ id: 'cli-ops', ref: 'CLI-01', title: 'Operations mobile client', status: 'ACTIVE', clientId: 'wz_ops_7f3a', scopes: ['tasks.read', 'attendance.write'], callsToday: 128, lastUsedAt: dhakaIso(0, 9, 15), credentialMask: '••••c91a' }),
    rec({ id: 'cli-report', ref: 'CLI-02', title: 'Finance reporting client', status: 'ACTIVE', clientId: 'wz_fin_19bd', scopes: ['workforce.read', 'approvals.read'], callsToday: 46, lastUsedAt: dhakaIso(0, 8, 50), credentialMask: '••••91bd' }),
  ]

  collections.fieldMappings = [
    rec({ id: 'map-pms-room', ref: 'MAP-01', title: 'PMS room status', status: 'ACTIVE', integrationId: 'int-pms', sourceField: 'roomStatus', targetField: 'rooms.status', transform: 'UPPERCASE' }),
    rec({ id: 'map-pms-occ', ref: 'MAP-02', title: 'PMS occupancy', status: 'ACTIVE', integrationId: 'int-pms', sourceField: 'occupancyCode', targetField: 'rooms.occupancy', transform: 'DIRECT' }),
    rec({ id: 'map-bio-emp', ref: 'MAP-03', title: 'Biometric employee code', status: 'ACTIVE', integrationId: 'int-bio', sourceField: 'badgeId', targetField: 'employees.ref', transform: 'DIRECT' }),
  ]

  collections.syncRules = [
    rec({ id: 'syncr-pms', ref: 'RULE-01', title: 'PMS room pull', status: 'ACTIVE', integrationId: 'int-pms', direction: 'INBOUND', schedule: 'EVERY_15_MIN', enabled: true }),
    rec({ id: 'syncr-bio', ref: 'RULE-02', title: 'Biometric punch pull', status: 'ACTIVE', integrationId: 'int-bio', direction: 'INBOUND', schedule: 'EVERY_5_MIN', enabled: true }),
    rec({ id: 'syncr-pay', ref: 'RULE-03', title: 'Payroll export', status: 'INACTIVE', integrationId: 'int-payroll', direction: 'OUTBOUND', schedule: 'DAILY_02', enabled: false }),
  ]

  collections.rooms = [
    rec({ id: 'room-801', siteId: MGD, ref: '801', title: 'Room 801', status: 'ASSIGNED', roomType: 'Deluxe king', locationId: 'loc-mgd-801', occupancy: 'CHECKOUT' }),
    rec({ id: 'room-804', siteId: MGD, ref: '804', title: 'Room 804', status: 'DIRTY', roomType: 'Deluxe twin', locationId: 'loc-mgd-804', occupancy: 'CHECKOUT' }),
    rec({ id: 'room-802', siteId: MGD, ref: '802', title: 'Room 802', status: 'ASSIGNED', roomType: 'Deluxe twin', locationId: 'loc-mgd-802', occupancy: 'STAYOVER' }),
    rec({ id: 'room-803', siteId: MGD, ref: '803', title: 'Room 803', status: 'CLEANING', roomType: 'Deluxe king', locationId: 'loc-mgd-803', occupancy: 'CHECKOUT' }),
    rec({ id: 'room-901', siteId: MGD, ref: '901', title: 'Room 901', status: 'PENDING_INSPECTION', roomType: 'Suite', locationId: 'loc-mgd-901', occupancy: 'CHECKOUT' }),
    rec({ id: 'room-902', siteId: MGD, ref: '902', title: 'Room 902', status: 'READY', roomType: 'Suite', locationId: 'loc-mgd-902', occupancy: 'VACANT' }),
    rec({ id: 'room-101', siteId: HRC, ref: '101', title: 'Suite 101', status: 'DIRTY', roomType: 'Sea suite', locationId: 'loc-hrc-101', occupancy: 'CHECKOUT' }),
    rec({ id: 'room-102', siteId: HRC, ref: '102', title: 'Suite 102', status: 'DND', roomType: 'Sea suite', locationId: 'loc-hrc-102', occupancy: 'STAYOVER' }),
    rec({ id: 'room-ooo', siteId: MGD, ref: '805', title: 'Room 805', status: 'OOO', roomType: 'Deluxe king', locationId: 'loc-mgd-805', occupancy: 'OUT_OF_ORDER' }),
  ]

  collections.housekeepingAssignments = [
    rec({
      id: 'hk-801',
      siteId: MGD,
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      ref: 'HK-801',
      title: 'Checkout clean 801',
      status: 'ASSIGNED',
      roomId: 'room-801',
      assigneeEmployeeId: 'emp-06',
      serviceType: 'CHECKOUT_CLEAN',
      priority: 'HIGH',
      serviceDate: '2026-12-27',
      slaDueAt: '2026-12-27T08:00:00.000Z',
      checklist: [
        { id: 'c1', label: 'Strip and remake bed', required: true },
        { id: 'c2', label: 'Sanitize bathroom', required: true },
        { id: 'c3', label: 'Restock amenities', required: true },
      ],
    }),
    rec({
      id: 'hk-802',
      siteId: MGD,
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      ref: 'HK-802',
      title: 'Stayover 802',
      status: 'ACCEPTED',
      roomId: 'room-802',
      assigneeEmployeeId: 'emp-06',
      serviceType: 'STAYOVER',
      priority: 'MEDIUM',
      serviceDate: '2026-12-27',
      slaDueAt: '2026-12-27T10:00:00.000Z',
      checklist: [
        { id: 'c1', label: 'Refresh the bed and towels', required: true },
        { id: 'c2', label: 'Sanitize the bathroom', required: true },
        { id: 'c3', label: 'Restock amenities', required: true },
      ],
    }),
    rec({
      id: 'hk-803',
      siteId: MGD,
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      ref: 'HK-803',
      title: 'Checkout clean 803',
      status: 'IN_PROGRESS',
      roomId: 'room-803',
      assigneeEmployeeId: 'emp-06',
      serviceType: 'CHECKOUT_CLEAN',
      priority: 'HIGH',
      serviceDate: '2026-12-27',
      slaDueAt: '2026-12-27T07:30:00.000Z',
      checklist: [
        { id: 'c1', label: 'Strip and remake bed', required: true },
        { id: 'c2', label: 'Sanitize bathroom', required: true },
        { id: 'c3', label: 'Restock amenities', required: true },
      ],
      checklistResponses: { c1: true },
    }),
    rec({
      id: 'hk-901',
      siteId: MGD,
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      ref: 'HK-901',
      title: 'Checkout clean 901',
      status: 'PENDING_INSPECTION',
      roomId: 'room-901',
      assigneeEmployeeId: 'emp-06',
      serviceType: 'CHECKOUT_CLEAN',
      priority: 'CRITICAL',
      serviceDate: '2026-12-27',
      slaDueAt: '2026-12-27T06:30:00.000Z',
      checklist: [
        { id: 'c1', label: 'Strip and remake bed', required: true },
        { id: 'c2', label: 'Sanitize bathroom', required: true },
        { id: 'c3', label: 'Restock amenities', required: true },
      ],
      checklistResponses: { c1: true, c2: true, c3: true },
      linenUsage: [{ item: 'Bath sheet', qty: 2 }],
      amenityUsage: [{ item: 'Shampoo', qty: 1 }],
      notes: 'Minibar restocked. Ready for inspection.',
      submittedAt: '2026-12-27T05:40:00.000Z',
      startedAt: '2026-12-27T04:50:00.000Z',
    }),
    rec({
      id: 'hk-101',
      siteId: HRC,
      departmentId: 'dept-hk-hrc',
      teamId: 'team-hk-hrc',
      ref: 'HK-101',
      title: 'Checkout clean suite 101',
      status: 'ASSIGNED',
      roomId: 'room-101',
      assigneeEmployeeId: 'emp-14',
      serviceType: 'CHECKOUT_CLEAN',
      priority: 'HIGH',
      serviceDate: '2026-12-27',
      slaDueAt: '2026-12-27T09:00:00.000Z',
      checklist: [
        { id: 'c1', label: 'Strip and remake bed', required: true },
        { id: 'c2', label: 'Sanitize bathroom', required: true },
        { id: 'c3', label: 'Restock amenities', required: true },
      ],
    }),
    rec({
      id: 'hk-902',
      siteId: MGD,
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      ref: 'HK-902',
      title: 'Stayover 902',
      status: 'READY',
      roomId: 'room-902',
      assigneeEmployeeId: 'emp-06',
      serviceType: 'STAYOVER',
      priority: 'LOW',
      serviceDate: '2026-12-26',
      slaDueAt: '2026-12-26T10:00:00.000Z',
      startedAt: '2026-12-26T08:00:00.000Z',
      submittedAt: '2026-12-26T08:40:00.000Z',
      completedAt: '2026-12-26T09:05:00.000Z',
      checklist: [
        { id: 'c1', label: 'Refresh the bed and towels', required: true },
        { id: 'c2', label: 'Sanitize the bathroom', required: true },
      ],
    }),
  ]

  collections.assets = [
    rec({ id: 'asset-chiller', siteId: MGD, ref: 'AST-CH-01', title: 'Roof chiller 1', status: 'IN_SERVICE', category: 'HVAC', locationId: 'loc-mgd-plant', publicCode: 'QR-CH-01', meterReading: 18420 }),
    rec({ id: 'asset-lift', siteId: MGD, ref: 'AST-LF-02', title: 'Guest lift B', status: 'OUT_OF_SERVICE', category: 'Vertical transport', locationId: 'loc-mgd-a', publicCode: 'QR-LF-02', meterReading: 90211 }),
    rec({ id: 'asset-gen', siteId: MGD, ref: 'AST-GN-01', title: 'Standby generator', status: 'IN_SERVICE', category: 'Power', locationId: 'loc-mgd-plant', publicCode: 'QR-GN-01', meterReading: 640 }),
    rec({ id: 'asset-ahu', siteId: HRC, ref: 'AST-AHU-04', title: 'Lodge AHU 4', status: 'IN_SERVICE', category: 'HVAC', locationId: 'loc-hrc-lodge', publicCode: 'QR-AHU-04', meterReading: 3310 }),
    rec({ id: 'asset-pump', siteId: HRC, ref: 'AST-PM-01', title: 'Pool circulation pump', status: 'DEGRADED', category: 'Pool', locationId: 'loc-hrc-pool', publicCode: 'QR-PM-01', meterReading: 12880 }),
  ]

  collections.tasks = [
    rec({
      id: 'task-1',
      siteId: MGD,
      departmentId: 'dept-fo',
      teamId: 'team-fo-mgd',
      ref: 'TSK-2401',
      title: 'Prepare VIP arrival amenities for 901',
      status: 'OPEN',
      priority: 'HIGH',
      assigneeEmployeeIds: ['emp-04'],
      ownerEmployeeId: 'emp-02',
      dueAt: '2026-12-27T09:00:00.000Z',
      requiresVerification: true,
      description: 'Place welcome note, fruit, and late checkout card before 15:00.',
      checklist: [
        { id: 'vip-1', label: 'Place welcome note and fruit', required: true },
        { id: 'vip-2', label: 'Confirm late checkout card', required: true },
        { id: 'vip-3', label: 'Photo of the arranged amenity tray', required: false },
      ],
    }),
    rec({
      id: 'task-2',
      siteId: MGD,
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      ref: 'TSK-2402',
      title: 'Recount floor 8 linen par',
      status: 'IN_PROGRESS',
      priority: 'MEDIUM',
      assigneeEmployeeIds: ['emp-06'],
      ownerEmployeeId: 'emp-07',
      dueAt: '2026-12-27T12:00:00.000Z',
      requiresVerification: false,
      description: 'Confirm bath sheets and pool towels against the par sheet.',
    }),
    rec({
      id: 'task-3',
      siteId: HRC,
      departmentId: 'dept-hk-hrc',
      teamId: 'team-hk-hrc',
      ref: 'TSK-2403',
      title: 'Brief evening turndown coverage',
      status: 'OPEN',
      priority: 'LOW',
      assigneeEmployeeIds: ['emp-14'],
      ownerEmployeeId: 'emp-03',
      dueAt: '2026-12-27T14:00:00.000Z',
      requiresVerification: false,
      description: 'Confirm two attendants for turndown after the wedding group arrives.',
    }),
    rec({
      id: 'task-4',
      siteId: MGD,
      departmentId: 'dept-fac',
      teamId: 'team-fac-hvac',
      ref: 'TSK-2404',
      title: 'Log chiller alarm follow-up',
      status: 'OVERDUE',
      priority: 'CRITICAL',
      assigneeEmployeeIds: ['emp-08'],
      ownerEmployeeId: 'emp-09',
      dueAt: '2026-12-26T16:00:00.000Z',
      requiresVerification: true,
      description: 'Record the overnight high-pressure alarm and attach the trend screenshot.',
    }),
    rec({
      id: 'task-5',
      siteId: MGD,
      departmentId: 'dept-admin',
      ref: 'TSK-2405',
      title: 'Publish January duty roster note',
      status: 'DONE',
      priority: 'LOW',
      assigneeEmployeeIds: ['emp-10'],
      ownerEmployeeId: 'emp-01',
      dueAt: '2026-12-24T12:00:00.000Z',
      requiresVerification: false,
      description: 'Share the holiday coverage note with department heads.',
    }),
  ]

  collections.serviceRequests = [
    rec({
      id: 'sr-1',
      siteId: MGD,
      departmentId: 'dept-fac',
      ref: 'SR-1182',
      title: 'Guest lift B stopped between floors',
      status: 'NEW',
      priority: 'CRITICAL',
      category: 'Electrical',
      locationId: 'loc-mgd-a',
      assetId: 'asset-lift',
      requesterEmployeeId: 'emp-04',
      description: 'Lift B stalled at floor 6 with guests inside. Security released them. Car remains out of service.',
      slaDueAt: '2026-12-27T04:00:00.000Z',
    }),
    rec({
      id: 'sr-2',
      siteId: MGD,
      departmentId: 'dept-fac',
      ref: 'SR-1183',
      title: 'Room 803 AC not cooling',
      status: 'TRIAGED',
      priority: 'HIGH',
      category: 'HVAC',
      locationId: 'loc-mgd-803',
      assetId: 'asset-chiller',
      requesterEmployeeId: 'emp-06',
      description: 'Room is warm after checkout clean. Supply air is weak.',
      slaDueAt: '2026-12-27T10:00:00.000Z',
    }),
    rec({
      id: 'sr-3',
      siteId: HRC,
      departmentId: 'dept-fac-hrc',
      ref: 'SR-1184',
      title: 'Pool pump noisy on start',
      status: 'NEW',
      priority: 'MEDIUM',
      category: 'Pool',
      locationId: 'loc-hrc-pool',
      assetId: 'asset-pump',
      requesterEmployeeId: 'emp-14',
      description: 'Pump chatters for the first minute and pressure is uneven.',
      slaDueAt: '2026-12-28T04:00:00.000Z',
    }),
    rec({
      id: 'sr-4',
      siteId: MGD,
      ref: 'SR-1179',
      title: 'Lobby glass door closer leaking',
      status: 'REJECTED',
      priority: 'LOW',
      category: 'General',
      locationId: 'loc-mgd-lobby',
      requesterEmployeeId: 'emp-04',
      description: 'Duplicate of SR-1170 already in progress.',
      slaDueAt: '2026-12-26T12:00:00.000Z',
    }),
  ]

  collections.workOrders = [
    rec({
      id: 'wo-1',
      siteId: MGD,
      departmentId: 'dept-fac',
      teamId: 'team-fac-elec',
      ref: 'WO-5521',
      title: 'Restore guest lift B',
      status: 'ASSIGNED',
      priority: 'CRITICAL',
      assigneeEmployeeId: 'emp-16',
      assetId: 'asset-lift',
      requestId: 'sr-1',
      slaDueAt: '2026-12-27T06:00:00.000Z',
      description: 'Inspect controller fault, confirm brake circuit, and return the car to service.',
      checklist: [
        { id: 'wo-1', label: 'Make the area safe', required: true },
        { id: 'wo-2', label: 'Complete the repair or temporary make-safe', required: true },
        { id: 'wo-3', label: 'Record the meter or test reading', required: false },
      ],
      timeLogs: [],
      parts: [],
    }),
    rec({
      id: 'wo-2',
      siteId: MGD,
      departmentId: 'dept-fac',
      teamId: 'team-fac-hvac',
      ref: 'WO-5522',
      title: 'Diagnose room 803 cooling',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      assigneeEmployeeId: 'emp-08',
      assetId: 'asset-chiller',
      requestId: 'sr-2',
      slaDueAt: '2026-12-27T11:00:00.000Z',
      description: 'Check FCU filter, valve, and leaving-air temperature.',
      checklist: [
        { id: 'wo-1', label: 'Make the area safe', required: true },
        { id: 'wo-2', label: 'Complete the repair or temporary make-safe', required: true },
        { id: 'wo-3', label: 'Record the meter or test reading', required: false },
      ],
      timeLogs: [{ startedAt: '2026-12-27T04:10:00.000Z', endedAt: null }],
      parts: [],
    }),
    rec({
      id: 'wo-3',
      siteId: MGD,
      departmentId: 'dept-fac',
      teamId: 'team-fac-hvac',
      ref: 'WO-5518',
      title: 'Chiller 1 high-pressure alarm',
      status: 'ON_HOLD',
      priority: 'CRITICAL',
      assigneeEmployeeId: 'emp-08',
      assetId: 'asset-chiller',
      slaDueAt: '2026-12-26T20:00:00.000Z',
      holdReason: 'Waiting for condenser fan motor from stores.',
      description: 'Alarm repeated twice overnight. Fan motor is noisy.',
      checklist: [
        { id: 'wo-1', label: 'Make the area safe', required: true },
        { id: 'wo-2', label: 'Complete the repair or temporary make-safe', required: true },
        { id: 'wo-3', label: 'Record the meter or test reading', required: false },
      ],
      timeLogs: [],
      parts: [{ item: 'Condenser fan motor', qty: 1, unit: 'pcs' }],
    }),
    rec({
      id: 'wo-4',
      siteId: MGD,
      departmentId: 'dept-fac',
      teamId: 'team-fac-hvac',
      ref: 'WO-5510',
      title: 'Replace AHU belt plant room',
      status: 'PENDING_VERIFICATION',
      priority: 'MEDIUM',
      assigneeEmployeeId: 'emp-08',
      assetId: 'asset-chiller',
      slaDueAt: '2026-12-26T18:00:00.000Z',
      resolution: 'Belt replaced and tension checked. Vibration is within range.',
      description: 'Preventive belt change after hours reading.',
      checklist: [
        { id: 'wo-1', label: 'Make the area safe', required: true },
        { id: 'wo-2', label: 'Complete the repair or temporary make-safe', required: true },
        { id: 'wo-3', label: 'Record the meter or test reading', required: false },
      ],
      checklistResponses: { 'wo-1': true, 'wo-2': true, 'wo-3': true },
      meterReading: 18440,
      timeLogs: [{ startedAt: '2026-12-26T16:00:00.000Z', endedAt: '2026-12-26T17:10:00.000Z', minutes: 70 }],
      parts: [{ item: 'AHU belt', qty: 1, unit: 'pcs', cost: 1800 }],
    }),
    rec({
      id: 'wo-5',
      siteId: HRC,
      departmentId: 'dept-fac-hrc',
      ref: 'WO-5502',
      title: 'Lodge AHU 4 filter change',
      status: 'CLOSED',
      priority: 'LOW',
      assigneeEmployeeId: 'emp-08',
      assetId: 'asset-ahu',
      slaDueAt: '2026-12-20T12:00:00.000Z',
      description: 'Scheduled filter replacement completed last week.',
    }),
  ]

  collections.meetings = [
    rec({
      id: 'mt-1',
      siteId: MGD,
      ref: 'MTG-301',
      title: 'Morning operations huddle',
      status: 'SCHEDULED',
      startsAt: '2026-12-27T03:30:00.000Z',
      endsAt: '2026-12-27T04:00:00.000Z',
      timezone: 'Asia/Dhaka',
      organizerEmployeeId: 'emp-10',
      departmentId: 'dept-fo',
      teamId: 'team-fo-mgd',
      participantEmployeeIds: ['emp-02', 'emp-04', 'emp-05', 'emp-07', 'emp-09', 'emp-10'],
      locationId: 'loc-mgd-lobby',
      description: 'Review overnight exceptions, arrivals, and open critical work.',
      agendaItems: [{ title: 'Overnight exceptions' }, { title: 'Arrivals and VIP rooms' }, { title: 'Open critical work' }],
      minutes: '',
      actionItems: [],
    }),
    rec({
      id: 'mt-2',
      siteId: MGD,
      ref: 'MTG-302',
      title: 'Housekeeping quality review',
      status: 'SCHEDULED',
      startsAt: '2026-12-27T09:00:00.000Z',
      endsAt: '2026-12-27T09:45:00.000Z',
      timezone: 'Asia/Dhaka',
      organizerEmployeeId: 'emp-07',
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      participantEmployeeIds: ['emp-06', 'emp-07'],
      locationId: 'loc-mgd-f8',
      description: 'Review rework reasons from the last three days.',
    }),
    rec({
      id: 'mt-3',
      siteId: HRC,
      ref: 'MTG-288',
      title: 'Resort weekend staffing',
      status: 'COMPLETED',
      startsAt: '2026-12-24T08:00:00.000Z',
      endsAt: '2026-12-24T08:40:00.000Z',
      timezone: 'Asia/Dhaka',
      organizerEmployeeId: 'emp-10',
      participantEmployeeIds: ['emp-03', 'emp-10', 'emp-14'],
      locationId: 'loc-hrc-lodge',
      description: 'Confirm coverage for the wedding group arrival.',
    }),
  ]

  collections.approvals = [
    rec({
      id: 'ap-1',
      siteId: HRC,
      departmentId: 'dept-hr',
      teamId: 'team-hr',
      ref: 'APR-771',
      title: 'Leave: Sumaiya Akhter, 28–30 Dec',
      status: 'PENDING',
      module: 'Leave',
      requesterEmployeeId: 'emp-15',
      approverUserId: 'user-shabnam',
      sourceCollection: 'leaveRequests',
      sourceId: 'lv-sumaiya-dec',
      submittedAt: '2026-12-26T06:10:00.000Z',
      description: 'Family travel. Coverage proposed by Nusrat Jahan.',
    }),
    rec({
      id: 'ap-2',
      siteId: MGD,
      ref: 'APR-772',
      title: 'Close critical lift work order',
      status: 'PENDING',
      module: 'Facility',
      requesterEmployeeId: 'emp-09',
      approverUserId: 'user-shabnam',
      sourceCollection: 'workOrders',
      sourceId: 'wo-1',
      submittedAt: '2026-12-26T19:20:00.000Z',
      description: 'Facility supervisor requests approval path for critical close after repair.',
    }),
    rec({
      id: 'ap-3',
      siteId: MGD,
      ref: 'APR-760',
      title: 'Grant site manager role to Imran',
      status: 'APPROVED',
      module: 'Identity',
      requesterEmployeeId: 'emp-01',
      approverUserId: 'user-shabnam',
      sourceCollection: 'users',
      sourceId: 'user-imran',
      submittedAt: '2026-12-10T05:00:00.000Z',
      decidedAt: '2026-12-10T07:12:00.000Z',
      description: 'Role grant completed after finance review.',
    }),
    rec({
      id: 'ap-4',
      siteId: HRC,
      ref: 'APR-768',
      title: 'Overtime roster for wedding group',
      status: 'REJECTED',
      module: 'Workforce',
      requesterEmployeeId: 'emp-03',
      approverUserId: 'user-shabnam',
      submittedAt: '2026-12-22T09:00:00.000Z',
      decidedAt: '2026-12-22T11:30:00.000Z',
      description: 'Rejected because the proposed overtime exceeded the weekly cap.',
    }),
  ]

  const today = dhakaDate(0)
  const yesterday = dhakaDate(-1)
  const tomorrow = dhakaDate(1)

  collections.shifts = [
    rec({ id: 'shift-fo-day', siteId: MGD, ref: 'SH-FO-DAY', title: 'Front Office Day', status: 'ACTIVE', code: 'SH-FO-DAY', startTime: '09:00', endTime: '18:00', breakMinutes: 60 }),
    rec({ id: 'shift-fo-eve', siteId: MGD, ref: 'SH-FO-EVE', title: 'Front Office Evening', status: 'ACTIVE', code: 'SH-FO-EVE', startTime: '14:00', endTime: '23:00', breakMinutes: 45 }),
    rec({ id: 'shift-hk-am', siteId: MGD, ref: 'SH-HK-AM', title: 'Housekeeping Morning', status: 'ACTIVE', code: 'SH-HK-AM', startTime: '07:00', endTime: '15:30', breakMinutes: 30 }),
    rec({ id: 'shift-fac', siteId: MGD, ref: 'SH-FAC', title: 'Facilities Day', status: 'ACTIVE', code: 'SH-FAC', startTime: '08:00', endTime: '17:00', breakMinutes: 60 }),
    rec({ id: 'shift-hrc', siteId: HRC, ref: 'SH-HRC', title: 'Resort Day', status: 'ACTIVE', code: 'SH-HRC', startTime: '08:00', endTime: '17:00', breakMinutes: 60 }),
  ]

  collections.attendancePolicies = [
    rec({ id: 'pol-mgd', siteId: MGD, ref: 'POL-MGD', title: 'Meridian Grand attendance', status: 'ACTIVE', graceMinutes: 15, geofenceRequired: true, missingCheckoutHours: 0 }),
    rec({ id: 'pol-hrc', siteId: HRC, ref: 'POL-HRC', title: 'Harborline Resort attendance', status: 'ACTIVE', graceMinutes: 10, geofenceRequired: true, missingCheckoutHours: 0 }),
  ]

  collections.rosters = [
    rec({ id: 'rst-rafiul', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'RST-01', title: `Rafiul Islam · Front Office Day · ${today}`, status: 'SCHEDULED', employeeId: 'emp-04', shiftId: 'shift-fo-day', workDate: today, occurredAt: dhakaIso(0, 9) }),
    rec({ id: 'rst-sadia', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'RST-02', title: `Sadia Karim · Front Office Day · ${today}`, status: 'SCHEDULED', employeeId: 'emp-05', shiftId: 'shift-fo-day', workDate: today, occurredAt: dhakaIso(0, 9) }),
    rec({ id: 'rst-rafiul-tmr', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'RST-03', title: `Rafiul Islam · Front Office Day · ${tomorrow}`, status: 'SCHEDULED', employeeId: 'emp-04', shiftId: 'shift-fo-day', workDate: tomorrow, occurredAt: dhakaIso(1, 9) }),
    rec({ id: 'rst-mina', siteId: MGD, departmentId: 'dept-hk', teamId: 'team-hk-floor8', ref: 'RST-04', title: `Mina Akter · Housekeeping Morning · ${today}`, status: 'SCHEDULED', employeeId: 'emp-06', shiftId: 'shift-hk-am', workDate: today, occurredAt: dhakaIso(0, 7) }),
    rec({ id: 'rst-tanvir', siteId: MGD, departmentId: 'dept-fac', teamId: 'team-fac-hvac', ref: 'RST-05', title: `Tanvir Ahmed · Facilities Day · ${yesterday}`, status: 'SCHEDULED', employeeId: 'emp-08', shiftId: 'shift-fac', workDate: yesterday, occurredAt: dhakaIso(-1, 8) }),
    rec({ id: 'rst-imran', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'RST-06', title: `Imran Chowdhury · Front Office Day · ${today}`, status: 'SCHEDULED', employeeId: 'emp-02', shiftId: 'shift-fo-day', workDate: today, occurredAt: dhakaIso(0, 9) }),
  ]

  collections.attendanceEvents = [
    rec({ id: 'att-rafiul-yday-in', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'ATT-1', title: 'Rafiul clock in', status: 'RECORDED', employeeId: 'emp-04', eventType: 'CLOCK_IN', occurredAt: dhakaIso(-1, 9, 42), source: 'KIOSK' }),
    rec({ id: 'att-rafiul-yday-out', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'ATT-2', title: 'Rafiul clock out', status: 'RECORDED', employeeId: 'emp-04', eventType: 'CLOCK_OUT', occurredAt: dhakaIso(-1, 18, 5), source: 'WEB' }),
    rec({ id: 'att-sadia-in', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'ATT-3', title: 'Sadia clock in', status: 'RECORDED', employeeId: 'emp-05', eventType: 'CLOCK_IN', occurredAt: dhakaIso(0, 8, 52), source: 'WEB' }),
    rec({ id: 'att-mina-in', siteId: MGD, departmentId: 'dept-hk', teamId: 'team-hk-floor8', ref: 'ATT-4', title: 'Mina clock in', status: 'RECORDED', employeeId: 'emp-06', eventType: 'CLOCK_IN', occurredAt: dhakaIso(0, 6, 58), source: 'MOBILE' }),
    rec({ id: 'att-tanvir-in', siteId: MGD, departmentId: 'dept-fac', teamId: 'team-fac-hvac', ref: 'ATT-5', title: 'Tanvir missing checkout', status: 'EXCEPTION', employeeId: 'emp-08', eventType: 'CLOCK_IN', occurredAt: dhakaIso(-1, 8, 10), source: 'BIOMETRIC' }),
    rec({ id: 'att-imran-in', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'ATT-6', title: 'Imran clock in', status: 'RECORDED', employeeId: 'emp-02', eventType: 'CLOCK_IN', occurredAt: dhakaIso(0, 9, 28), source: 'KIOSK' }),
    rec({ id: 'att-habib-in', siteId: MGD, departmentId: 'dept-fac', teamId: 'team-fac-elec', ref: 'ATT-7', title: 'Habib clock in', status: 'RECORDED', employeeId: 'emp-16', eventType: 'CLOCK_IN', occurredAt: dhakaIso(0, 8, 4), source: 'BIOMETRIC' }),
  ]

  collections.attendanceRecords = [
    rec({ id: 'ar-rafiul-yday', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'ATT-04-' + yesterday.replaceAll('-', ''), title: `Rafiul Islam · ${yesterday}`, status: 'LATE', employeeId: 'emp-04', workDate: yesterday, shiftId: 'shift-fo-day', clockInAt: dhakaIso(-1, 9, 42), clockOutAt: dhakaIso(-1, 18, 5), lateMinutes: 27, occurredAt: dhakaIso(-1, 9, 42) }),
    rec({ id: 'ar-sadia-today', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'ATT-05-' + today.replaceAll('-', ''), title: `Sadia Karim · ${today}`, status: 'PRESENT', employeeId: 'emp-05', workDate: today, shiftId: 'shift-fo-day', clockInAt: dhakaIso(0, 8, 52), clockOutAt: null, lateMinutes: 0, occurredAt: dhakaIso(0, 8, 52) }),
    rec({ id: 'ar-mina-today', siteId: MGD, departmentId: 'dept-hk', teamId: 'team-hk-floor8', ref: 'ATT-06-' + today.replaceAll('-', ''), title: `Mina Akter · ${today}`, status: 'PRESENT', employeeId: 'emp-06', workDate: today, shiftId: 'shift-hk-am', clockInAt: dhakaIso(0, 6, 58), clockOutAt: null, lateMinutes: 0, occurredAt: dhakaIso(0, 6, 58) }),
    rec({ id: 'ar-tanvir-yday', siteId: MGD, departmentId: 'dept-fac', teamId: 'team-fac-hvac', ref: 'ATT-08-' + yesterday.replaceAll('-', ''), title: `Tanvir Ahmed · ${yesterday}`, status: 'MISSING_CHECKOUT', employeeId: 'emp-08', workDate: yesterday, shiftId: 'shift-fac', clockInAt: dhakaIso(-1, 8, 10), clockOutAt: null, lateMinutes: 0, occurredAt: dhakaIso(-1, 8, 10) }),
    rec({ id: 'ar-imran-today', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'ATT-02-' + today.replaceAll('-', ''), title: `Imran Chowdhury · ${today}`, status: 'LATE', employeeId: 'emp-02', workDate: today, shiftId: 'shift-fo-day', clockInAt: dhakaIso(0, 9, 28), clockOutAt: null, lateMinutes: 13, occurredAt: dhakaIso(0, 9, 28) }),
    rec({ id: 'ar-sumaiya', siteId: HRC, departmentId: 'dept-hr', teamId: 'team-hr', ref: 'ATT-15-' + today.replaceAll('-', ''), title: `Sumaiya Akhter · ${today}`, status: 'ON_LEAVE', employeeId: 'emp-15', workDate: today, clockInAt: null, clockOutAt: null, lateMinutes: 0, occurredAt: dhakaIso(0, 9) }),
    rec({ id: 'ar-habib-today', siteId: MGD, departmentId: 'dept-fac', teamId: 'team-fac-elec', ref: 'ATT-16-' + today.replaceAll('-', ''), title: `Habib Rahman · ${today}`, status: 'PRESENT', employeeId: 'emp-16', workDate: today, shiftId: 'shift-fac', clockInAt: dhakaIso(0, 8, 4), clockOutAt: null, lateMinutes: 0, occurredAt: dhakaIso(0, 8, 4) }),
  ]

  const historyPeople = [
    ['emp-02', 'Imran Chowdhury', 'dept-fo', 'team-fo-mgd', MGD, 'shift-fo-day'],
    ['emp-04', 'Rafiul Islam', 'dept-fo', 'team-fo-mgd', MGD, 'shift-fo-day'],
    ['emp-05', 'Sadia Karim', 'dept-fo', 'team-fo-mgd', MGD, 'shift-fo-day'],
    ['emp-06', 'Mina Akter', 'dept-hk', 'team-hk-floor8', MGD, 'shift-hk-am'],
    ['emp-08', 'Tanvir Ahmed', 'dept-fac', 'team-fac-hvac', MGD, 'shift-fac'],
  ] as const
  for (let offset = -6; offset <= -2; offset += 1) {
    const workDate = dhakaDate(offset)
    historyPeople.forEach(([employeeId, name, departmentId, teamId, siteId, shiftId], index) => {
      const late = (offset + index) % 3 === 0
      const absent = offset === -4 && employeeId === 'emp-04'
      collections.attendanceRecords.push(rec({
        id: `ar-hist-${employeeId}-${workDate}`,
        siteId,
        departmentId,
        teamId,
        ref: `ATT-${employeeId.slice(-2)}-${workDate.replaceAll('-', '')}`,
        title: `${name} · ${workDate}`,
        status: absent ? 'ABSENT' : late ? 'LATE' : 'PRESENT',
        employeeId,
        workDate,
        shiftId,
        clockInAt: absent ? null : dhakaIso(offset, late ? 9 : 8, late ? 24 : 5),
        clockOutAt: absent ? null : dhakaIso(offset, 17, 10),
        lateMinutes: late && !absent ? 18 : 0,
        occurredAt: dhakaIso(offset, 8, 5),
      }))
    })
  }

  collections.attendanceCorrections = [
    rec({
      id: 'cor-habib',
      siteId: MGD,
      departmentId: 'dept-fac',
      teamId: 'team-fac-elec',
      ref: 'COR-01',
      title: 'Habib Rahman correction',
      status: 'PENDING',
      employeeId: 'emp-16',
      workDate: today,
      eventId: 'att-habib-in',
      attendanceRecordId: 'ar-habib-today',
      originalEventType: 'CLOCK_IN',
      originalOccurredAt: dhakaIso(0, 8, 4),
      requestedEventType: 'CLOCK_IN',
      requestedOccurredAt: dhakaIso(0, 7, 55),
      reason: 'Biometric reader logged the punch after I had already started the generator round.',
      occurredAt: dhakaIso(0, 8, 20),
    }),
  ]

  collections.leaveRequests = [
    rec({ id: 'lv-sumaiya', siteId: HRC, departmentId: 'dept-hr', teamId: 'team-hr', ref: 'LV-01', title: 'Sumaiya Akhter · ANNUAL', status: 'APPROVED', employeeId: 'emp-15', leaveType: 'ANNUAL', startDate: dhakaDate(-1), endDate: dhakaDate(2), reason: 'Family travel already covered by the resort HR coordinator.', occurredAt: dhakaIso(-3, 11) }),
    rec({ id: 'lv-rafiul', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'LV-02', title: 'Rafiul Islam · CASUAL', status: 'PENDING', employeeId: 'emp-04', leaveType: 'CASUAL', startDate: dhakaDate(4), endDate: dhakaDate(4), reason: 'University registration appointment in the afternoon.', occurredAt: dhakaIso(0, 8) }),
    rec({ id: 'lv-sumaiya-dec', siteId: HRC, departmentId: 'dept-hr', teamId: 'team-hr', ref: 'LV-03', title: 'Sumaiya Akhter · ANNUAL', status: 'PENDING', employeeId: 'emp-15', leaveType: 'ANNUAL', startDate: '2026-12-28', endDate: '2026-12-30', reason: 'Family travel. Coverage proposed by Nusrat Jahan.', occurredAt: dhakaIso(-1, 12) }),
  ]

  collections.notifications = [
    rec({ id: 'ntf-1', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'NTF-01', title: 'VIP arrival task assigned', status: 'UNREAD', body: 'TSK-2401 is waiting on your checklist before the afternoon arrival.', path: '/m/tasks/task-1', recipientEmployeeId: 'emp-04', recipientUserId: 'user-rafiul', employeeId: 'emp-04', occurredAt: dhakaIso(0, 7, 30) }),
    rec({ id: 'ntf-2', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'NTF-02', title: 'Morning operations huddle', status: 'UNREAD', body: 'You are a participant in MTG-301.', path: '/m/meetings/mt-1', recipientEmployeeId: 'emp-04', recipientUserId: 'user-rafiul', employeeId: 'emp-04', occurredAt: dhakaIso(0, 7, 10) }),
    rec({ id: 'ntf-3', siteId: MGD, departmentId: 'dept-hr', teamId: 'team-hr', ref: 'NTF-03', title: 'Correction waiting for review', status: 'UNREAD', body: 'COR-01 from Habib Rahman needs an attendance decision.', path: '/corrections/cor-habib', recipientEmployeeId: 'emp-03', recipientUserId: 'user-nusrat', employeeId: 'emp-03', occurredAt: dhakaIso(0, 8, 20) }),
    rec({ id: 'ntf-4', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'NTF-04', title: 'Leave request in your team', status: 'UNREAD', body: 'LV-02 from Rafiul Islam is pending HR review.', path: '/m/leaveRequests/lv-rafiul', recipientEmployeeId: 'emp-05', recipientUserId: 'user-sadia', employeeId: 'emp-05', occurredAt: dhakaIso(0, 8, 5) }),
    rec({ id: 'ntf-5', siteId: MGD, departmentId: 'dept-hk', teamId: 'team-hk-floor8', ref: 'NTF-05', title: 'Room ready: HK-902', status: 'UNREAD', body: 'Room 902 passed inspection and is ready for the next guest.', path: '/hk/rooms/hk-902', recipientEmployeeId: 'emp-06', recipientUserId: 'user-mina', employeeId: 'emp-06', occurredAt: dhakaIso(0, 9, 5) }),
    rec({ id: 'ntf-6', siteId: MGD, departmentId: 'dept-hk', teamId: 'team-hk-floor8', ref: 'NTF-06', title: 'Rework requested: HK-803', status: 'UNREAD', body: 'Room 803 needs another pass on the bathroom before inspection.', path: '/hk/rooms/hk-803', recipientEmployeeId: 'emp-06', recipientUserId: 'user-mina', employeeId: 'emp-06', occurredAt: dhakaIso(0, 9, 20) }),
    rec({ id: 'ntf-7', siteId: MGD, departmentId: 'dept-fo', teamId: 'team-fo-mgd', ref: 'NTF-07', title: 'Correction approved: COR-02', status: 'UNREAD', body: 'Your attendance correction was approved and today’s record was updated.', path: '/attendance', recipientEmployeeId: 'emp-04', recipientUserId: 'user-rafiul', employeeId: 'emp-04', occurredAt: dhakaIso(0, 9, 40) }),
    rec({ id: 'ntf-8', siteId: MGD, departmentId: 'dept-fac', teamId: 'team-fac-hvac', ref: 'NTF-08', title: 'Work order dispatched: WO-5522', status: 'UNREAD', body: 'Tanvir Ahmed, WO-5522 is dispatched. Open the work order to accept and start.', path: '/fac/work/wo-2', recipientEmployeeId: 'emp-08', recipientUserId: 'user-tanvir', employeeId: 'emp-08', occurredAt: dhakaIso(0, 8, 45) }),
  ]

  collections.tasks.push(
    rec({
      id: 'task-6',
      siteId: MGD,
      departmentId: 'dept-fo',
      teamId: 'team-fo-mgd',
      ref: 'TSK-2406',
      title: 'Confirm airport pickup board for evening arrivals',
      status: 'PENDING_VERIFICATION',
      priority: 'HIGH',
      assigneeEmployeeIds: ['emp-04'],
      ownerEmployeeId: 'emp-05',
      dueAt: dhakaIso(0, 16),
      requiresVerification: true,
      description: 'Update the lobby pickup board and hand the printed list to the duty manager.',
      checklist: [
        { id: 'pk-1', label: 'Board matches the arrivals sheet', required: true },
        { id: 'pk-2', label: 'Duty manager has the printed list', required: true },
      ],
      checklistResponses: { 'pk-1': true, 'pk-2': true },
    }),
  )

  collections.approvals.push(
    rec({
      id: 'ap-5',
      siteId: MGD,
      departmentId: 'dept-fo',
      teamId: 'team-fo-mgd',
      ref: 'APR-773',
      title: 'Casual leave: Rafiul Islam',
      status: 'PENDING',
      module: 'Leave',
      requesterEmployeeId: 'emp-04',
      approverUserId: 'user-shabnam',
      sourceCollection: 'leaveRequests',
      sourceId: 'lv-rafiul',
      submittedAt: dhakaIso(0, 8),
      description: 'One casual day for university registration.',
    }),
  )

  collections.sessions = [
    rec({ id: 'ses-1', ref: 'SES-11', title: 'Farah Rahman web session', status: 'ACTIVE', userId: 'user-farah', device: 'Chrome on Windows', ipHint: 'Office network', lastSeenAt: '2026-12-27T02:40:00.000Z', siteId: MGD }),
    rec({ id: 'ses-2', ref: 'SES-12', title: 'Mina Akter mobile session', status: 'ACTIVE', userId: 'user-mina', device: 'Android handset', ipHint: 'Property Wi-Fi', lastSeenAt: '2026-12-27T02:11:00.000Z', siteId: MGD }),
    rec({ id: 'ses-3', ref: 'SES-09', title: 'Nabil Hasan web session', status: 'EXPIRED', userId: 'user-nabil', device: 'Safari on macOS', ipHint: 'Office', lastSeenAt: '2026-12-25T15:00:00.000Z', siteId: MGD }),
  ]

  collections.devices = [
    rec({ id: 'dev-1', siteId: MGD, ref: 'DEV-K1', title: 'Lobby clock kiosk', status: 'ACTIVE', deviceType: 'KIOSK', owner: 'Front Office' }),
    rec({ id: 'dev-2', siteId: MGD, ref: 'DEV-M6', title: 'Mina handset', status: 'ACTIVE', deviceType: 'MOBILE', owner: 'Mina Akter' }),
    rec({ id: 'dev-3', siteId: HRC, ref: 'DEV-B2', title: 'Resort biometric reader', status: 'WARNING', deviceType: 'BIOMETRIC', owner: 'Facilities Cox\'s Bazar' }),
  ]

  collections.securityEvents = [
    rec({ id: 'sec-1', ref: 'SEC-41', title: 'Repeated failed invite activation', status: 'OPEN', severity: 'MEDIUM', siteId: MGD, detail: 'USR-14 invitation opened from an unrecognized network.', occurredAt: '2026-12-26T21:14:00.000Z' }),
    rec({ id: 'sec-2', ref: 'SEC-42', title: 'Payroll connector credential rejected', status: 'OPEN', severity: 'HIGH', siteId: MGD, detail: 'Integration INT-PAY failed authentication three times.', occurredAt: '2026-12-25T02:04:00.000Z' }),
    rec({ id: 'sec-3', ref: 'SEC-38', title: 'Suspended user sign-in blocked', status: 'CLOSED', severity: 'LOW', siteId: HRC, detail: 'USR-15 attempted sign-in after suspension.', occurredAt: '2026-12-21T04:40:00.000Z' }),
  ]

  collections.deniedActions = [
    rec({ id: 'den-1', ref: 'DEN-19', title: 'Employee opened company users', status: 'RECORDED', actorName: 'Rafiul Islam', action: 'core.user.manage', siteId: MGD, occurredAt: '2026-12-26T11:02:00.000Z', detail: 'Permission denied. No data returned.' }),
    rec({ id: 'den-2', ref: 'DEN-20', title: 'Company Admin requested SYSTEM scope', status: 'RECORDED', actorName: 'Farah Rahman', action: 'core.user.create', siteId: MGD, occurredAt: '2026-12-18T08:22:00.000Z', detail: 'SYSTEM scope is reserved for platform actors.' }),
  ]

  collections.syncConflicts = [
    rec({ id: 'syn-1', siteId: MGD, ref: 'SYN-07', title: 'Offline cleaning submit conflict', status: 'OPEN', employeeId: 'emp-06', detail: 'Room 803 checklist submitted twice with different evidence counts.', occurredAt: '2026-12-26T07:44:00.000Z' }),
  ]

  collections.auditEvents = [
    audit('aud-1', 'AUD-5001', 'Farah Rahman', 'user.invite', 'users', 'user-karim', 'Invited Karim Uddin', MGD, '2026-12-20T06:00:00.000Z'),
    audit('aud-2', 'AUD-5002', 'Farah Rahman', 'site.update', 'sites', MGD, 'Updated Meridian Grand Dhaka address', MGD, '2026-12-12T09:10:00.000Z'),
    audit('aud-3', 'AUD-5003', 'Nusrat Jahan', 'employee.create', 'employees', 'emp-16', 'Created contractor Habib Rahman', MGD, '2026-12-15T05:30:00.000Z'),
    audit('aud-4', 'AUD-5004', 'Laila Begum', 'work_order.assign', 'workOrders', 'wo-2', 'Assigned WO-5522 to Tanvir Ahmed', MGD, '2026-12-26T15:10:00.000Z'),
    audit('aud-5', 'AUD-5005', 'Jahid Hasan', 'housekeeping.assign', 'housekeepingAssignments', 'hk-801', 'Assigned room 801 to Mina Akter', MGD, '2026-12-26T20:00:00.000Z'),
    audit('aud-6', 'AUD-5006', 'Shabnam Roy', 'approval.reject', 'approvals', 'ap-4', 'Rejected overtime roster APR-768', HRC, '2026-12-22T11:30:00.000Z'),
    audit('aud-7', 'AUD-5007', 'Nabil Hasan', 'integration.test', 'integrations', 'int-payroll', 'Payroll bridge test failed', MGD, '2026-12-25T02:00:00.000Z'),
    audit('aud-8', 'AUD-5008', 'Platform Operator', 'tenant.provision', 'tenants', 'ten-delta', 'Started provisioning Delta Bay Resorts', null, '2026-12-26T08:00:00.000Z'),
    audit('aud-9', 'AUD-5009', 'Platform Operator', 'flag.disable', 'featureFlags', 'ff-ai', 'Disabled operations summary flag', null, '2026-12-19T10:00:00.000Z'),
    audit('aud-10', 'AUD-5010', 'Priya Sen', 'audit.export', 'auditEvents', 'aud-1', 'Exported company audit window', MGD, '2026-12-26T12:00:00.000Z'),
    audit('aud-11', 'AUD-5011', 'Imran Chowdhury', 'task.create', 'tasks', 'task-1', 'Created VIP arrival task TSK-2401', MGD, '2026-12-26T13:20:00.000Z'),
    audit('aud-12', 'AUD-5012', 'System', 'security.deny', 'deniedActions', 'den-1', 'Denied users page for employee actor', MGD, '2026-12-26T11:02:00.000Z'),
  ]

  collections.lostFound = [
    rec({
      id: 'lf-1',
      siteId: MGD,
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      ref: 'LF-0001',
      title: 'Black umbrella with wooden handle',
      status: 'STORED',
      roomId: 'room-902',
      foundAt: '2026-12-26T09:20:00.000Z',
      itemCategory: 'ACCESSORY',
      description: 'Black umbrella with wooden handle',
      foundByEmployeeId: 'emp-06',
      foundBy: 'Mina Akter',
      storageLocation: 'Floor 8 lost-property locker',
      occurredAt: '2026-12-26T09:20:00.000Z',
    }),
    rec({
      id: 'lf-2',
      siteId: MGD,
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      ref: 'LF-0002',
      title: 'Child sunglasses, blue frame',
      status: 'FOUND',
      roomId: 'room-803',
      foundAt: '2026-12-27T05:10:00.000Z',
      itemCategory: 'ACCESSORY',
      description: 'Child sunglasses, blue frame',
      foundByEmployeeId: 'emp-06',
      foundBy: 'Mina Akter',
      storageLocation: 'Housekeeping office desk',
      occurredAt: '2026-12-27T05:10:00.000Z',
    }),
  ]

  collections.handovers = [
    rec({
      id: 'ho-1',
      siteId: MGD,
      departmentId: 'dept-hk',
      teamId: 'team-hk-floor8',
      ref: 'HO-0001',
      title: 'Handover 2026-12-26 · Jahid Hasan',
      status: 'LOGGED',
      employeeId: 'emp-07',
      shiftDate: '2026-12-26',
      notes: 'Room 805 remains out of order. Floor 8 linen par is short two bath sheets.',
      pendingWork: 'Inspect 901 after Mina submits the checkout clean.',
      occurredAt: '2026-12-26T14:10:00.000Z',
    }),
  ]

  collections.consumables = [
    rec({ id: 'con-sheet', siteId: MGD, departmentId: 'dept-hk', ref: 'CON-0001', title: 'Bath sheet', status: 'ACTIVE', category: 'LINEN', quantity: 86, unit: 'pcs', reorderPoint: 40 }),
    rec({ id: 'con-towel', siteId: MGD, departmentId: 'dept-hk', ref: 'CON-0002', title: 'Hand towel', status: 'ACTIVE', category: 'LINEN', quantity: 120, unit: 'pcs', reorderPoint: 50 }),
    rec({ id: 'con-shampoo', siteId: MGD, departmentId: 'dept-hk', ref: 'CON-0003', title: 'Shampoo', status: 'ACTIVE', category: 'AMENITY', quantity: 64, unit: 'pcs', reorderPoint: 24 }),
    rec({ id: 'con-soap', siteId: MGD, departmentId: 'dept-hk', ref: 'CON-0004', title: 'Soap', status: 'ACTIVE', category: 'AMENITY', quantity: 18, unit: 'pcs', reorderPoint: 20 }),
  ]

  collections.slaPolicies = [
    rec({ id: 'sla-critical', siteId: MGD, departmentId: 'dept-fac', ref: 'SLA-C', title: 'Critical guest impact', status: 'ACTIVE', priority: 'CRITICAL', responseHours: 1, resolutionHours: 2 }),
    rec({ id: 'sla-high', siteId: MGD, departmentId: 'dept-fac', ref: 'SLA-H', title: 'High operational impact', status: 'ACTIVE', priority: 'HIGH', responseHours: 2, resolutionHours: 8 }),
    rec({ id: 'sla-standard', siteId: MGD, departmentId: 'dept-fac', ref: 'SLA-S', title: 'Standard request', status: 'ACTIVE', priority: 'MEDIUM', responseHours: 8, resolutionHours: 24 }),
  ]

  collections.pmPlans = [
    rec({ id: 'pm-chiller', siteId: MGD, departmentId: 'dept-fac', ref: 'PM-0001', title: 'Chiller 1 quarterly service', status: 'DUE', assetId: 'asset-chiller', frequency: 'QUARTERLY', nextDueAt: '2026-12-27T06:00:00.000Z', slaDueAt: '2026-12-27T06:00:00.000Z' }),
    rec({ id: 'pm-gen', siteId: MGD, departmentId: 'dept-fac', ref: 'PM-0002', title: 'Generator monthly run test', status: 'SCHEDULED', assetId: 'asset-gen', frequency: 'MONTHLY', nextDueAt: '2026-12-30T04:00:00.000Z', slaDueAt: '2026-12-30T04:00:00.000Z' }),
    rec({ id: 'pm-lift', siteId: MGD, departmentId: 'dept-fac', ref: 'PM-0003', title: 'Guest lift B inspection', status: 'OVERDUE', assetId: 'asset-lift', frequency: 'MONTHLY', nextDueAt: '2026-12-20T04:00:00.000Z', slaDueAt: '2026-12-20T04:00:00.000Z' }),
  ]

  collections.announcements = [
    rec({ id: 'ann-1', ref: 'ANN-01', title: 'New Year occupancy briefing', status: 'PUBLISHED', audience: 'ALL', body: 'Front office and housekeeping leads meet at 16:00 in the Meridian boardroom for the holiday occupancy briefing.', siteId: null, publishedAt: dhakaIso(0, 8) }),
    rec({ id: 'ann-2', ref: 'ANN-02', title: 'Floor 8 linen par', status: 'PUBLISHED', audience: 'DEPARTMENT', targetDepartmentId: 'dept-hk', body: 'Floor 8 is short two bath sheets. Collect replacements from the linen room before the afternoon turns.', siteId: MGD, publishedAt: dhakaIso(0, 7, 15) }),
    rec({ id: 'ann-3', ref: 'ANN-03', title: 'Resort pool closure draft', status: 'DRAFT', audience: 'SITE', targetSiteId: HRC, body: 'Pool maintenance is planned after the morning inspection. Publish this note once the contractor confirms the window.', siteId: HRC }),
  ]

  collections.notificationTemplates = [
    rec({ id: 'tpl-task', ref: 'TPL-01', title: 'Task assigned', status: 'ACTIVE', channel: 'IN_APP', subject: 'Task assigned: {{task_ref}}', body: 'Hello {{employee_name}}, {{task_ref}} is assigned to you and is due {{sla_due}}.' }),
    rec({ id: 'tpl-room', ref: 'TPL-02', title: 'Room inspection result', status: 'ACTIVE', channel: 'IN_APP', subject: 'Room {{room_no}} {{result}}', body: 'Room {{room_no}} was marked {{result}}. Open the assignment for the inspection notes.' }),
    rec({ id: 'tpl-wo', ref: 'TPL-03', title: 'Work order dispatched', status: 'ACTIVE', channel: 'PUSH', subject: 'Work order {{work_order_ref}}', body: '{{employee_name}}, {{work_order_ref}} is dispatched. SLA due {{sla_due}}.' }),
  ]

  collections.deliveryLogs = [
    rec({ id: 'dlv-1', ref: 'DLV-01', title: 'Task assigned · TSK-2401', status: 'DELIVERED', channel: 'IN_APP', recipientName: 'Rafiul Islam', templateRef: 'TPL-01', occurredAt: dhakaIso(0, 7, 30), siteId: MGD }),
    rec({ id: 'dlv-2', ref: 'DLV-02', title: 'Correction waiting for review', status: 'DELIVERED', channel: 'EMAIL', recipientName: 'Nusrat Jahan', templateRef: 'TPL-01', occurredAt: dhakaIso(0, 8, 20), siteId: MGD }),
  ]

  collections.notificationPreferences = [
    rec({ id: 'pref-rafiul', ref: 'PREF-04', title: 'Rafiul Islam notification preferences', status: 'ACTIVE', userId: 'user-rafiul', employeeId: 'emp-04', inApp: true, email: true, push: false }),
    rec({ id: 'pref-mina', ref: 'PREF-06', title: 'Mina Akter notification preferences', status: 'ACTIVE', userId: 'user-mina', employeeId: 'emp-06', inApp: true, email: false, push: true }),
    rec({ id: 'pref-farah', ref: 'PREF-01', title: 'Farah Rahman notification preferences', status: 'ACTIVE', userId: 'user-farah', employeeId: 'emp-01', inApp: true, email: true, push: true }),
  ]

  collections.checklistTemplates = [
    rec({ id: 'chk-task', ref: 'CHK-01', title: 'Standard task close-out', status: 'ACTIVE', appliesTo: 'TASK', items: [{ id: 't1', label: 'Complete the assigned work', required: true }, { id: 't2', label: 'Add a closing comment', required: false }] }),
    rec({ id: 'chk-clean', ref: 'CHK-02', title: 'Guest room cleaning', status: 'ACTIVE', appliesTo: 'HOUSEKEEPING_CLEANING', items: [{ id: 'c1', label: 'Strip and remake the bed', required: true }, { id: 'c2', label: 'Sanitize the bathroom', required: true }, { id: 'c3', label: 'Restock amenities and linen', required: true }, { id: 'c4', label: 'Check minibar and report damage', required: false }] }),
    rec({ id: 'chk-inspect', ref: 'CHK-03', title: 'Guest room inspection', status: 'ACTIVE', appliesTo: 'HOUSEKEEPING_INSPECTION', items: [{ id: 'i1', label: 'Bed presentation meets standard', required: true }, { id: 'i2', label: 'Bathroom is dry and stocked', required: true }, { id: 'i3', label: 'Amenities match the room type', required: true }] }),
    rec({ id: 'chk-wo', ref: 'CHK-04', title: 'Facility work order completion', status: 'ACTIVE', appliesTo: 'WORK_ORDER', items: [{ id: 'wo-1', label: 'Make the area safe', required: true }, { id: 'wo-2', label: 'Complete the repair or temporary make-safe', required: true }, { id: 'wo-3', label: 'Record the meter or test reading', required: false }] }),
  ]

  tagHarborlineBusiness(collections)
  collections.workspaceTemplates = seedWorkspaceTemplates()
  return { schemaVersion: 15, scenario: 'harborline', migrationVersion: 1, migrationDiagnostics: [], collections, idempotency: {} }
}

export const LEGACY_BUSINESS_ID = 'bus-harborline-legacy'

const TENANT_WIDE = new Set([
  'tenants', 'plans', 'subscriptions', 'catalogModules', 'platformUsers', 'healthServices', 'featureFlags',
  'companies', 'entitlements', 'invitations', 'tenantAdmins', 'businesses', 'memberships', 'legalEntities',
])

function tagHarborlineBusiness(collections: Record<CollectionName, DemoRecord[]>): void {
  const stamp = '2026-12-01T04:00:00.000Z'
  collections.businesses = [{
    id: LEGACY_BUSINESS_ID,
    companyId: CO,
    tenantId: 'ten-harbor',
    businessId: LEGACY_BUSINESS_ID,
    siteId: null,
    departmentId: null,
    teamId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: 'user-farah',
    version: 1,
    status: 'ACTIVE',
    ref: 'BUS-LEGACY',
    title: 'Harborline Hospitality',
    name: 'Harborline Hospitality',
    businessType: 'Hotel',
    localCode: 'HTL',
    workspaceState: 'ACTIVE',
    legacyDemo: true,
  }]
  collections.workspaces = [{
    id: 'ws-harborline-legacy',
    companyId: CO,
    tenantId: 'ten-harbor',
    businessId: LEGACY_BUSINESS_ID,
    siteId: null,
    departmentId: null,
    teamId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: 'user-farah',
    version: 1,
    status: 'ACTIVE',
    ref: 'WS-LEGACY',
    title: 'Harborline workspace',
    state: 'ACTIVE',
  }]
  collections.legalEntities = [{
    id: 'le-harborline',
    companyId: CO,
    tenantId: 'ten-harbor',
    siteId: null,
    departmentId: null,
    teamId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: 'user-farah',
    version: 1,
    status: 'ACTIVE',
    ref: 'LE-HL',
    title: 'Harborline Hospitality Group Ltd.',
    name: 'Harborline Hospitality Group Ltd.',
  }]
  for (const [name, rows] of Object.entries(collections) as Array<[CollectionName, DemoRecord[]]>) {
    if (TENANT_WIDE.has(name)) continue
    for (const row of rows) {
      if (row.companyId === CO && !row.businessId) row.businessId = LEGACY_BUSINESS_ID
    }
  }
}

export function createCleanSeed(): DemoDb {
  const collections = empty()
  const stamp = '2026-12-27T04:00:00.000Z'
  const platform = (partial: Partial<DemoRecord> & Pick<DemoRecord, 'id' | 'ref' | 'title' | 'status'>): DemoRecord => ({
    companyId: null,
    siteId: null,
    departmentId: null,
    teamId: null,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: 'user-amina',
    version: 1,
    ...partial,
  })

  collections.plans = [
    platform({ id: 'plan-ops', ref: 'PLN-OPS', title: 'Operations', status: 'ACTIVE', seats: 80, monthlyFee: 420, modules: ['workforce', 'attendance', 'tasks', 'housekeeping', 'facility'] }),
    platform({ id: 'plan-ent', ref: 'PLN-ENT', title: 'Enterprise', status: 'ACTIVE', seats: 400, monthlyFee: 1800, modules: ['workforce', 'attendance', 'tasks', 'housekeeping', 'facility', 'meetings', 'connect', 'security'] }),
    platform({ id: 'plan-legacy', ref: 'PLN-LEG', title: 'Legacy starter', status: 'RETIRED', seats: 25, monthlyFee: 90, modules: ['tasks'] }),
  ]

  collections.catalogModules = [
    ['mod-001', 'MOD-001', 'Hotel property management', 'Hotel', ['MOD-049', 'MOD-050'], 'mod-workforce'],
    ['mod-002', 'MOD-002', 'Room management', 'Hotel', ['MOD-001', 'MOD-050'], ''],
    ['mod-003', 'MOD-003', 'Reservation management', 'Hotel', ['MOD-001', 'MOD-002'], ''],
    ['mod-004', 'MOD-004', 'Front desk and night audit', 'Hotel', ['MOD-002', 'MOD-003'], ''],
    ['mod-005', 'MOD-005', 'Guest folio and billing', 'Hotel', ['MOD-004'], ''],
    ['mod-006', 'MOD-006', 'Housekeeping management', 'Hotel', ['MOD-001'], 'mod-hk'],
    ['mod-029', 'MOD-029', 'Human resources', 'Workforce', ['MOD-048', 'MOD-049'], 'mod-workforce'],
    ['mod-031', 'MOD-031', 'Attendance', 'Workforce', ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057'], 'mod-attendance'],
    ['mod-048', 'MOD-048', 'Identity and access', 'Shared', [], ''],
    ['mod-049', 'MOD-049', 'Organization structure', 'Shared', [], ''],
    ['mod-050', 'MOD-050', 'Sites and locations', 'Shared', [], ''],
    ['mod-052', 'MOD-052', 'Notifications', 'Shared', [], ''],
    ['mod-053', 'MOD-053', 'Audit history', 'Shared', [], 'mod-sec'],
    ['mod-057', 'MOD-057', 'Document storage', 'Shared', [], ''],
  ].map(([id, ref, title, domain, dependencies, legacyId]) => platform({
    id: String(id),
    ref: String(ref),
    title: String(title),
    status: 'DRAFT',
    domain: String(domain),
    category: String(domain),
    dependencies,
    legacyId: legacyId || null,
    description: `${title} starts as a draft. Publication makes it selectable. Entitlement does not activate it.`,
    lastChangedAt: stamp,
  }))

  collections.platformUsers = [
    platform({
      id: 'pu-amina',
      ref: 'PU-001',
      title: 'Amina Rahman',
      status: 'ACTIVE',
      email: 'amina.rahman@workzenx.example',
      displayName: 'Amina Rahman',
      roles: ['System Super Admin'],
      scopeType: 'SYSTEM',
    }),
  ]

  collections.workspaceTemplates = seedWorkspaceTemplates()
  return { schemaVersion: 15, scenario: 'clean', migrationVersion: 1, migrationDiagnostics: [], collections, idempotency: {} }
}

function companyPerms(): string[] {
  return ['core.tenant.configure', 'core.user.create', 'core.role.manage', 'workforce.employee.view']
}

function audit(
  id: string,
  ref: string,
  actorName: string,
  action: string,
  targetCollection: string,
  targetId: string,
  title: string,
  siteId: string | null,
  at: string,
): DemoRecord {
  return rec({
    id,
    ref,
    title,
    status: 'RECORDED',
    actorName,
    action,
    module: targetCollection,
    targetCollection,
    targetId,
    siteId,
    occurredAt: at,
    createdAt: at,
    updatedAt: at,
    requestId: `req-${id}`,
    companyId: siteId ? CO : null,
    delta: JSON.stringify({ action, targetCollection, targetId }),
    before: JSON.stringify({ status: 'PREVIOUS' }),
    after: JSON.stringify({ status: 'RECORDED', title }),
  })
}
