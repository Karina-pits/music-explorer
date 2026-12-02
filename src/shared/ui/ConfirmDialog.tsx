import { Dialog } from './Dialog'
import './ConfirmDialog.scss'
//підтвердження видалення, побудоване на Dialog
interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  confirmLabel: string
  isPending?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ open, title, message, confirmLabel, isPending = false, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <Dialog open={open} title={title} onClose={onCancel}>
      <p className="confirm-dialog__message">{message}</p>
      <div className="confirm-dialog__actions">
        <button type="button" className="button button--secondary" onClick={onCancel}>
          Скасувати
        </button>
        <button type="button" className="button button--danger" disabled={isPending} onClick={onConfirm}>
          {isPending ? 'Видалення...' : confirmLabel}
        </button>
      </div>
    </Dialog>
  )
}
