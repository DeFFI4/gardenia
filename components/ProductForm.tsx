'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  ChevronDown,
  Upload,
  X,
  AlertCircle,
  Check,
  Eye,
  Save,
  ArrowLeft,
} from 'lucide-react';
import { SketchCard } from '@/components/sketch/SketchCard';
import { SketchButton } from '@/components/sketch/SketchButton';
import Image from 'next/image';

interface ProductFormData {
  // Basic info
  name: string;
  sku: string;
  categoryId: string;
  status: string;

  // Pricing
  price: string;
  oldPrice: string;

  // Stock
  stock: string;

  // Descriptions
  shortDescription: string;
  description: string;

  // Plant characteristics
  plantHeight: string;
  potDiameter: string;
  bloomingSeason: string[];
  flowerColors: string[];
  lighting: string;
  frostHardiness: boolean;
  frostTemperature: string;
  watering: string;
  soilType: string;
  growthSpeed: string;

  // Images
  images: string[];
  imageAlts: string[];

  // SEO
  slug: string;
  metaTitle: string;
  metaDescription: string;

  // Meta
  isDraft: boolean;
  featured: boolean;
  sale: boolean;
}

type ProductSubmitData = Omit<
  ProductFormData,
  'price' | 'oldPrice' | 'stock' | 'plantHeight' | 'potDiameter' | 'frostTemperature'
> & {
  price: number;
  oldPrice?: number;
  stock: number;
  plantHeight?: number;
  potDiameter?: number;
  frostTemperature?: number;
};

const REQUIRED_FIELDS = ['name', 'categoryId', 'price', 'stock', 'shortDescription', 'description', 'images'];
const SEASONS = ['Весна', 'Лето', 'Осень', 'Зима'];
const COLORS = ['Красный', 'Белый', 'Розовый', 'Жёлтый', 'Фиолетовый', 'Оранжевый', 'Зелёный', 'Голубой'];
const LIGHTING = ['Солнце', 'Полутень', 'Тень'];
const WATERING = ['Частый', 'Умеренный', 'Редкий'];
const GROWTH_SPEED = ['Медленный', 'Умеренный', 'Быстрый'];

