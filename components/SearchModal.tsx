'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllProducts, type Product } from '@/lib/data';
import { Search, X, ArrowRight, ShoppingBasket } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    (async () => {
      const allProducts = await getAllProducts();
      setProducts(allProducts);
    })();
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const results = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.categoryName.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-ink/40 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-2xl bg-cream border-[1.5px] border-ink rounded-sketch-lg shadow-sketch-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input */}
            <div className="flex items-center gap-3 p-4 border-b border-ink/10">
              <Search className="w-5 h-5 text-ink-muted shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Найти растение, суккулент, лаванду..."
                className="flex-1 bg-transparent text-ink placeholder:text-ink-muted text-lg outline-none font-body"
              />
              {query && (
                <button onClick={() => setQuery('')} className="p-1 text-ink-muted hover:text-ink transition-colors">
                  <X className="w-4 h-4" />
                </button>
              )}
              <button onClick={onClose} className="p-1.5 text-ink-muted hover:text-ink transition-colors">
                <span className="text-xs font-sketch border border-ink/20 rounded-sketch-sm px-2 py-1">ESC</span>
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto">
              {query.trim() === '' ? (
                <div className="p-8 text-center">
                  <Search className="w-10 h-10 text-ink-muted mx-auto mb-3" />
                  <p className="text-ink-light font-sketch text-xl mb-1">Что ищем?</p>
                  <p className="text-ink-muted text-sm">Начните вводить название растения, категорию или тег</p>
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {['фикус', 'лаванда', 'суккулент', 'рассада', 'монстера', 'лейка'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setQuery(tag)}
                        className="px-3 py-1 bg-paper border border-ink/15 rounded-sketch-sm text-sm text-ink-muted hover:text-moss hover:border-moss/30 transition-colors font-sketch"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="p-8 text-center">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mx-auto mb-3 text-ink-muted">
                    <path d="M24 44C24 44 8 36 8 20C8 8 14 4 24 4C34 4 40 8 40 20C40 36 24 44 24 44Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M24 44V12M24 12C16 16 12 22 12 22M24 12C32 16 36 22 36 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <p className="text-ink-light font-sketch text-lg">Ничего не нашлось</p>
                  <p className="text-ink-muted text-sm mt-1">Попробуйте «фикус», «лаванда» или «горшок»</p>
                </div>
              ) : (
                <div className="p-2">
                  <p className="px-3 py-2 text-xs text-ink-muted uppercase tracking-wider font-sketch">
                    Найдено {results.length} {results.length === 1 ? 'товар' : results.length < 5 ? 'товара' : 'товаров'}
                  </p>
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-3 p-3 rounded-sketch-sm hover:bg-paper transition-colors group"
                    >
                      <div className="relative w-12 h-12 bg-linen rounded-sketch-sm overflow-hidden shrink-0 border border-ink/10">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-ink font-medium group-hover:text-moss transition-colors truncate">{product.name}</p>
                        <p className="text-xs text-ink-muted">{product.categoryName}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-sketch text-ink">{product.price.toLocaleString()} ₽</p>
                        {product.oldPrice && (
                          <p className="text-xs text-ink-muted line-through">{product.oldPrice.toLocaleString()} ₽</p>
                        )}
                      </div>
                      <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-moss transition-colors shrink-0" />
                    </Link>
                  ))}
                  <Link
                    href={`/catalog?q=${encodeURIComponent(query)}`}
                    onClick={onClose}
                    className="flex items-center justify-center gap-2 p-3 mt-2 bg-moss/5 border border-moss/20 rounded-sketch-sm text-moss font-sketch hover:bg-moss/10 transition-colors"
                  >
                    <ShoppingBasket className="w-4 h-4" />
                    Смотреть все результаты в каталоге
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
