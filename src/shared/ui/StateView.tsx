import './StateView.scss'
//один компонент для станів loading (спінер), error (з кнопкою «Спробувати ще»), empty
interface StateViewProps {
  variant: 'loading' | 'error' | 'empty'
  message: string
  /** Для error: кнопка повторення невдалої операції */
  onRetry?: () => void
}

/** Єдиний візуал для loading / error / empty станів */
export function StateView({ variant, message, onRetry }: StateViewProps) {
  return (
    <div className={`state-view state-view--${variant}`} role={variant === 'error' ? 'alert' : 'status'}>
      {variant === 'loading' && <span className="state-view__spinner" aria-hidden="true" />}
      <p className="state-view__text">{message}</p>
      {variant === 'error' && onRetry && (
        <button type="button" className="button button--primary button--small" onClick={onRetry}>
          Спробувати ще
        </button>
      )}
    </div>
  )
}
