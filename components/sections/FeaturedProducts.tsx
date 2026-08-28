'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getFeaturedProducts, type Product } from '@/lib/data';
import { useTheme } from '@/context/ThemeContext';
import { ProductCard } from '@/components/ProductCard';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function FeaturedProducts() {
  const { theme } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    (async () => {
      const featured = await getFeaturedProducts();
      setProducts(featured);
    })();
  }, []);

  return (
    <section className={`py-16 lg:py-24 transition-colors duration-300 ${theme === 'amicro' ? 'bg-slate-950 text-white font-sans' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-4xl lg:text-5xl font-bold mb-4 ${theme === 'amicro' ? 'text-white tracking-tight' : 'font-serif text-ink'}`}>
            Хиты продаж 🌿
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${theme === 'amicro' ? 'text-slate-400' : 'text-ink-light'}`}>
            Растения и товары из оранжереи ИП Трифан Анна Георгиевна, которые чаще всего приобретают покупатели
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link href="/catalog">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-base font-semibold transition-all cursor-pointer ${
                theme === 'amicro'
                  ? 'bg-slate-900 border border-slate-800 text-emerald-400 hover:bg-slate-800 hover:border-emerald-500/40 shadow-lg'
                  : 'font-sketch text-xl text-moss hover:text-moss-dark border-b-2 border-moss/30 hover:border-moss pb-1'
              }`}
            >
              Смотреть весь каталог →
            </motion.span>
          </Link>
        </div>
      </div>
    </section>
  );
}
