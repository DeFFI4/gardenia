import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clean up
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();

  // Categories
  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Комнатные растения', slug: 'indoor', description: 'Зелёные друзья для вашего дома' } }),
    prisma.category.create({ data: { name: 'Садовые цветы', slug: 'flowers', description: 'Яркие обитатели клумб' } }),
    prisma.category.create({ data: { name: 'Рассада и овощи', slug: 'seedlings', description: 'Всё для сочного урожая' } }),
    prisma.category.create({ data: { name: 'Суккуленты и кактусы', slug: 'succulents', description: 'Неприхотливые красавцы' } }),
    prisma.category.create({ data: { name: 'Садовый инвентарь', slug: 'tools', description: 'Лопаты, лейки, грабли' } }),
    prisma.category.create({ data: { name: 'Кашпо и горшки', slug: 'pots', description: 'Керамика ручной работы' } }),
  ]);

  const catMap = Object.fromEntries(categories.map((c) => [c.slug, c.id]));

  // Products
  const products = [
    {
      name: 'Фикус Лирата',
      slug: 'fikus-lirata',
      description: 'Величественное дерево с крупными скрипичными листьями. Высота 80–100 см.',
      price: 2850,
      oldPrice: 3200,
      image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&h=800&fit=crop'],
      stock: 8,
      featured: true,
      sale: true,
      tags: ['хит', 'комнатное', 'большое'],
      categoryId: catMap['indoor'],
    },
    {
      name: 'Лаванда в керамическом кашпо',
      slug: 'lavanda-kashpo',
      description: 'Ароматная лаванда в ручном керамическом кашпо терракотового цвета.',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=800&h=800&fit=crop'],
      stock: 15,
      featured: true,
      sale: false,
      tags: ['аромат', 'балкон', 'новинка'],
      categoryId: catMap['flowers'],
    },
    {
      name: 'Микс суккулентов в деревянном ящике',
      slug: 'sukkulenty-miks',
      description: '5 разных суккулентов в уютном деревянном ящичке ручной работы.',
      price: 890,
      oldPrice: 1100,
      image: 'https://images.unsplash.com/photo-1459411552884-841db9b9960c?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1459411552884-841db9b9960c?w=800&h=800&fit=crop'],
      stock: 20,
      featured: true,
      sale: true,
      tags: ['суккуленты', 'подарок', 'скидка'],
      categoryId: catMap['succulents'],
    },
    {
      name: 'Монстера Делициоза',
      slug: 'monstera-deliciosa',
      description: 'Королева джунглей в вашей гостиной. Высота 60–80 см.',
      price: 3500,
      image: 'https://images.unsplash.com/photo-1617173944883-6a2741f7105c?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1617173944883-6a2741f7105c?w=800&h=800&fit=crop'],
      stock: 5,
      featured: true,
      sale: false,
      tags: ['хит', 'тропики', 'большое'],
      categoryId: catMap['indoor'],
    },
    {
      name: 'Рассада помидора «Бифшекс»',
      slug: 'pomidor-bifsheks',
      description: '6 крепких сеянцев в торфяном стаканчике. Готовы к высадке.',
      price: 180,
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=800&fit=crop'],
      stock: 40,
      featured: false,
      sale: false,
      tags: ['рассада', 'овощи', 'сезон'],
      categoryId: catMap['seedlings'],
    },
    {
      name: 'Лейка оцинкованная винтажная',
      slug: 'leyka-vintazhnaya',
      description: 'Классическая оцинкованная лейка с рассеивателем. Объём 5 литров.',
      price: 1450,
      oldPrice: 1700,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=800&fit=crop'],
      stock: 7,
      featured: false,
      sale: true,
      tags: ['инвентарь', 'ретро', 'скидка'],
      categoryId: catMap['tools'],
    },
    {
      name: 'Керамическое кашпо «Терра»',
      slug: 'kashpo-terra',
      description: 'Ручная лепка, натуральная глина. Диаметр 18 см.',
      price: 950,
      image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=800&fit=crop'],
      stock: 12,
      featured: false,
      sale: false,
      tags: ['кашпо', 'керамика', 'ручная работа'],
      categoryId: catMap['pots'],
    },
    {
      name: 'Эхеверия «Перл вон Нюрнберг»',
      slug: 'ekheveriya-perl',
      description: 'Нежно-розовая эхеверия с восковым налётом. Диаметр розетки 10 см.',
      price: 650,
      image: 'https://images.unsplash.com/photo-1509423350716-97abd904f471?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1509423350716-97abd904f471?w=800&h=800&fit=crop'],
      stock: 18,
      featured: false,
      sale: false,
      tags: ['суккуленты', 'эхеверия', 'мини'],
      categoryId: catMap['succulents'],
    },
    {
      name: 'Петуния каскадная микс',
      slug: 'petuniya-kaskad',
      description: '3 саженца в торфяных таблетках. Цветёт всё лето.',
      price: 320,
      image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&h=800&fit=crop'],
      stock: 35,
      featured: false,
      sale: false,
      tags: ['рассада', 'цветы', 'лето'],
      categoryId: catMap['flowers'],
    },
    {
      name: 'Спатифиллум «Линдо»',
      slug: 'spatifillum-lindo',
      description: 'Элегантное белоснежное соцветие. Очищает воздух.',
      price: 1890,
      oldPrice: 2200,
      image: 'https://images.unsplash.com/photo-1593691509543-c55ce32eabe4?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1593691509543-c55ce32eabe4?w=800&h=800&fit=crop'],
      stock: 6,
      featured: true,
      sale: true,
      tags: ['хит', 'цветущее', 'очиститель воздуха'],
      categoryId: catMap['indoor'],
    },
    {
      name: 'Набор садовых инструментов',
      slug: 'nabor-instrumentov',
      description: 'Лопатка, грабельки, конус для пересадки и культиватор в чехле.',
      price: 890,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=800&fit=crop'],
      stock: 25,
      featured: false,
      sale: false,
      tags: ['инвентарь', 'набор', 'подарок'],
      categoryId: catMap['tools'],
    },
    {
      name: 'Кашпо из грецкого ореха',
      slug: 'kashpo-orekh',
      description: 'Натуральное кашпо из корня грецкого ореха. Диаметр 14–18 см.',
      price: 2100,
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&h=800&fit=crop',
      images: ['https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&h=800&fit=crop'],
      stock: 4,
      featured: false,
      sale: false,
      tags: ['кашпо', 'эксклюзив', 'дерево'],
      categoryId: catMap['pots'],
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product as any });
  }

  // Admin user
  const hashed = await bcrypt.hash('admin123', 10);
  await prisma.user.create({
    data: {
      name: 'Админ',
      email: 'admin@gardenia.ru',
      password: hashed,
      role: 'ADMIN',
    },
  });

  // Test user
  const userHash = await bcrypt.hash('user123', 10);
  await prisma.user.create({
    data: {
      name: 'Тестовый пользователь',
      email: 'user@example.com',
      password: userHash,
      role: 'USER',
    },
  });

  console.log(`✅ Seeded ${categories.length} categories, ${products.length} products, 2 users`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
