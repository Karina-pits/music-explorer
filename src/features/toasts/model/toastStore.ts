import { create } from 'zustand'

export type ToastVariant = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  message: string
  variant: ToastVariant
}

const TOAST_LIFETIME_MS = 4000
//масив повідомлень і дії notify/dismiss; кожне повідомлення саме зникає через 4 с;
interface ToastState {
  toasts: Toast[]
  notify: (message: string, variant?: ToastVariant) => void
  dismiss: (id: number) => void
}

let nextToastId = 0

/** Тимчасовий UI state: повідомлення не зберігаються між сесіями */
export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],

  notify: (message, variant = 'info') => {
    nextToastId += 1
    const id = nextToastId
    set((state) => ({ toasts: [...state.toasts, { id, message, variant }] }))
    setTimeout(() => get().dismiss(id), TOAST_LIFETIME_MS)
  },

  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}))
