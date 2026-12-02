import { useToastStore } from '../model/toastStore'
import './ToastViewport.scss'
//малює повідомлення в куті екрана
export function ToastViewport() {
  const toasts = useToastStore((state) => state.toasts)
  const dismiss = useToastStore((state) => state.dismiss)

  return (
    <div className="toast-viewport" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.variant}`} role="status">
          <p className="toast__message">{toast.message}</p>
          <button type="button" className="toast__close" aria-label="Закрити" onClick={() => dismiss(toast.id)}>
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
