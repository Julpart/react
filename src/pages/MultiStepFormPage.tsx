import { useState } from 'react'
import { MultiStepForm } from '../components/MultiStepForm/MultiStepForm'
import type { FormErrors, FormStep } from '../components/MultiStepForm/types'
import styles from './MultiStepFormPage.module.css'

interface OrderFormData {
  fullName: string
  email: string
  phone: string
  delivery: 'courier' | 'pickup'
  city: string
  address: string
  comment: string
  agreed: boolean
}

const INITIAL_VALUES: OrderFormData = {
  fullName: '',
  email: '',
  phone: '',
  delivery: 'courier',
  city: '',
  address: '',
  comment: '',
  agreed: false,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const ORDER_STEPS: FormStep<OrderFormData>[] = [
  {
    id: 'contacts',
    title: 'Контакты',
    validate: (values) => {
      const errors: FormErrors<OrderFormData> = {}

      if (values.fullName.trim().length < 2) {
        errors.fullName = 'Введите имя (минимум 2 символа)'
      }

      if (!EMAIL_PATTERN.test(values.email.trim())) {
        errors.email = 'Введите корректный email'
      }

      const digitsCount = values.phone.replace(/\D/g, '').length
      if (digitsCount < 10) {
        errors.phone = 'Введите номер телефона (минимум 10 цифр)'
      }

      return errors
    },
    render: ({ values, errors, onChange }) => (
      <>
        <label className={styles.field}>
          <span className={styles.label}>Имя и фамилия</span>
          <input
            type="text"
            className={
              errors.fullName
                ? `${styles.input} ${styles.inputError}`
                : styles.input
            }
            placeholder="Иван Петров"
            value={values.fullName}
            onChange={(event) => onChange('fullName', event.target.value)}
          />
          {errors.fullName && (
            <span className={styles.error}>{errors.fullName}</span>
          )}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Email</span>
          <input
            type="email"
            className={
              errors.email
                ? `${styles.input} ${styles.inputError}`
                : styles.input
            }
            placeholder="ivan@example.com"
            value={values.email}
            onChange={(event) => onChange('email', event.target.value)}
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </label>

        <label className={styles.field}>
          <span className={styles.label}>Телефон</span>
          <input
            type="tel"
            className={
              errors.phone
                ? `${styles.input} ${styles.inputError}`
                : styles.input
            }
            placeholder="+7 999 123-45-67"
            value={values.phone}
            onChange={(event) => onChange('phone', event.target.value)}
          />
          {errors.phone && <span className={styles.error}>{errors.phone}</span>}
        </label>
      </>
    ),
  },
  {
    id: 'delivery',
    title: 'Доставка',
    validate: (values) => {
      const errors: FormErrors<OrderFormData> = {}

      if (values.delivery === 'courier') {
        if (!values.city.trim()) {
          errors.city = 'Укажите город доставки'
        }

        if (values.address.trim().length < 5) {
          errors.address = 'Укажите адрес (минимум 5 символов)'
        }
      }

      return errors
    },
    render: ({ values, errors, onChange }) => (
      <>
        <div className={styles.field}>
          <span className={styles.label}>Способ получения</span>
          <div className={styles.radioGroup}>
            <label
              className={
                values.delivery === 'courier'
                  ? `${styles.radioCard} ${styles.radioCardActive}`
                  : styles.radioCard
              }
            >
              <input
                type="radio"
                name="delivery"
                checked={values.delivery === 'courier'}
                onChange={() => onChange('delivery', 'courier')}
              />
              <span>Курьером</span>
            </label>

            <label
              className={
                values.delivery === 'pickup'
                  ? `${styles.radioCard} ${styles.radioCardActive}`
                  : styles.radioCard
              }
            >
              <input
                type="radio"
                name="delivery"
                checked={values.delivery === 'pickup'}
                onChange={() => onChange('delivery', 'pickup')}
              />
              <span>Самовывоз</span>
            </label>
          </div>
        </div>

        {values.delivery === 'courier' && (
          <>
            <label className={styles.field}>
              <span className={styles.label}>Город</span>
              <input
                type="text"
                className={
                  errors.city
                    ? `${styles.input} ${styles.inputError}`
                    : styles.input
                }
                placeholder="Москва"
                value={values.city}
                onChange={(event) => onChange('city', event.target.value)}
              />
              {errors.city && (
                <span className={styles.error}>{errors.city}</span>
              )}
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Адрес</span>
              <input
                type="text"
                className={
                  errors.address
                    ? `${styles.input} ${styles.inputError}`
                    : styles.input
                }
                placeholder="ул. Пушкина, д. 10, кв. 5"
                value={values.address}
                onChange={(event) => onChange('address', event.target.value)}
              />
              {errors.address && (
                <span className={styles.error}>{errors.address}</span>
              )}
            </label>
          </>
        )}

        <label className={styles.field}>
          <span className={styles.label}>Комментарий (необязательно)</span>
          <textarea
            className={styles.textarea}
            placeholder="Позвонить за 30 минут"
            value={values.comment}
            onChange={(event) => onChange('comment', event.target.value)}
          />
        </label>
      </>
    ),
  },
  {
    id: 'confirm',
    title: 'Подтверждение',
    validate: (values) => {
      const errors: FormErrors<OrderFormData> = {}

      if (!values.agreed) {
        errors.agreed = 'Необходимо подтвердить согласие с условиями'
      }

      return errors
    },
    render: ({ values, errors, onChange }) => (
      <>
        <div className={styles.summary}>
          <span className={styles.summaryLabel}>Получатель</span>
          <span className={styles.summaryValue}>{values.fullName}</span>

          <span className={styles.summaryLabel}>Email</span>
          <span className={styles.summaryValue}>{values.email}</span>

          <span className={styles.summaryLabel}>Телефон</span>
          <span className={styles.summaryValue}>{values.phone}</span>

          <span className={styles.summaryLabel}>Доставка</span>
          <span className={styles.summaryValue}>
            {values.delivery === 'courier'
              ? `Курьером: ${values.city}, ${values.address}`
              : 'Самовывоз из пункта выдачи'}
          </span>

          {values.comment.trim() && (
            <>
              <span className={styles.summaryLabel}>Комментарий</span>
              <span className={styles.summaryValue}>{values.comment}</span>
            </>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={values.agreed}
              onChange={(event) => onChange('agreed', event.target.checked)}
            />
            <span>Согласен с условиями оформления заказа</span>
          </label>
          {errors.agreed && (
            <span className={styles.error}>{errors.agreed}</span>
          )}
        </div>
      </>
    ),
  },
]

export function MultiStepFormPage() {
  const [submittedData, setSubmittedData] = useState<OrderFormData | null>(null)

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>3. Многошаговая форма</h1>

      {submittedData ? (
        <div className={styles.successCard}>
          <h2 className={styles.successTitle}>Заказ оформлен</h2>
          <div className={styles.summary}>
            <span className={styles.summaryLabel}>Получатель</span>
            <span className={styles.summaryValue}>
              {submittedData.fullName}
            </span>

            <span className={styles.summaryLabel}>Email</span>
            <span className={styles.summaryValue}>{submittedData.email}</span>

            <span className={styles.summaryLabel}>Телефон</span>
            <span className={styles.summaryValue}>{submittedData.phone}</span>

            <span className={styles.summaryLabel}>Доставка</span>
            <span className={styles.summaryValue}>
              {submittedData.delivery === 'courier'
                ? `Курьером: ${submittedData.city}, ${submittedData.address}`
                : 'Самовывоз'}
            </span>
          </div>

          <button
            type="button"
            className={styles.resetButton}
            onClick={() => setSubmittedData(null)}
          >
            Заполнить заново
          </button>
        </div>
      ) : (
        <MultiStepForm
          steps={ORDER_STEPS}
          initialValues={INITIAL_VALUES}
          submitLabel="Оформить заказ"
          onSubmit={setSubmittedData}
        />
      )}
    </section>
  )
}
