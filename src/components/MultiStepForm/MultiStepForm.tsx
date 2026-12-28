import { type SubmitEvent, useState } from 'react'
import { LuCheck } from 'react-icons/lu'
import styles from './MultiStepForm.module.css'
import type { FormErrors, MultiStepFormProps } from './types'

export function MultiStepForm<T>({
  steps,
  initialValues,
  onSubmit,
  submitLabel = 'Отправить',
}: MultiStepFormProps<T>) {
  const [currentStep, setCurrentStep] = useState(0)
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<FormErrors<T>>({})

  const step = steps[currentStep]
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === steps.length - 1

  const handleChange = <K extends keyof T>(field: K, value: T[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }))

    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[field]
        return copy
      })
    }
  }

  const validateCurrentStep = () => {
    if (!step.validate) return true

    const stepErrors = step.validate(values)
    setErrors(stepErrors)
    return Object.keys(stepErrors).length === 0
  }

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateCurrentStep()) return

    if (isLastStep) {
      onSubmit(values)
      return
    }

    setErrors({})
    setCurrentStep((prev) => prev + 1)
  }

  const handleBack = () => {
    if (isFirstStep) return

    setErrors({})
    setCurrentStep((prev) => prev - 1)
  }

  const handleStepClick = (index: number) => {
    if (index >= currentStep) return

    setErrors({})
    setCurrentStep(index)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.stepper}>
        {steps.map((item, index) => {
          const isCompleted = index < currentStep
          const isActive = index === currentStep

          const stepClass = isActive
            ? `${styles.stepButton} ${styles.stepActive}`
            : isCompleted
              ? `${styles.stepButton} ${styles.stepCompleted}`
              : styles.stepButton

          return (
            <div key={item.id} className={styles.stepItem}>
              <button
                type="button"
                className={stepClass}
                onClick={() => handleStepClick(index)}
              >
                <span className={styles.stepBadge}>
                  {isCompleted ? <LuCheck size={14} /> : index + 1}
                </span>
                <span>{item.title}</span>
              </button>

              {index < steps.length - 1 && (
                <span
                  className={
                    isCompleted
                      ? `${styles.stepLine} ${styles.stepLineDone}`
                      : styles.stepLine
                  }
                />
              )}
            </div>
          )
        })}
      </div>

      <div className={styles.content}>
        {step.render({ values, errors, onChange: handleChange })}
      </div>

      <div className={styles.footer}>
        {!isFirstStep && (
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={handleBack}
          >
            Назад
          </button>
        )}

        <button type="submit" className={styles.primaryButton}>
          {isLastStep ? submitLabel : 'Далее'}
        </button>
      </div>
    </form>
  )
}
