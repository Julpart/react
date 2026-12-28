import { RangeSlider } from "../RangeSlider/RangeSlider"
import styles from './FilterBar.module.css'
import type { FilterBarProps, FilterValue, FilterValues } from './types'

export function FilterBar<K extends string>({
  fields,
  value,
  onChange,
}: FilterBarProps<K>) {
  const handleFieldChange = (key: K, val: FilterValue) => {
    onChange({
      ...value,
      [key]: val,
    })
  }

  const handleResetAll = () => {
    const empty = { ...value } as FilterValues<K>

    for (const field of fields) {
      empty[field.key] = field.type === 'range' ? [field.min, field.max] : ''
    }

    onChange(empty)
  }

  const activeChips = fields.flatMap((field) => {
    const current = value[field.key]

    if (field.type === 'range') {
      const [from, to] = current as [number, number]

      if (from === field.min && to === field.max) return []

      const format = field.formatValue ?? ((num: number) => String(num))

      return [
        {
          key: field.key,
          label: field.label,
          text: `${format(from)} - ${format(to)}`,
          resetValue: [field.min, field.max] as FilterValue,
        },
      ]
    }

    const str = current as string
    if (str.trim() === "") return []

    const text =
      field.type === "select"
        ? (field.options.find((option) => option.value === str)?.label ?? str)
        : str

    return [
      {
        key: field.key,
        label: field.label,
        text,
        resetValue: "" as FilterValue,
      },
    ]
  })

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        {fields.map((field) => {
          const current = value[field.key]

          if (field.type === 'range') {
            const range = current as [number, number]

            return (
              <div key={field.key} className={styles.field}>
                <RangeSlider
                  label={field.label}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={range}
                  formatValue={field.formatValue}
                  onChange={(val) => handleFieldChange(field.key, val)}
                />
              </div>
            )
          }

          const str = current as string

          return (
            <label key={field.key} className={styles.field}>
              <span className={styles.label}>{field.label}</span>

              {field.type === "select" ? (
                <select
                  className={styles.input}
                  value={str}
                  onChange={(e) => handleFieldChange(field.key, e.target.value)}
                >
                  <option value="">{field.placeholder ?? "Все"}</option>
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className={styles.input}
                  type="text"
                  value={str}
                  placeholder={field.placeholder}
                  onChange={(event) => handleFieldChange(field.key, event.target.value)}
                />
              )}
            </label>
          )
        })}
      </div>

      {activeChips.length > 0 && (
        <div className={styles.chips}>
          {activeChips.map((chip) => (
            <span key={chip.key} className={styles.chip}>
              <span>
                {chip.label}: {chip.text}
              </span>
              <button
                type="button"
                className={styles.chipRemove}
                onClick={() => handleFieldChange(chip.key, chip.resetValue)}
              >
                ×
              </button>
            </span>
          ))}

          <button
            type="button"
            className={styles.reset}
            onClick={handleResetAll}
          >
            Сбросить все
          </button>
        </div>
      )}
    </div>
  )
}
