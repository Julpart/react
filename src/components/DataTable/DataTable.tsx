import { useEffect, useRef, useState } from 'react'
import styles from './DataTable.module.css'
import type { DataTableProps } from './types'

export function DataTable<T>({
  columns,
  items,
  getRowKey,
  defaultHiddenKeys = [],
  emptyText = "Нет данных",
}: DataTableProps<T>) {
  const [hiddenKeys, setHiddenKeys] = useState<string[]>(defaultHiddenKeys)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isMenuOpen])

  const visibleColumns = columns.filter((column) => !hiddenKeys.includes(column.key))

  const toggleColumn = (key: string) => {
    const isHidden = hiddenKeys.includes(key)

    if (isHidden) {
      setHiddenKeys((prev) => prev.filter((item) => item !== key))
      return
    }

    if (visibleColumns.length <= 1) return

    setHiddenKeys((prev) => [...prev, key])
  }

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div className={styles.menuWrapper} ref={menuRef}>
          <button
            type="button"
            className={
              isMenuOpen
                ? `${styles.menuButton} ${styles.menuButtonActive}`
                : styles.menuButton
            }
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span>
              Колонки ({visibleColumns.length}/{columns.length})
            </span>
          </button>

          {isMenuOpen && (
            <div className={styles.menu}>
              <div className={styles.menuHeader}>
                <span className={styles.menuTitle}>Отображение колонок</span>
                {hiddenKeys.length > 0 && (
                  <button
                    type="button"
                    className={styles.showAllButton}
                    onClick={() => setHiddenKeys([])}
                  >
                    Показать все
                  </button>
                )}
              </div>

              {columns.map((column) => {
                const isVisible = !hiddenKeys.includes(column.key)
                const isLocked =
                  column.hideable === false ||
                  (isVisible && visibleColumns.length <= 1)

                return (
                  <label
                    key={column.key}
                    className={
                      isLocked
                        ? `${styles.menuItem} ${styles.menuItemDisabled}`
                        : styles.menuItem
                    }
                  >
                    <input
                      type="checkbox"
                      checked={isVisible}
                      disabled={isLocked}
                      onChange={() => toggleColumn(column.key)}
                    />
                    <span>{column.title}</span>
                  </label>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <div className={styles.tableWrapper}>
        {items.length === 0 ? (
          <p className={styles.empty}>{emptyText}</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                {visibleColumns.map((column) => (
                  <th key={column.key}>{column.title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={getRowKey(item)}>
                  {visibleColumns.map((column) => (
                    <td key={column.key}>{column.render(item)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
