'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/ProductCard';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import type { Product, Category } from '@/lib/data';
import { getAllProducts, getCategories } from '@/lib/data';

type SortOption = 'price-asc' | 'price-desc' | 'name' | 'featured';

function CatalogPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sort, setSort] = useState<SortOption>('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // ==================== ДЕБАГ ЗАГРУЗКИ ====================
  useEffect(() => {
    (async () => {
      try {
        console.log('🔄 Начинаем загрузку товаров и категорий...');
        
        const [prods, cats] = await Promise.all([
          getAllProducts(),
          getCategories()
        ]);

        console.log('✅ Успешно загружено:');
        console.log(`📦 Товаров: ${prods.length}`);
        console.log('📋 Товары:', prods);
        console.log(`🏷️ Категорий: ${cats.length}`);
        console.log('🏷️ Категории:', cats);

        setProducts(prods);
        setCategories(cats);
      } catch (err) {
        console.error('❌ Ошибка при загрузке данных:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);
  // =======================================================

  const filtered = useMemo(() => {
    let result = [...products];

    // Поиск
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Фильтр по категории
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.categorySlug === selectedCategory);
    }

    // Сортировка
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

    console.log(`🔍 Отфильтровано товаров: ${result.length}`);
    return result;
  }, [products, search, selectedCategory, sort]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="w-12 h-12 border-2 border-moss border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-ink-muted font-sketch">Загружаем каталог...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="font-serif text-4xl lg:text-5xl text-ink mb-3">Каталог</h1>
        <p className="text-ink-light text-lg">
          Всё для вашего зелёного уголка — {products.length} товаров
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Найти растение, инструмент..."
            className="w-full pl-10 pr-10 py-3 bg-cream border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 bg-cream border-[1.5px] rounded-sketch-sm text-ink font-sketch transition-colors ${
              showFilters ? 'border-moss text-moss' : 'border-ink/20 hover:border-moss'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Фильтры
          </button>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="appearance-none px-4 py-3 pr-10 bg-cream border-[1.5px] border-ink/20 rounded-sketch-sm text-ink font-sketch focus:border-moss focus:outline-none cursor-pointer"
            >
              <option value="featured">По популярности</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="name">По названию</option>
            </select>
            <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none" />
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
            <div className="bg-cream border-[1.5px] border-ink/15 rounded-sketch p-6">
              <h3 className="font-sketch text-xl text-ink mb-4">Категории</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 rounded-sketch-sm font-sketch text-sm border-[1.5px] transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-moss text-cream border-moss'
                      : 'bg-paper text-ink border-ink/20 hover:border-moss/50'
                  }`}
                >
                  Все
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`px-4 py-2 rounded-sketch-sm font-sketch text-sm border-[1.5px] transition-colors ${
                      selectedCategory === cat.slug
                        ? 'bg-moss text-cream border-moss'
                        : 'bg-paper text-ink border-ink/20 hover:border-moss/50'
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
        <span className="text-sm text-ink-light">Фильтр:</span>
        <span className="inline-flex items-center gap-1 px-3 py-1 bg-moss/10 border border-moss/30 rounded-sketch-sm text-moss-dark font-sketch text-sm">
          {categories.find((c) => c.slug === selectedCategory)?.name || 'Все товары'}
          <button onClick={() => setSelectedCategory('all')} className="hover:text-terra">
            <X className="w-3 h-3" />
          </button>
        </span>
      </div>

      <p className="text-sm text-ink-muted mb-6">
        Найдено {filtered.length}{' '}
        {filtered.length === 1 ? 'товар' : filtered.length < 5 ? 'товара' : 'товаров'}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <h3 className="font-sketch text-2xl text-ink mb-2">Ничего не нашлось</h3>
          <p className="text-ink-light">Попробуйте изменить фильтры или поиск</p>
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
  );
}

export default CatalogPage;