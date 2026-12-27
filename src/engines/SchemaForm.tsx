import { InboxOutlined, QuestionCircleOutlined } from '@ant-design/icons'
import {
  Alert,
  Button,
  Checkbox,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Space,
  Switch,
  TreeSelect,
  Upload,
  Typography,
} from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { useEffect, useRef, useState } from 'react'
import { useActor } from '../context/actorContext'
import { optionsFor } from '../services/api'
import type { FormField, FormSchema, OptionItem } from '../types/schema'
import { matchesCondition } from './conditions'
import { setEditorDirty } from '../store/context'

type Props = {
  schema: FormSchema
  initialValues?: Record<string, unknown>
  submitLabel?: string
  readOnlyNames?: string[]
  onSubmit: (values: Record<string, unknown>) => Promise<Record<string, string> | void> | Record<string, string> | void
  onCancel?: () => void
  onValuesChange?: (values: Record<string, unknown>) => void
  hideSubmit?: boolean
  contextNote?: string
}

export function SchemaForm({ schema, initialValues, submitLabel = 'Save', readOnlyNames = [], onSubmit, onCancel, onValuesChange, hideSubmit = false, contextNote }: Props) {
  const [form] = Form.useForm()
  const [summary, setSummary] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)

  const initialKey = JSON.stringify(initialValues ?? {})
  const schemaKey = JSON.stringify(schema)
  const formKey = `${schemaKey}:${initialKey}`
  const schemaRef = useRef(schema)
  const initialRef = useRef(initialValues)
  useEffect(() => {
    schemaRef.current = schema
    initialRef.current = initialValues
  })
  const [seenKey, setSeenKey] = useState(formKey)
  const [values, setValues] = useState<Record<string, unknown>>(() => prepareInitial(schema, initialValues ?? {}))
  if (seenKey !== formKey) {
    setSeenKey(formKey)
    setValues(prepareInitial(schema, initialValues ?? {}))
    setDirty(false)
  }

  useEffect(() => {
    form.setFieldsValue(prepareInitial(schemaRef.current, initialRef.current ?? {}))
  }, [form, formKey])

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={prepareInitial(schema, initialValues ?? {})}
      onValuesChange={(_, all) => {
        const next = all as Record<string, unknown>
        setValues(next)
        setDirty(true)
        setEditorDirty(true)
        onValuesChange?.(serialize(schema, next))
      }}
      onFinishFailed={(info) => {
        const first = info.errorFields[0]?.name
        if (first) form.scrollToField(first, { focus: true })
        setSummary('Please correct the highlighted fields.')
      }}
      onFinish={async (raw) => {
        setSaving(true)
        setSummary(null)
        const payload = serialize(schema, raw as Record<string, unknown>)
        const fieldErrors = await onSubmit(payload)
        setSaving(false)
        if (fieldErrors && Object.keys(fieldErrors).length) {
          form.setFields(Object.entries(fieldErrors).map(([name, error]) => ({ name, errors: [error] })))
          const first = Object.keys(fieldErrors)[0]
          setSummary(first === 'form' && Object.keys(fieldErrors).length === 1 ? fieldErrors.form : 'Please correct the highlighted fields.')
          if (first && first !== 'form') form.scrollToField(first, { focus: true })
          return
        }
        setDirty(false)
        setEditorDirty(false)
      }}
    >
      {contextNote ? <Alert type="info" showIcon title={contextNote} style={{ marginBottom: 16 }} /> : null}
      {summary ? <Alert type="error" showIcon title={summary} style={{ marginBottom: 16 }} /> : null}
      {schema.sections.map((section) => (
        <section key={section.key} style={{ marginBottom: 8 }}>
          <Typography.Title level={5}>{section.title}</Typography.Title>
          {section.description ? <Typography.Paragraph type="secondary">{section.description}</Typography.Paragraph> : null}
          <div className="schema-grid">
            {section.fields.map((field) => (
              <FieldControl
                key={field.name}
                field={resolveField(field, values)}
                values={values}
                readOnly={readOnlyNames.includes(field.name)}
              />
            ))}
          </div>
        </section>
      ))}
      {hideSubmit && !onCancel ? null : (
        <Space>
          {hideSubmit ? null : (
            <Button type="primary" htmlType="submit" loading={saving}>
              {submitLabel}
            </Button>
          )}
          {onCancel ? (
            <Button
              onClick={() => {
                if (!dirty) {
                  onCancel()
                  return
                }
                Modal.confirm({
                  title: 'Discard unsaved changes?',
                  content: 'The values on this form have not been saved.',
                  okText: 'Discard',
                  cancelText: 'Keep editing',
                  onOk: onCancel,
                })
              }}
            >
              Cancel
            </Button>
          ) : null}
        </Space>
      )}
    </Form>
  )
}

