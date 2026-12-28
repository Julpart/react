import type { ReactNode } from 'react'

export interface TableColumn<T> {
  key: string
  title: string
  render: (item: T) => ReactNode
  hideable?: boolean
}

export interface DataTableProps<T> {
  columns: TableColumn<T>[]
  items: T[]
  getRowKey: (item: T) => string | number
  defaultHiddenKeys?: string[]
  emptyText?: string
}
