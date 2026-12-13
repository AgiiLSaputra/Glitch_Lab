import { create } from 'zustand'
import { createId } from '@/engine/utils'

export type ToastTone = 'info' | 'success' | 'error'

export interface ToastMessage {
  id: string
  message: string
  tone: ToastTone
}

interface ToastState {
  toasts: ToastMessage[]
  push: (message: string, tone?: ToastTone) => void
  dismiss: (id: string) => void
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message, tone = 'info') => {
    const id = createId('toast')
    set((state) => ({ toasts: [...state.toasts.slice(-3), { id, message, tone }] }))
    window.setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }))
    }, 4200)
  },
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}))

export function toast(message: string, tone: ToastTone = 'info'): void {
  useToastStore.getState().push(message, tone)
}