function resolveField(field: FormField, values: Record<string, unknown>): FormField {
  if (field.name !== 'scopeIds') return field
  const scope = String(values.scopeType ?? '')
  const source = scope === 'TEAM' ? 'teams' : scope === 'DEPARTMENT' ? 'departments' : 'sites'
  return { ...field, apiOptions: { source } }
}

function FieldControl({ field, values, readOnly }: { field: FormField; values: Record<string, unknown>; readOnly: boolean }) {
  const visible = matchesCondition(field.visibleWhen, values)
  const required = Boolean(field.rules?.some((rule) => rule.required) || matchesCondition(field.requiredWhen, values) && field.requiredWhen)
  if (!visible) return null
  const rules = [
    ...(required ? [{ required: true, message: `${field.label} is required.` }] : []),
    ...((field.rules ?? []).filter((rule) => rule.max).map((rule) => ({ max: rule.max, message: `${field.label} must be at most ${rule.max} characters.` }))),
  ]
  return (
    <Form.Item
      name={field.name}
      label={
        <span>
          {field.label}{' '}
          {field.description ? (
            <Typography.Text type="secondary">
              <QuestionCircleOutlined title={field.description} /> {field.description}
            </Typography.Text>
          ) : null}
        </span>
      }
      valuePropName={field.type === 'switch' ? 'checked' : 'value'}
      rules={readOnly ? [] : rules}
      style={{ gridColumn: field.type === 'textarea' || field.type === 'repeatable' || field.type === 'checklist' || field.type === 'upload' ? '1 / -1' : undefined }}
    >
      <Control field={field} values={values} readOnly={readOnly} />
    </Form.Item>
  )
}

type ControlA11y = {
  id?: string
  onBlur?: () => void
  'aria-describedby'?: string
  'aria-invalid'?: boolean
  'aria-required'?: boolean
}

