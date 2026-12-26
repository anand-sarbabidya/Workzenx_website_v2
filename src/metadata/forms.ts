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
  department: {
    key: 'department',
    title: 'Department',
    endpoint: '/departments',
    permission: 'workforce.department.manage',
    sections: [{
      key: 'department',
      title: 'Department',
      fields: [
        { name: 'title', label: 'Department name', type: 'text', description: 'Name shown on rosters, tasks, and employee records.', rules: [{ required: true, max: 120 }] },
        { name: 'code', label: 'Department code', type: 'text', description: 'Short code. Stored in uppercase.', rules: [{ required: true, max: 20 }] },
        { name: 'siteId', label: 'Site', type: 'remoteSelect', description: 'Property that owns this department.', apiOptions: { source: 'sites' }, rules: [{ required: true }] },
        { name: 'headEmployeeId', label: 'Department head', type: 'remoteSelect', description: 'Optional employee accountable for this department.', apiOptions: { source: 'employees' } },
        { name: 'description', label: 'Description', type: 'textarea', description: 'What this department is responsible for.' },
      ],
    }],
  },
  team: {
    key: 'team',
    title: 'Team',
    endpoint: '/teams',
    permission: 'workforce.team.manage',
    sections: [{
      key: 'team',
      title: 'Team',
      fields: [
        { name: 'title', label: 'Team name', type: 'text', description: 'Name used for assignment and workload.', rules: [{ required: true, max: 120 }] },
        { name: 'code', label: 'Team code', type: 'text', description: 'Short team code.', rules: [{ required: true, max: 20 }] },
        { name: 'siteId', label: 'Site', type: 'remoteSelect', description: 'Property where the team works.', apiOptions: { source: 'sites' }, rules: [{ required: true }] },
        { name: 'departmentId', label: 'Department', type: 'remoteSelect', description: 'Department that owns this team.', apiOptions: { source: 'departments', dependsOn: 'siteId' }, rules: [{ required: true }] },
        { name: 'leaderEmployeeId', label: 'Team leader', type: 'remoteSelect', description: 'Employee who leads day-to-day work.', apiOptions: { source: 'employees' } },
      ],
    }],
  },
  shift: {
    key: 'shift',
    title: 'Shift template',
    endpoint: '/shifts',
    permission: 'workforce.shift.manage',
    sections: [{
      key: 'shift',
      title: 'Shift template',
      fields: [
        { name: 'title', label: 'Shift name', type: 'text', description: 'Name shown on rosters and My Day.', rules: [{ required: true, max: 80 }] },
        { name: 'code', label: 'Shift code', type: 'text', description: 'Short shift code.', rules: [{ required: true, max: 20 }] },
        { name: 'siteId', label: 'Site', type: 'remoteSelect', description: 'Site that uses this shift.', apiOptions: { source: 'sites' }, rules: [{ required: true }] },
        { name: 'startTime', label: 'Start time', type: 'text', description: 'Local start time in HH:mm, Asia/Dhaka.', rules: [{ required: true }], placeholder: '09:00' },
        { name: 'endTime', label: 'End time', type: 'text', description: 'Local end time in HH:mm. Used to flag missing checkout.', rules: [{ required: true }], placeholder: '18:00' },
        { name: 'breakMinutes', label: 'Break minutes', type: 'number', description: 'Planned unpaid or meal break length.', min: 0, defaultValue: 60 },
      ],
    }],
  },
  roster: {
    key: 'roster',
    title: 'Roster entry',
    endpoint: '/rosters',
    permission: 'workforce.roster.manage',
    sections: [{
      key: 'roster',
      title: 'Roster assignment',
      fields: [
        { name: 'employeeId', label: 'Employee', type: 'remoteSelect', description: 'Employee assigned to this shift.', apiOptions: { source: 'employees' }, rules: [{ required: true }] },
        { name: 'shiftId', label: 'Shift', type: 'remoteSelect', description: 'Shift template for the work date.', apiOptions: { source: 'shifts' }, rules: [{ required: true }] },
        { name: 'workDate', label: 'Work date', type: 'date', description: 'Calendar date of the rostered shift.', rules: [{ required: true }] },
        { name: 'notes', label: 'Notes', type: 'textarea', description: 'Coverage notes for the supervisor.' },
      ],
    }],
  },
  attendancePolicy: {
    key: 'attendancePolicy',
    title: 'Attendance policy',
    endpoint: '/attendance-policies',
    permission: 'attendance.policy.manage',
    sections: [{
      key: 'policy',
      title: 'Policy rules',
      fields: [
        { name: 'title', label: 'Policy name', type: 'text', description: 'Name of the attendance rule set.', rules: [{ required: true }] },
        { name: 'siteId', label: 'Site', type: 'remoteSelect', description: 'Limit the policy to one site. Leave empty for the company.', apiOptions: { source: 'sites' } },
        { name: 'graceMinutes', label: 'Grace minutes', type: 'number', description: 'Minutes after shift start before a clock-in is late.', min: 0, defaultValue: 15 },
        { name: 'geofenceRequired', label: 'Geofence required', type: 'switch', description: 'When enabled, clock events store mock site coordinates.', defaultValue: true },
        { name: 'missingCheckoutHours', label: 'Missing checkout after hours', type: 'number', description: 'Hours after shift end before an open punch is a missing checkout.', min: 0, defaultValue: 0 },
      ],
    }],
  },
  leaveRequest: {
    key: 'leaveRequest',
    title: 'Leave request',
    endpoint: '/leave-requests',
    permission: 'leave.manage',
    sections: [{
      key: 'leave',
      title: 'Leave',
      fields: [
        { name: 'employeeId', label: 'Employee', type: 'remoteSelect', description: 'Employee requesting leave.', apiOptions: { source: 'employees' }, rules: [{ required: true }] },
        { name: 'leaveType', label: 'Leave type', type: 'select', description: 'ANNUAL, SICK, CASUAL, or UNPAID.', options: [
          { label: 'Annual', value: 'ANNUAL' },
          { label: 'Sick', value: 'SICK' },
          { label: 'Casual', value: 'CASUAL' },
          { label: 'Unpaid', value: 'UNPAID' },
        ], rules: [{ required: true }] },
        { name: 'startDate', label: 'Start date', type: 'date', description: 'First day of leave.', rules: [{ required: true }] },
        { name: 'endDate', label: 'End date', type: 'date', description: 'Last day of leave. Cannot precede the start date.', rules: [{ required: true }] },
        { name: 'reason', label: 'Reason', type: 'textarea', description: 'Why the leave is needed.', rules: [{ required: true }] },
      ],
    }],
  },
  task: {
    key: 'task',
    title: 'Task',
    endpoint: '/tasks',
    permission: 'tasks.task.create',
    sections: [{
      key: 'task',
      title: 'Task details',
      fields: [
        { name: 'title', label: 'Task title', type: 'text', description: 'Short, actionable task name.', rules: [{ required: true, max: 220 }] },
        { name: 'description', label: 'Description', type: 'textarea', description: 'Detailed work instruction or context.' },
        { name: 'siteId', label: 'Site', type: 'remoteSelect', description: 'Operational site for this task.', apiOptions: { source: 'sites' } },
        { name: 'departmentId', label: 'Department', type: 'remoteSelect', description: 'Responsible department. Must belong to the selected site.', apiOptions: { source: 'departments', dependsOn: 'siteId' } },
        { name: 'priority', label: 'Priority', type: 'select', description: 'LOW, MEDIUM, HIGH, or CRITICAL.', defaultValue: 'MEDIUM', options: [
          { label: 'Low', value: 'LOW' },
          { label: 'Medium', value: 'MEDIUM' },
          { label: 'High', value: 'HIGH' },
          { label: 'Critical', value: 'CRITICAL' },
        ], rules: [{ required: true }] },
        { name: 'assigneeEmployeeIds', label: 'Assignees', type: 'multiSelect', description: 'One or more active employees responsible for the task.', apiOptions: { source: 'employees' } },
        { name: 'startsAt', label: 'Start', type: 'datetime', description: 'Planned start. Stored in UTC.' },
        { name: 'dueAt', label: 'Due', type: 'datetime', description: 'Required completion deadline. Must be on or after the start.' },
        { name: 'requiresVerification', label: 'Requires verification', type: 'switch', description: 'When enabled, completion sends the task to the team leader for Verify or Rework.', defaultValue: false },
        { name: 'checklistTemplateId', label: 'Checklist template', type: 'remoteSelect', description: 'Apply a reusable task checklist. Leave empty to use the active task template.', apiOptions: { source: 'checklistTemplates' } },
        { name: 'checklist', label: 'Checklist', type: 'checklist', description: 'Add execution items. Required items must be checked before completion.' },
        { name: 'attachments', label: 'Attachments', type: 'upload', description: 'Photos or documents that support the task.' },
      ],
    }],
  },
  serviceRequest: {
    key: 'serviceRequest',
    title: 'Service request',
    endpoint: '/service-requests',
    permission: 'facility.request.create',
    sections: [{
      key: 'request',
      title: 'Report an issue',
      fields: [
        { name: 'categoryId', label: 'Category', type: 'select', description: 'Electrical, Plumbing, HVAC, Cleaning, or General.', options: [
          { label: 'Electrical', value: 'Electrical' },
          { label: 'Plumbing', value: 'Plumbing' },
          { label: 'HVAC', value: 'HVAC' },
          { label: 'Cleaning', value: 'Cleaning' },
          { label: 'General', value: 'General' },
        ], rules: [{ required: true }] },
        { name: 'title', label: 'Issue', type: 'text', description: 'Short issue summary.', rules: [{ required: true, max: 220 }] },
        { name: 'description', label: 'Details', type: 'textarea', description: 'Observed issue and useful context.', rules: [{ required: true }] },
        { name: 'siteId', label: 'Site', type: 'remoteSelect', description: 'Affected site.', apiOptions: { source: 'sites' }, rules: [{ required: true }] },
        { name: 'locationId', label: 'Location', type: 'treeSelect', description: 'Building, floor, zone, room, or space at the selected site.', apiOptions: { source: 'locations', dependsOn: 'siteId' }, rules: [{ required: true }] },
        { name: 'assetId', label: 'Asset', type: 'remoteSelect', description: 'Optional registered asset at a compatible site or location.', apiOptions: { source: 'assets', dependsOn: 'locationId' } },
        { name: 'priority', label: 'Priority', type: 'select', description: 'Requested urgency. Facility triage may recalculate this later.', defaultValue: 'MEDIUM', options: [
          { label: 'Low', value: 'LOW' },
          { label: 'Medium', value: 'MEDIUM' },
          { label: 'High', value: 'HIGH' },
          { label: 'Critical', value: 'CRITICAL' },
        ], rules: [{ required: true }] },
        { name: 'preferredContact', label: 'Preferred contact', type: 'text', description: 'Optional contact instructions. Avoid unnecessary personal data.' },
        { name: 'attachments', label: 'Evidence', type: 'upload', description: 'Photos or documents of the issue.' },
      ],
    }],
  },
  attendanceCorrection: {
    key: 'attendanceCorrection',
    title: 'Attendance correction',
    endpoint: '/attendance-corrections',
    permission: 'attendance.correction.create',
    sections: [{
      key: 'correction',
      title: 'Requested change',
      fields: [
        { name: 'workDate', label: 'Work date', type: 'date', description: 'Attendance date that needs correction.', rules: [{ required: true }] },
        { name: 'requestedEventType', label: 'Event', type: 'select', description: 'Which clock event should be corrected or added.', options: [
          { label: 'Clock in', value: 'CLOCK_IN' },
          { label: 'Break start', value: 'BREAK_START' },
          { label: 'Break end', value: 'BREAK_END' },
          { label: 'Clock out', value: 'CLOCK_OUT' },
        ], rules: [{ required: true }] },
        { name: 'originalOccurredAt', label: 'Original time', type: 'datetime', description: 'Recorded time, if an event already exists.' },
        { name: 'requestedOccurredAt', label: 'Requested time', type: 'datetime', description: 'Time that should be recorded.', rules: [{ required: true }] },
        { name: 'reason', label: 'Reason', type: 'textarea', description: 'Why the recorded attendance is wrong.', rules: [{ required: true }] },
      ],
    }],
  },
  lostFound: {
    key: 'lostFound',
    title: 'Lost and found item',
    endpoint: '/lost-found',
    permission: 'housekeeping.lost_found.create',
    sections: [{
      key: 'item',
      title: 'Found item',
      fields: [
        { name: 'roomId', label: 'Room', type: 'remoteSelect', description: 'Room at your site where the item was found.', apiOptions: { source: 'rooms' }, rules: [{ required: true }] },
        { name: 'foundAt', label: 'Found time', type: 'datetime', description: 'Date and time the item was found.', rules: [{ required: true }] },
        { name: 'itemCategory', label: 'Category', type: 'select', description: 'Item category.', rules: [{ required: true }], options: [
          { label: 'Accessory', value: 'ACCESSORY' },
          { label: 'Electronics', value: 'ELECTRONICS' },
          { label: 'Clothing', value: 'CLOTHING' },
          { label: 'Document', value: 'DOCUMENT' },
          { label: 'Other', value: 'OTHER' },
        ] },
        { name: 'description', label: 'Description', type: 'textarea', description: 'Identifying description without unnecessary sensitive details.', rules: [{ required: true }] },
        { name: 'foundBy', label: 'Found by', type: 'readonly', description: 'Current employee. The server stores the signed-in user.', rules: [{ required: true }] },
        { name: 'storageLocation', label: 'Storage location', type: 'text', description: 'Secure handover or storage point.', rules: [{ required: true }] },
        { name: 'photo', label: 'Photo', type: 'upload', description: 'Optional item photo. Names and sizes stay in this browser demo.' },
      ],
    }],
  },
  handover: {
    key: 'handover',
    title: 'Shift handover',
    endpoint: '/handovers',
    permission: 'housekeeping.handover.manage',
    sections: [{
      key: 'handover',
      title: 'Incoming shift notes',
      fields: [
        { name: 'shiftDate', label: 'Shift date', type: 'date', description: 'Operational date of the outgoing shift.', rules: [{ required: true }] },
        { name: 'notes', label: 'Handover notes', type: 'textarea', description: 'What the incoming shift must know.', rules: [{ required: true }] },
        { name: 'pendingWork', label: 'Pending work', type: 'textarea', description: 'Rooms, inspections, or exceptions still open.' },
      ],
    }],
  },
  consumable: {
    key: 'consumable',
    title: 'Consumable or linen',
    endpoint: '/consumables',
    permission: 'housekeeping.consumable.manage',
    sections: [{
      key: 'stock',
      title: 'Stock',
      fields: [
        { name: 'title', label: 'Item', type: 'text', description: 'Linen or amenity name used on cleaning forms.', rules: [{ required: true }] },
        { name: 'category', label: 'Category', type: 'select', description: 'Linen or amenity.', rules: [{ required: true }], options: [
          { label: 'Linen', value: 'LINEN' },
          { label: 'Amenity', value: 'AMENITY' },
        ] },
        { name: 'quantity', label: 'Quantity', type: 'number', description: 'On-hand quantity. Must be 0 or more.', min: 0, rules: [{ required: true }] },
        { name: 'unit', label: 'Unit', type: 'text', description: 'Issue unit, such as pcs.', rules: [{ required: true }] },
        { name: 'reorderPoint', label: 'Reorder point', type: 'number', description: 'Quantity that should trigger replenishment.', min: 0 },
      ],
    }],
  },
  pmPlan: {
    key: 'pmPlan',
    title: 'Preventive maintenance plan',
    endpoint: '/pm-plans',
    permission: 'facility.pm.manage',
    sections: [{
      key: 'plan',
      title: 'Plan',
      fields: [
        { name: 'title', label: 'Plan', type: 'text', description: 'Maintenance activity name.', rules: [{ required: true }] },
        { name: 'assetId', label: 'Asset', type: 'remoteSelect', description: 'Asset this plan services.', apiOptions: { source: 'assets' }, rules: [{ required: true }] },
        { name: 'frequency', label: 'Frequency', type: 'select', description: 'How often the plan repeats.', rules: [{ required: true }], options: [
          { label: 'Weekly', value: 'WEEKLY' },
          { label: 'Monthly', value: 'MONTHLY' },
          { label: 'Quarterly', value: 'QUARTERLY' },
        ] },
        { name: 'nextDueAt', label: 'Next due', type: 'datetime', description: 'Next due date and time.', rules: [{ required: true }] },
      ],
    }],
  },
  meeting: {
    key: 'meeting',
    title: 'Create meeting',
    endpoint: '/meetings',
    permission: 'meetings.meeting.create',
    sections: [
      {
        key: 'meeting',
        title: 'Meeting',
        fields: [
          { name: 'title', label: 'Meeting title', type: 'text', description: 'Purpose or name of the meeting.', rules: [{ required: true, max: 220 }] },
          { name: 'description', label: 'Description', type: 'textarea', description: 'Context and agenda summary.' },
          { name: 'startsAt', label: 'Start', type: 'datetime', description: 'Meeting start. Stored in UTC and shown in the selected timezone.', rules: [{ required: true }] },
          { name: 'endsAt', label: 'End', type: 'datetime', description: 'Meeting end. Must be after the start.', rules: [{ required: true }] },
          { name: 'timezone', label: 'Timezone', type: 'select', description: 'Display and interpretation timezone.', defaultValue: 'Asia/Dhaka', options: timezones, rules: [{ required: true }] },
          { name: 'participantEmployeeIds', label: 'Participants', type: 'multiSelect', description: 'Employees invited to this meeting.', apiOptions: { source: 'employees' }, rules: [{ required: true }] },
          { name: 'locationId', label: 'Meeting room', type: 'remoteSelect', description: 'Physical room or resource. Overlapping bookings on the same room are blocked.', apiOptions: { source: 'meetingRooms' } },
          { name: 'virtualMeetingUrl', label: 'Virtual URL', type: 'url', description: 'Optional online meeting link.' },
          { name: 'agendaItems', label: 'Agenda', type: 'repeatable', description: 'Ordered agenda entries.', repeatableFields: [{ name: 'title', label: 'Agenda item', type: 'text', required: true }] },
          { name: 'attachments', label: 'Attachments', type: 'upload', description: 'Meeting files. Names stay in this browser demo.' },
        ],
      },
    ],
  },
  webhook: {
    key: 'webhook',
    title: 'Webhook endpoint',
    endpoint: '/webhooks',
    permission: 'connect.webhook.manage',
    sections: [
      {
        key: 'webhook',
        title: 'Endpoint',
        fields: [
          { name: 'url', label: 'Webhook URL', type: 'url', description: 'HTTPS callback endpoint. Private and loopback hosts are rejected.', rules: [{ required: true }] },
          { name: 'events', label: 'Subscribed events', type: 'multiSelect', description: 'Outbound events this endpoint receives.', options: [
            { label: 'task.completed', value: 'task.completed' },
            { label: 'work_order.created', value: 'work_order.created' },
            { label: 'work_order.closed', value: 'work_order.closed' },
            { label: 'attendance.corrected', value: 'attendance.corrected' },
            { label: 'meeting.scheduled', value: 'meeting.scheduled' },
          ], rules: [{ required: true }] },
          { name: 'isActive', label: 'Active', type: 'switch', description: 'Delivery is enabled only while the endpoint is active.', defaultValue: true },
          { name: 'retryPolicy', label: 'Retry policy', type: 'select', description: 'Backoff used after a failed delivery.', defaultValue: 'EXPONENTIAL', options: [
            { label: 'Exponential', value: 'EXPONENTIAL' },
            { label: 'Linear', value: 'LINEAR' },
            { label: 'None', value: 'NONE' },
          ] },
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
