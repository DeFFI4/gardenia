'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SketchCard } from '@/components/sketch/SketchCard';
import { SketchButton } from '@/components/sketch/SketchButton';
import { Plus, Search, Trash2, ArrowLeft, Edit2, FolderTree } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  _count: { products: number };
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    image: '',
  });

  const fetchCategories = async () => {
    setLoading(true);
    const res = await fetch('/api/categories');
    if (res.ok) setCategories(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingCategory ? 'PUT' : 'POST';
    const url = editingCategory ? `/api/categories/${editingCategory.id}` : '/api/categories';
    
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setShowForm(false);
      setEditingCategory(null);
      setFormData({ name: '', slug: '', description: '', image: '' });
      fetchCategories();
    } else {
      alert('Ошибка сохранения категории');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить категорию? Все товары в этой категории будут потеряны.')) return;
    const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
    if (res.ok) fetchCategories();
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description || '',
      image: category.image || '',
    });
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCategory(null);
    setFormData({ name: '', slug: '', description: '', image: '' });
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^а-яёa-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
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
          <h1 className="font-serif text-3xl text-ink">Категории</h1>
          <p className="text-sm text-ink-muted mt-1">Всего категорий: {categories.length}</p>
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
          <h2 className="font-serif text-xl text-ink mb-4">
            {editingCategory ? 'Редактировать категорию' : 'Новая категория'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-ink mb-1">Название*</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value, slug: generateSlug(e.target.value) })}
                placeholder="Например: Комнатные растения"
                className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-ink mb-1">Slug (URL)</label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="komnatnye-rasteniya"
                className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-ink mb-1">Описание</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Описание категории"
                rows={3}
                className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none resize-none"
              />
            </div>
            <div>
              <label className="block text-sm text-ink mb-1">URL изображения</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="https://..."
                className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
              />
            </div>
            <div className="flex gap-3">
              <SketchButton type="submit">
                {editingCategory ? 'Сохранить' : 'Создать'}
              </SketchButton>
              <SketchButton type="button" variant="ghost" onClick={handleCloseForm}>
                Отмена
              </SketchButton>
            </div>
          </form>
        </SketchCard>
      )}

      {categories.length === 0 ? (
        <SketchCard hover={false} className="p-12 text-center">
          <FolderTree className="w-12 h-12 text-ink-muted mx-auto mb-4" />
          <p className="text-ink-light font-sketch text-xl">Нет категорий</p>
          <p className="text-ink-muted text-sm mt-1">Создайте первую категорию для организации товаров</p>
        </SketchCard>
      ) : (
        <div className="bg-cream border-[1.5px] border-ink/15 rounded-sketch overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-paper/50">
                  <th className="text-left px-4 py-3 font-sketch">Категория</th>
                  <th className="text-left px-4 py-3 font-sketch">Slug</th>
                  <th className="text-left px-4 py-3 font-sketch">Товаров</th>
                  <th className="text-right px-4 py-3 font-sketch">Действия</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b border-ink/5 hover:bg-paper/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {c.image && (
                          <div className="relative w-10 h-10 bg-linen rounded-sketch-sm overflow-hidden shrink-0">
                            <Image src={c.image} alt={c.name} fill className="object-cover" sizes="40px" />
                          </div>
                        )}
                        <div className="flex flex-col">
                          <span className="text-ink font-medium">{c.name}</span>
                          {c.description && (
                            <span className="text-xs text-ink-muted truncate max-w-[200px]">{c.description}</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ink-muted font-mono text-xs">{c.slug}</td>
                    <td className="px-4 py-3 text-ink">{c._count.products}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(c)}
                          className="p-2 text-ink-muted hover:text-moss hover:bg-moss/10 rounded-sketch-sm transition-colors"
                          title="Редактировать"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="p-2 text-ink-muted hover:text-terra hover:bg-terra/10 rounded-sketch-sm transition-colors"
                          title="Удалить"
                          disabled={c._count.products > 0}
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
      )}
    </div>
  );
}
