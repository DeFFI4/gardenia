'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ShoppingBasket, Heart, X } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info';
  icon: 'cart' | 'heart' | 'check';
}

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const iconMap = {
    cart: <ShoppingBasket className="w-5 h-5" />,
    heart: <Heart className="w-5 h-5" />,
    check: <Check className="w-5 h-5" />,
  };

  const bgMap = {
    success: 'bg-moss text-cream border-moss/30',
    info: 'bg-cream text-ink border-ink/15',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.9 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className={`pointer-events-auto flex items-center gap-3 px-5 py-3.5 rounded-sketch-sm border-[1.5px] shadow-sketch ${bgMap[toast.type]} min-w-[280px]`}
    >
      <span className="shrink-0">{iconMap[toast.icon]}</span>
      <span className="font-sketch text-base flex-1">{toast.message}</span>
      <button
        onClick={() => onRemove(toast.id)}
        className="shrink-0 p-1 hover:bg-ink/10 rounded-sketch-sm transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
