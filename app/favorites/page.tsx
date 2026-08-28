'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useShopStore } from '@/lib/store';
import { SketchCard } from '@/components/sketch/SketchCard';
import { SketchButton } from '@/components/sketch/SketchButton';
import { Heart, ShoppingBasket, X, ArrowRight } from 'lucide-react';

export default function FavoritesPage() {
  const { favorites, toggleFavorite, addToCart } = useShopStore();

  if (favorites.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="max-w-md mx-auto">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="mx-auto mb-6 text-ink-muted">
            <path d="M40 68C40 68 16 56 16 32C16 16 24 8 40 8C56 8 64 16 64 32C64 56 40 68 40 68Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            <path d="M40 68V24M40 24C32 32 24 40 24 40M40 24C48 32 56 40 56 40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h1 className="font-sketch text-3xl text-ink mb-3">Избранное пусто</h1>
          <p className="text-ink-light mb-8">Сохраняйте понравившиеся растения, чтобы не потерять их среди зелёной красоты.</p>
          <Link href="/catalog">
            <SketchButton size="lg">
              <ArrowRight className="w-5 h-5" />
              В каталог
            </SketchButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl text-ink mb-2">Избранное</h1>
      <p className="text-ink-light mb-10">{favorites.length} {favorites.length === 1 ? 'товар' : favorites.length < 5 ? 'товара' : 'товаров'}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {favorites.map((item) => (
          <SketchCard key={item.id} className="overflow-hidden group h-full flex flex-col">
            <Link href={`/product/${item.slug}`} className="relative aspect-square bg-linen overflow-hidden block">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="25vw"
              />
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleFavorite(item);
                }}
                className="absolute top-3 right-3 p-2 bg-terra text-cream border border-ink rounded-sketch-sm hover:bg-terra-dark transition-colors shadow-sketch"
              >
                <Heart className="w-4 h-4 fill-current" />
              </button>
            </Link>

            <div className="p-5 flex-1 flex flex-col">
              <Link href={`/product/${item.slug}`}>
                <h3 className="font-serif text-lg text-ink group-hover:text-moss transition-colors mb-2">{item.name}</h3>
              </Link>
              <div className="mt-auto flex items-center justify-between pt-3 border-t border-ink/10">
                <span className="font-sketch text-xl text-ink">{item.price.toLocaleString()} ₽</span>
                <button
                  onClick={() =>
                    addToCart({
                      id: item.id,
                      name: item.name,
                      slug: item.slug,
                      price: item.price,
                      image: item.image,
                    })
                  }
                  className="p-2.5 bg-moss text-cream border border-ink rounded-sketch-sm hover:bg-moss-light transition-colors shadow-sketch hover:shadow-sketch-hover"
                >
                  <ShoppingBasket className="w-4 h-4" />
                </button>
              </div>
            </div>
          </SketchCard>
        ))}
      </div>
    </div>
  );
}
