import type { ReactNode } from 'react'
import './FormField.scss'

interface FormFieldProps {
  id: string
  label: string
  error?: string
  children: ReactNode
}

/** Підпис + елемент керування + помилка валідації біля поля */
export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="form-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