interface Section {
  id: string;
  title: string;
  icon: string;
  completed: boolean;
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface ProductFormProps {
  onClose: () => void;
  onSave?: (product: ProductSubmitData) => void;
  onDraft?: (product: ProductSubmitData) => void;
  categories: Category[];
  initialData?: Partial<ProductFormData>;
}

export function ProductForm({
  onClose,
  onSave,
  onDraft,
  categories,
  initialData = {},
}: ProductFormProps) {
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    sku: '',
    categoryId: '',
    status: 'in_stock',
    price: '',
    oldPrice: '',
    stock: '',
    shortDescription: '',
    description: '',
    plantHeight: '',
    potDiameter: '',
    bloomingSeason: [],
    flowerColors: [],
    lighting: '',
    frostHardiness: false,
    frostTemperature: '',
    watering: '',
    soilType: '',
    growthSpeed: '',
    images: [],
    imageAlts: [],
    slug: '',
    metaTitle: '',
    metaDescription: '',
    isDraft: false,
    featured: false,
    sale: false,
    ...initialData,
  });

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    basic: true,
    description: false,
    characteristics: false,
    photos: false,
    seo: false,
  });

  const [previewMode, setPreviewMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Calculate progress (only required fields)
  const optionalFields = new Set([
    'sku', 'slug', 'oldPrice', 'plantHeight', 'potDiameter',
    'bloomingSeason', 'flowerColors', 'lighting', 'frostHardiness',
    'frostTemperature', 'watering', 'soilType', 'growthSpeed',
    'metaTitle', 'metaDescription', 'imageAlts', 'featured', 'sale', 'isDraft'
  ]);

  const requiredForProgress = Object.entries(formData)
    .filter(([key]) => !optionalFields.has(key))
    .filter(([key, value]) => {
      if (typeof value === 'string') return value.trim() !== '';
      if (Array.isArray(value)) return value.length > 0;
      return value !== null && value !== false;
    }).length;

  const totalRequired = Object.keys(formData).filter(k => !optionalFields.has(k)).length;
  const progress = totalRequired > 0 ? Math.round((requiredForProgress / totalRequired) * 100) : 0;

  // Auto-generate slug from name
  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^а-яёa-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  // Auto-generate SKU
  const generateSku = () => {
    const date = new Date();
    const random = Math.random().toString(36).substr(2, 9).toUpperCase();
    return `SKU-${date.getFullYear()}${date.getMonth() + 1}${date.getDate()}-${random}`;
  };

  const handleNameChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      name: value,
      slug: generateSlug(value),
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, result],
          imageAlts: [...prev.imageAlts, ''],
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
      imageAlts: prev.imageAlts.filter((_, i) => i !== index),
    }));
  };

  const updateImageAlt = (index: number, alt: string) => {
    setFormData((prev) => ({
      ...prev,
      imageAlts: prev.imageAlts.map((a, i) => (i === index ? alt : a)),
    }));
  };

  const toggleSeason = (season: string) => {
    setFormData((prev) => ({
      ...prev,
      bloomingSeason: prev.bloomingSeason.includes(season)
        ? prev.bloomingSeason.filter((s) => s !== season)
        : [...prev.bloomingSeason, season],
    }));
  };

  const toggleColor = (color: string) => {
    setFormData((prev) => ({
      ...prev,
      flowerColors: prev.flowerColors.includes(color)
        ? prev.flowerColors.filter((c) => c !== color)
        : [...prev.flowerColors, color],
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Название обязательно';
    if (!formData.categoryId) newErrors.categoryId = 'Выберите категорию';
    if (!formData.price) newErrors.price = 'Цена обязательна';
    if (!formData.stock) newErrors.stock = 'Укажите количество';
    if (!formData.shortDescription.trim())
      newErrors.shortDescription = 'Краткое описание обязательно';
    if (!formData.description.trim())
      newErrors.description = 'Полное описание обязательно';
    if (formData.images.length === 0)
      newErrors.images = 'Добавьте хотя бы одно фото';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async (asDraft: boolean = false) => {
    if (!asDraft && !validateForm()) return;

    setLoading(true);
    try {
      // Auto-generate slug if not provided
      const slug = formData.slug || generateSlug(formData.name);

      const productData = {
        ...formData,
        slug: slug,
        isDraft: asDraft,
        price: parseFloat(formData.price),
        oldPrice: formData.oldPrice ? parseFloat(formData.oldPrice) : undefined,
        stock: parseInt(formData.stock, 10),
        plantHeight: formData.plantHeight ? parseInt(formData.plantHeight, 10) : undefined,
        potDiameter: formData.potDiameter ? parseInt(formData.potDiameter, 10) : undefined,
        frostTemperature: formData.frostTemperature ? parseInt(formData.frostTemperature, 10) : undefined,
      };

      if (asDraft) {
        onDraft?.(productData);
      } else {
        onSave?.(productData);
      }

      setTimeout(() => {
        setLoading(false);
        onClose();
      }, 500);
    } catch (error) {
      console.error('Ошибка сохранения:', error);
      setLoading(false);
    }
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  if (previewMode) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <SketchCard className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl text-ink">Предпросмотр товара</h2>
            <button
              onClick={() => setPreviewMode(false)}
              className="p-2 hover:bg-cream rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Product Image */}
            <div className="flex items-center justify-center bg-cream rounded-lg overflow-hidden h-64">
              {formData.images[0] ? (
                <Image
                  src={formData.images[0]}
                  alt={formData.imageAlts[0] || formData.name}
                  width={300}
                  height={300}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="text-ink-muted text-sm">Нет изображения</div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-4">
              <div>
                <p className="text-sm text-ink-muted">Название</p>
                <h1 className="font-serif text-2xl text-ink">{formData.name}</h1>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl text-moss">{formData.price}₽</span>
                {formData.oldPrice && (
                  <span className="text-sm text-ink-muted line-through">
                    {formData.oldPrice}₽
                  </span>
                )}
              </div>

              <div>
                <p className="text-sm text-ink-muted">Статус</p>
                <p className="text-ink capitalize">{formData.status}</p>
              </div>

              <div>
                <p className="text-sm text-ink-muted">Краткое описание</p>
                <p className="text-ink">{formData.shortDescription}</p>
              </div>

              {formData.flowerColors.length > 0 && (
                <div>
                  <p className="text-sm text-ink-muted">Цвета цветков</p>
                  <p className="text-ink">{formData.flowerColors.join(', ')}</p>
                </div>
              )}

              {formData.lighting && (
                <div>
                  <p className="text-sm text-ink-muted">Освещение</p>
                  <p className="text-ink">{formData.lighting}</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-ink/10">
            <p className="text-sm text-ink-muted mb-2">Полное описание</p>
            <p className="text-ink text-sm leading-relaxed whitespace-pre-wrap">
              {formData.description}
            </p>
          </div>

          <div className="mt-6 flex gap-3">
            <SketchButton
              onClick={() => setPreviewMode(false)}
              variant="ghost"
            >
              Назад к редактированию
            </SketchButton>
          </div>
        </SketchCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-sketch text-sm text-ink">Заполнено информации</h3>
          <span className="font-sketch text-sm text-moss">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-cream rounded-full overflow-hidden">
          <div
            className="h-full bg-moss transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Form Sections */}
      <div className="space-y-4">
        {/* Basic Information */}
        <FormSection
          title="Основная информация"
          expanded={expandedSections.basic}
          onToggle={() => toggleSection('basic')}
          icon="📋"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Название товара*"
                error={errors.name}
                required
              >
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="например: Роза 'Английская Королева'"
                  className={`w-full px-4 py-2 bg-paper border rounded-sketch-sm text-ink focus:outline-none transition-colors ${
                    errors.name
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-ink/20 focus:border-moss'
                  }`}
                />
              </FormField>

              <FormField label="Артикул" hint="Автогенерация при оставлении пусто">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    placeholder="или введите вручную"
                    className="flex-1 px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, sku: generateSku() })}
                    className="px-3 py-2 bg-moss/10 text-moss hover:bg-moss/20 rounded-sketch-sm transition-colors text-sm"
                  >
                    Генерация
                  </button>
                </div>
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Категория*"
                error={errors.categoryId}
                required
              >
                <select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className={`w-full px-4 py-2 bg-paper border rounded-sketch-sm text-ink focus:outline-none transition-colors ${
                    errors.categoryId
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-ink/20 focus:border-moss'
                  }`}
                >
                  <option value="">Выберите категорию...</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Статус" hint="Наличие товара">
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                >
                  <option value="in_stock">В наличии</option>
                  <option value="under_order">Под заказ</option>
                  <option value="out_of_stock">Нет в наличии</option>
                </select>
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormField
                label="Цена*"
                error={errors.price}
                required
              >
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="0.00"
                  className={`w-full px-4 py-2 bg-paper border rounded-sketch-sm text-ink focus:outline-none transition-colors ${
                    errors.price
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-ink/20 focus:border-moss'
                  }`}
                />
              </FormField>

              <FormField label="Цена со скидкой" hint="Оставить пусто если нет">
                <input
                  type="number"
                  step="0.01"
                  value={formData.oldPrice}
                  onChange={(e) => setFormData({ ...formData, oldPrice: e.target.value })}
                  placeholder="0.00"
                  className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                />
              </FormField>

              <FormField
                label="Количество на складе*"
                error={errors.stock}
                required
              >
                <input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  placeholder="0"
                  className={`w-full px-4 py-2 bg-paper border rounded-sketch-sm text-ink focus:outline-none transition-colors ${
                    errors.stock
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-ink/20 focus:border-moss'
                  }`}
                />
              </FormField>
            </div>

            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 rounded border-ink/20"
                />
                <span className="text-sm text-ink">Избранный товар</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.sale}
                  onChange={(e) => setFormData({ ...formData, sale: e.target.checked })}
                  className="w-4 h-4 rounded border-ink/20"
                />
                <span className="text-sm text-ink">На распродаже</span>
              </label>
            </div>
          </div>
        </FormSection>

        {/* Description */}
        <FormSection
          title="Описание"
          expanded={expandedSections.description}
          onToggle={() => toggleSection('description')}
          icon="📝"
        >
          <div className="space-y-4">
            <FormField
              label="Краткое описание* (1–2 предложения)"
              error={errors.shortDescription}
              required
            >
              <textarea
                value={formData.shortDescription}
                onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                placeholder="Будет показываться на карточке товара"
                rows={2}
                className={`w-full px-4 py-2 bg-paper border rounded-sketch-sm text-ink focus:outline-none transition-colors resize-none ${
                  errors.shortDescription
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-ink/20 focus:border-moss'
                }`}
              />
            </FormField>

            <FormField
              label="Полное описание*"
              error={errors.description}
              required
            >
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Подробное описание товара"
                rows={6}
                className={`w-full px-4 py-2 bg-paper border rounded-sketch-sm text-ink focus:outline-none transition-colors resize-none ${
                  errors.description
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-ink/20 focus:border-moss'
                }`}
              />
            </FormField>
          </div>
        </FormSection>

        {/* Plant Characteristics */}
        <FormSection
          title="Характеристики растения"
          expanded={expandedSections.characteristics}
          onToggle={() => toggleSection('characteristics')}
          icon="🌿"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Высота взрослого растения (см)">
                <input
                  type="number"
                  value={formData.plantHeight}
                  onChange={(e) => setFormData({ ...formData, plantHeight: e.target.value })}
                  placeholder="например: 50"
                  className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                />
              </FormField>

              <FormField label="Диаметр горшка (см)">
                <input
                  type="number"
                  value={formData.potDiameter}
                  onChange={(e) => setFormData({ ...formData, potDiameter: e.target.value })}
                  placeholder="например: 15"
                  className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                />
              </FormField>
            </div>

            <FormField label="Сезон цветения">
              <div className="flex flex-wrap gap-2">
                {SEASONS.map((season) => (
                  <button
                    key={season}
                    type="button"
                    onClick={() => toggleSeason(season)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      formData.bloomingSeason.includes(season)
                        ? 'bg-moss text-white'
                        : 'bg-cream text-ink hover:bg-ink/5'
                    }`}
                  >
                    {season}
                  </button>
                ))}
              </div>
            </FormField>

            <FormField label="Цвет цветков">
              <div className="flex flex-wrap gap-2">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => toggleColor(color)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      formData.flowerColors.includes(color)
                        ? 'bg-moss text-white'
                        : 'bg-cream text-ink hover:bg-ink/5'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Освещение">
                <select
                  value={formData.lighting}
                  onChange={(e) => setFormData({ ...formData, lighting: e.target.value })}
                  className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                >
                  <option value="">Выберите...</option>
                  {LIGHTING.map((light) => (
                    <option key={light} value={light}>{light}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Полив">
                <select
                  value={formData.watering}
                  onChange={(e) => setFormData({ ...formData, watering: e.target.value })}
                  className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                >
                  <option value="">Выберите...</option>
                  {WATERING.map((water) => (
                    <option key={water} value={water}>{water}</option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Тип почвы">
                <input
                  type="text"
                  value={formData.soilType}
                  onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                  placeholder="например: Плодородная"
                  className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                />
              </FormField>

              <FormField label="Скорость роста">
                <select
                  value={formData.growthSpeed}
                  onChange={(e) => setFormData({ ...formData, growthSpeed: e.target.value })}
                  className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                >
                  <option value="">Выберите...</option>
                  {GROWTH_SPEED.map((speed) => (
                    <option key={speed} value={speed}>{speed}</option>
                  ))}
                </select>
              </FormField>
            </div>

            <FormField label="Морозостойкость">
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.frostHardiness}
                    onChange={(e) => setFormData({ ...formData, frostHardiness: e.target.checked })}
                    className="w-4 h-4 rounded border-ink/20"
                  />
                  <span className="text-sm text-ink">Морозостойкое растение</span>
                </label>
                {formData.frostHardiness && (
                  <input
                    type="number"
                    value={formData.frostTemperature}
                    onChange={(e) => setFormData({ ...formData, frostTemperature: e.target.value })}
                    placeholder="до какой температуры (°C)"
                    className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
                  />
                )}
              </div>
            </FormField>
          </div>
        </FormSection>

        {/* Photos */}
        <FormSection
          title="Фото"
          expanded={expandedSections.photos}
          onToggle={() => toggleSection('photos')}
          icon="📸"
        >
          <div className="space-y-4">
            <FormField
              label="Главное фото*"
              error={errors.images}
              hint="Нужно минимум одно изображение"
              required
            >
              <div className="space-y-3">
                <label
                  className={`flex items-center justify-center gap-2 p-6 border-2 border-dashed rounded-sketch-lg cursor-pointer transition-colors ${
                    errors.images
                      ? 'border-red-500 bg-red-50'
                      : 'border-moss/30 hover:border-moss bg-moss/5 hover:bg-moss/10'
                  }`}
                >
                  <Upload className="w-5 h-5 text-moss" />
                  <span className="text-sm text-ink">
                    Перетащите фото или нажмите для загрузки
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>

                {formData.images.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-sm font-sketch text-ink">
                      Загружено фото: {formData.images.length}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {formData.images.map((image, idx) => (
                        <div key={idx} className="space-y-2">
                          <div className="relative aspect-square rounded-lg overflow-hidden bg-cream group">
                            <Image
                              src={image}
                              alt={`Product ${idx + 1}`}
                              width={150}
                              height={150}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-4 h-4" />
                            </button>
                            {idx === 0 && (
                              <div className="absolute bottom-1 left-1 bg-moss text-white text-xs px-2 py-1 rounded">
                                Главное
                              </div>
                            )}
                          </div>
                          <input
                            type="text"
                            value={formData.imageAlts[idx] || ''}
                            onChange={(e) => updateImageAlt(idx, e.target.value)}
                            placeholder="Альтернативный текст (SEO)"
                            className="w-full px-2 py-1 text-xs bg-paper border border-ink/20 rounded text-ink focus:border-moss focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </FormField>
          </div>
        </FormSection>

        {/* SEO */}
        <FormSection
          title="SEO"
          expanded={expandedSections.seo}
          onToggle={() => toggleSection('seo')}
          icon="🔍"
        >
          <div className="space-y-4">
            <FormField label="URL (чпу)" hint="Автозаполнится из названия при публикации, если оставить пусто">
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder={generateSlug(formData.name) || 'product-url-slug'}
                className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
              />
            </FormField>

            <FormField label="Meta Title (SEO)">
              <input
                type="text"
                value={formData.metaTitle}
                onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                placeholder="Название для поисковых систем"
                maxLength={60}
                className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none"
              />
              <p className="text-xs text-ink-muted mt-1">
                {formData.metaTitle.length}/60 символов
              </p>
            </FormField>

            <FormField label="Meta Description (SEO)">
              <textarea
                value={formData.metaDescription}
                onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                placeholder="Описание для поисковых систем"
                rows={3}
                maxLength={160}
                className="w-full px-4 py-2 bg-paper border border-ink/20 rounded-sketch-sm text-ink focus:border-moss focus:outline-none resize-none"
              />
              <p className="text-xs text-ink-muted mt-1">
                {formData.metaDescription.length}/160 символов
              </p>
            </FormField>
          </div>
        </FormSection>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 pt-6 border-t border-ink/10">
        <SketchButton
          onClick={() => handleSave(true)}
          disabled={loading}
          variant="ghost"
        >
          <Save className="w-4 h-4" />
          Сохранить как черновик
        </SketchButton>

        <SketchButton
          onClick={() => setPreviewMode(true)}
          variant="ghost"
        >
          <Eye className="w-4 h-4" />
          Предпросмотр
        </SketchButton>

        <div className="flex-1 flex gap-3 justify-end">
          <SketchButton
            onClick={onClose}
            variant="ghost"
          >
            <ArrowLeft className="w-4 h-4" />
            Отмена
          </SketchButton>

          <SketchButton
            onClick={() => handleSave(false)}
            disabled={loading || progress < 100}
          >
            <Check className="w-4 h-4" />
            {loading ? 'Сохранение...' : 'Опубликовать товар'}
          </SketchButton>
        </div>
      </div>
    </div>
  );
}

// Form Section Component
function FormSection({
  title,
  icon,
  expanded,
  onToggle,
  children,
}: {
  title: string;
  icon: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <SketchCard hover={false} className="p-0 overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-cream transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{icon}</span>
          <h3 className="font-sketch text-lg text-ink">{title}</h3>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-ink-muted transition-transform ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {expanded && <div className="border-t border-ink/10 p-4">{children}</div>}
    </SketchCard>
  );
}

// Form Field Component
function FormField({
  label,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <label className="flex items-center gap-2 text-sm font-sketch text-ink">
        {label}
        {error && <AlertCircle className="w-4 h-4 text-red-500" />}
      </label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}
