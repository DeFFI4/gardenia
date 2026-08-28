'use client';

import React from 'react';
import { SketchButton } from '@/components/sketch/SketchButton';
import { useShopStore } from '@/lib/store';
import { useToastStore } from '@/lib/toastStore';
import { Heart, ShoppingBasket, Minus, Plus, Trash2 } from 'lucide-react';
import type { Product } from '@/lib/data';
import { useTheme } from '@/context/ThemeContext';
import { motion } from 'framer-motion';

import { useStoreSettings } from '@/context/StoreSettingsContext';

export function ProductActions({ product }: { product: Product }) {
  const { theme } = useTheme();
  const { settings } = useStoreSettings();
  const isOrdersDisabled = settings.isOrdersPaused || settings.isSiteClosed;
  const { addToCart, removeFromCart, updateQuantity, cart, toggleFavorite, isFavorite } = useShopStore();
  const { addToast } = useToastStore();
  const inCart = cart.find((item) => item.id === product.id);
  const favorited = isFavorite(product.id);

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

  const handleToggleFavorite = () => {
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
    if (inCart) {
      return (
        <div className="space-y-3 font-sans">
          <div className="flex items-center gap-3 p-3.5 bg-slate-900 border border-emerald-500/40 rounded-2xl">
            <span className="text-sm font-semibold text-emerald-400">В корзине:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(product.id, inCart.quantity - 1)}
                className="p-2 bg-slate-800 border border-slate-700 text-slate-200 rounded-xl hover:bg-slate-700 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-lg text-white w-8 text-center">{inCart.quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, inCart.quantity + 1)}
                className="p-2 bg-slate-800 border border-slate-700 text-slate-200 rounded-xl hover:bg-slate-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => removeFromCart(product.id)}
              className="ml-auto p-2 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleToggleFavorite}
            className={`w-full px-5 py-3 rounded-2xl border text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              favorited ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-current text-rose-400' : ''}`} />
            {favorited ? 'В избранном' : 'В избранное'}
          </motion.button>
        </div>
      );
    }

    return (
      <div className="flex flex-wrap gap-3 font-sans">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddToCart}
          className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base rounded-2xl shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2 cursor-pointer"
        >
          <ShoppingBasket className="w-5 h-5" />
          Добавить в корзину
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleToggleFavorite}
          className={`px-6 py-4 rounded-2xl border text-base font-semibold transition-all flex items-center gap-2 cursor-pointer ${
            favorited ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Heart className={`w-5 h-5 ${favorited ? 'fill-current text-rose-400' : ''}`} />
          {favorited ? 'В избранном' : 'В избранное'}
        </motion.button>
      </div>
    );
  }

  if (inCart) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3 p-3 bg-moss/10 border border-moss/30 rounded-sketch-sm">
          <span className="font-sketch text-moss-dark">В корзине:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(product.id, inCart.quantity - 1)}
              className="p-1.5 bg-cream border border-ink/20 rounded-sketch-sm hover:border-moss transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-sketch text-xl text-ink w-8 text-center">{inCart.quantity}</span>
            <button
              onClick={() => updateQuantity(product.id, inCart.quantity + 1)}
              className="p-1.5 bg-cream border border-ink/20 rounded-sketch-sm hover:border-moss transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => removeFromCart(product.id)}
            className="ml-auto p-1.5 text-terra hover:bg-terra/10 rounded-sketch-sm transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <SketchButton variant="ghost" onClick={handleToggleFavorite}>
          <Heart className={`w-5 h-5 ${favorited ? 'fill-terra text-terra' : ''}`} />
          {favorited ? 'В избранном' : 'В избранное'}
        </SketchButton>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      <SketchButton size="lg" onClick={handleAddToCart}>
        <ShoppingBasket className="w-5 h-5" />
        В корзину
      </SketchButton>
      <SketchButton
        variant="ghost"
        size="lg"
        onClick={handleToggleFavorite}
      >
        <Heart className={`w-5 h-5 ${favorited ? 'fill-terra text-terra' : ''}`} />
        {favorited ? 'В избранном' : 'В избранное'}
      </SketchButton>
    </div>
  );
}
