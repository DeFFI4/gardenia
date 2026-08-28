'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { SketchCard } from '@/components/sketch/SketchCard';
import { useShopStore } from '@/lib/store';
import { useToastStore } from '@/lib/toastStore';
import { Heart, ShoppingBasket } from 'lucide-react';
import type { Product } from '@/lib/data';

import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useStoreSettings } from '@/context/StoreSettingsContext';

export function ProductCard({ product }: { product: Product }) {
  const { theme } = useTheme();
  const { settings } = useStoreSettings();
  const isOrdersDisabled = settings.isOrdersPaused || settings.isSiteClosed;
  const { addToCart, toggleFavorite, isFavorite } = useShopStore();
  const { addToast } = useToastStore();
  const [favorited, setFavorited] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setFavorited(isFavorite(product.id));
    setMounted(true);
  }, [product.id, isFavorite]);

  const handleAddToCart = () => {
    if (isOrdersDisabled) {
      addToast({
        message: 'Приём заказов временно приостановлен',
        type: 'info',
        icon: 'cart',
      });
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
    });
    addToast({
      message: `${product.name} в корзине`,
      type: 'success',
      icon: 'cart',
    });
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.image,
    });
    addToast({
      message: favorited ? 'Удалено из избранного' : 'Добавлено в избранное',
      type: 'success',
      icon: 'heart',
    });
  };

  if (theme === 'amicro') {
    return (
      <motion.div
        whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group relative rounded-2xl border border-slate-800 bg-slate-900/80 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/15 transition-all duration-300 overflow-hidden flex flex-col h-full backdrop-blur-md"
      >
        <Link href={`/product/${product.slug}`} className="relative aspect-square overflow-hidden block bg-slate-950">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            className="object-cover group-hover:scale-108 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

          {product.sale && (
            <div className="absolute top-3 left-3 z-10">
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 backdrop-blur-md shadow-sm">
                −{Math.round((1 - product.price / (product.oldPrice || product.price)) * 100)}%
              </span>
            </div>
          )}
          {product.featured && !product.sale && (
            <div className="absolute top-3 left-3 z-10">
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md shadow-sm">
                ★ Хит
              </span>
            </div>
          )}
          {mounted && (
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleToggleFavorite}
              className={`absolute top-3 right-3 p-2 rounded-full border transition-all z-10 backdrop-blur-md ${
                favorited
                  ? 'bg-rose-500 text-white border-rose-400 opacity-100 shadow-md shadow-rose-500/30'
                  : 'bg-slate-950/70 text-slate-300 border-slate-800 opacity-0 group-hover:opacity-100 hover:text-white hover:border-slate-700'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
            </motion.button>
          )}
        </Link>

        <div className="p-5 flex-1 flex flex-col">
          <Link href={`/catalog/${product.categorySlug}`} className="text-xs text-emerald-400 font-medium tracking-wide uppercase mb-1 hover:underline">
            {product.categoryName}
          </Link>
          <Link href={`/product/${product.slug}`} className="group/link">
            <h3 className="font-semibold text-base text-slate-100 group-hover/link:text-emerald-400 transition-colors mb-2">
              {product.name}
            </h3>
          </Link>
          <p className="text-slate-400 text-xs line-clamp-2 mb-4 flex-1 leading-relaxed">{product.description}</p>
          <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-800/80">
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-lg text-white">{product.price.toLocaleString()} ₽</span>
              {product.oldPrice && (
                <span className="text-xs text-slate-500 line-through">{product.oldPrice.toLocaleString()} ₽</span>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleAddToCart}
              className="p-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl transition-all shadow-md shadow-emerald-500/20 active:scale-95"
            >
              <ShoppingBasket className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <SketchCard className="overflow-hidden group h-full flex flex-col">
      <Link href={`/product/${product.slug}`} className="relative aspect-square bg-linen overflow-hidden block">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {product.sale && (
          <div className="absolute top-3 left-3">
            <span className="inline-block px-3 py-1 font-sketch text-sm border-[1.5px] border-ink rounded-sketch-sm bg-terra text-cream shadow-sketch">
              −{Math.round((1 - product.price / (product.oldPrice || product.price)) * 100)}%
            </span>
          </div>
        )}
        {product.featured && !product.sale && (
          <div className="absolute top-3 left-3">
            <span className="inline-block px-3 py-1 font-sketch text-sm border-[1.5px] border-ink rounded-sketch-sm bg-moss text-cream shadow-sketch">
              Хит
            </span>
          </div>
        )}
        {mounted && (
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleToggleFavorite}
            className={`absolute top-3 right-3 p-2 border border-ink/20 rounded-sketch-sm transition-all z-10 ${
              favorited
                ? 'bg-terra text-cream opacity-100'
                : 'bg-cream/90 text-ink opacity-0 group-hover:opacity-100 hover:text-terra'
            }`}
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
          </motion.button>
        )}
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <Link href={`/catalog/${product.categorySlug}`} className="text-xs text-moss font-sketch uppercase tracking-wider mb-1 hover:underline">
          {product.categoryName}
        </Link>
        <Link href={`/product/${product.slug}`} className="group/link">
          <h3 className="font-serif text-lg text-ink group-hover/link:text-moss transition-colors mb-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-ink-muted text-sm line-clamp-2 mb-4 flex-1">{product.description}</p>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-ink/10">
          <div className="flex items-baseline gap-2">
            <span className="font-sketch text-xl text-ink">{product.price.toLocaleString()} ₽</span>
            {product.oldPrice && (
              <span className="text-sm text-ink-muted line-through">{product.oldPrice.toLocaleString()} ₽</span>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleAddToCart}
            className="p-2.5 bg-moss hover:bg-moss-light text-cream rounded-sketch-sm border border-ink shadow-sketch transition-all active:scale-95"
          >
            <ShoppingBasket className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </SketchCard>
  );
}