function Control({ field, values, readOnly, value, checked, onChange, id, onBlur, 'aria-describedby': describedBy, 'aria-invalid': invalid, 'aria-required': required }: { field: FormField; values: Record<string, unknown>; readOnly: boolean; value?: unknown; checked?: boolean; onChange?: (value: unknown) => void } & ControlA11y) {
  const { actor } = useActor()
  const [remote, setRemote] = useState<OptionItem[]>([])
  const dependsValue = field.apiOptions?.dependsOn ? String(values[field.apiOptions.dependsOn] ?? '') : ''

  useEffect(() => {
    if (!field.apiOptions) return
    optionsFor(actor, field.apiOptions.source, dependsValue || undefined).then((result) => {
      if (result.ok) setRemote(result.data)
    })
  }, [actor, dependsValue, field.apiOptions])

  const options = field.options ?? remote
  const waitingForParent = Boolean(field.apiOptions?.dependsOn && !dependsValue)
  const disabled = readOnly || waitingForParent
  const a11y = { id, onBlur, 'aria-describedby': describedBy, 'aria-invalid': invalid, 'aria-required': required }

  if (field.type === 'textarea') return <Input.TextArea rows={3} disabled={disabled} value={value as string} onChange={(event) => onChange?.(event.target.value)} placeholder={field.placeholder} {...a11y} />
  if (field.type === 'number') return <InputNumber style={{ width: '100%' }} disabled={disabled} min={field.min} max={field.max} value={value as number} onChange={(next) => onChange?.(next)} {...a11y} />
  if (field.type === 'switch') return <Switch disabled={disabled} checked={Boolean(checked ?? value)} onChange={(next) => onChange?.(next)} {...a11y} />
  if (field.type === 'select' || field.type === 'remoteSelect' || field.type === 'multiSelect') {
    return (
      <Select
        mode={field.type === 'multiSelect' ? 'multiple' : undefined}
        showSearch
        allowClear
        disabled={disabled}
        optionFilterProp="label"
        options={options}
        value={value as string | string[]}
        onChange={(next) => onChange?.(next)}
        placeholder={field.placeholder ?? `Select ${field.label.toLowerCase()}`}
        {...a11y}
      />
    )
  }
  if (field.type === 'treeSelect') {
    return (
      <TreeSelect
        allowClear
        showSearch
        disabled={disabled}
        treeDefaultExpandAll
        treeData={toTree(options)}
        value={value as string}
        onChange={(next) => onChange?.(next)}
        placeholder="Select parent location"
        {...a11y}
      />
    )
  }
  if (field.type === 'date' || field.type === 'datetime') {
    return (
      <DatePicker
        showTime={field.type === 'datetime'}
        style={{ width: '100%' }}
        disabled={disabled}
        value={(value as Dayjs) ?? null}
        onChange={(next) => onChange?.(next)}
        {...a11y}
      />
    )
  }
  if (field.type === 'upload') {
    return (
      <Upload.Dragger
        multiple
        disabled={disabled}
        {...a11y}
        beforeUpload={() => false}
        fileList={(Array.isArray(value) ? value : []) as never[]}
        onChange={(info) => onChange?.(info.fileList.map((file) => ({ uid: file.uid, name: file.name, size: file.size, type: file.type })))}
      >
        <p className="ant-upload-drag-icon"><InboxOutlined /></p>
        <p className="ant-upload-text">Drop evidence or documents here</p>
        <p className="ant-upload-hint">Files stay in this browser demo. Names and sizes are saved with the record.</p>
      </Upload.Dragger>
    )
  }
  if (field.type === 'repeatable') {
    const rows = Array.isArray(value) ? (value as Array<Record<string, unknown>>) : []
    return (
      <Space orientation="vertical" style={{ width: '100%' }} id={id} aria-describedby={describedBy} aria-invalid={invalid} role="group" aria-label={field.label}>
        {rows.map((row, index) => (
          <Space key={index} wrap>
            {(field.repeatableFields ?? []).map((child) => (
              <Input
                key={child.name}
                disabled={disabled}
                placeholder={child.label}
                value={String(row[child.name] ?? '')}
                onChange={(event) => {
                  const next = rows.map((item, itemIndex) => (itemIndex === index ? { ...item, [child.name]: child.type === 'number' ? Number(event.target.value) : event.target.value } : item))
                  onChange?.(next)
                }}
              />
            ))}
            <Button disabled={disabled} onClick={() => onChange?.(rows.filter((_, itemIndex) => itemIndex !== index))}>Remove</Button>
          </Space>
        ))}
        <Button disabled={disabled} onClick={() => onChange?.([...rows, {}])}>Add row</Button>
      </Space>
    )
  }
  if (field.type === 'checklist') {
    const items = field.checklistItems ?? []
    if (items.length) {
      const current = (value as Record<string, boolean>) ?? {}
      return (
        <Space orientation="vertical" id={id} aria-describedby={describedBy} aria-invalid={invalid} role="group" aria-label={field.label}>
          {items.map((item) => (
            <Checkbox
              key={item.id}
              disabled={disabled}
              checked={Boolean(current[item.id])}
              onChange={(event) => onChange?.({ ...current, [item.id]: event.target.checked })}
            >
              {item.label}{item.required ? ' *' : ''}
            </Checkbox>
          ))}
        </Space>
      )
    }
    return <ChecklistBuilder disabled={disabled} value={value} onChange={onChange} />
  }
  if (field.sensitive) {
    return <Input.Password disabled={disabled} value={value as string} onChange={(event) => onChange?.(event.target.value)} placeholder={field.placeholder ?? 'Enter a secret'} autoComplete="new-password" {...a11y} />
  }
  return <Input disabled={disabled || field.type === 'readonly'} value={value as string} onChange={(event) => onChange?.(event.target.value)} placeholder={field.placeholder} type={field.type === 'email' ? 'email' : 'text'} {...a11y} />
}

