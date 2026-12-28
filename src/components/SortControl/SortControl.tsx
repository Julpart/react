import { LuArrowDown, LuArrowUp, LuArrowUpDown } from 'react-icons/lu'
import styles from './SortControl.module.css'
import type { SortControlProps } from './types'

export function SortControl<T extends string>({
  options,
  value,
  onChange,
  label = "Сортировка",
}: SortControlProps<T>) {
  const handleSelect = (field: T) => {
    if (!value || value.field !== field) {
      onChange({ field, direction: "asc" })
      return
    }
    if (value.direction === "asc") {
      onChange({ field, direction: "desc" })
      return
    }

    onChange(null)
  }

  return (
    <div className={styles.container}>
      <span className={styles.label}>{label}:</span>

      <div className={styles.group}>
        {options.map((option) => {
          const isActive = value?.field === option.field
          const direction = isActive ? value.direction : null

          return (
            <button
              key={option.field}
              type="button"
              className={
                isActive ? `${styles.button} ${styles.active}` : styles.button
              }
              onClick={() => handleSelect(option.field)}
            >
              <span>{option.label}</span>
              <span
                className={
                  direction
                    ? styles.direction
                    : `${styles.direction} ${styles.directionIdle}`
                }
              >
                {direction === 'asc' ? (
                  <LuArrowUp size={14} />
                ) : direction === 'desc' ? (
                  <LuArrowDown size={14} />
                ) : (
                  <LuArrowUpDown size={14} />
                )}
              </span>
            </button>
          )
        })}

        {value !== null && (
          <button
            type="button"
            className={styles.reset}
            onClick={() => onChange(null)}
          >
            Сбросить
          </button>
        )}
      </div>
    </div>
  )
}
