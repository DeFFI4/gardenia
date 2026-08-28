'use client';

import { useState, useEffect } from 'react';
import { useSession, signIn } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import { useShopStore } from '@/lib/store';
import { SketchButton } from '@/components/sketch/SketchButton';
import { SketchCard } from '@/components/sketch/SketchCard';
import { User, Mail, Phone, MessageSquare, MapPin, ArrowLeft, Check, Leaf, Clock, Sparkles, Gift } from 'lucide-react';

import { useStoreSettings } from '@/context/StoreSettingsContext';

export default function CheckoutPage() {
  const { data: session } = useSession();
  const { settings } = useStoreSettings();
  const isOrdersDisabled = settings.isOrdersPaused || settings.isSiteClosed;
  const { cart, getCartTotal, clearCart } = useShopStore();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    comment: '',
  });

  // Если сессия загружена и пользователь не авторизован
  if (session === undefined) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Загруженаем...</div>;
  }

  if (!session) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-moss/10 rounded-sketch-lg flex items-center justify-center mx-auto mb-6 border border-moss/30">
            <Leaf className="w-8 h-8 text-moss" />
          </div>
          <h1 className="font-serif text-4xl text-ink mb-3">Оформление заказа</h1>
          <p className="text-ink-light">Войдите в аккаунт чтобы оформить заказ и начать собирать бонусные баллы</p>
        </div>

        <SketchCard className="p-8 text-center mb-8">
          <h2 className="font-sketch text-2xl text-ink mb-6">Программа лояльности Gardenia</h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-moss/10 rounded-sketch flex items-center justify-center border border-moss/30">
                <Gift className="w-6 h-6 text-moss" />
              </div>
              <div>
                <p className="font-sketch text-ink">1 рубль = 1 балл</p>
                <p className="text-sm text-ink-light">За каждый заказ</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 bg-terra/10 rounded-sketch flex items-center justify-center border border-terra/30">
                <Sparkles className="w-6 h-6 text-terra" />
              </div>
              <div>
                <p className="font-sketch text-ink">Уровни</p>
                <p className="text-sm text-ink-light">Bronze, Silver, Gold</p>
              </div>
            </div>
          </div>

          <div className="bg-moss/5 border border-moss/20 rounded-sketch p-4 mb-8 text-left">
            <p className="text-sm font-sketch text-ink mb-3 flex items-center gap-2">
              <span className="text-lg">🌱</span>
              Как это работает?
            </p>
            <ul className="space-y-2 text-sm text-ink-light">
              <li>• Каждый заказ приносит баллы</li>
              <li>• 100 баллов = скидка 100 ₽</li>
              <li>• Уровни дают экстра-бонусы</li>
              <li>• Баллы никогда не истекают</li>
            </ul>
          </div>

          <SketchButton size="lg" onClick={() => signIn('credentials')} className="w-full justify-center">
            Войти в аккаунт
          </SketchButton>
        </SketchCard>

        <p className="text-center text-ink-light text-sm">
          Нет аккаунта? {' '}
          <Link href="/auth/register" className="text-moss hover:underline font-medium">
            Зарегистрируйтесь
          </Link>
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-moss/10 rounded-sketch-lg flex items-center justify-center mx-auto mb-6 border border-moss/30">
          <Check className="w-10 h-10 text-moss" />
        </div>
        <h1 className="font-serif text-3xl text-ink mb-3">Заказ принят!</h1>
        <p className="text-ink-light mb-2">
          Спасибо за покупку. Мы свяжемся с вами, когда заказ будет готов к самовывозу.
        </p>
        <div className="bg-cream border border-ink/15 rounded-sketch p-4 mb-8 text-left">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-moss shrink-0 mt-0.5" />
            <div>
              <p className="text-ink font-medium">Самовывоз из Gardenia</p>
              <p className="text-ink-light text-sm">г. Омск, Аллея Ветеранов, 5</p>
              <p className="text-ink-muted text-sm mt-1">Пн–Вс 10:00–19:00</p>
            </div>
          </div>
        </div>
        <Link href="/catalog">
          <SketchButton size="lg">
            <Leaf className="w-5 h-5" />
            В каталог
          </SketchButton>
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-ink mb-4">Корзина пуста</h1>
        <p className="text-ink-light mb-8">Нельзя оформить заказ без товаров</p>
        <Link href="/catalog">
          <SketchButton size="lg">
            <ArrowLeft className="w-5 h-5" />
            В каталог
          </SketchButton>
        </Link>
      </div>
    );
  }

  const total = getCartTotal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isOrdersDisabled) {
      setError('Приём заказов временно приостановлен администрацией оранжереи.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          userId: session?.user?.id,
          items: cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Ошибка сервера');
      }

      clearCart();
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось оформить заказ. Попробуйте ещё раз или позвоните нам: +7‒913‒140‒80‒80');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl text-ink mb-2">Оформление заказа</h1>
      <p className="text-ink-light mb-10">Самовывоз из Gardenia — просто, быстро и с чашечкой чая в придачу</p>

      {error && (
        <div className="mb-6 p-4 bg-terra/10 border border-terra/30 rounded-sketch-sm text-terra-dark font-sketch text-sm">
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <SketchCard hover={false} className="p-6 lg:p-8">
            {/* Pickup info */}
            <div className="flex items-start gap-4 p-4 bg-moss/5 border border-moss/20 rounded-sketch-sm mb-8">
              <MapPin className="w-5 h-5 text-moss shrink-0 mt-0.5" />
              <div>
                <p className="text-ink font-medium">Самовывоз из Gardenia</p>
                <p className="text-ink-light text-sm">г. Омск, Аллея Ветеранов, 5</p>
                <div className="flex items-center gap-1 text-ink-muted text-sm mt-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Пн-Вс 10:00–19:00</span>
                </div>
                <p className="text-ink-muted text-xs mt-2">Мы свяжемся, когда заказ будет собран и готов к выдаче</p>
              </div>
            </div>

            {/* Payment info */}
            <div className="flex items-start gap-4 p-4 bg-amber-500/10 border border-amber-500/30 rounded-sketch-sm mb-8">
              <span className="text-xl">💳</span>
              <div>
                <p className="text-ink font-semibold">Оплата исключительно при получении</p>
                <p className="text-ink-light text-sm mt-0.5">Оплата производится в оранжерее при получении заказа (наличными или банковской картой через терминал).</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-ink-light mb-1.5">Имя *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
                      placeholder="Анна"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-ink-light mb-1.5">Телефон *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
                      placeholder="+7 (999) 000-00-00"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm text-ink-light mb-1.5">Email *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-ink-light mb-1.5">Комментарий к заказу</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-ink-muted" />
                  <textarea
                    rows={3}
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors resize-none"
                    placeholder="Хочу забрать в субботу утром, подскажите когда будет готово..."
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/cart" className="inline-flex items-center gap-2 px-4 py-3 font-sketch text-ink border-2 border-ink rounded-sketch hover:bg-ink/5 transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                  Назад в корзину
                </Link>
                <SketchButton type="submit" size="lg" disabled={loading} className="flex-1 justify-center min-w-[200px]">
                  {loading ? 'Оформляем...' : 'Подтвердить заказ'}
                </SketchButton>
              </div>
            </form>
          </SketchCard>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            {/* User Loyalty Info */}
            <SketchCard hover={false} className="p-6 bg-gradient-to-br from-moss/5 to-terra/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-moss/20 rounded-sketch flex items-center justify-center border border-moss/30">
                  <Sparkles className="w-5 h-5 text-moss" />
                </div>
                <div>
                  <p className="font-sketch text-ink">{session?.user?.name}</p>
                  <p className="text-xs text-ink-muted">{session?.user?.loyaltyTier?.toUpperCase()} участник</p>
                </div>
              </div>
              <div className="bg-white border border-moss/20 rounded-sketch p-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-ink-light">Баллы:</span>
                  <span className="font-sketch text-lg text-moss">{session?.user?.loyaltyPoints || 0}</span>
                </div>
                <p className="text-xs text-ink-muted mt-2">100 баллов = 100 ₽ скидка</p>
              </div>
            </SketchCard>

            {/* Order Summary */}
            <SketchCard hover={false} className="p-6">
              <h2 className="font-sketch text-2xl text-ink mb-4">Ваш заказ</h2>
              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative w-12 h-12 bg-linen rounded-sketch-sm overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-ink truncate">{item.name}</p>
                      <p className="text-xs text-ink-muted">{item.quantity} × {item.price.toLocaleString()} ₽</p>
                    </div>
                    <span className="text-sm font-sketch text-ink">{(item.price * item.quantity).toLocaleString()} ₽</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-ink/10 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-ink-light">
                  <span>Товары</span>
                  <span>{total.toLocaleString()} ₽</span>
                </div>
                <div className="flex justify-between text-ink-light">
                  <span>Самовывоз</span>
                  <span className="text-moss font-sketch">бесплатно</span>
                </div>
                <div className="flex justify-between text-moss font-sketch">
                  <span>+ Баллы за заказ</span>
                  <span>+{total.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline pt-4 border-t border-ink/10 mt-4">
                <span className="font-sketch text-xl text-ink">Итого</span>
                <span className="font-sketch text-2xl text-moss">{total.toLocaleString()} ₽</span>
              </div>
            </SketchCard>

            <div className="bg-cream border border-ink/15 rounded-sketch p-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-moss shrink-0" />
                <div>
                  <p className="text-sm text-ink font-medium">Gardenia</p>
                  <p className="text-xs text-ink-light">Аллея Ветеранов, 5 — въезд со стороны парка</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
