import { prisma } from './prisma';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  images: string[];
  stock: number;
  featured: boolean;
  sale: boolean;
  tags: string[];
  categorySlug: string;
  categoryName: string;
  careInstructions?: {
    light: string;
    watering: string;
    humidity: string;
    temperature: string;
  };
}

export const STORE_STATS = {
  years: '7+',
  yearsLabel: 'Лет с вами',
  plantsCount: '12K',
  plantsLabel: 'Растений нашли дом',
  greenhouseSize: '800',
  greenhouseLabel: 'м² оранжереи',
  rating: '4.9',
  ratingLabel: 'Средняя оценка на Яндекс и 2ГИС картах',
  legalEntity: 'ИП Трифан Анна Георгиевна',
  address: 'г. Омск, Аллея Ветеранов, 5 (со стороны парка)',
  phone: '+7 (913) 140-80-80',
  email: 'hello@gardenia.ru',
};

const MOCK_CATEGORIES: Category[] = [
  {
    id: '1',
    name: 'Комнатные растения',
    slug: 'indoor',
    description: 'Живые зеленые друзья для вашего дома: фикусы, монстеры, спатифиллумы и калатеи из нашей оранжереи',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=400&fit=crop',
    productCount: 24,
  },
  {
    id: '2',
    name: 'Садовые цветы',
    slug: 'flowers',
    description: 'Петунии, герани, лобелии и многолетние садовые растения для украшения террас и клумб',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&h=400&fit=crop',
    productCount: 18,
  },
  {
    id: '3',
    name: 'Рассада и Овощи',
    slug: 'seedlings',
    description: 'Здоровая сортовая рассада томатов, перцев и зелени для богатого урожая',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=400&fit=crop',
    productCount: 15,
  },
  {
    id: '4',
    name: 'Суккуленты и Кактусы',
    slug: 'succulents',
    description: 'Эффектные неприхотливые растения для стильных композиций и минималистичных интерьеров',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b9960c?w=600&h=400&fit=crop',
    productCount: 12,
  },
  {
    id: '5',
    name: 'Садовый Инвентарь',
    slug: 'tools',
    description: 'Качественные секаторы, опрыскиватели, лейки и инструменты от проверенных производителей',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop',
    productCount: 20,
  },
  {
    id: '6',
    name: 'Кашпо и Вазоны',
    slug: 'pots',
    description: 'Керамические горшки ручной работы, минеральные кашпо и стильные поддоны',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&h=400&fit=crop',
    productCount: 16,
  },
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Монстера Делициоза (Monstera Deliciosa)',
    slug: 'monstera-deliciosa',
    description: 'Великолепное тропическое растение с крупными резными листьями. Идеально очищает воздух и создает атмосферу настоящих джунглей.',
    price: 4800,
    oldPrice: 5900,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&h=800&fit=crop',
    ],
    stock: 8,
    featured: true,
    sale: true,
    tags: ['Хит', 'Комнатное', 'Тропики', 'Большой размер'],
    categorySlug: 'indoor',
    categoryName: 'Комнатные растения',
    careInstructions: {
      light: 'Рассеянный свет или полутень',
      watering: 'Полив 1-2 раза в неделю по мере подсыхания грунта',
      humidity: 'Высокая влажность, опрыскивание листьев',
      temperature: '18-25°C',
    },
  },
  {
    id: 'p2',
    name: 'Фикус Лирата Дерево (Ficus Lyrata)',
    slug: 'ficus-lyrata',
    description: 'Лировидный фикус с мощными коробообразными листьями. Главный хит современных дизайнерских интерьеров.',
    price: 6400,
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&h=800&fit=crop',
    images: ['https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&h=800&fit=crop'],
    stock: 5,
    featured: true,
    sale: false,
    tags: ['Хит', 'Комнатное', 'Дизайн'],
    categorySlug: 'indoor',
    categoryName: 'Комнатные растения',
    careInstructions: {
      light: 'Яркий рассеянный свет без прямых лучей',
      watering: 'Умеренный полив после просыхания верхнего слоя',
      humidity: 'Средняя, протирать листья от пыли',
      temperature: '20-24°C',
    },
  },
  {
    id: 'p3',
    name: 'Сансевиерия Зейланика (Тещин язык)',
    slug: 'sansevieria-zeylanica',
    description: 'Одно из самых неприхотливых растений в мире. Отлично переносит тень и редкий полив, выделяет много кислорода ночью.',
    price: 1850,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=800&h=800&fit=crop',
    images: ['https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=800&h=800&fit=crop'],
    stock: 15,
    featured: false,
    sale: false,
    tags: ['Неприхотливое', 'Офис', 'Для новичков'],
    categorySlug: 'indoor',
    categoryName: 'Комнатные растения',
    careInstructions: {
      light: 'Любое освещение от солнца до полутени',
      watering: '1 раз в 2-3 недели',
      humidity: 'Сухой воздух',
      temperature: '15-28°C',
    },
  },
  {
    id: 'p4',
    name: 'Калатея Орбифолия (Calathea Orbifolia)',
    slug: 'calathea-orbifolia',
    description: 'Роскошная калатея с невероятным узором из серебристо-зеленых полос. Живой шедевр природы.',
    price: 2900,
    oldPrice: 3500,
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&h=800&fit=crop',
    images: ['https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&h=800&fit=crop'],
    stock: 6,
    featured: true,
    sale: true,
    tags: ['Акция', 'Экзотика', 'Красивые листья'],
    categorySlug: 'indoor',
    categoryName: 'Комнатные растения',
    careInstructions: {
      light: 'Мягкий полумрак или мягкий рассеянный свет',
      watering: 'Регулярный полив мягкой отстоянной водой',
      humidity: 'Высокая (от 60%)',
      temperature: '19-23°C',
    },
  },
  {
    id: 'p5',
    name: 'Набор суккулентов "Пустынный Оазис" (5 шт)',
    slug: 'succulents-set-oasis',
    description: 'Микс из 5 видов миниатюрных суккулентов в эстетичных керамических кашпо. Отличный подарок.',
    price: 1450,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b9960c?w=800&h=800&fit=crop',
    images: ['https://images.unsplash.com/photo-1459411552884-841db9b9960c?w=800&h=800&fit=crop'],
    stock: 12,
    featured: false,
    sale: false,
    tags: ['Подарок', 'Мини', 'Суккуленты'],
    categorySlug: 'succulents',
    categoryName: 'Суккуленты и Кактусы',
  },
  {
    id: 'p6',
    name: 'Кашпо ручной работы "Травертин" 24см',
    slug: 'ceramic-pot-travertine',
    description: 'Фактурный керамический горшок с дренажным отверстием и поддоном. Натуральный минеральный состав.',
    price: 1950,
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=800&fit=crop',
    images: ['https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=800&fit=crop'],
    stock: 20,
    featured: false,
    sale: false,
    tags: ['Керамика', 'Декор', 'Кашпо'],
    categorySlug: 'pots',
    categoryName: 'Кашпо и Вазоны',
  },
  {
    id: 'p7',
    name: 'Спатифиллум "Женское Счастье" XL',
    slug: 'spathiphyllum-xl',
    description: 'Пышный цветущий спатифиллум с белыми парусовидными соцветиями. Прекрасно обновляет воздухообмен.',
    price: 2100,
    oldPrice: 2600,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e7355?w=800&h=800&fit=crop',
    images: ['https://images.unsplash.com/photo-1593691509543-c55fb32e7355?w=800&h=800&fit=crop'],
    stock: 10,
    featured: true,
    sale: true,
    tags: ['Цветущее', 'Акция', 'Воздухоочиститель'],
    categorySlug: 'indoor',
    categoryName: 'Комнатные растения',
  },
  {
    id: 'p8',
    name: 'Профессиональный немецкий секатор Felco',
    slug: 'felco-pruner-professional',
    description: 'Надежный эргономичный секатор с лезвиями из закаленной стали для обрезки веток до 25 мм.',
    price: 3450,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=800&fit=crop',
    images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=800&fit=crop'],
    stock: 14,
    featured: false,
    sale: false,
    tags: ['Инструменты', 'Сад', 'Премиум'],
    categorySlug: 'tools',
    categoryName: 'Садовый Инвентарь',
  },
];

