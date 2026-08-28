'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

const benefits = [
  {
    title: '800 м² Оранжерея с душой',
    description: 'Каждое растение мы выращиваем и отбираем вручную в собственной оранжерее в Омске. Никаких «подводных камней» — только крепкие зеленые друзья.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 36V16M20 16C12 12 8 6 10 2C12 -2 20 0 20 0C20 0 28 -2 30 2C32 6 28 12 20 16Z" />
        <path d="M20 16C16 10 16 4 20 2" />
        <path d="M20 16C24 10 24 4 20 2" />
        <path d="M14 28C14 28 10 24 6 24" />
        <path d="M26 28C26 28 30 24 34 24" />
      </svg>
    ),
  },
  {
    title: 'Удобный Самовывоз из Gardenia',
    description: 'Забирайте заказы прямо из нашей 800 м² оранжереи в Омске на Аллее Ветеранов, 5. Мы подготовим и отберем лучшие растения к вашему приезду.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 4C14 4 10 9 10 15C10 24 20 36 20 36C20 36 30 24 30 15C30 9 26 4 20 4Z" />
        <circle cx="20" cy="15" r="4" />
      </svg>
    ),
  },
  {
    title: 'Экспертная помощь агрономов',
    description: 'Наши биологи бесплатного подскажут правила ухода, режим полива и уровень освещения индивидуально под ваш интерьер.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 4C20 4 12 10 12 18C12 26 20 36 20 36C20 36 28 26 28 18C28 10 20 4 20 4Z" />
        <path d="M20 10V30" />
        <path d="M16 16C16 16 20 20 24 16" />
        <path d="M14 22C14 22 20 26 26 22" />
      </svg>
    ),
  },
  {
    title: '4.9 ★ Заслуженное доверие',
    description: 'Более 12 000 растений нашли свой новый дом. ИП Трифан Анна Георгиевна — надежный проверенный садовый центр на Яндекс Картах и 2ГИС.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 36V16L20 8L36 16V36H4Z" />
        <path d="M20 8V4M12 36V26H18V36M22 36V26H28V36" />
        <path d="M8 20H32" />
        <circle cx="15" cy="16" r="1" fill="currentColor" />
        <circle cx="25" cy="16" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

export function Benefits() {
  const { theme } = useTheme();

  return (
    <section className={`py-16 lg:py-24 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-white font-sans' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-4xl lg:text-5xl font-bold mb-4 ${theme === 'amicro' ? 'text-white tracking-tight' : 'font-serif text-ink'}`}>
            Почему выбирают Gardenia? 🌿
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
            7+ лет выращиваем растения и делимся любовью к живой природе
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className={`flex gap-5 p-6 sm:p-8 transition-all ${
                theme === 'amicro'
                  ? 'rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/10'
                  : 'bg-cream border-[1.5px] border-ink/10 rounded-sketch hover:border-moss/30'
              }`}
            >
              <div className={`shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl ${
                theme === 'amicro' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'text-moss'
              }`}>
                {benefit.icon}
              </div>
              <div>
                <h3 className={`text-xl font-bold mb-2 ${theme === 'amicro' ? 'text-white' : 'font-sketch text-2xl text-ink'}`}>
                  {benefit.title}
                </h3>
                <p className={`text-sm leading-relaxed ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}