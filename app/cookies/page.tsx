'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { Cookie, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function CookiesPage() {
  const { theme } = useTheme();

  return (
    <div className={`py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-slate-200 font-sans min-h-screen' : 'bg-paper text-ink'}`}>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <Link
            href="/"
            className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
              theme === 'amicro' ? 'text-emerald-400 hover:text-emerald-300' : 'text-moss hover:text-moss-dark font-sketch text-base'
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> На главную
          </Link>
        </div>

        <div className={`p-6 sm:p-8 rounded-3xl border ${theme === 'amicro' ? 'border-slate-800 bg-slate-900/80 backdrop-blur-xl' : 'border-ink/20 bg-cream'}`}>
          <div className="flex items-center gap-3 mb-3">
            <Cookie className={`w-8 h-8 ${theme === 'amicro' ? 'text-emerald-400' : 'text-moss'}`} />
            <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${theme === 'amicro' ? 'text-white' : 'font-serif text-ink'}`}>
              Политика использования файлов Cookie
            </h1>
          </div>
          <p className={`text-sm ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
            В настоящем документе разъясняется, какие файлы cookie используются на сайте Садового центра «Gardenia», для каких целей и как вы можете настраивать их использование в соответствии со ст. 152-ФЗ РФ.
          </p>
        </div>

        <div className={`p-6 sm:p-10 rounded-3xl border space-y-8 leading-relaxed text-sm sm:text-base ${theme === 'amicro' ? 'border-slate-800 bg-slate-900/60 backdrop-blur-xl text-slate-300' : 'border-ink/15 bg-cream/70 text-ink'}`}>
          
          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              1. Что такое файлы Cookie?
            </h2>
            <p>
              Файлы cookie (куки) — это небольшие текстовые фрагменты данных, сохраняемые на вашем компьютере или мобильном устройстве при посещении веб-сайтов. Они позволяют сайту запоминать ваши действия и предпочтения (например, содержимое корзины, выбранную тему оформления, язык и статус авторизации).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              2. Какие файлы Cookie мы используем?
            </h2>

            <div className="space-y-4">
              <div className={`p-4 rounded-2xl border ${theme === 'amicro' ? 'border-slate-800 bg-slate-950/60' : 'border-ink/10 bg-white/60'}`}>
                <h3 className="font-semibold text-base mb-1 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Технические и необходимые Cookie
                </h3>
                <p className="text-xs sm:text-sm opacity-90">
                  Необходимы для обеспечения безопасного входа в личный кабинет, хранения товаров в корзине покупок и работы сессий (NextAuth, Zustand). Без них работа сайта невозможна.
                </p>
              </div>

              <div className={`p-4 rounded-2xl border ${theme === 'amicro' ? 'border-slate-800 bg-slate-950/60' : 'border-ink/10 bg-white/60'}`}>
                <h3 className="font-semibold text-base mb-1 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Файлы Cookie предпочтений
                </h3>
                <p className="text-xs sm:text-sm opacity-90">
                  Запоминают ваши персональные настройки (например, выбранный визуальный стиль сайта <code>gardenia_theme</code>: Sketch или Amicro Modern).
                </p>
              </div>

              <div className={`p-4 rounded-2xl border ${theme === 'amicro' ? 'border-slate-800 bg-slate-950/60' : 'border-ink/10 bg-white/60'}`}>
                <h3 className="font-semibold text-base mb-1 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Аналитические Cookie
                </h3>
                <p className="text-xs sm:text-sm opacity-90">
                  Помогают нам анализировать посещаемость страниц и улучшать удобство использования сайта. Данные собираются в обезличенном виде.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className={`text-lg sm:text-xl font-bold ${theme === 'amicro' ? 'text-emerald-400' : 'font-serif text-ink'}`}>
              3. Управление файлами Cookie
            </h2>
            <p>
              Вы можете в любой момент изменить или отключить использование cookie в настройках вашего браузера (Google Chrome, Яндекс.Браузер, Mozilla Firefox, Safari и др.). Обратите внимание, что отключение необходимых cookie может привести к некорректной работе корзины и авторизации.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
