import { DataTable } from '../components/DataTable/DataTable'
import type { TableColumn } from '../components/DataTable/types'
import { PRODUCTS, type Product } from '../data/products'
import styles from './TablePage.module.css'

const PRODUCT_COLUMNS: TableColumn<Product>[] = [
  {
    key: 'id',
    title: 'ID',
    render: (product) => <span className={styles.number}>#{product.id}</span>,
  },
  {
    key: 'name',
    title: 'Название',
    hideable: false,
    render: (product) => <span className={styles.name}>{product.name}</span>,
  },
  {
    key: 'category',
    title: 'Категория',
    render: (product) => (
      <span className={styles.category}>{product.category}</span>
    ),
  },
  {
    key: 'price',
    title: 'Цена',
    render: (product) => (
      <span className={styles.number}>
        {product.price} ₽
      </span>
    ),
  },
  {
    key: 'rating',
    title: 'Рейтинг',
    render: (product) => (
      <span className={styles.number}>{product.rating.toFixed(1)}</span>
    ),
  },
  {
    key: 'createdAt',
    title: 'Дата добавления',
    render: (product) => (
      <span className={styles.number}>
        {product.createdAt}
      </span>
    ),
  },
]

export function TablePage() {
  return (
    <section className={styles.page}>
      <h1 className={styles.title}>5. Таблица</h1>

      <DataTable
        columns={PRODUCT_COLUMNS}
        items={PRODUCTS}
        getRowKey={(product) => product.id}
      />
    </section>
  )
}
