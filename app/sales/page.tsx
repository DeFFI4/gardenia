import { Metadata } from 'next';
import { Timer, Tag, Clock, ArrowRight } from 'lucide-react';
import { SketchCard } from '@/components/sketch/SketchCard';
import { ProductCard } from '@/components/ProductCard';
import Link from 'next/link';
import { getAllProducts } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Акции и скидки — Gardenia',
  description: 'Сезонные распродажи садового центра Gardenia. Скидки до 30% на рассаду, суккуленты и садовый инвентарь.',
  keywords: ['акции', 'скидки', 'распродажа', 'садовый центр', 'растения дешево'],
};

export default async function SalesPage() {
  const allProducts = await getAllProducts();
  const saleProducts = allProducts.filter((p) => p.sale);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero banner */}
      <div className="relative mb-12 bg-terra/5 border-[1.5px] border-terra/30 rounded-sketch-lg p-8 lg:p-12 overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-terra/15 border border-terra/30 rounded-sketch-sm mb-4">
              <Timer className="w-4 h-4 text-terra" />
              <span className="font-sketch text-sm text-terra-dark">Акция действует весь сезон</span>
            </div>
            <h1 className="font-serif text-4xl lg:text-5xl text-ink mb-3">
              Сезонная <span className="text-terra italic">распродажа</span>
            </h1>
            <p className="text-ink-light text-lg max-w-xl">
              Скидки до 30% на рассады, суккуленты и садовый инвентарь. Успейте подготовиться к сезону!
            </p>
          </div>
        </div>
      </div>

      {saleProducts.length === 0 ? (
        <div className="text-center py-20">
          <Clock className="w-12 h-12 text-ink-muted mx-auto mb-4" />
          <h2 className="font-sketch text-2xl text-ink mb-2">Пока нет акций</h2>
          <p className="text-ink-light mb-6">Загляните позже — сезонные скидки обновляются</p>
          <Link href="/catalog">
            <span className="inline-flex items-center gap-2 font-sketch text-moss hover:text-moss-dark transition-colors border-b-2 border-moss/30 hover:border-moss pb-1">
              В каталог <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {saleProducts.map((product) => (
            <div key={product.id} className="transition-transform hover:-translate-y-1 duration-300">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
