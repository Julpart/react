export interface FilterOption {
  value: string
  label: string
}

export type FilterValue = string | [number, number]

export type FilterField<K extends string = string> =
  | {
      key: K
      type: 'text'
      label: string
      placeholder?: string
    }
  | {
      key: K
      type: 'select'
      label: string
      placeholder?: string
      options: FilterOption[]
    }
  | {
      key: K
      type: 'range'
      label: string
      min: number
      max: number
      step?: number
      formatValue?: (value: number) => string
    }

export type FilterValues<K extends string = string> = Record<K, FilterValue>

export interface FilterBarProps<K extends string = string> {
  fields: FilterField<K>[]
  value: FilterValues<K>
  onChange: (next: FilterValues<K>) => void
}
