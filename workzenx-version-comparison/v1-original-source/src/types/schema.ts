export type FieldType =
  | 'text'
  | 'email'
  | 'phone'
  | 'url'
  | 'textarea'
  | 'number'
  | 'select'
  | 'remoteSelect'
  | 'multiSelect'
  | 'treeSelect'
  | 'date'
  | 'datetime'
  | 'switch'
  | 'upload'
  | 'repeatable'
  | 'checklist'
  | 'readonly'

export type Condition =
  | { field: string; equals: string | number | boolean }
  | { field: string; in: Array<string | number | boolean> }
  | { field: string; truthy: true }
  | { field: string; notEmpty: true }

export type FieldRule = {
  required?: boolean
  max?: number
  min?: number
  pattern?: string
  message?: string
}

export type OptionItem = {
  label: string
  value: string
  parentId?: string | null
}

export type ApiOptions = {
  source: string
  dependsOn?: string
  labelField?: string
  valueField?: string
}

export type RepeatableField = {
  name: string
  label: string
  type: 'text' | 'number' | 'select'
  options?: OptionItem[]
  required?: boolean
}

export type ChecklistItem = {
  id: string
  label: string
  required: boolean
}

export type FormField = {
  name: string
  label: string
  type: FieldType
  description?: string
  rules?: FieldRule[]
  options?: OptionItem[]
  apiOptions?: ApiOptions
  visibleWhen?: Condition
  requiredWhen?: Condition
  placeholder?: string
  defaultValue?: unknown
  span?: number
  sensitive?: boolean
  repeatableFields?: RepeatableField[]
  checklistItems?: ChecklistItem[]
  min?: number
  max?: number
}

export type FormSection = {
  key: string
  title: string
  description?: string
  fields: FormField[]
}

export type FormSchema = {
  key: string
  title: string
  endpoint: string
  permission: string
  sections: FormSection[]
}

export type ColumnType = 'text' | 'status' | 'dateTime' | 'date' | 'tag' | 'priority' | 'boolean' | 'number'

export type ListColumn = {
  dataIndex: string
  title: string
  type: ColumnType
  width?: number
}

export type ListFilter = {
  name: string
  label: string
  type: 'select' | 'multiSelect' | 'remoteSelect' | 'dateRange' | 'text'
  options?: OptionItem[]
  apiOptions?: ApiOptions
}

export type ListSchema = {
  key: string
  title: string
  endpoint: string
  permission: string
  quickSearch: string[]
  columns: ListColumn[]
  filters: ListFilter[]
  defaultSort: 'ops' | 'newest'
  createLabel?: string
}

export type RowAction = {
  key: string
  label: string
  permission?: string
  danger?: boolean
  states?: string[]
}

export type WorkflowAction = {
  key: string
  label: string
  permission: string
  from: string[]
  to: string
  commentRequired?: boolean
  checklistRequired?: boolean
  evidenceRequired?: boolean
  danger?: boolean
  fields?: FormField[]
}
