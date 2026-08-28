'use client';

import { ToastContainer } from '@/components/Toast';
import { useToastStore } from '@/lib/toastStore';

export function ToastProvider() {
  const { toasts, removeToast } = useToastStore();
  return <ToastContainer toasts={toasts} onRemove={removeToast} />;
}
