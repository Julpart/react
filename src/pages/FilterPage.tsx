import { useMemo, useState } from 'react'
import { FilterBar } from '../components/FilterBar/FilterBar'
import type { FilterField, FilterValues } from '../components/FilterBar/types'
import { ProductList } from '../components/ProductList/ProductList'
import { PRODUCTS } from '../data/products'
import styles from './FilterPage.module.css'

type ProductFilterKey = 'search' | 'category' | 'price'

const PRICES = PRODUCTS.map((product) => product.price)
const MIN_PRICE = Math.min(...PRICES)
const MAX_PRICE = Math.max(...PRICES)

const CATEGORY_OPTIONS = Array.from(
  new Set(PRODUCTS.map((product) => product.category)),
).map((category) => ({
  value: category,
  label: category,
}))

const FILTER_FIELDS: FilterField<ProductFilterKey>[] = [
  {
    key: 'search',
    type: 'text',
    label: 'Поиск по названию',
    placeholder: 'Например, мышь или монитор',
  },
  {
    key: 'category',
    type: 'select',
    label: 'Категория',
    placeholder: 'Все категории',
    options: CATEGORY_OPTIONS,
  },
  {
    key: 'price',
    type: 'range',
    label: 'Цена',
    min: MIN_PRICE,
    max: MAX_PRICE,
    step: 100,
    formatValue: (value) => `${value} ₽`,
  },
]

const INITIAL_FILTERS: FilterValues<ProductFilterKey> = {
  search: '',
  category: '',
  price: [MIN_PRICE, MAX_PRICE],
}

export function FilterPage() {
  const [filters, setFilters] =
    useState<FilterValues<ProductFilterKey>>(INITIAL_FILTERS)

  const filteredProducts = useMemo(() => {
    const category = filters.category as string
    const [minPrice, maxPrice] = filters.price as [number, number]
    const query = (filters.search as string).trim().toLowerCase()

    return PRODUCTS.filter((product) => {
      if (query && !product.name.toLowerCase().includes(query)) return false
      if (category && product.category !== category) return false
      if (product.price < minPrice || product.price > maxPrice) return false

      return true
    })
  }, [filters])

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>2. Фильтрация</h1>
        <span className={styles.counter}>
          Найдено: {filteredProducts.length} из {PRODUCTS.length}
        </span>
      </header>

      <FilterBar
        fields={FILTER_FIELDS}
        value={filters}
        onChange={setFilters}
      />

      <ProductList
        items={filteredProducts}
        emptyText="По выбранным фильтрам товаров не найдено"
      />
    </section>
  )
}