function ChecklistBuilder({ disabled, value, onChange }: { disabled: boolean; value?: unknown; onChange?: (value: unknown) => void }) {
  const items = Array.isArray(value) ? (value as Array<{ id: string; label: string; required: boolean }>) : []
  const [label, setLabel] = useState('')
  const [required, setRequired] = useState(true)
  return (
    <Space orientation="vertical" style={{ width: '100%' }}>
      {items.map((item) => (
        <Space key={item.id} wrap>
          <Typography.Text>{item.label}{item.required ? ' *' : ''}</Typography.Text>
          <Button disabled={disabled} onClick={() => onChange?.(items.filter((row) => row.id !== item.id))}>Remove</Button>
        </Space>
      ))}
      <Space wrap>
        <Input disabled={disabled} placeholder="Checklist item" value={label} onChange={(event) => setLabel(event.target.value)} />
        <Checkbox disabled={disabled} checked={required} onChange={(event) => setRequired(event.target.checked)}>Required</Checkbox>
        <Button
          disabled={disabled || !label.trim()}
          onClick={() => {
            onChange?.([...items, { id: `c${Date.now()}`, label: label.trim(), required }])
            setLabel('')
            setRequired(true)
          }}
        >
          Add item
        </Button>
      </Space>
    </Space>
  )
}

type TreeNode = { title: string; value: string; parentId?: string | null; children: TreeNode[] }

function toTree(options: OptionItem[]): TreeNode[] {
  const nodes: TreeNode[] = options.map((option) => ({ title: option.label, value: option.value, parentId: option.parentId, children: [] }))
  const byId = new Map(nodes.map((node) => [node.value, node]))
  const roots: TreeNode[] = []
  nodes.forEach((node) => {
    const parent = node.parentId ? byId.get(node.parentId) : undefined
    if (parent) parent.children.push(node)
    else roots.push(node)
  })
  return roots
}

function prepareInitial(schema: FormSchema, initial: Record<string, unknown>): Record<string, unknown> {
  const next: Record<string, unknown> = { ...initial }
  schema.sections.forEach((section) => {
    section.fields.forEach((field) => {
      if (next[field.name] === undefined && field.defaultValue !== undefined) next[field.name] = field.defaultValue
      if ((field.type === 'date' || field.type === 'datetime') && typeof next[field.name] === 'string' && next[field.name]) {
        next[field.name] = dayjs(String(next[field.name]))
      }
    })
  })
  return next
}

function serialize(schema: FormSchema, raw: Record<string, unknown>): Record<string, unknown> {
  const next: Record<string, unknown> = { ...raw }
  schema.sections.forEach((section) => {
    section.fields.forEach((field) => {
      const value = next[field.name]
      if ((field.type === 'date' || field.type === 'datetime') && value && dayjs.isDayjs(value)) {
        next[field.name] = field.type === 'date' ? (value as Dayjs).format('YYYY-MM-DD') : (value as Dayjs).toISOString()
      }
    })
  })
  return next
}
