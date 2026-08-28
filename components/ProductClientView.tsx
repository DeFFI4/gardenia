'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '@/context/ThemeContext';
import { ProductActions } from '@/components/ProductActions';
import { ProductCard } from '@/components/ProductCard';
import { MapPin, RotateCcw, ShieldCheck, Clock, Sparkles, Sun, Droplets, Thermometer, Wind } from 'lucide-react';
import type { Product } from '@/lib/data';

export function ProductClientView({ product, related }: { product: Product; related: Product[] }) {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-slate-100 font-sans' : 'bg-paper text-ink'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className={`mb-8 flex items-center gap-2 text-sm ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-muted'}`}>
          <Link href="/" className="hover:text-emerald-400 transition-colors">Главная</Link>
          <span>/</span>
          <Link href="/catalog" className="hover:text-emerald-400 transition-colors">Каталог</Link>
          <span>/</span>
          <Link href={`/catalog/${product.categorySlug}`} className="hover:text-emerald-400 transition-colors">
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className={theme === 'amicro' ? 'text-white font-medium' : 'text-ink'}>{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          {/* Gallery */}
          <div className="space-y-4">
            <div className={`relative aspect-square rounded-3xl overflow-hidden border ${
              theme === 'amicro' ? 'border-slate-800 bg-slate-900 shadow-2xl shadow-emerald-500/5' : 'bg-linen border-[1.5px] border-ink/15'
            }`}>
              <Image
                src={product.images[0] || product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {product.sale && (
                <div className="absolute top-4 left-4 z-10">
                  <span className={`inline-block px-4 py-1.5 text-sm font-semibold rounded-full shadow-md ${
                    theme === 'amicro' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 backdrop-blur-md' : 'border-[1.5px] border-ink bg-terra text-cream'
                  }`}>
                    Скидка {Math.round((1 - product.price / (product.oldPrice || product.price)) * 100)}%
                  </span>
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden transition-all border ${
                      idx === 0
                        ? theme === 'amicro' ? 'border-emerald-400 ring-2 ring-emerald-500/30' : 'border-moss'
                        : theme === 'amicro' ? 'border-slate-800 hover:border-slate-700' : 'border-ink/20'
                    }`}
                  >
                    <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            <Link
              href={`/catalog/${product.categorySlug}`}
              className={`text-xs uppercase tracking-wider font-semibold mb-2 ${
                theme === 'amicro' ? 'text-emerald-400' : 'text-moss font-sketch'
              }`}
            >
              {product.categoryName}
            </Link>
            <h1 className={`text-3xl lg:text-4xl font-bold mb-4 ${theme === 'amicro' ? 'text-white tracking-tight' : 'font-serif text-ink'}`}>
              {product.name}
            </h1>

            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 text-xs font-semibold rounded-full border ${
                    theme === 'amicro' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-moss/10 text-moss-dark border-moss/30'
                  }`}
                >
                  {tag}
                </span>
              ))}
              <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${
                theme === 'amicro' ? 'bg-slate-900 text-slate-300 border-slate-800' : 'bg-paper text-ink border-ink/20'
              }`}>
                В наличии: {product.stock} шт.
              </span>
            </div>

            <div className={`flex items-baseline gap-3 mb-6 pb-6 border-b ${theme === 'amicro' ? 'border-slate-900' : 'border-ink/10'}`}>
              <span className={`text-4xl font-bold ${theme === 'amicro' ? 'text-white' : 'font-sketch text-ink'}`}>
                {product.price.toLocaleString()} ₽
              </span>
              {product.oldPrice && (
                <span className={`text-2xl line-through ${theme === 'amicro' ? 'text-slate-500' : 'font-sketch text-ink-muted'}`}>
                  {product.oldPrice.toLocaleString()} ₽
                </span>
              )}
            </div>

            <p className={`leading-relaxed mb-8 text-base ${theme === 'amicro' ? 'text-slate-300' : 'text-ink-light'}`}>
              {product.description}
            </p>

            {/* Care Instructions if available */}
            {product.careInstructions && (
              <div className={`p-5 rounded-2xl border mb-8 ${theme === 'amicro' ? 'bg-slate-900/60 border-slate-800' : 'bg-cream border-ink/10'}`}>
                <h4 className="font-semibold text-sm mb-3 text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Уход и содержание
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{product.careInstructions.light}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>{product.careInstructions.watering}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{product.careInstructions.humidity}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{product.careInstructions.temperature}</span>
                  </div>
                </div>
              </div>
            )}

            <ProductActions product={product} />

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className={`flex items-center gap-2.5 p-3 rounded-2xl border text-xs ${
                theme === 'amicro' ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-cream border-ink/10 text-ink-light'
              }`}>
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Самовывоз из Gardenia</span>
              </div>
              <div className={`flex items-center gap-2.5 p-3 rounded-2xl border text-xs ${
                theme === 'amicro' ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-cream border-ink/10 text-ink-light'
              }`}>
                <RotateCcw className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Гарантия свежести</span>
              </div>
              <div className={`flex items-center gap-2.5 p-3 rounded-2xl border text-xs ${
                theme === 'amicro' ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-cream border-ink/10 text-ink-light'
              }`}>
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>152-ФЗ защита</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className={`pt-12 border-t ${theme === 'amicro' ? 'border-slate-900' : 'border-ink/10'}`}>
            <h2 className={`text-2xl lg:text-3xl font-bold mb-8 ${theme === 'amicro' ? 'text-white' : 'font-serif text-ink'}`}>
              Похожие растения
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
