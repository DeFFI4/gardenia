'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { Cookie, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function CookieConsent() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('gardenia_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('gardenia_cookie_consent', 'accepted');
    document.cookie = 'gardenia_cookie_consent=accepted; path=/; max-age=31536000';
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('gardenia_cookie_consent', 'essential_only');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.9 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-lg z-50 font-sans"
        >
          {theme === 'amicro' ? (
            <div className="p-5 sm:p-6 rounded-3xl border border-slate-800 bg-slate-950/95 backdrop-blur-2xl shadow-2xl shadow-emerald-500/10 text-slate-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-start gap-3.5 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <Cookie className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-semibold text-base text-white tracking-tight flex items-center gap-2">
                    Файлы Cookie и Персональные данные
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Мы используем файлы cookie и обрабатываем персональные данные в соответствии с Федеральным законом РФ № 152-ФЗ «О персональных данных» для корректной работы сайта.{' '}
                    <Link href="/privacy" className="text-emerald-400 underline underline-offset-2 hover:text-emerald-300">
                      Политика конфиденциальности
                    </Link>{' '}
                    и{' '}
                    <Link href="/cookies" className="text-emerald-400 underline underline-offset-2 hover:text-emerald-300">
                      Правила Cookie
                    </Link>.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 mt-4 pt-3 border-t border-slate-900">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDecline}
                  className="px-4 py-2.5 rounded-xl border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900 text-xs font-medium transition-all text-center cursor-pointer"
                >
                  Только необходимые
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAccept}
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" /> Принять все
                </motion.button>
              </div>
            </div>
          ) : (
            <div className="p-5 sm:p-6 rounded-sketch border-[1.5px] border-ink bg-paper shadow-sketch-lg text-ink relative">
              <div className="flex items-start gap-3.5 mb-3">
                <div className="w-10 h-10 rounded-sketch-sm bg-moss/10 border border-moss/30 flex items-center justify-center text-moss shrink-0 mt-0.5">
                  <Cookie className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sketch text-xl text-ink leading-tight flex items-center gap-2">
                    Мы используем Cookie 🌿
                  </h4>
                  <p className="text-xs text-ink-light mt-1 leading-relaxed">
                    Сайт использует файлы cookie и обрабатывает данные в соответствии с 152-ФЗ РФ для работы корзины.{' '}
                    <Link href="/privacy" className="text-moss font-sketch text-sm underline hover:text-moss-dark">
                      Политика конфиденциальности
                    </Link>.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 mt-4 pt-3 border-t border-ink/10">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDecline}
                  className="px-4 py-2 rounded-sketch-sm border border-ink/20 text-ink-muted hover:text-ink font-sketch text-sm transition-colors text-center cursor-pointer"
                >
                  Только необходимые
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAccept}
                  className="px-5 py-2 rounded-sketch-sm bg-moss text-cream font-sketch text-sm hover:bg-moss-light border border-ink shadow-sketch transition-all text-center cursor-pointer"
                >
                  Согласиться
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
