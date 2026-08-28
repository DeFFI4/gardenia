'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { SketchButton } from '@/components/sketch/SketchButton';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Heart } from 'lucide-react';

export function Hero() {
  const { theme } = useTheme();

  if (theme === 'amicro') {
    return (
      <section className="relative overflow-hidden py-16 lg:py-24 bg-slate-950 text-white font-sans">
        {/* Glow ambient background effects */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-medium text-emerald-400 mb-6 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Премиум решения для живого сада</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
                Превратите ваш дом в <br />
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400 bg-clip-text text-transparent">
                  зелёный оазис
                </span>
              </h1>

              <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
                Редкие комнатные растения, органические удобрения и стильные кашпо с доставкой. Принесите живую природу в ваш интерьер.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="/catalog">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 30px -10px rgba(16, 185, 129, 0.4)" }}
                    whileTap={{ scale: 0.94 }}
                    className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm rounded-full transition-all duration-200 shadow-lg shadow-emerald-500/20 flex items-center gap-2 group cursor-pointer"
                  >
                    Перейти в каталог <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
                <Link href="/about">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-medium text-sm rounded-full transition-all duration-200 flex items-center gap-2 cursor-pointer"
                  >
                    О садовом центре
                  </motion.button>
                </Link>
              </div>

              {/* Authentic Business Stats Grid */}
              <div className="mt-10 pt-8 border-t border-slate-900 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <span className="text-2xl font-bold text-emerald-400 block tracking-tight">7+</span>
                  <span className="text-xs text-slate-400 font-medium">Лет с вами</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <span className="text-2xl font-bold text-emerald-400 block tracking-tight">12K</span>
                  <span className="text-xs text-slate-400 font-medium">Растений нашли дом</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <span className="text-2xl font-bold text-emerald-400 block tracking-tight">800 м²</span>
                  <span className="text-xs text-slate-400 font-medium">Оранжерея в Омске</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <span className="text-2xl font-bold text-amber-400 block tracking-tight">4.9 ★</span>
                  <span className="text-xs text-slate-400 font-medium">Яндекс & 2ГИС</span>
                </div>
              </div>
            </motion.div>

            {/* Micro-interaction Showcase Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-emerald-500/5">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 mb-6 group border border-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&h=600&fit=crop"
                    alt="Монстера Делициоза"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div>
                      <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">Хит продаж</span>
                      <h4 className="font-semibold text-lg">Монстера Делициоза</h4>
                    </div>
                    <span className="text-base font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full backdrop-blur-md">
                      4 800 ₽
                    </span>
                  </div>
                </div>

                {/* Micro-stats bar */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80">
                    <span className="text-xs text-slate-500 block mb-1">Рейтинг Яндекс и 2ГИС</span>
                    <span className="text-sm font-semibold text-emerald-400 flex items-center gap-1">4.9 ★★★★★</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80">
                    <span className="text-xs text-slate-500 block mb-1">Сложность ухода</span>
                    <span className="text-sm font-semibold text-slate-200">Легкая</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-moss/10 border border-moss/30 rounded-sketch-sm mb-6">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-moss">
                <path d="M8 14C8 14 3 11 3 6C3 3 5 2 8 2C11 2 13 3 13 6C13 11 8 14 8 14Z" stroke="currentColor" strokeWidth="1" fill="none"/>
              </svg>
              <span className="text-moss-dark font-sketch text-sm">Сезон рассады уже в продаже</span>
            </div>
            
            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl text-ink leading-[1.1] mb-6">
              Сад, который <br/>
              <span className="text-moss italic">обнимает</span>
            </h1>
            
            <p className="text-lg text-ink-light leading-relaxed mb-8 max-w-lg">
              Растения, семена, инструменты и уютные мелочи для вашего сада. 
              Мы помогаем зелёным пальчикам расцвести — от балкона до усадьбы.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/catalog">
                <SketchButton size="lg">
                  В каталог <ArrowRight className="w-5 h-5" />
                </SketchButton>
              </Link>
              <Link href="/about">
                <SketchButton variant="ghost" size="lg">
                  О центре
                </SketchButton>
              </Link>
            </div>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main sketch frame */}
              <div className="absolute inset-0 bg-cream border-[1.5px] border-ink rounded-sketch-lg shadow-sketch-lg p-6 lg:p-10">
                {/* Hand-drawn garden illustration via SVG */}
                <svg viewBox="0 0 400 400" className="w-full h-full" fill="none">
                  {/* Ground line */}
                  <path d="M20 320 Q100 315 200 320 T380 320" stroke="#3f2a1e" strokeWidth="1.5" strokeLinecap="round" />
                  
                  {/* House sketch */}
                  <path d="M60 320V220H140V320" stroke="#3f2a1e" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M50 220L100 170L150 220" stroke="#3f2a1e" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M90 320V270H110V320" stroke="#3f2a1e" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M75 190H85V200H75Z" stroke="#3f2a1e" strokeWidth="1" />
                  <path d="M115 190H125V200H115Z" stroke="#3f2a1e" strokeWidth="1" />
                  
                  {/* Tree left */}
                  <path d="M200 320V240" stroke="#3f2a1e" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M200 240C170 240 160 200 180 180C170 160 190 140 200 130C210 140 230 160 220 180C240 200 230 240 200 240Z" stroke="#4a7043" strokeWidth="1.5" fill="none" />
                  <path d="M200 240V180M200 180C190 190 185 200 185 200M200 180C210 190 215 200 215 200" stroke="#4a7043" strokeWidth="1" fill="none" strokeLinecap="round" />
                  
                  {/* Bush */}
                  <path d="M280 320C270 300 280 280 300 280C320 280 330 300 320 320Z" stroke="#4a7043" strokeWidth="1.5" fill="none" />
                  <path d="M310 320C300 295 315 275 335 275C355 275 360 295 350 320Z" stroke="#4a7043" strokeWidth="1.5" fill="none" />
                  
                  {/* Flowers */}
                  <path d="M150 320V290M140 300C140 300 135 290 145 285C155 290 150 300 150 300" stroke="#c26f3d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M145 285C145 285 140 280 150 278C160 280 155 285 155 285" stroke="#c26f3d" strokeWidth="1" fill="none" />
                  
                  <path d="M170 320V295M165 305C165 305 160 298 168 294C176 298 172 305 172 305" stroke="#c26f3d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M168 294C168 294 164 290 172 288C180 290 176 294 176 294" stroke="#c26f3d" strokeWidth="1" fill="none" />
                  
                  {/* Path */}
                  <path d="M140 320C160 325 180 330 200 325C220 320 240 325 260 320" stroke="#3f2a1e" strokeWidth="1" strokeDasharray="4 4" fill="none" strokeLinecap="round" />
                  
                  {/* Fence */}
                  <path d="M320 320V300M330 320V300M340 320V300M350 320V300" stroke="#3f2a1e" strokeWidth="1" strokeLinecap="round" />
                  <path d="M315 300H355" stroke="#3f2a1e" strokeWidth="1" strokeLinecap="round" />
                  
                  {/* Bird */}
                  <path d="M350 100C350 100 345 95 350 90C355 95 350 100 350 100" stroke="#3f2a1e" strokeWidth="1" fill="none" />
                  <path d="M350 90C350 90 340 85 335 88" stroke="#3f2a1e" strokeWidth="1" fill="none" strokeLinecap="round" />
                  
                  {/* Sun */}
                  <circle cx="60" cy="60" r="20" stroke="#c26f3d" strokeWidth="1.5" fill="none" strokeDasharray="2 3" />
                  <path d="M60 30V20M60 100V90M30 60H20M100 60H90M38 38L30 30M82 82L90 90M38 82L30 90M82 38L90 30" stroke="#c26f3d" strokeWidth="1" strokeLinecap="round" />
                  
                  {/* Clouds */}
                  <path d="M120 60C120 50 130 45 140 50C150 40 165 45 160 55C170 55 175 65 165 70H125C115 70 115 60 120 60Z" stroke="#3f2a1e" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M260 80C260 72 268 68 275 72C283 64 295 68 290 76C298 76 302 84 294 88H264C256 88 256 80 260 80Z" stroke="#3f2a1e" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  
                  {/* Watering can */}
                  <path d="M280 150H300V165H280V150Z" stroke="#3f2a1e" strokeWidth="1" fill="none" strokeLinejoin="round" />
                  <path d="M300 153H312" stroke="#3f2a1e" strokeWidth="1" strokeLinecap="round" />
                  <path d="M275 155C275 155 272 158 275 161C278 164 285 163 288 160" stroke="#3f2a1e" strokeWidth="1" fill="none" strokeLinecap="round" />
                  
                  {/* Small sprout */}
                  <path d="M100 320V305M100 305C95 300 90 295 95 290" stroke="#4a7043" strokeWidth="1" fill="none" strokeLinecap="round" />
                  <path d="M100 305C105 300 110 295 105 290" stroke="#4a7043" strokeWidth="1" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              
              {/* Floating decorative elements */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 text-moss"
              >
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M24 44C24 44 8 36 8 20C8 8 16 4 24 4C32 4 40 8 40 20C40 36 24 44 24 44Z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                  <path d="M24 44V12M24 12C18 18 14 22 14 22M24 12C30 18 34 22 34 22" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [0, -3, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -left-6 text-terra"
              >
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  <path d="M20 14C20 14 18 6 20 2M20 14C20 14 22 6 20 2M14 20C14 20 6 18 2 20M14 20C14 20 6 22 2 20M26 20C26 20 34 18 38 20M26 20C26 20 34 22 38 20M20 26C20 26 18 34 20 38M20 26C20 26 22 34 20 38" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}