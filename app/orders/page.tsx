'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, CheckCircle, Clock, Package, ShieldCheck, ShoppingBag, Truck, XCircle } from 'lucide-react';
import { SketchButton } from '@/components/sketch/SketchButton';
import { SketchCard } from '@/components/sketch/SketchCard';
import { getPickupCode, orderStatusLabels } from '@/lib/orderUtils';

type Order = {
  id: string;
  status: string;
  total: number | string;
  createdAt: string;
  items: {
    id: string;
    quantity: number;
    price: number | string;
    product: {
      name: string;
      image: string;
    };
  }[];
};

const statusStyles: Record<string, { color: string; icon: typeof Package; hint: string }> = {
  PENDING: {
    color: 'bg-terra/10 text-terra border-terra/20',
    icon: Clock,
    hint: 'Заказ принят, ждёт проверки предоплаты.',
  },
  PAID: {
    color: 'bg-moss/10 text-moss border-moss/20',
    icon: CheckCircle,
    hint: 'Предоплата проверена, заказ скоро начнут собирать.',
  },
  PROCESSING: {
    color: 'bg-terra/10 text-terra border-terra/20',
    icon: Package,
    hint: 'Заказ собирают в садовом центре.',
  },
  SHIPPED: {
    color: 'bg-moss/10 text-moss border-moss/20',
    icon: Truck,
    hint: 'Можно приезжать за заказом и назвать код выдачи.',
  },
  DELIVERED: {
    color: 'bg-moss/10 text-moss border-moss/20',
    icon: CheckCircle,
    hint: 'Заказ уже выдан.',
  },
  CANCELLED: {
    color: 'bg-ink/5 text-ink-muted border-ink/10',
    icon: XCircle,
    hint: 'Заказ отменён.',
  },
};

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session?.user) {
      setLoading(false);
      return;
    }

    fetch('/api/orders')
      .then((res) => (res.ok ? res.json() : []))
      .then(setOrders)
      .finally(() => setLoading(false));
  }, [session, status]);

  if (status === 'loading' || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-2 border-moss border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-12 h-12 text-moss mx-auto mb-4" />
        <h1 className="font-serif text-3xl text-ink mb-3">Войдите в аккаунт</h1>
        <p className="text-ink-light mb-8">Заказы и код выдачи доступны только в личном кабинете.</p>
        <Link href="/account">
          <SketchButton size="lg">Войти</SketchButton>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Link href="/account" className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-moss transition-colors mb-4">
        <ArrowLeft className="w-4 h-4" />
        В профиль
      </Link>
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-ink mb-2">Мои заказы</h1>
        <p className="text-ink-light">Здесь видно статус заказа и код, который нужно назвать при выдаче.</p>
      </div>

      {orders.length === 0 ? (
        <SketchCard hover={false} className="p-10 text-center">
          <ShoppingBag className="w-12 h-12 text-ink-muted mx-auto mb-4" />
          <p className="font-sketch text-2xl text-ink mb-2">Заказов пока нет</p>
          <p className="text-ink-light mb-6">Когда оформите покупку, она появится здесь.</p>
          <Link href="/catalog">
            <SketchButton>В каталог</SketchButton>
          </Link>
        </SketchCard>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const statusInfo = statusStyles[order.status] || statusStyles.PENDING;
            const Icon = statusInfo.icon;
            const pickupCode = getPickupCode(order.id);

            return (
              <SketchCard key={order.id} hover={false} className="p-5">
                <div className="flex flex-col lg:flex-row gap-5 justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <p className="font-sketch text-xl text-ink">Заказ #{order.id.slice(-6)}</p>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sketch-sm font-sketch text-sm border ${statusInfo.color}`}>
                        <Icon className="w-4 h-4" />
                        {orderStatusLabels[order.status] || order.status}
                      </span>
                    </div>
                    <p className="text-sm text-ink-muted mb-3">
                      {new Date(order.createdAt).toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                    <p className="text-sm text-ink-light mb-4">{statusInfo.hint}</p>

                    <div className="space-y-2">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3">
                          <div className="relative w-10 h-10 bg-linen rounded-sketch-sm overflow-hidden shrink-0">
                            <Image src={item.product.image} alt="" fill className="object-cover" sizes="40px" />
                          </div>
                          <span className="text-sm text-ink flex-1">{item.product.name}</span>
                          <span className="text-sm text-ink-muted">{item.quantity} x {Number(item.price).toLocaleString()} ₽</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:w-64 space-y-3">
                    <div className="bg-moss/5 border border-moss/20 rounded-sketch p-4 text-center">
                      <ShieldCheck className="w-6 h-6 text-moss mx-auto mb-2" />
                      <p className="text-xs text-ink-muted mb-1">Код для выдачи</p>
                      <p className="font-sketch text-4xl text-moss tracking-widest">{pickupCode}</p>
                      <p className="text-xs text-ink-light mt-2">Назовите этот код продавцу при получении.</p>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm text-ink-light">Итого</span>
                      <span className="font-sketch text-2xl text-ink">{Number(order.total).toLocaleString()} ₽</span>
                    </div>
                  </div>
                </div>
              </SketchCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
