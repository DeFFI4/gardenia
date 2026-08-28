'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/ProductCard';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import type { Product, Category } from '@/lib/data';
import { useTheme } from '@/context/ThemeContext';
import { products as MOCK_PRODUCTS, categories as MOCK_CATEGORIES } from '@/lib/data';

export const dynamic = 'force-dynamic';

type SortOption = 'price-asc' | 'price-desc' | 'name' | 'featured';

function CatalogContent() {
  const { theme } = useTheme();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') || '';

  const [search, setSearch] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sort, setSort] = useState<SortOption>('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [prodsRes, catsRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/categories'),
        ]);

        if (prodsRes.ok) {
          const prods = await prodsRes.json();
          if (prods && prods.length > 0) setProducts(prods);
        }
        
        if (catsRes.ok) {
          const cats = await catsRes.json();
          if (cats && cats.length > 0) setCategories(cats);
        }
      } catch (err) {
        console.error('❌ Ошибка при загрузке данных:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (urlQuery) {
      setSearch(urlQuery);
    }
  }, [urlQuery]);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.categorySlug === selectedCategory);
    }

    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [search, selectedCategory, sort, products]);

  if (loading) {
    return (
      <div className={`min-h-screen py-24 text-center ${theme === 'amicro' ? 'bg-slate-950 text-slate-200' : 'bg-paper text-ink'}`}>
        <div className={`w-12 h-12 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4 ${theme === 'amicro' ? 'border-emerald-400' : 'border-moss'}`} />
        <p className={theme === 'amicro' ? 'text-slate-400 font-medium' : 'text-ink-muted font-sketch'}>Загружаем каталог оранжереи...</p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen py-12 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-slate-100 font-sans' : 'bg-paper text-ink'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className={`text-4xl lg:text-5xl font-bold mb-3 ${theme === 'amicro' ? 'text-white tracking-tight' : 'font-serif text-ink'}`}>
            Каталог растений и товаров 🌿
          </h1>
          <p className={theme === 'amicro' ? 'text-slate-400 text-lg' : 'text-ink-light text-lg'}>
            Коллекция Садового центра ИП Трифан Анна Георгиевна — {filtered.length} из {products.length} товаров
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-muted'}`} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Найти растение, инструмент, вазон..."
              className={`w-full pl-10 pr-10 py-3 rounded-2xl transition-all ${
                theme === 'amicro'
                  ? 'bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none shadow-inner'
                  : 'bg-cream border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none'
              }`}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-2xl font-medium transition-all ${
                theme === 'amicro'
                  ? showFilters ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
                  : showFilters ? 'bg-cream border-[1.5px] border-moss text-moss font-sketch' : 'bg-cream border-[1.5px] border-ink/20 text-ink font-sketch hover:border-moss'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Фильтры
            </button>

            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className={`appearance-none px-4 py-3 pr-10 rounded-2xl font-medium cursor-pointer transition-all ${
                  theme === 'amicro'
                    ? 'bg-slate-900 border border-slate-800 text-slate-200 focus:border-emerald-500 focus:outline-none'
                    : 'bg-cream border-[1.5px] border-ink/20 text-ink font-sketch focus:border-moss focus:outline-none'
                }`}
              >
                <option value="featured">По популярности</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
                <option value="name">По названию</option>
              </select>
              <ArrowUpDown className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none ${theme === 'amicro' ? 'text-slate-500' : 'text-ink-muted'}`} />
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className={`p-6 rounded-3xl border transition-all ${
                theme === 'amicro' ? 'bg-slate-900/90 border-slate-800 backdrop-blur-xl' : 'bg-cream border-[1.5px] border-ink/15'
              }`}>
                <h3 className={`font-semibold text-lg mb-4 ${theme === 'amicro' ? 'text-white' : 'font-sketch text-xl text-ink'}`}>Категории</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-4 py-2 rounded-2xl text-sm font-medium transition-colors ${
                      selectedCategory === 'all'
                        ? theme === 'amicro' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-moss text-cream border-moss font-sketch'
                        : theme === 'amicro' ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-paper text-ink border-ink/20 font-sketch hover:border-moss/50'
                    }`}
                  >
                    Все
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.slug}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`px-4 py-2 rounded-2xl text-sm font-medium transition-colors ${
                        selectedCategory === cat.slug
                          ? theme === 'amicro' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-moss text-cream border-moss font-sketch'
                          : theme === 'amicro' ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-paper text-ink border-ink/20 font-sketch hover:border-moss/50'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-4 flex items-center gap-2">
          <span className={`text-sm ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>Фильтр:</span>
          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${
            theme === 'amicro' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-moss/10 border border-moss/30 text-moss-dark font-sketch'
          }`}>
            {categories.find((c) => c.slug === selectedCategory)?.name || 'Все'}
            <button onClick={() => setSelectedCategory('all')} className="hover:opacity-75">
              <X className="w-3 h-3" />
            </button>
          </span>
        </div>

        <p className={`text-sm mb-6 ${theme === 'amicro' ? 'text-slate-500' : 'text-ink-muted'}`}>
          Найдено {filtered.length}{' '}
          {filtered.length === 1
            ? 'товар'
            : filtered.length < 5
            ? 'товара'
            : 'товаров'}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="mx-auto mb-4 text-slate-600">
              <path
                d="M32 56C32 56 16 48 16 32C16 20 22 12 32 12C42 12 48 20 48 32C48 48 32 56 32 56Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M32 56V24M32 24C24 28 20 34 20 34M32 24C40 28 44 34 44 34"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3 className={`text-2xl mb-2 ${theme === 'amicro' ? 'font-bold text-white' : 'font-sketch text-ink'}`}>Ничего не нашлось</h3>
            <p className={theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}>Попробуйте другой запрос или сбросьте фильтры</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}