'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SketchCard } from '@/components/sketch/SketchCard';

const seasons = [
  {
    title: 'Весенняя рассада',
    description: 'Помидоры, перцы, капуста и цветы для ваших грядок',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 44V28M24 28C18 24 14 18 16 12C18 6 24 4 24 4C24 4 30 6 32 12C34 18 30 24 24 28Z" />
        <path d="M24 28C28 24 32 20 32 14" />
        <path d="M20 20C20 20 16 16 12 14" />
        <path d="M28 20C28 20 32 16 36 14" />
      </svg>
    ),
    color: 'text-moss',
    bg: 'bg-moss/5',
    href: '/catalog/seedlings',
  },
  {
    title: 'Летние цветы',
    description: 'Петунии, бархатцы, лобелия и ароматная герань',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="24" r="4" />
        <path d="M24 20C24 20 20 12 24 8C28 12 24 20 24 20Z" />
        <path d="M27.5 25.5C27.5 25.5 36 24 40 28C36 32 27.5 25.5 27.5 25.5Z" />
        <path d="M20.5 25.5C20.5 25.5 12 24 8 28C12 32 20.5 25.5 20.5 25.5Z" />
        <path d="M26 28C26 28 32 36 28 40C24 36 26 28 26 28Z" />
        <path d="M22 28C22 28 16 36 20 40C24 36 22 28 22 28Z" />
      </svg>
    ),
    color: 'text-terra',
    bg: 'bg-terra/5',
    href: '/catalog/flowers',
  },
  {
    title: 'Огородный инвентарь',
    description: 'Лопаты, грабли, лейки и всё для уютной работы в земле',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 38H38" />
        <path d="M14 38V24C14 18 18 14 24 14C30 14 34 18 34 24V38" />
        <path d="M24 14V8M20 8H28" />
        <path d="M18 22H30" />
        <path d="M16 30H32" />
      </svg>
    ),
    color: 'text-ink',
    bg: 'bg-ink/5',
    href: '/catalog/tools',
  },
  {
    title: 'Комнатные джунгли',
    description: 'Монстеры, фикусы, папоротники и спатифиллумы',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 44V20M24 20C16 16 12 10 14 6C16 2 24 4 24 4C24 4 32 2 34 6C36 10 32 16 24 20Z" />
        <path d="M24 20C20 14 20 8 24 6" />
        <path d="M24 20C28 14 28 8 24 6" />
        <path d="M18 32C18 32 14 28 10 28" />
        <path d="M30 32C30 32 34 28 38 28" />
        <path d="M20 38C20 38 16 36 12 38" />
        <path d="M28 38C28 38 32 36 36 38" />
      </svg>
    ),
    color: 'text-moss-dark',
    bg: 'bg-moss/5',
    href: '/catalog/indoor',
  },
];

export function Seasonal() {
  return (
    <section className="py-16 lg:py-24 bg-cream/50 border-y border-ink/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl lg:text-5xl text-ink mb-4">Сезонные разделы</h2>
          <p className="text-ink-light text-lg max-w-2xl mx-auto">
            Что особенно актуально прямо сейчас — подобрано с заботой о вашем саде
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {seasons.map((season, idx) => (
            <motion.div
              key={season.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link href={season.href} className="block group">
                <SketchCard className="p-6 h-full hover:border-moss/50 transition-colors">
                  <div className={`w-14 h-14 ${season.bg} rounded-sketch-sm flex items-center justify-center mb-4 ${season.color} group-hover:scale-110 transition-transform`}>
                    {season.icon}
                  </div>
                  <h3 className="font-sketch text-2xl text-ink mb-2 group-hover:text-moss transition-colors">
                    {season.title}
                  </h3>
                  <p className="text-ink-light text-sm leading-relaxed">
                    {season.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 font-sketch text-moss opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Перейти</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <path d="M6 4L10 8L6 12" />
                    </svg>
                  </div>
                </SketchCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}