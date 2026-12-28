import type { Product } from '../../data/products'
import styles from './ProductList.module.css'

interface ProductListProps {
  items: Product[]
  emptyText?: string
}

export function ProductList({
  items,
  emptyText = 'Ничего не найдено',
}: ProductListProps) {
  if (items.length === 0) {
    return (
      <div className={styles.wrapper}>
        <p className={styles.empty}>{emptyText}</p>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Название</th>
            <th>Категория</th>
            <th>Цена</th>
            <th>Рейтинг</th>
            <th>Дата добавления</th>
          </tr>
        </thead>
        <tbody>
          {items.map((product) => (
            <tr key={product.id}>
              <td className={styles.name}>{product.name}</td>
              <td>
                <span className={styles.category}>{product.category}</span>
              </td>
              <td className={styles.number}>
                {product.price} ₽
              </td>
              <td className={styles.number}>{product.rating.toFixed(1)}</td>
              <td className={styles.number}>
                {product.createdAt}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
