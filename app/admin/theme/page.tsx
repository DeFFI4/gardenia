'use client';

import { useTheme, SiteTheme } from '@/context/ThemeContext';
import { SketchCard } from '@/components/sketch/SketchCard';
import { SketchButton } from '@/components/sketch/SketchButton';
import { CheckCircle2, Sparkles, Palette, ShieldCheck, RefreshCw } from 'lucide-react';
import { useState } from 'react';

export default function AdminThemePage() {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<SiteTheme>(theme);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (selectedTheme: SiteTheme) => {
    setTheme(selectedTheme);
    setActiveTab(selectedTheme);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Palette className="w-8 h-8 text-moss" />
          <h1 className="font-serif text-3xl text-ink">Управление стилем сайта</h1>
        </div>
        <p className="text-ink-light">
          Выберите визуальное оформление для вашего интернет-магазина. Все изменения сразу применяются ко всем страницам.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-700 flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="font-medium text-sm">Стиль успешно обновлён и сохранен для всех посетителей!</span>
        </div>
      )}

      {/* Theme Options Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Option 1: Sketch Style */}
        <div
          onClick={() => handleSave('sketch')}
          className={`cursor-pointer transition-all duration-300 relative rounded-2xl p-6 border-2 ${
            theme === 'sketch'
              ? 'border-moss bg-paper shadow-lg scale-[1.01]'
              : 'border-ink/15 bg-paper/60 hover:border-moss/50 hover:bg-paper'
          }`}
        >
          {theme === 'sketch' && (
            <div className="absolute top-4 right-4 bg-moss text-white px-3 py-1 rounded-full text-xs font-sketch flex items-center gap-1.5 shadow-sm">
              <CheckCircle2 className="w-4 h-4" /> Активен
            </div>
          )}

          <div className="flex items-center gap-2 text-moss mb-3">
            <span className="text-2xl">🌿</span>
            <span className="font-sketch text-2xl text-ink font-bold">Sketch (Крафтовый)</span>
          </div>

          <p className="text-sm text-ink-light mb-5 leading-relaxed">
            Классический уютный стиль с нарисованными от руки рамками, теплыми бумажными текстурами и крафтовыми эффектами.
          </p>

          {/* Mini Preview Box */}
          <div className="p-4 rounded-sketch border-[1.5px] border-ink/20 bg-[#f8f1e3] space-y-3 pointer-events-none">
            <div className="flex items-center justify-between border-b border-ink/10 pb-2">
              <span className="font-sketch text-lg text-[#3f2a1e]">Gardenia</span>
              <span className="px-2 py-0.5 bg-[#4a7043] text-white rounded-sketch-sm text-xs font-sketch">Акция</span>
            </div>
            <div className="p-3 bg-white/70 rounded-sketch border border-ink/15">
              <div className="font-sketch text-base text-[#3f2a1e]">Фикус Лирата</div>
              <div className="text-xs text-[#c26f3d] font-bold mt-1">2 850 ₽</div>
            </div>
          </div>

          <div className="mt-6">
            <SketchButton
              variant={theme === 'sketch' ? 'moss' : 'ghost'}
              className="w-full justify-center"
              onClick={(e) => {
                e.stopPropagation();
                handleSave('sketch');
              }}
            >
              {theme === 'sketch' ? 'Текущий стиль' : 'Активировать Sketch'}
            </SketchButton>
          </div>
        </div>

        {/* Option 2: Amicro Modern Style */}
        <div
          onClick={() => handleSave('amicro')}
          className={`cursor-pointer transition-all duration-300 relative rounded-2xl p-6 border-2 ${
            theme === 'amicro'
              ? 'border-emerald-500 bg-slate-900 text-white shadow-xl shadow-emerald-500/10 scale-[1.01]'
              : 'border-slate-800 bg-slate-900/90 text-slate-200 hover:border-emerald-500/50'
          }`}
        >
          {theme === 'amicro' && (
            <div className="absolute top-4 right-4 bg-emerald-500 text-slate-950 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-emerald-500/20">
              <CheckCircle2 className="w-4 h-4" /> Активен
            </div>
          )}

          <div className="flex items-center gap-2 text-emerald-400 mb-3">
            <Sparkles className="w-6 h-6 text-emerald-400 animate-pulse" />
            <span className="font-semibold text-2xl text-white tracking-tight">Amicro Modern</span>
          </div>

          <p className="text-sm text-slate-400 mb-5 leading-relaxed">
            Современный премиум-стиль с микро-анимациями, Outfit шрифтом, глянцевыми стеклянными карточками, свечением и плавными откликами.
          </p>

          {/* Mini Preview Box */}
          <div className="p-4 rounded-2xl border border-slate-800 bg-slate-950/80 space-y-3 pointer-events-none backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="font-medium text-base text-white tracking-wide flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Gardenia
              </span>
              <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-[11px] font-medium">
                New
              </span>
            </div>
            <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 hover:border-emerald-500/40 transition-colors">
              <div className="font-medium text-sm text-slate-100">Фикус Лирата</div>
              <div className="text-xs text-emerald-400 font-semibold mt-1">2 850 ₽</div>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSave('amicro');
              }}
              className={`w-full py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                theme === 'amicro'
                  ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              {theme === 'amicro' ? 'Текущий стиль' : 'Активировать Amicro Modern'}
            </button>
          </div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="p-5 bg-cream/80 border border-ink/10 rounded-2xl flex items-start gap-4">
        <ShieldCheck className="w-6 h-6 text-moss shrink-0 mt-0.5" />
        <div className="text-sm text-ink-light leading-relaxed">
          <p className="font-semibold text-ink mb-1">Мгновенное переключение без потери данных</p>
          Оба стиля поддерживают полный функционал магазина: каталог, оформление заказов, фильтрацию и личный кабинет. Переключение стилей безопасно и не влияет на товары или заказы.
        </div>
      </div>
    </div>
  );
}
