export type SortDirection = 'asc' | 'desc'

export interface SortState<T extends string = string> {
  field: T
  direction: SortDirection
}

export interface SortOption<T extends string = string> {
  field: T
  label: string
}

export interface SortControlProps<T extends string = string> {
  options: SortOption<T>[]
  value: SortState<T> | null
  onChange: (value: SortState<T> | null) => void
  label?: string
}
