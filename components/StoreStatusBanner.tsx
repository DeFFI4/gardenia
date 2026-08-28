'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import { useTheme } from '@/context/ThemeContext';
import { AlertTriangle, Lock, Sparkles, Phone, Mail, MapPin, X, ShieldAlert, ArrowRight } from 'lucide-react';

export function StoreStatusBanner() {
  const pathname = usePathname();
  const { settings } = useStoreSettings();
  const { theme } = useTheme();
  const [dismissAnnouncement, setDismissAnnouncement] = useState(false);

  const isAdminPage = pathname.startsWith('/admin');

  // If site is completely closed (e.g., season end)
  if (settings.isSiteClosed && !isAdminPage) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[200] bg-slate-950/95 backdrop-blur-2xl flex items-center justify-center p-4 text-white font-sans overflow-y-auto"
        >
          <div className="max-w-2xl w-full p-8 sm:p-12 rounded-3xl border border-slate-800 bg-slate-900/90 shadow-2xl text-center relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />

            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto mb-6">
              <Lock className="w-8 h-8" />
            </div>

            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 mb-4">
              Сезон закрыт / Перерыв
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              Оранжерея временно не принимает заказы
            </h1>

            <p className="text-slate-300 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              {settings.siteClosedMessage}
            </p>

            <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-left text-xs sm:text-sm space-y-3 mb-8">
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>г. Омск, Аллея Ветеранов, 5 (ИП Трифан Анна Георгиевна)</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+79131408080" className="hover:text-emerald-400 transition-colors">+7 (913) 140-80-80</a>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="mailto:hello@gardenia.ru" className="hover:text-emerald-400 transition-colors">hello@gardenia.ru</a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/admin">
                <button className="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-sm rounded-full transition-colors flex items-center justify-center gap-2">
                  Вход для администратора <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // If orders are paused
  if (settings.isOrdersPaused && !isAdminPage) {
    return (
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 px-4 py-2.5 font-sans font-semibold text-xs sm:text-sm text-center shadow-md relative z-40 flex items-center justify-center gap-2">
        <AlertTriangle className="w-4 h-4 shrink-0" />
        <span>Внимание: {settings.ordersPausedMessage}</span>
      </div>
    );
  }

  // Seasonal Announcement Banner
  if (settings.isAnnouncementActive && settings.seasonalAnnouncement && !dismissAnnouncement && !isAdminPage) {
    return (
      <div className={`px-4 py-2 text-xs sm:text-sm font-medium text-center relative z-40 transition-colors ${
        theme === 'amicro'
          ? 'bg-slate-900 border-b border-emerald-500/20 text-emerald-300'
          : 'bg-moss text-cream'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
          <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
          <span>{settings.seasonalAnnouncement}</span>
          <button
            onClick={() => setDismissAnnouncement(true)}
            className="ml-2 opacity-80 hover:opacity-100 transition-opacity"
            title="Скрыть"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return null;
}
