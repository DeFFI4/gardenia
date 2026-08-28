'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SketchCard } from '@/components/sketch/SketchCard';
import { SketchButton } from '@/components/sketch/SketchButton';
import { Package, ShoppingBag, Users, TrendingUp, Plus, Search } from 'lucide-react';

interface Stats {
  totalProducts: number;
  saleProducts: number;
  lowStock: number;
  totalCategories: number;
  totalOrders: number;
  totalUsers: number;
}

export default function AdminPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/products').then((r) => r.json()),
      fetch('/api/admin/orders').then((r) => r.ok ? r.json() : []),
      fetch('/api/admin/users').then((r) => r.ok ? r.json() : []),
    ])
      .then(([productsData, ordersData, usersData]) => {
        setProducts(productsData);
        setStats({
          totalProducts: productsData.length,
          saleProducts: productsData.filter((p: any) => p.sale).length,
          lowStock: productsData.filter((p: any) => p.stock < 5).length,
          totalCategories: new Set(productsData.map((p: any) => p.categoryId)).size,
          totalOrders: ordersData.length,
          totalUsers: usersData.length,
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-2 border-moss border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-serif text-3xl text-ink mb-2">Обзор</h1>
        <p className="text-ink-light">Добро пожаловать в панель управления Gardenia</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SketchCard hover={false} className="p-5">
          <Package className="w-6 h-6 text-moss mb-3" />
          <p className="font-sketch text-3xl text-ink">{stats?.totalProducts || 0}</p>
          <p className="text-sm text-ink-muted">Товаров</p>
        </SketchCard>
        <SketchCard hover={false} className="p-5">
          <ShoppingBag className="w-6 h-6 text-terra mb-3" />
          <p className="font-sketch text-3xl text-ink">{stats?.saleProducts || 0}</p>
          <p className="text-sm text-ink-muted">На скидке</p>
        </SketchCard>
        <SketchCard hover={false} className="p-5">
          <TrendingUp className="w-6 h-6 text-moss mb-3" />
          <p className="font-sketch text-3xl text-ink">{stats?.lowStock || 0}</p>
          <p className="text-sm text-ink-muted">Заканчиваются</p>
        </SketchCard>
        <SketchCard hover={false} className="p-5">
          <Users className="w-6 h-6 text-ink-light mb-3" />
          <p className="font-sketch text-3xl text-ink">{stats?.totalUsers || 0}</p>
          <p className="text-sm text-ink-muted">Пользователей</p>
        </SketchCard>
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3">
        <Link href="/admin/products">
          <SketchButton>
            <Plus className="w-5 h-5" />
            Добавить товар
          </SketchButton>
        </Link>
        <Link href="/admin/categories">
          <SketchButton variant="ghost">
            <Package className="w-5 h-5" />
            Категории ({stats?.totalCategories || 0})
          </SketchButton>
        </Link>
        <Link href="/admin/orders">
          <SketchButton variant="ghost">
            <ShoppingBag className="w-5 h-5" />
            Заказы ({stats?.totalOrders || 0})
          </SketchButton>
        </Link>
        <Link href="/admin/users">
          <SketchButton variant="ghost">
            <Users className="w-5 h-5" />
            Пользователи ({stats?.totalUsers || 0})
          </SketchButton>
        </Link>
      </div>

      {/* Products table */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl text-ink">Товары</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск..."
              className="pl-9 pr-4 py-2 bg-cream border border-ink/20 rounded-sketch-sm text-sm text-ink placeholder:text-ink-muted focus:border-moss focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="bg-cream border-[1.5px] border-ink/15 rounded-sketch overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-paper/50">
                  <th className="text-left px-4 py-3 font-sketch text-ink font-normal">Товар</th>
                  <th className="text-left px-4 py-3 font-sketch text-ink font-normal hidden sm:table-cell">Категория</th>
                  <th className="text-left px-4 py-3 font-sketch text-ink font-normal">Цена</th>
                  <th className="text-left px-4 py-3 font-sketch text-ink font-normal">Остаток</th>
                  <th className="text-left px-4 py-3 font-sketch text-ink font-normal">Статус</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-ink/5 hover:bg-paper/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 bg-linen rounded-sketch-sm overflow-hidden shrink-0">
                          <img src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                        <span className="text-ink truncate max-w-[150px] lg:max-w-[250px]">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ink-muted hidden sm:table-cell">{p.category?.name || '—'}</td>
                    <td className="px-4 py-3 font-sketch text-ink">
                      {p.price.toLocaleString()} ₽
                      {p.oldPrice && (
                        <span className="text-ink-muted line-through ml-2 text-xs">{p.oldPrice.toLocaleString()} ₽</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-ink">{p.stock}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {p.sale && <span className="px-2 py-0.5 bg-terra/10 text-terra text-xs rounded-sketch-sm font-sketch border border-terra/20">Скидка</span>}
                        {p.featured && <span className="px-2 py-0.5 bg-moss/10 text-moss text-xs rounded-sketch-sm font-sketch border border-moss/20">Хит</span>}
                        {p.stock < 5 && <span className="px-2 py-0.5 bg-terra/10 text-terra text-xs rounded-sketch-sm font-sketch border border-terra/20">Мало</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
