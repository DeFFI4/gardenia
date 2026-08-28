'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useShopStore } from '@/lib/store';
import { useStoreSettings } from '@/context/StoreSettingsContext';
import { SketchButton } from '@/components/sketch/SketchButton';
import { SketchCard } from '@/components/sketch/SketchCard';
import { Minus, Plus, Trash2, ShoppingBasket, ArrowRight, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const { settings } = useStoreSettings();
  const isOrdersDisabled = settings.isOrdersPaused || settings.isSiteClosed;
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useShopStore();
  const total = getCartTotal();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="mx-auto mb-6 text-ink-muted">
            <path d="M10 20H20L28 60H62L70 28H25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="32" cy="68" r="4" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="58" cy="68" r="4" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M35 45H55" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M32 20C32 20 30 8 40 6C50 8 48 20 48 20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <path d="M38 12C38 12 36 4 40 2" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round"/>
          </svg>
          <h1 className="font-sketch text-3xl text-ink mb-3">Корзина пуста</h1>
          <p className="text-ink-light mb-8">Кажется, вы ещё не выбрали ни одного зелёного друга. Самое время это исправить!</p>
          <Link href="/catalog">
            <SketchButton size="lg">
              <ShoppingBasket className="w-5 h-5" />
              В каталог
            </SketchButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl text-ink mb-2">Корзина</h1>
      <p className="text-ink-light mb-10">{cart.length} {cart.length === 1 ? 'товар' : cart.length < 5 ? 'товара' : 'товаров'} — самовывоз из Gardenia</p>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <SketchCard key={item.id} hover={false} className="p-4 flex gap-4 items-center">
              <Link href={`/product/${item.slug}`} className="relative w-24 h-24 shrink-0 bg-linen rounded-sketch-sm overflow-hidden">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px" />
              </Link>

              <div className="flex-1 min-w-0">
                <Link href={`/product/${item.slug}`} className="block">
                  <h3 className="font-serif text-lg text-ink hover:text-moss transition-colors truncate">{item.name}</h3>
                </Link>
                <p className="font-sketch text-xl text-moss mt-1">{(item.price * item.quantity).toLocaleString()} ₽</p>
                {item.quantity > 1 && (
                  <p className="text-xs text-ink-muted">{item.price.toLocaleString()} ₽ × {item.quantity}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-2 bg-paper border border-ink/20 rounded-sketch-sm hover:border-moss transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-sketch text-xl text-ink w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-2 bg-paper border border-ink/20 rounded-sketch-sm hover:border-moss transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="p-2 text-ink-muted hover:text-terra hover:bg-terra/10 rounded-sketch-sm transition-colors shrink-0"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </SketchCard>
          ))}

          <button
            onClick={clearCart}
            className="text-sm text-ink-muted hover:text-terra transition-colors flex items-center gap-1"
          >
            <Trash2 className="w-4 h-4" />
            Очистить корзину
          </button>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <SketchCard hover={false} className="p-6">
              <h2 className="font-sketch text-2xl text-ink mb-4">Итого</h2>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-ink-light">
                  <span>Товары ({cart.reduce((s, i) => s + i.quantity, 0)} шт.)</span>
                  <span>{total.toLocaleString()} ₽</span>
                </div>
                <div className="flex justify-between text-ink-light">
                  <span>Самовывоз</span>
                  <span className="text-moss font-sketch">бесплатно</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline pt-4 border-t border-ink/10 mb-6">
                <span className="font-sketch text-xl text-ink">К оплате</span>
                <span className="font-sketch text-2xl text-moss">{total.toLocaleString()} ₽</span>
              </div>
              {isOrdersDisabled ? (
                <div className="p-4 bg-amber-500/10 border border-amber-500/30 text-amber-600 rounded-2xl text-center text-sm font-semibold">
                  ⚠️ Приём заказов временно приостановлен
                </div>
              ) : (
                <Link href="/checkout">
                  <SketchButton size="lg" className="w-full justify-center">
                    Оформить заказ
                    <ArrowRight className="w-5 h-5" />
                  </SketchButton>
                </Link>
              )}
              <p className="mt-3 text-xs text-ink-muted text-center">
                Заберёте по адресу: г. Омск, Аллея Ветеранов, 5
              </p>
            </SketchCard>

            <Link href="/catalog" className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-moss transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Продолжить покупки
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
