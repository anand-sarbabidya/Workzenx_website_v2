import { Empty } from 'antd'
import type { ReactNode } from 'react'

type ItemProps = {
  actions?: ReactNode[]
  children?: ReactNode
}

function Item({ actions, children }: ItemProps) {
  return (
    <div className="record-list-item">
      <div className="record-list-body">{children}</div>
      {actions?.length ? <div className="record-list-actions">{actions}</div> : null}
    </div>
  )
}

function Meta({ title, description }: { title?: ReactNode; description?: ReactNode }) {
  return (
    <div>
      {title ? <div className="record-list-title">{title}</div> : null}
      {description ? <div className="record-list-desc">{description}</div> : null}
    </div>
  )
}

Item.Meta = Meta

export function RecordList<T>({
  dataSource,
  renderItem,
  emptyText = 'Nothing to show.',
}: {
  dataSource: T[]
  renderItem: (item: T) => ReactNode
  emptyText?: ReactNode
}) {
  if (!dataSource.length) return <Empty description={emptyText} />
  return <div className="record-list">{dataSource.map((item, index) => <div key={index}>{renderItem(item)}</div>)}</div>
}

RecordList.Item = Item
