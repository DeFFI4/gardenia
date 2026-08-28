'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SketchCard } from '@/components/sketch/SketchCard';
import { ArrowLeft, ShieldCheck, User, Users } from 'lucide-react';

interface AdminUser {
  id: string;
  name: string | null;
  email: string;
  role: string;
  image: string | null;
  _count: { orders: number };
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/users')
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-2 border-moss border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-moss transition-colors mb-2">
          <ArrowLeft className="w-4 h-4" /> Назад
        </Link>
        <h1 className="font-serif text-3xl text-ink">Пользователи</h1>
      </div>

      <div className="bg-cream border-[1.5px] border-ink/15 rounded-sketch overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink/10 bg-paper/50">
                <th className="text-left px-4 py-3 font-sketch">Имя</th>
                <th className="text-left px-4 py-3 font-sketch">Email</th>
                <th className="text-left px-4 py-3 font-sketch">Роль</th>
                <th className="text-left px-4 py-3 font-sketch">Заказы</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center text-ink-light">
                    <Users className="w-10 h-10 mx-auto mb-3 text-ink-muted" />
                    <p className="font-sketch text-lg">Пока нет пользователей</p>
                  </td>
                </tr>
              )}
              {users.map((u) => (
                <tr key={u.id} className="border-b border-ink/5 hover:bg-paper/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-paper border border-ink/20 rounded-sketch-sm flex items-center justify-center">
                        <User className="w-4 h-4 text-ink-muted" />
                      </div>
                      <span className="text-ink">{u.name || 'Без имени'}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-muted">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sketch-sm font-sketch text-xs border ${
                      u.role === 'ADMIN'
                        ? 'bg-terra/10 text-terra border-terra/20'
                        : 'bg-moss/10 text-moss border-moss/20'
                    }`}>
                      {u.role === 'ADMIN' && <ShieldCheck className="w-3 h-3" />}
                      {u.role === 'ADMIN' ? 'Админ' : 'Пользователь'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-ink">{u._count.orders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
