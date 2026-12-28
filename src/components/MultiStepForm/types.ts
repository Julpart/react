import type { ReactNode } from 'react'

export type FormErrors<T> = Partial<Record<keyof T, string>>

export interface StepRenderProps<T> {
  values: T
  errors: FormErrors<T>
  onChange: <K extends keyof T>(field: K, value: T[K]) => void
}

export interface FormStep<T> {
  id: string
  title: string
  validate?: (values: T) => FormErrors<T>
  render: (props: StepRenderProps<T>) => ReactNode
}

export interface MultiStepFormProps<T> {
  steps: FormStep<T>[]
  initialValues: T
  onSubmit: (values: T) => void
  submitLabel?: string
}
