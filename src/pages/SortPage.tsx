import { useMemo, useState } from 'react'
import { ProductList } from '../components/ProductList/ProductList'
import { SortControl } from '../components/SortControl/SortControl'
import type { SortOption, SortState } from '../components/SortControl/types'
import { PRODUCTS } from '../data/products'
import styles from './SortPage.module.css'

type ProductSortField = 'name' | 'price' | 'rating' | 'createdAt'

const SORT_OPTIONS: SortOption<ProductSortField>[] = [
  { field: 'name', label: 'Название' },
  { field: 'price', label: 'Цена' },
  { field: 'rating', label: 'Рейтинг' },
  { field: 'createdAt', label: 'Дата' },
]

export function SortPage() {
  const [sort, setSort] = useState<SortState<ProductSortField> | null>(null)

  const sortedProducts = useMemo(() => {
    if (!sort) return PRODUCTS

    const direction = sort.direction === "asc" ? 1 : -1

    return [...PRODUCTS].sort((a, b) => {
      const aVal = a[sort.field]
      const bVal = b[sort.field]

      if (typeof aVal === "number" && typeof bVal === "number") {
        return (aVal - bVal) * direction
      }

      return String(aVal).localeCompare(String(bVal), "ru") * direction
    })
  }, [sort])

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>1. Сортировка</h1>
      </header>

      <SortControl options={SORT_OPTIONS} value={sort} onChange={setSort} />
      <ProductList items={sortedProducts} />
    </section>
  )
}
