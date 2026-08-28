'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SketchCard } from '@/components/sketch/SketchCard';
import { SketchButton } from '@/components/sketch/SketchButton';
import { Plus, Search, Trash2, ArrowLeft, Edit2, Eye } from 'lucide-react';
import { ProductForm } from '@/components/ProductForm';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string | null;
  price: number;
  oldPrice: number | null;
  stock: number;
  image: string;
  images: string[];
  imageAlts: string[];
  featured: boolean;
  sale: boolean;
  isDraft: boolean;
  status: string;
  description: string;
  shortDescription: string | null;
  categoryId: string;
  category?: Category;
  plantHeight: number | null;
  potDiameter: number | null;
  bloomingSeason: string[];
  flowerColors: string[];
  lighting: string | null;
  frostHardiness: boolean | null;
  frostTemperature: number | null;
  watering: string | null;
  soilType: string | null;
  growthSpeed: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const [prodRes, catRes] = await Promise.all([
      fetch('/api/admin/products'),
      fetch('/api/categories'),
    ]);
    if (prodRes.ok) setProducts(await prodRes.json());
    if (catRes.ok) setCategories(await catRes.json());
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleProductSave = async (formData: any) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowForm(false);
        fetchData();
      } else {
        const error = await res.json();
        alert(`Ошибка создания товара: ${error.message || error.error || 'Неизвестная ошибка'}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Ошибка при сохранении товара');
    }
  };

  const handleProductUpdate = async (formData: any) => {
    if (!editingProduct) return;
    
    try {
      const res = await fetch(`/api/products/${editingProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setEditingProduct(null);
        fetchData();
      } else {
        const error = await res.json();
        alert(`Ошибка обновления товара: ${error.message || error.error || 'Неизвестная ошибка'}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Ошибка при обновлении товара');
    }
  };

  const handleProductDraft = async (formData: any) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowForm(false);
        fetchData();
        alert('Товар сохранён как черновик');
      } else {
        const error = await res.json();
        alert(`Ошибка сохранения черновика: ${error.message || error.error || 'Неизвестная ошибка'}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Ошибка при сохранении черновика');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить товар?')) return;
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (res.ok) fetchData();
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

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
    <div className="space-y-8">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <Link href="/admin" className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-moss transition-colors mb-2">
            <ArrowLeft className="w-4 h-4" /> Назад
          </Link>
          <h1 className="font-serif text-3xl text-ink">Товары</h1>
          <p className="text-sm text-ink-muted mt-1">Всего товаров: {products.length}</p>
        </div>
        <div className="flex gap-3">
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
          <SketchButton onClick={() => setShowForm(!showForm)}>
            <Plus className="w-5 h-5" />
            {showForm ? 'Скрыть' : 'Добавить'}
          </SketchButton>
        </div>
      </div>

      {showForm && (
        <SketchCard hover={false} className="p-6">
          <ProductForm
            categories={categories}
            onClose={handleCloseForm}
            onSave={editingProduct ? handleProductUpdate : handleProductSave}
            onDraft={handleProductDraft}
            initialData={editingProduct ? {
              name: editingProduct.name,
              sku: editingProduct.sku || '',
              categoryId: editingProduct.categoryId,
              status: editingProduct.status,
              price: editingProduct.price.toString(),
              oldPrice: editingProduct.oldPrice?.toString() || '',
              stock: editingProduct.stock.toString(),
              shortDescription: editingProduct.shortDescription || '',
              description: editingProduct.description,
              plantHeight: editingProduct.plantHeight?.toString() || '',
              potDiameter: editingProduct.potDiameter?.toString() || '',
              bloomingSeason: editingProduct.bloomingSeason || [],
              flowerColors: editingProduct.flowerColors || [],
              lighting: editingProduct.lighting || '',
              frostHardiness: editingProduct.frostHardiness || false,
              frostTemperature: editingProduct.frostTemperature?.toString() || '',
              watering: editingProduct.watering || '',
              soilType: editingProduct.soilType || '',
              growthSpeed: editingProduct.growthSpeed || '',
              images: editingProduct.images,
              imageAlts: editingProduct.imageAlts,
              slug: editingProduct.slug,
              metaTitle: editingProduct.metaTitle || '',
              metaDescription: editingProduct.metaDescription || '',
              isDraft: editingProduct.isDraft,
              featured: editingProduct.featured,
              sale: editingProduct.sale,
            } : undefined}
          />
        </SketchCard>
      )}

      <div className="bg-cream border-[1.5px] border-ink/15 rounded-sketch overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink/10 bg-paper/50">
                <th className="text-left px-4 py-3 font-sketch">Товар</th>
                <th className="text-left px-4 py-3 font-sketch hidden md:table-cell">Категория</th>
                <th className="text-left px-4 py-3 font-sketch">Цена</th>
                <th className="text-left px-4 py-3 font-sketch">Остаток</th>
                <th className="text-left px-4 py-3 font-sketch hidden lg:table-cell">Статус</th>
                <th className="text-right px-4 py-3 font-sketch">Действия</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-ink/5 hover:bg-paper/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 bg-linen rounded-sketch-sm overflow-hidden shrink-0">
                        <Image src={p.image} alt={p.name} fill className="object-cover" sizes="40px" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-ink truncate max-w-[200px]">{p.name}</span>
                        {p.isDraft && <span className="text-xs text-ink-muted">черновик</span>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-muted hidden md:table-cell">{p.category?.name || '—'}</td>
                  <td className="px-4 py-3 font-sketch text-ink">
                    {p.price.toLocaleString()} ₽
                    {p.oldPrice && <span className="text-ink-muted line-through ml-2 text-xs">{p.oldPrice.toLocaleString()} ₽</span>}
                  </td>
                  <td className="px-4 py-3 text-ink">{p.stock}</td>
                  <td className="px-4 py-3 text-ink-muted hidden lg:table-cell text-xs">
                    {p.isDraft ? '📋 Черновик' : p.featured ? '⭐ Избранный' : '📦 Опубликован'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/product/${p.slug}`} target="_blank">
                        <button
                          className="p-2 text-ink-muted hover:text-moss hover:bg-moss/10 rounded-sketch-sm transition-colors"
                          title="Просмотр на сайте"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </Link>
                      <button
                        onClick={() => handleEdit(p)}
                        className="p-2 text-ink-muted hover:text-moss hover:bg-moss/10 rounded-sketch-sm transition-colors"
                        title="Редактировать"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-2 text-ink-muted hover:text-terra hover:bg-terra/10 rounded-sketch-sm transition-colors"
                        title="Удалить"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
