import type { FormSchema } from '../types/schema'

const timezones = [
  { label: 'Asia/Dhaka', value: 'Asia/Dhaka' },
  { label: 'Asia/Dubai', value: 'Asia/Dubai' },
  { label: 'Europe/London', value: 'Europe/London' },
  { label: 'UTC', value: 'UTC' },
]

const currencies = [
  { label: 'BDT', value: 'BDT' },
  { label: 'USD', value: 'USD' },
  { label: 'AED', value: 'AED' },
  { label: 'GBP', value: 'GBP' },
]

export const FORMS: Record<string, FormSchema> = {
  company: {
    key: 'company',
    title: 'Company setup',
    endpoint: '/companies',
    permission: 'core.tenant.configure',
    sections: [
      {
        key: 'identity',
        title: 'Company identity',
        fields: [
          { name: 'legalName', label: 'Legal name', type: 'text', description: 'Registered legal name of the customer company.', rules: [{ required: true, max: 160 }] },
          { name: 'tradeName', label: 'Trade name', type: 'text', description: 'Name shown in the workspace header.', rules: [{ required: true, max: 120 }] },
          { name: 'registrationNo', label: 'Registration number', type: 'text', description: 'Company registration or trade licence number.' },
        ],
      },
      {
        key: 'operations',
        title: 'Operating defaults',
        fields: [
          { name: 'timezone', label: 'Timezone', type: 'select', description: 'Default timezone for company reports. Sites keep their own timezone.', options: timezones, rules: [{ required: true }] },
          { name: 'currency', label: 'Currency', type: 'select', description: 'Default operational currency.', options: currencies },
          { name: 'contactEmail', label: 'Contact email', type: 'email', description: 'Primary administration contact.', rules: [{ required: true }] },
          { name: 'contactPhone', label: 'Contact phone', type: 'phone', description: 'Primary administration phone.' },
          { name: 'address', label: 'Address', type: 'textarea', description: 'Registered or head-office address.' },
        ],
      },
    ],
  },
  site: {
    key: 'site',
    title: 'Site',
    endpoint: '/sites',
    permission: 'core.tenant.configure',
    sections: [
      {
        key: 'site',
        title: 'Site details',
        fields: [
          { name: 'siteCode', label: 'Site code', type: 'text', description: 'Tenant-unique site or property code.', rules: [{ required: true, max: 20 }] },
          { name: 'name', label: 'Site name', type: 'text', description: 'Property or site display name.', rules: [{ required: true, max: 120 }] },
          { name: 'timezone', label: 'Timezone', type: 'select', description: 'IANA timezone used for operations at this site.', options: timezones, rules: [{ required: true }] },
          { name: 'currency', label: 'Currency', type: 'select', description: 'Default operational currency for this site.', options: currencies },
          { name: 'address', label: 'Address', type: 'textarea', description: 'Site address.' },
          { name: 'isActive', label: 'Active', type: 'switch', description: 'Inactive sites reject new transactions.', defaultValue: true },
        ],
      },
    ],
  },
  location: {
    key: 'location',
    title: 'Location',
    endpoint: '/locations',
    permission: 'core.tenant.configure',
    sections: [
      {
        key: 'location',
        title: 'Location hierarchy',
        fields: [
          { name: 'siteId', label: 'Site', type: 'remoteSelect', description: 'Site that owns this location.', apiOptions: { source: 'sites' }, rules: [{ required: true }] },
          { name: 'title', label: 'Location name', type: 'text', description: 'Building, floor, zone, room, or space name.', rules: [{ required: true, max: 120 }] },
          { name: 'locationType', label: 'Location type', type: 'select', description: 'BUILDING, FLOOR, ZONE, ROOM, or SPACE.', options: [
            { label: 'Building', value: 'BUILDING' },
            { label: 'Floor', value: 'FLOOR' },
            { label: 'Zone', value: 'ZONE' },
            { label: 'Room', value: 'ROOM' },
            { label: 'Space', value: 'SPACE' },
          ], rules: [{ required: true }] },
          { name: 'parentId', label: 'Parent location', type: 'treeSelect', description: 'Parent in the building, floor, or zone hierarchy. Cycles are rejected.', apiOptions: { source: 'locations', dependsOn: 'siteId' } },
        ],
      },
    ],
  },
  user: {
    key: 'user',
    title: 'User access',
    endpoint: '/users',
    permission: 'core.user.create',
    sections: [
      {
        key: 'identity',
        title: 'Login identity',
        fields: [
          { name: 'email', label: 'Login email', type: 'email', description: 'User login identity. Normalized and unique.', rules: [{ required: true }] },
          { name: 'displayName', label: 'Display name', type: 'text', description: 'Name shown in the interface.', rules: [{ required: true, max: 120 }] },
          { name: 'employeeId', label: 'Linked employee', type: 'remoteSelect', description: 'Optional employee identity link. Must belong to this company.', apiOptions: { source: 'employees' } },
        ],
      },
      {
        key: 'access',
        title: 'Roles and scope',
        fields: [
          { name: 'roles', label: 'Roles', type: 'multiSelect', description: 'One or more tenant roles. Only roles this administrator can grant are listed.', apiOptions: { source: 'roles' }, rules: [{ required: true }] },
          { name: 'scopeType', label: 'Data scope', type: 'select', description: 'OWN, TEAM, DEPARTMENT, SITE, or COMPANY. SYSTEM is reserved for platform actors.', options: [
            { label: 'Own', value: 'OWN' },
            { label: 'Team', value: 'TEAM' },
            { label: 'Department', value: 'DEPARTMENT' },
            { label: 'Site', value: 'SITE' },
            { label: 'Company', value: 'COMPANY' },
          ], rules: [{ required: true }] },
          { name: 'scopeIds', label: 'Scope targets', type: 'multiSelect', description: 'Specific team, department, or site when the scope is not company-wide.', apiOptions: { source: 'sites' }, visibleWhen: { field: 'scopeType', in: ['SITE', 'TEAM', 'DEPARTMENT'] }, requiredWhen: { field: 'scopeType', in: ['SITE', 'TEAM', 'DEPARTMENT'] } },
          { name: 'sendInvite', label: 'Send invite', type: 'switch', description: 'Send the onboarding invitation. The account stays Created until an invite is sent, and Active only after activation.', defaultValue: true },
        ],
      },
    ],
  },
  platformUser: {
    key: 'platformUser',
    title: 'Platform user',
    endpoint: '/platform-users',
    permission: 'platform.user.manage',
    sections: [
      {
        key: 'identity',
        title: 'Platform identity',
        fields: [
          { name: 'email', label: 'Login email', type: 'email', description: 'Platform login identity.', rules: [{ required: true }] },
          { name: 'displayName', label: 'Display name', type: 'text', description: 'Name shown in platform administration.', rules: [{ required: true }] },
          { name: 'roles', label: 'Platform roles', type: 'multiSelect', description: 'Platform roles for this operator.', options: [
            { label: 'Platform support', value: 'Platform support' },
            { label: 'Billing', value: 'Billing' },
            { label: 'System Super Admin', value: 'System Super Admin' },
          ], rules: [{ required: true }] },
          { name: 'sendInvite', label: 'Send invite', type: 'switch', description: 'Send the platform invitation.', defaultValue: true },
        ],
      },
    ],
  },
  role: {
    key: 'role',
    title: 'Role',
    endpoint: '/roles',
    permission: 'core.role.manage',
    sections: [
      {
        key: 'role',
        title: 'Role definition',
        fields: [
          { name: 'title', label: 'Role name', type: 'text', description: 'Name shown when assigning access.', rules: [{ required: true, max: 80 }] },
          { name: 'description', label: 'Description', type: 'textarea', description: 'What this role is for.' },
          { name: 'permissions', label: 'Permissions', type: 'multiSelect', description: 'Permission codes granted by this role.', options: [
            { label: 'Configure tenant', value: 'core.tenant.configure' },
            { label: 'Create users', value: 'core.user.create' },
            { label: 'Manage roles', value: 'core.role.manage' },
            { label: 'Manage employees', value: 'workforce.employee.update' },
            { label: 'View employees', value: 'workforce.employee.view' },
            { label: 'Execute tasks', value: 'tasks.task.execute' },
            { label: 'Approve', value: '*.approve' },
            { label: 'View audit', value: 'audit.view' },
          ], rules: [{ required: true }] },
        ],
      },
    ],
  },
  employee: {
    key: 'employee',
    title: 'Employee',
    endpoint: '/employees',
    permission: 'workforce.employee.create',
    sections: [
      {
        key: 'identity',
        title: 'Identity and employment',
        fields: [
          { name: 'employeeNo', label: 'Employee No.', type: 'text', description: 'Tenant-unique workforce identifier.', rules: [{ required: true, max: 60 }] },
          { name: 'firstName', label: 'First name', type: 'text', description: 'Employee first or given name.', rules: [{ required: true, max: 100 }] },
          { name: 'lastName', label: 'Last name', type: 'text', description: 'Employee last or family name.', rules: [{ max: 100 }] },
          { name: 'workEmail', label: 'Work email', type: 'email', description: 'Business email address.' },
          { name: 'workPhone', label: 'Work phone', type: 'phone', description: 'Business phone.' },
          { name: 'employmentType', label: 'Employment type', type: 'select', description: 'FULL_TIME, PART_TIME, CONTRACT, CASUAL, INTERN, or VENDOR.', options: [
            { label: 'Full time', value: 'FULL_TIME' },
            { label: 'Part time', value: 'PART_TIME' },
            { label: 'Contract', value: 'CONTRACT' },
            { label: 'Casual', value: 'CASUAL' },
            { label: 'Intern', value: 'INTERN' },
            { label: 'Vendor', value: 'VENDOR' },
          ], rules: [{ required: true }] },
          { name: 'jobTitle', label: 'Job title', type: 'text', description: 'Current role or title.' },
          { name: 'hireDate', label: 'Hire date', type: 'date', description: 'Employment start date.' },
          { name: 'terminationDate', label: 'Termination date', type: 'date', description: 'Employment end date. Cannot precede hire date.', visibleWhen: { field: 'hireDate', notEmpty: true } },
          { name: 'attendanceRequired', label: 'Attendance required', type: 'switch', description: 'Whether attendance rules apply.', defaultValue: true },
        ],
      },
      {
        key: 'assignment',
        title: 'Site, department, and team',
        fields: [
          { name: 'primarySiteId', label: 'Primary site', type: 'remoteSelect', description: 'Main work site.', apiOptions: { source: 'sites' } },
          { name: 'departmentId', label: 'Department', type: 'remoteSelect', description: 'Primary department. Must belong to the selected site.', apiOptions: { source: 'departments', dependsOn: 'primarySiteId' } },
          { name: 'teamId', label: 'Team', type: 'remoteSelect', description: 'Primary team. Must belong to the department.', apiOptions: { source: 'teams', dependsOn: 'departmentId' } },
          { name: 'managerEmployeeId', label: 'Manager', type: 'remoteSelect', description: 'Reporting manager. Self-reference and cycles are rejected.', apiOptions: { source: 'employees' } },
        ],
      },
    ],
  },
  approvalRule: {
    key: 'approvalRule',
    title: 'Approval rule',
    endpoint: '/approval-rules',
    permission: 'approval.rule.manage',
    sections: [
      {
        key: 'rule',
        title: 'Rule',
        fields: [
          { name: 'title', label: 'Rule name', type: 'text', description: 'Short name for this approval path.', rules: [{ required: true }] },
          { name: 'module', label: 'Module', type: 'select', description: 'Business module that raises the approval.', options: [
            { label: 'Leave', value: 'Leave' },
            { label: 'Facility', value: 'Facility' },
            { label: 'Identity', value: 'Identity' },
            { label: 'Workforce', value: 'Workforce' },
          ], rules: [{ required: true }] },
          { name: 'trigger', label: 'Trigger', type: 'textarea', description: 'Condition that sends a request to the approver.', rules: [{ required: true }] },
          { name: 'approverRoleId', label: 'Approver role', type: 'remoteSelect', description: 'Role that receives the decision.', apiOptions: { source: 'roles' }, rules: [{ required: true }] },
          { name: 'siteId', label: 'Site', type: 'remoteSelect', description: 'Limit the rule to one site. Leave empty for the whole company.', apiOptions: { source: 'sites' } },
        ],
      },
    ],
  },
  tenant: {
    key: 'tenant',
    title: 'Tenant',
    endpoint: '/tenants',
    permission: 'platform.tenant.manage',
    sections: [
      {
        key: 'tenant',
        title: 'Tenant provisioning',
        fields: [
          { name: 'title', label: 'Company name', type: 'text', description: 'Customer company name.', rules: [{ required: true }] },
          { name: 'contactEmail', label: 'Contact email', type: 'email', description: 'Initial customer administrator contact.', rules: [{ required: true }] },
          { name: 'region', label: 'Region', type: 'select', description: 'Operating region for the tenant.', options: [
            { label: 'South Asia', value: 'South Asia' },
            { label: 'Middle East', value: 'Middle East' },
            { label: 'Europe', value: 'Europe' },
          ], rules: [{ required: true }] },
          { name: 'planId', label: 'Plan', type: 'remoteSelect', description: 'Subscription plan assigned at provisioning.', apiOptions: { source: 'plans' }, rules: [{ required: true }] },
        ],
      },
    ],
  },
  plan: {
    key: 'plan',
    title: 'Plan',
    endpoint: '/plans',
    permission: 'platform.plan.manage',
    sections: [
      {
        key: 'plan',
        title: 'Plan',
        fields: [
          { name: 'title', label: 'Plan name', type: 'text', description: 'Commercial plan name.', rules: [{ required: true }] },
          { name: 'seats', label: 'Seats', type: 'number', description: 'Included user seats.', rules: [{ required: true }], min: 1 },
          { name: 'monthlyFee', label: 'Monthly fee', type: 'number', description: 'Monthly subscription fee.', min: 0 },
          { name: 'modules', label: 'Included modules', type: 'multiSelect', description: 'Modules entitled by this plan.', options: [
            { label: 'Workforce', value: 'workforce' },
            { label: 'Attendance', value: 'attendance' },
            { label: 'Tasks', value: 'tasks' },
            { label: 'Housekeeping', value: 'housekeeping' },
            { label: 'Facility', value: 'facility' },
            { label: 'Meetings', value: 'meetings' },
            { label: 'Connect', value: 'connect' },
            { label: 'Security', value: 'security' },
          ], rules: [{ required: true }] },
        ],
      },
    ],
  },
  catalogModule: {
    key: 'catalogModule',
    title: 'Catalog module',
    endpoint: '/catalog',
    permission: 'platform.catalog.manage',
    sections: [
      {
        key: 'module',
        title: 'Module catalog entry',
        fields: [
          { name: 'title', label: 'Module name', type: 'text', description: 'Name published to customer catalogs.', rules: [{ required: true }] },
          { name: 'description', label: 'Description', type: 'textarea', description: 'What the module covers.', rules: [{ required: true }] },
          { name: 'category', label: 'Category', type: 'text', description: 'Catalog grouping.', defaultValue: 'Business module' },
        ],
      },
    ],
  },
  featureFlag: {
    key: 'featureFlag',
    title: 'Feature flag',
    endpoint: '/feature-flags',
    permission: 'platform.flag.manage',
    sections: [
      {
        key: 'flag',
        title: 'Flag',
        fields: [
          { name: 'title', label: 'Flag name', type: 'text', description: 'Name of the platform capability.', rules: [{ required: true }] },
          { name: 'description', label: 'Description', type: 'textarea', description: 'What changes when the flag is enabled.', rules: [{ required: true }] },
          { name: 'audience', label: 'Audience', type: 'text', description: 'Tenants or plans affected by this flag.', rules: [{ required: true }] },
        ],
      },
    ],
  },
}
