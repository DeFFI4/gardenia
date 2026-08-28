'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { SketchCard } from '@/components/sketch/SketchCard';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=600&fit=crop',
    alt: '800 м² Оранжерея Gardenia в Омске',
    caption: 'Наша 800 м² оранжерея в Омске',
  },
  {
    src: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=600&fit=crop',
    alt: 'Рассада в ящиках',
    caption: 'Здоровая сортовая рассада',
  },
  {
    src: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&h=600&fit=crop',
    alt: 'Красивые кашпо',
    caption: 'Минеральные кашпо и керамика',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=600&fit=crop',
    alt: 'Садовые инструменты',
    caption: 'Немецкие проверенные секаторы Felco',
  },
  {
    src: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&h=600&fit=crop',
    alt: 'Комнатные растения',
    caption: 'Тропическая коллекция монстер',
  },
  {
    src: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=600&h=600&fit=crop',
    alt: 'Веранда с растениями',
    caption: 'Садовый центр на Аллее Ветеранов, 5',
  },
];

export function Gallery() {
  const { theme } = useTheme();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const open = (idx: number) => setLightbox(idx);
  const close = () => setLightbox(null);
  const prev = () => setLightbox((prev) => (prev === null ? null : prev === 0 ? images.length - 1 : prev - 1));
  const next = () => setLightbox((prev) => (prev === null ? null : prev === images.length - 1 ? 0 : prev + 1));

  return (
    <section className={`py-16 lg:py-24 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950/80 text-white font-sans' : 'bg-paper-dark/30'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-4xl lg:text-5xl font-bold mb-4 ${theme === 'amicro' ? 'text-white tracking-tight' : 'font-serif text-ink'}`}>
            Галерея нашей оранжереи 📸
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
            800 м² живой природы в Омске — от уникальной рассады до экзотических тропических гигантов
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={idx === 0 || idx === 3 ? 'md:col-span-2 md:row-span-2' : ''}
            >
              {theme === 'amicro' ? (
                <div
                  className="rounded-3xl overflow-hidden cursor-pointer group border border-slate-800 bg-slate-900/60 h-full relative"
                  onClick={() => open(idx)}
                >
                  <div className={`relative ${idx === 0 || idx === 3 ? 'aspect-square md:aspect-auto md:h-full min-h-[300px]' : 'aspect-square'}`}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <span className="text-emerald-400 font-semibold text-base translate-y-2 group-hover:translate-y-0 transition-transform">
                        {img.caption}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <SketchCard className="overflow-hidden cursor-pointer group" onClick={() => open(idx)}>
                  <div className={`relative ${idx === 0 || idx === 3 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-square'} bg-linen`}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors flex items-end p-4">
                      <span className="text-cream font-sketch text-lg opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                        {img.caption}
                      </span>
                    </div>
                  </div>
                </SketchCard>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={close}
          >
            <div className="relative max-w-4xl w-full max-h-[85vh] aspect-square" onClick={(e) => e.stopPropagation()}>
              <div className="w-full h-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 relative">
                <Image
                  src={images[lightbox].src}
                  alt={images[lightbox].alt}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>
              <p className="text-center text-slate-200 font-semibold text-lg mt-4">{images[lightbox].caption}</p>
            </div>
            
            <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-slate-900 border border-slate-800 text-white rounded-full hover:bg-slate-800 transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-slate-900 border border-slate-800 text-white rounded-full hover:bg-slate-800 transition-colors">
              <ChevronRight className="w-6 h-6" />
            </button>
            <button onClick={close} className="absolute top-4 right-4 p-3 bg-slate-900 border border-slate-800 text-white rounded-full hover:bg-slate-800 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}