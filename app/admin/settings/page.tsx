'use client';

import React, { useState } from 'react';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import { useTheme } from '@/context/ThemeContext';
import { SketchCard } from '@/components/sketch/SketchCard';
import { SketchButton } from '@/components/sketch/SketchButton';
import {
  Lock,
  PauseCircle,
  Megaphone,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Info,
  ShieldCheck,
} from 'lucide-react';

export default function AdminSettingsPage() {
  const { settings, updateSettings, resetSettings } = useStoreSettings();
  const { theme } = useTheme();
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    isSiteClosed: settings.isSiteClosed,
    siteClosedMessage: settings.siteClosedMessage,
    isOrdersPaused: settings.isOrdersPaused,
    ordersPausedMessage: settings.ordersPausedMessage,
    isAnnouncementActive: settings.isAnnouncementActive,
    seasonalAnnouncement: settings.seasonalAnnouncement,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className={`p-6 sm:p-10 min-h-screen transition-colors duration-300 ${
      theme === 'amicro' ? 'bg-slate-950 text-slate-100 font-sans' : 'bg-paper text-ink font-serif'
    }`}>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-ink/10">
          <div>
            <h1 className={`text-3xl sm:text-4xl font-bold mb-2 ${theme === 'amicro' ? 'text-white tracking-tight font-sans' : 'font-serif text-ink'}`}>
              Настройки работы и сезонность ⚙️
            </h1>
            <p className={theme === 'amicro' ? 'text-slate-400 text-sm' : 'text-ink-light text-sm'}>
              Управление статусом оранжереи ИП Трифан Анна Георгиевна, приостановка заказов и сезонные объявления
            </p>
          </div>

          <div className="flex items-center gap-3">
            {saved && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-semibold animate-fade-in">
                <CheckCircle2 className="w-4 h-4" /> Настройки сохранены!
              </span>
            )}
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-8">
          {/* Section 1: Site Closure (End of Season) */}
          <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${
            theme === 'amicro'
              ? 'bg-slate-900/80 border-slate-800 backdrop-blur-xl'
              : 'bg-cream border-[1.5px] border-ink/15 shadow-sketch'
          }`}>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                <Lock className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-4">
                  <h3 className={`text-xl font-bold ${theme === 'amicro' ? 'text-white' : 'font-sketch text-2xl text-ink'}`}>
                    1. Полное закрытие сайта (Конец сезона / Техработы)
                  </h3>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isSiteClosed}
                      onChange={(e) => setForm({ ...form, isSiteClosed: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500"></div>
                  </label>
                </div>
                <p className={`text-sm mt-1 ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
                  Включает полноэкранную заглушку для всех посетителей (кроме панели администратора). Используйте, когда оранжерея уходит на зимний перерыв.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <label className={`block text-xs font-semibold uppercase tracking-wider ${theme === 'amicro' ? 'text-slate-300' : 'text-ink'}`}>
                Сообщение для клиентов на закрытом сайте:
              </label>
              <textarea
                rows={3}
                value={form.siteClosedMessage}
                onChange={(e) => setForm({ ...form, siteClosedMessage: e.target.value })}
                className={`w-full p-4 rounded-2xl text-sm transition-all ${
                  theme === 'amicro'
                    ? 'bg-slate-950 border border-slate-800 text-white placeholder:text-slate-600 focus:border-rose-500 focus:outline-none'
                    : 'bg-paper border border-ink/20 text-ink font-sans focus:border-moss focus:outline-none'
                }`}
                placeholder="Текст обращения к покупателям..."
              />
            </div>
          </div>

          {/* Section 2: Pause Orders */}
          <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${
            theme === 'amicro'
              ? 'bg-slate-900/80 border-slate-800 backdrop-blur-xl'
              : 'bg-cream border-[1.5px] border-ink/15 shadow-sketch'
          }`}>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <PauseCircle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-4">
                  <h3 className={`text-xl font-bold ${theme === 'amicro' ? 'text-white' : 'font-sketch text-2xl text-ink'}`}>
                    2. Приостановка приёма новых заказов
                  </h3>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isOrdersPaused}
                      onChange={(e) => setForm({ ...form, isOrdersPaused: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                  </label>
                </div>
                <p className={`text-sm mt-1 ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
                  Сайт и каталог остаются доступными для просмотра, но в верхней части выводится предупреждающая плашка.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <label className={`block text-xs font-semibold uppercase tracking-wider ${theme === 'amicro' ? 'text-slate-300' : 'text-ink'}`}>
                Причина / Текст уведомления о приостановке заказов:
              </label>
              <textarea
                rows={2}
                value={form.ordersPausedMessage}
                onChange={(e) => setForm({ ...form, ordersPausedMessage: e.target.value })}
                className={`w-full p-4 rounded-2xl text-sm transition-all ${
                  theme === 'amicro'
                    ? 'bg-slate-950 border border-slate-800 text-white placeholder:text-slate-600 focus:border-amber-500 focus:outline-none'
                    : 'bg-paper border border-ink/20 text-ink font-sans focus:border-moss focus:outline-none'
                }`}
                placeholder="Приём заказов временно приостановлен..."
              />
            </div>
          </div>

          {/* Section 3: Seasonal Banner */}
          <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${
            theme === 'amicro'
              ? 'bg-slate-900/80 border-slate-800 backdrop-blur-xl'
              : 'bg-cream border-[1.5px] border-ink/15 shadow-sketch'
          }`}>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Megaphone className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-4">
                  <h3 className={`text-xl font-bold ${theme === 'amicro' ? 'text-white' : 'font-sketch text-2xl text-ink'}`}>
                    3. Сезонное объявление (Верхняя бегущая строка)
                  </h3>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isAnnouncementActive}
                      onChange={(e) => setForm({ ...form, isAnnouncementActive: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
                <p className={`text-sm mt-1 ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
                  Отображает заметную информационную плашку в самом верху каждой страницы.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <label className={`block text-xs font-semibold uppercase tracking-wider ${theme === 'amicro' ? 'text-slate-300' : 'text-ink'}`}>
                Текст объявления:
              </label>
              <input
                type="text"
                value={form.seasonalAnnouncement}
                onChange={(e) => setForm({ ...form, seasonalAnnouncement: e.target.value })}
                className={`w-full p-4 rounded-2xl text-sm transition-all ${
                  theme === 'amicro'
                    ? 'bg-slate-950 border border-slate-800 text-white placeholder:text-slate-600 focus:border-emerald-500 focus:outline-none'
                    : 'bg-paper border border-ink/20 text-ink font-sans focus:border-moss focus:outline-none'
                }`}
                placeholder="Текст сезонного баннера..."
              />
            </div>
          </div>

          {/* Section 4: Change Admin Password */}
          <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${
            theme === 'amicro'
              ? 'bg-slate-900/80 border-slate-800 backdrop-blur-xl'
              : 'bg-cream border-[1.5px] border-ink/15 shadow-sketch'
          }`}>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className={`text-xl font-bold ${theme === 'amicro' ? 'text-white' : 'font-sketch text-2xl text-ink'}`}>
                  4. Смена пароля администратора 🔑
                </h3>
                <p className={`text-sm mt-1.5 leading-relaxed ${theme === 'amicro' ? 'text-slate-300' : 'text-ink'}`}>
                  Ваш логин: <code className={`px-2 py-0.5 rounded font-mono text-xs font-semibold ${theme === 'amicro' ? 'bg-slate-800 text-emerald-400' : 'bg-paper text-moss border border-ink/20'}`}>admin@gardenia.ru</code> | Текущий пароль по умолчанию: <code className={`px-2 py-0.5 rounded font-mono text-xs font-semibold ${theme === 'amicro' ? 'bg-slate-800 text-amber-300' : 'bg-paper text-terra border border-ink/20'}`}>admin123</code>
                </p>
                <p className={`text-xs mt-1 ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-muted'}`}>
                  Вы можете прямо сейчас заменить стандартный пароль на любой ваш собственный секретный пароль:
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <input
                  type="password"
                  id="newAdminPassword"
                  placeholder="Введите или сгенерируйте новый пароль..."
                  className={`w-full p-4 pr-10 rounded-2xl text-sm transition-all ${
                    theme === 'amicro'
                      ? 'bg-slate-950 border border-slate-800 text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none'
                      : 'bg-paper border border-ink/20 text-ink font-sans focus:border-moss focus:outline-none'
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&';
                  let pass = '';
                  for (let i = 0; i < 14; i++) {
                    pass += chars.charAt(Math.floor(Math.random() * chars.length));
                  }
                  const input = document.getElementById('newAdminPassword') as HTMLInputElement;
                  if (input) {
                    input.type = 'text';
                    input.value = pass;
                  }
                }}
                className={`px-5 py-4 rounded-2xl font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  theme === 'amicro'
                    ? 'bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700'
                    : 'bg-linen hover:bg-paper-dark text-ink border border-ink/30 font-sketch text-base'
                }`}
                title="Сгенерировать надежный пароль"
              >
                🎲 Сгенерировать
              </button>

              <button
                type="button"
                onClick={async () => {
                  const input = document.getElementById('newAdminPassword') as HTMLInputElement;
                  const val = input?.value;
                  if (!val || val.length < 6) {
                    alert('Пароль должен быть не менее 6 символов');
                    return;
                  }
                  try {
                    const res = await fetch('/api/admin/change-password', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ newPassword: val }),
                    });
                    const data = await res.json();
                    if (res.ok) {
                      alert(`✅ Пароль успешно изменён на: ${val}`);
                      if (input) {
                        input.value = '';
                        input.type = 'password';
                      }
                    } else {
                      alert('❌ Ошибка: ' + data.message);
                    }
                  } catch {
                    alert('Не удалось изменить пароль');
                  }
                }}
                className={`px-6 py-4 rounded-2xl font-semibold text-sm transition-all shadow-md cursor-pointer ${
                  theme === 'amicro'
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20'
                    : 'bg-terra text-cream border border-ink font-sketch text-lg hover:bg-terra-light'
                }`}
              >
                Сохранить пароль
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <button
              type="button"
              onClick={() => {
                resetSettings();
                setForm({
                  isSiteClosed: false,
                  siteClosedMessage: 'Уважаемые садоводы! Оранжерея закрыта на зимний период. Ждем вас весной с новой коллекцией растений! 🌿',
                  isOrdersPaused: false,
                  ordersPausedMessage: 'Приём новых заказов временно приостановлен. Вы можете просматривать каталог и добавлять товары в Избранное.',
                  isAnnouncementActive: true,
                  seasonalAnnouncement: '🌸 Открытие весеннего сезона в оранжерее «Gardenia»! Выбирайте растения онлайн и забирайте самовывозом на Аллее Ветеранов, 5.',
                });
              }}
              className={`px-5 py-3 rounded-2xl text-xs font-semibold transition-all flex items-center gap-2 ${
                theme === 'amicro' ? 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white' : 'font-sketch text-ink-muted hover:text-ink'
              }`}
            >
              <RotateCcw className="w-4 h-4" /> Сбросить до стандартных
            </button>

            <button
              type="submit"
              className={`px-8 py-4 rounded-2xl font-bold text-base transition-all shadow-xl flex items-center gap-2 cursor-pointer ${
                theme === 'amicro'
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
                  : 'bg-moss text-cream border border-ink font-sketch text-xl hover:bg-moss-dark'
              }`}
            >
              <CheckCircle2 className="w-5 h-5" /> Сохранить изменения
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
