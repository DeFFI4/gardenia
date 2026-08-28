'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SketchCard } from '@/components/sketch/SketchCard';
import { Star, Quote } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const reviews = [
  {
    name: 'Анна М.',
    source: 'Отзыв на Яндекс Картах',
    text: 'Заказывала монстеру и редкий фикус Лирата. Оформила заказ онлайн и забрала самовывозом прямо из оранжереи Gardenia на Аллее Ветеранов, 5! Растения очень здоровые, листья идеальные.',
    rating: 5,
    date: 'август 2026',
  },
  {
    name: 'Сергей П.',
    source: 'Отзыв на 2ГИС',
    text: 'Покупаем тут садовые цветы и семена уже не первый год. 800 м² оранжерея — это фантастика, богатейший выбор в городе и квалифицированные агрономы.',
    rating: 5,
    date: 'июль 2026',
  },
  {
    name: 'Екатерина В.',
    source: 'Отзыв на Яндекс Картах',
    text: 'Очень удобный интернет-магазин! Оформила заказ онлайн, забрала на Аллее Ветеранов, 5. Садовый центр с настоящей душой!',
    rating: 5,
    date: 'август 2026',
  },
];

export function Reviews() {
  const { theme } = useTheme();

  return (
    <section className={`py-16 lg:py-24 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-white font-sans' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border ${
            theme === 'amicro' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-terra/10 border-terra/30 text-terra'
          }`}>
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>4.9 / 5.0 на Яндекс Картах и 2ГИС</span>
          </div>
          <h2 className={`text-4xl lg:text-5xl font-bold mb-4 ${theme === 'amicro' ? 'text-white tracking-tight' : 'font-serif text-ink'}`}>
            Отзывы наших покупателей ⭐
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
            Более 12 000 растений нашли свой новый дом благодаря Садовому центру «Gardenia»
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
            >
              {theme === 'amicro' ? (
                <div className="p-6 rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl h-full flex flex-col relative hover:border-emerald-500/40 transition-colors group">
                  <div className="absolute top-4 right-4 text-slate-800 group-hover:text-emerald-500/20 transition-colors">
                    <Quote className="w-10 h-10" />
                  </div>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed flex-1 mb-6">
                    «{review.text}»
                  </p>
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-sm text-white">{review.name}</h4>
                      <span className="text-xs text-emerald-400">{review.source}</span>
                    </div>
                    <span className="text-xs text-slate-500">{review.date}</span>
                  </div>
                </div>
              ) : (
                <SketchCard className="p-6 h-full flex flex-col relative">
                  <div className="absolute top-4 right-4 text-ink/10">
                    <Quote className="w-10 h-10" />
                  </div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-terra fill-terra" />
                    ))}
                  </div>
                  <p className="text-ink-light text-sm leading-relaxed flex-1 mb-4">
                    «{review.text}»
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-ink/10">
                    <div>
                      <span className="font-sketch text-lg text-ink block">{review.name}</span>
                      <span className="text-xs text-moss">{review.source}</span>
                    </div>
                    <span className="text-xs text-ink-muted uppercase tracking-wider">{review.date}</span>
                  </div>
                </SketchCard>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}