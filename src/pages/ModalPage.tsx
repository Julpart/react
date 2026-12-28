import { useEffect, useState } from 'react'
import { LuStar } from 'react-icons/lu'
import reactLogo from '../assets/react.svg'
import { Modal } from '../components/Modal/Modal'
import { PRODUCTS, type Product } from '../data/products'
import styles from './ModalPage.module.css'

export function ModalPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [loadedProduct, setLoadedProduct] = useState<Product | null>(null)

  const handleOpenProduct = (productId: number) => {
    setSelectedId(productId)
    setIsLoading(true)
    setLoadedProduct(null)
  }

  const handleClose = () => {
    setSelectedId(null)
    setIsLoading(false)
    setLoadedProduct(null)
  }

  useEffect(() => {
    if (selectedId === null) return

    const timer = window.setTimeout(() => {
      const found = PRODUCTS.find((item) => item.id === selectedId) ?? null
      setLoadedProduct(found)
      setIsLoading(false)
    }, 700)

    return () => window.clearTimeout(timer)
  }, [selectedId])

  const selectedProduct =
    PRODUCTS.find((item) => item.id === selectedId) ?? null

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>4. Модальное окно</h1>

      <div className={styles.grid}>
        {PRODUCTS.map((product) => (
          <article key={product.id} className={styles.card}>
            <div className={styles.cardTop}>
              <span className={styles.category}>{product.category}</span>
              <span className={styles.rating}>
                <LuStar size={14} fill="currentColor" />
                {product.rating.toFixed(1)}
              </span>
            </div>

            <h2 className={styles.cardName}>{product.name}</h2>

            <div className={styles.cardFooter}>
              <span className={styles.price}>
                {product.price} ₽
              </span>
              <button
                type="button"
                className={styles.button}
                onClick={() => handleOpenProduct(product.id)}
              >
                Подробнее
              </button>
            </div>
          </article>
        ))}
      </div>

      <Modal
        isOpen={selectedId !== null}
        title={selectedProduct?.name ?? ''}
        onClose={handleClose}
      >
        {isLoading ? (
          <div className={styles.loading}>
            <img src={reactLogo} alt="Загрузка" className={styles.loaderLogo} />
            <span>Загрузка...</span>
          </div>
        ) : (
          loadedProduct && (
            <div className={styles.details}>
              <span className={styles.detailLabel}>ID</span>
              <span className={styles.detailValue}>#{loadedProduct.id}</span>

              <span className={styles.detailLabel}>Категория</span>
              <span className={styles.detailValue}>
                {loadedProduct.category}
              </span>

              <span className={styles.detailLabel}>Цена</span>
              <span className={styles.detailValue}>
                {loadedProduct.price} ₽
              </span>

              <span className={styles.detailLabel}>Рейтинг</span>
              <span className={`${styles.detailValue} ${styles.detailRating}`}>
                <LuStar size={14} fill="currentColor" />
                {loadedProduct.rating.toFixed(1)}
              </span>

              <span className={styles.detailLabel}>Дата добавления</span>
              <span className={styles.detailValue}>
                {loadedProduct.createdAt}
              </span>
            </div>
          )
        )}
      </Modal>
    </section>
  )
}
