'use client';

import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { Sparkles, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SketchLeaf, SketchFlower } from '@/components/sketch/SketchLeaf';

export function Footer() {
  const { theme } = useTheme();

  if (theme === 'amicro') {
    return (
      <footer className="border-t border-slate-800/80 bg-slate-950 text-slate-400 mt-20 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-semibold text-xl text-white tracking-tight">Gardenia</span>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed">
                Современный садовый центр с редкими растениями, выбранными с душой. Принесите живую природу в ваш дом.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-semibold text-sm text-white uppercase tracking-wider mb-4">Разделы</h3>
              <ul className="space-y-2.5 text-sm">
                {['Каталог', 'Акции', 'Услуги', 'Блог', 'О нас', 'Контакты'].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item === 'Каталог' ? 'catalog' : item === 'О нас' ? 'about' : item === 'Контакты' ? 'contacts' : item.toLowerCase()}`}
                      className="text-slate-400 hover:text-emerald-400 transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Info */}
            <div>
              <h3 className="font-semibold text-sm text-white uppercase tracking-wider mb-4">Покупателям</h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/privacy" className="hover:text-emerald-400 transition-colors">Политика конфиденциальности (152-ФЗ)</Link></li>
                <li><Link href="/terms" className="hover:text-emerald-400 transition-colors">Публичная оферта</Link></li>
                <li><Link href="/return" className="hover:text-emerald-400 transition-colors">Возврат и обмен (26.1-ФЗ)</Link></li>
                <li><Link href="/cookies" className="hover:text-emerald-400 transition-colors">Файлы Cookie</Link></li>
                <li><Link href="/account" className="hover:text-emerald-400 transition-colors">Личный кабинет</Link></li>
              </ul>
            </div>

            {/* Contacts */}
            <div>
              <h3 className="font-semibold text-sm text-white uppercase tracking-wider mb-4">Контакты</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>г. Омск, Аллея Ветеранов, 5</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>+7‒913‒140‒80‒80</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>hello@gardenia.ru</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Пн-Вс 10:00–19:00</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4 text-xs text-slate-500">
              <Link href="/privacy" className="hover:text-slate-300">Конфиденциальность</Link>
              <span>•</span>
              <Link href="/terms" className="hover:text-slate-300">Оферта</Link>
              <span>•</span>
              <Link href="/cookies" className="hover:text-slate-300">Cookie</Link>
            </div>
            <p className="text-xs text-emerald-400/80 font-medium">
              © 2026 Gardenia. Согласие на обработку персональных данных (152-ФЗ) 🌿
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t-[1.5px] border-ink/15 bg-paper-dark mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" className="text-moss">
                <path d="M18 32C18 32 6 25 6 14C6 6 12 2 18 2C24 2 30 6 30 14C30 25 18 32 18 32Z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                <path d="M18 32V10M18 10C14 14 11 18 11 18M18 10C22 14 25 18 25 18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-sketch text-2xl text-ink">Gardenia</span>
            </Link>
            <p className="text-ink-light text-sm leading-relaxed">
              Уютный садовый центр с растениями, которые выбирают с душой. 
              Приходите за вдохновением — уходите с зелёным другом.
            </p>
            <div className="flex gap-3">
              <SketchLeaf className="w-6 h-6 text-moss/60" />
              <SketchFlower className="w-6 h-6 text-terra/60" />
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-sketch text-xl text-ink mb-4">Разделы</h3>
            <ul className="space-y-2">
              {['Каталог', 'Акции', 'Услуги', 'Блог', 'О нас', 'Контакты'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item === 'Каталог' ? 'catalog' : item === 'О нас' ? 'about' : item === 'Контакты' ? 'contacts' : item.toLowerCase()}`}
                    className="text-ink-light hover:text-moss transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-sketch text-xl text-ink mb-4">Документы</h3>
            <ul className="space-y-2 text-sm text-ink-light">
              <li><Link href="/privacy" className="hover:text-moss transition-colors">Конфиденциальность (152-ФЗ)</Link></li>
              <li><Link href="/terms" className="hover:text-moss transition-colors">Публичная оферта</Link></li>
              <li><Link href="/return" className="hover:text-moss transition-colors">Возврат и обмен</Link></li>
              <li><Link href="/cookies" className="hover:text-moss transition-colors">Файлы Cookie</Link></li>
              <li><Link href="/account" className="hover:text-moss transition-colors">Личный кабинет</Link></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-sketch text-xl text-ink mb-4">Контакты</h3>
            <ul className="space-y-3 text-sm text-ink-light">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-moss mt-0.5 shrink-0" />
                <span>г. Омск, Аллея Ветеранов, 5<br/><span className="text-xs text-ink-muted">(въезд со стороны парка)</span></span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-moss shrink-0" />
                <span>+7‒913‒140‒80‒80</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-moss shrink-0" />
                <span>hello@gardenia.ru</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-moss shrink-0" />
                <span>Пн-Вс 10:00–19:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-muted">
            © 2026 ИП Трифан Анна Георгиевна (Садовый центр «Gardenia»). Соблюдение 152-ФЗ РФ и прав потребителей.
          </p>
          <p className="text-xs text-ink-muted font-sketch">
            Сделано с любовью к растениям 🌿
          </p>
        </div>
      </div>
    </footer>
  );
}
