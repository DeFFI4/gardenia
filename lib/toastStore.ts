import { create } from 'zustand';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info';
  icon: 'cart' | 'heart' | 'check';
}

interface ToastStore {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

let toastId = 0;

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  addToast: (toast) =>
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id: `toast-${++toastId}` }],
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));

export function showToast(message: string, icon: Toast['icon'] = 'check', type: Toast['type'] = 'success') {
  useToastStore.getState().addToast({ message, icon, type });
}
