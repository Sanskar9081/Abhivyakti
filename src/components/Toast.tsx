'use client';

import React from 'react';
import { useShop } from '@/context/ShopContext';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useShop();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`pointer-events-auto flex items-center justify-between gap-3 p-3 text-white text-xs font-sans tracking-wide rounded-none shadow-none ${
              toast.type === 'error'
                ? 'bg-[#2A0E10] border border-red-700/80 text-red-100'
                : 'bg-[#1A1A1A] border border-neutral-700'
            }`}
          >
            <div className="flex-1 truncate">{toast.message}</div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 text-neutral-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
