'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SketchCard } from '@/components/sketch/SketchCard';
import { ArrowLeft, Package, Clock, CheckCircle, Truck, XCircle, Phone, ShieldCheck } from 'lucide-react';
import { getPickupCode } from '@/lib/orderUtils';

interface Order {
  id: string;
  status: string;
  total: number;
  name: string;
  email: string;
  phone: string;
  comment?: string | null;
  createdAt: string;
  items: {
    id: string;
    quantity: number;
    price: number;
    product: {
      name: string;
      image: string;
    };
  }[];
}

const statusLabels: Record<string, { label: string; color: string; icon: typeof Package }> = {
  PENDING: { label: 'Новый', color: 'bg-terra/10 text-terra border-terra/20', icon: Clock },
  PAID: { label: 'Оплачен', color: 'bg-moss/10 text-moss border-moss/20', icon: CheckCircle },
  PROCESSING: { label: 'В обработке', color: 'bg-terra/10 text-terra border-terra/20', icon: Package },
  SHIPPED: { label: 'Готов к выдаче', color: 'bg-moss/10 text-moss border-moss/20', icon: Truck },
  DELIVERED: { label: 'Выдан', color: 'bg-moss/10 text-moss border-moss/20', icon: CheckCircle },
  CANCELLED: { label: 'Отменён', color: 'bg-ink/5 text-ink-muted border-ink/10', icon: XCircle },
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/orders')
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
    }
  };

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
        <h1 className="font-serif text-3xl text-ink">Заказы</h1>
      </div>

      <div className="space-y-3">
        {orders.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-12 h-12 text-ink-muted mx-auto mb-4" />
            <p className="text-ink-light font-sketch text-xl">Пока нет заказов</p>
            <p className="text-ink-muted text-sm mt-1">Заказы появятся, когда клиенты начнут оформлять покупки</p>
          </div>
        )}

        {orders.map((order) => {
          const s = statusLabels[order.status] || statusLabels.PENDING;
          const Icon = s.icon;
          const pickupCode = getPickupCode(order.id);
          return (
            <SketchCard key={order.id} hover={false} className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-sketch-sm flex items-center justify-center shrink-0 ${s.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-sketch text-lg text-ink">Заказ #{order.id.slice(-6)}</p>
                    <p className="text-sm text-ink-light">{order.name}</p>
                    <p className="inline-flex items-center gap-1.5 text-sm text-ink mt-1 bg-cream border border-ink/10 rounded-sketch-sm px-2 py-1">
                      <Phone className="w-3.5 h-3.5 text-moss" />
                      {order.phone}
                    </p>
                    <p className="text-xs text-ink-muted">{order.email}</p>
                    <p className="text-xs text-ink-muted mt-1">
                      {new Date(order.createdAt).toLocaleDateString('ru-RU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-sketch text-2xl text-ink">{Number(order.total).toLocaleString()} ₽</p>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sketch-sm font-sketch text-sm border mt-2 ${s.color}`}>
                    <Icon className="w-4 h-4" />
                    {s.label}
                  </span>
                  <div className="mt-3 bg-moss/5 border border-moss/20 rounded-sketch-sm p-3">
                    <p className="text-xs text-ink-muted flex items-center justify-end gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-moss" />
                      Код выдачи
                    </p>
                    <p className="font-sketch text-3xl text-moss tracking-widest">{pickupCode}</p>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="border-t border-ink/10 pt-4 mb-4">
                <p className="text-xs text-ink-muted uppercase tracking-wider mb-2">Товары</p>
                <div className="space-y-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative w-8 h-8 bg-linen rounded-sketch-sm overflow-hidden shrink-0">
                        <img src={item.product.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                      </div>
                      <span className="text-sm text-ink flex-1">{item.product.name}</span>
                      <span className="text-sm text-ink-muted">{item.quantity} × {item.price.toLocaleString()} ₽</span>
                    </div>
                  ))}
                </div>
              </div>

              {order.comment && (
                <div className="border-t border-ink/10 pt-4 mb-4">
                  <p className="text-xs text-ink-muted uppercase tracking-wider mb-2">Оплата и комментарий</p>
                  <div className="bg-cream border border-ink/10 rounded-sketch-sm p-3 text-sm text-ink-light whitespace-pre-line">
                    {order.comment}
                  </div>
                </div>
              )}

              {/* Status actions */}
              <div className="flex flex-wrap gap-2">
                {Object.entries(statusLabels).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => updateStatus(order.id, key)}
                    className={`px-3 py-1.5 rounded-sketch-sm text-xs font-sketch border transition-colors ${
                      order.status === key
                        ? val.color
                        : 'bg-paper text-ink-muted border-ink/15 hover:border-moss/30 hover:text-moss'
                    }`}
                  >
                    {val.label}
                  </button>
                ))}
              </div>
            </SketchCard>
          );
        })}
      </div>
    </div>
  );
}
