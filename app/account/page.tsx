'use client';

import { useState, useEffect } from 'react';
import { useSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';
import { SketchButton } from '@/components/sketch/SketchButton';
import { SketchCard } from '@/components/sketch/SketchCard';
import { User, Mail, Lock, ArrowRight, Leaf, ShoppingBag, Heart, LogOut, Package, ShieldCheck } from 'lucide-react';
import { getPickupCode, orderStatusLabels } from '@/lib/orderUtils';

export default function AccountPage() {
  const { data: session, status } = useSession();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    if (session?.user) {
      // Fetch user orders and favorites
      Promise.all([
        fetch('/api/orders').then(r => r.ok ? r.json() : []),
        fetch('/api/favorites').then(r => r.ok ? r.json() : []),
      ]).then(([ordersData, favoritesData]) => {
        setOrders(ordersData);
        setFavorites(favoritesData);
      });
    }
  }, [session]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError('Неверный email или пароль');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Ошибка регистрации');
      } else {
        await signIn('credentials', { email, password, redirect: false });
      }
    } catch {
      setError('Что-то пошло не так');
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' });
  };

  // Show loading state
  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-2 border-moss border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Show profile if logged in
  if (session?.user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="font-serif text-4xl text-ink mb-2">Мой профиль</h1>
          <p className="text-ink-light">Добро пожаловать, {session.user.name || 'Гость'}!</p>
        </div>

        {/* Profile Card */}
        <SketchCard hover={false} className="p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-24 h-24 bg-moss/10 rounded-full flex items-center justify-center shrink-0">
              <User className="w-12 h-12 text-moss" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-sm text-ink-muted mb-1">Имя</p>
                <p className="font-serif text-xl text-ink">{session.user.name || 'Не указано'}</p>
              </div>
              <div>
                <p className="text-sm text-ink-muted mb-1">Email</p>
                <p className="text-ink">{session.user.email}</p>
              </div>
              {session.user.role === 'ADMIN' && (
                <div>
                  <Link href="/admin">
                    <SketchButton variant="ghost" size="sm">
                      <Package className="w-4 h-4" />
                      Панель администратора
                    </SketchButton>
                  </Link>
                </div>
              )}
            </div>
            <SketchButton variant="ghost" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
              Выйти
            </SketchButton>
          </div>
        </SketchCard>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <SketchCard hover={false} className="p-6 text-center">
            <ShoppingBag className="w-8 h-8 text-moss mx-auto mb-3" />
            <p className="font-sketch text-3xl text-ink">{orders.length}</p>
            <p className="text-sm text-ink-muted">Заказов</p>
          </SketchCard>
          <SketchCard hover={false} className="p-6 text-center">
            <Heart className="w-8 h-8 text-terra mx-auto mb-3" />
            <p className="font-sketch text-3xl text-ink">{favorites.length}</p>
            <p className="text-sm text-ink-muted">В избранном</p>
          </SketchCard>
          <SketchCard hover={false} className="p-6 text-center">
            <Package className="w-8 h-8 text-moss mx-auto mb-3" />
            <p className="font-sketch text-3xl text-ink">{orders.filter((o: any) => o.status === 'DELIVERED').length}</p>
            <p className="text-sm text-ink-muted">Получено</p>
          </SketchCard>
        </div>

        {/* Recent Orders */}
        <SketchCard hover={false} className="p-6 mb-8">
          <h2 className="font-serif text-2xl text-ink mb-4">Последние заказы</h2>
          {orders.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingBag className="w-12 h-12 text-ink-muted mx-auto mb-3" />
              <p className="text-ink-light">У вас пока нет заказов</p>
              <Link href="/catalog" className="inline-block mt-4">
                <SketchButton>
                  Перейти в каталог
                </SketchButton>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.slice(0, 3).map((order: any) => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-cream rounded-sketch">
                  <div>
                    <p className="font-sketch text-ink">Заказ #{order.id.slice(-6)}</p>
                    <p className="text-sm text-ink-muted">
                      {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                    </p>
                    <p className="text-xs text-moss mt-1">Код выдачи: {getPickupCode(order.id)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-sketch text-ink">{Number(order.total).toLocaleString()} ₽</p>
                    <p className="text-sm text-ink-muted">{orderStatusLabels[order.status] || order.status}</p>
                  </div>
                </div>
              ))}
              <Link href="/orders" className="block text-center text-moss hover:underline text-sm">
                Смотреть все заказы и код выдачи →
              </Link>
            </div>
          )}
        </SketchCard>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/orders">
            <SketchCard hover className="p-6 flex items-center gap-4">
              <ShieldCheck className="w-8 h-8 text-moss" />
              <div>
                <p className="font-serif text-lg text-ink">Заказы</p>
                <p className="text-sm text-ink-muted">Статусы и код выдачи</p>
              </div>
            </SketchCard>
          </Link>
          <Link href="/favorites">
            <SketchCard hover className="p-6 flex items-center gap-4">
              <Heart className="w-8 h-8 text-terra" />
              <div>
                <p className="font-serif text-lg text-ink">Избранное</p>
                <p className="text-sm text-ink-muted">{favorites.length} товаров</p>
              </div>
            </SketchCard>
          </Link>
          <Link href="/cart">
            <SketchCard hover className="p-6 flex items-center gap-4">
              <ShoppingBag className="w-8 h-8 text-moss" />
              <div>
                <p className="font-serif text-lg text-ink">Корзина</p>
                <p className="text-sm text-ink-muted">Оформить заказ</p>
              </div>
            </SketchCard>
          </Link>
        </div>
      </div>
    );
  }

  // Show login form if not logged in
  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <Leaf className="w-12 h-12 text-moss mx-auto mb-4" />
        <h1 className="font-serif text-3xl text-ink mb-2">
          {mode === 'login' ? 'Добро пожаловать' : 'Создать аккаунт'}
        </h1>
        <p className="text-ink-light">
          {mode === 'login' ? 'Войдите, чтобы сохранять избранное и отслеживать заказы' : 'Присоединяйтесь к садовому сообществу Gardenia'}
        </p>
      </div>

      <SketchCard hover={false} className="p-8">
        <div className="flex mb-6 border-b border-ink/10">
          <button
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 pb-3 font-sketch text-xl transition-colors relative ${mode === 'login' ? 'text-moss' : 'text-ink-muted hover:text-ink'}`}
          >
            Вход
            {mode === 'login' && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-moss rounded-full" />}
          </button>
          <button
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 pb-3 font-sketch text-xl transition-colors relative ${mode === 'register' ? 'text-moss' : 'text-ink-muted hover:text-ink'}`}
          >
            Регистрация
            {mode === 'register' && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-moss rounded-full" />}
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-terra/10 border border-terra/30 rounded-sketch-sm text-terra-dark text-sm font-sketch">
            {error}
          </div>
        )}

        <form onSubmit={mode === 'login' ? handleLogin : handleRegister} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm text-ink-light mb-1.5">Имя</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
                  placeholder="Ваше имя"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm text-ink-light mb-1.5">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-ink-light mb-1.5">Пароль</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full pl-10 pr-4 py-3 bg-paper border-[1.5px] border-ink/20 rounded-sketch-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
                placeholder="••••••"
              />
            </div>
          </div>

          <SketchButton type="submit" size="lg" className="w-full justify-center" disabled={loading}>
            {mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
            <ArrowRight className="w-5 h-5" />
          </SketchButton>
        </form>
      </SketchCard>

      <p className="text-center mt-6 text-sm text-ink-muted">
        Продолжая, вы соглашаетесь с{' '}
        <Link href="/terms" className="text-moss hover:underline">условиями использования</Link>
      </p>
    </div>
  );
}
