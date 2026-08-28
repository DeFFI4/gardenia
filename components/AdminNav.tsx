'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Package, ShoppingBag, Users, Settings, Leaf, Palette } from 'lucide-react';

const links = [
  { href: '/admin', label: 'Обзор', icon: BarChart3 },
  { href: '/admin/products', label: 'Товары', icon: Package },
  { href: '/admin/orders', label: 'Заказы', icon: ShoppingBag },
  { href: '/admin/users', label: 'Пользователи', icon: Users },
  { href: '/admin/theme', label: 'Стиль сайта', icon: Palette },
  { href: '/admin/settings', label: 'Настройки и Сезон', icon: Settings },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="w-64 bg-cream border-r-[1.5px] border-ink/10 hidden lg:flex flex-col">
        <div className="p-6 border-b border-ink/10">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-moss" />
            <span className="font-sketch text-xl text-ink">Gardenia Admin</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-sketch-sm font-sketch text-lg transition-colors ${
                  active
                    ? 'bg-moss/10 text-moss border border-moss/20'
                    : 'text-ink hover:bg-ink/5'
                }`}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-ink/10">
          <Link href="/" className="flex items-center gap-2 text-sm text-ink-muted hover:text-moss transition-colors">
            <Settings className="w-4 h-4" />
            Вернуться в магазин
          </Link>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-cream border-t border-ink/10 z-50">
        <nav className="flex justify-around p-2">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex flex-col items-center gap-1 p-2 rounded-sketch-sm text-xs font-sketch ${
                  active ? 'text-moss' : 'text-ink-muted'
                }`}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