export async function getCategories(): Promise<Category[]> {
  try {
    const dbCategories = await prisma.category.findMany();
    if (dbCategories.length > 0) {
      return dbCategories.map((c) => ({
        ...c,
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=400&fit=crop',
        description: c.description ?? '',
        productCount: (c as any).productCount ?? 12,
      }));
    }
  } catch {
    // Fallback
  }
  return MOCK_CATEGORIES;
}

export const categories = MOCK_CATEGORIES;
export const products = MOCK_PRODUCTS;

function formatProduct(dbProduct: any, category: any): Product {
  return {
    id: dbProduct.id,
    name: dbProduct.name,
    slug: dbProduct.slug,
    description: dbProduct.description,
    price: dbProduct.price,
    oldPrice: dbProduct.oldPrice || undefined,
    image: dbProduct.images?.[0] || dbProduct.image || 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=400&fit=crop',
    images: Array.isArray(dbProduct.images) && dbProduct.images.length > 0 ? dbProduct.images : [dbProduct.image || 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=400&fit=crop'],
    stock: dbProduct.stock || 10,
    featured: dbProduct.featured,
    sale: !!dbProduct.oldPrice && dbProduct.oldPrice > dbProduct.price,
    tags: dbProduct.tags || ['Новинка'],
    categorySlug: category?.slug || 'indoor',
    categoryName: category?.name || 'Комнатные растения',
  };
}

export async function getAllProducts(): Promise<Product[]> {
  try {
    const dbProducts = await prisma.product.findMany({
      where: { isDraft: false },
      include: { category: true },
    });
    if (dbProducts.length > 0) {
      return dbProducts.map((p) => formatProduct(p, p.category));
    }
  } catch {
    // Fallback
  }
  return MOCK_PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  try {
    const dbProduct = await prisma.product.findUnique({
      where: { slug },
      include: { category: true },
    });
    if (dbProduct && !dbProduct.isDraft) return formatProduct(dbProduct, dbProduct.category);
  } catch {
    // Fallback
  }
  return MOCK_PRODUCTS.find((p) => p.slug === slug);
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  try {
    const category = await prisma.category.findUnique({ where: { slug } });
    if (category) {
      const dbProducts = await prisma.product.findMany({
        where: { categoryId: category.id, isDraft: false },
        include: { category: true },
      });
      if (dbProducts.length > 0) return dbProducts.map((p) => formatProduct(p, p.category));
    }
  } catch {
    // Fallback
  }
  return MOCK_PRODUCTS.filter((p) => p.categorySlug === slug);
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  try {
    const dbCategory = await prisma.category.findUnique({ where: { slug } });
    if (dbCategory) {
      return {
        ...dbCategory,
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=400&fit=crop',
        description: dbCategory.description ?? '',
        productCount: 15,
      };
    }
  } catch {
    // Fallback
  }
  return MOCK_CATEGORIES.find((c) => c.slug === slug);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const dbProducts = await prisma.product.findMany({
      where: { featured: true, isDraft: false },
      include: { category: true },
    });
    if (dbProducts.length > 0) return dbProducts.map((p) => formatProduct(p, p.category));
  } catch {
    // Fallback
  }
  return MOCK_PRODUCTS.filter((p) => p.featured);
}

export async function getSaleProducts(): Promise<Product[]> {
  try {
    const dbProducts = await prisma.product.findMany({
      include: { category: true },
    });
    const filtered = dbProducts
      .filter((p) => p.oldPrice && p.oldPrice > p.price && !p.isDraft)
      .map((p) => formatProduct(p, p.category));
    if (filtered.length > 0) return filtered;
  } catch {
    // Fallback
  }
  return MOCK_PRODUCTS.filter((p) => p.sale);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const q = query.toLowerCase();
  try {
    const dbProducts = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
        ],
      },
      include: { category: true },
    });
    if (dbProducts.length > 0) return dbProducts.map((p) => formatProduct(p, p.category));
  } catch {
    // Fallback
  }
  return MOCK_PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  );
}
