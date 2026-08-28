# 🌿 Gardenia — Садовый центр с душой

Уютный интернет-магазин садового центра в hand-drawn sketch-стиле.

## Стек
- **Next.js 15** (App Router) + React 19 + TypeScript
- **Tailwind CSS** + кастомная sketch-дизайн-система
- **Framer Motion** — анимации при скролле
- **Prisma + PostgreSQL** — ORM и база данных
- **NextAuth.js** — аутентификация (email + пароль)

## Запуск

```bash
# 1. Установить зависимости
npm install

# 2. Настроить .env (скопировать .env.example)
cp .env.example .env
# Заполнить DATABASE_URL, NEXTAUTH_SECRET

# 3. Применить миграции Prisma
npx prisma db push
npx prisma generate

# 4. Запустить dev-сервер
npm run dev
```

## Структура
- `app/(shop)/` — страницы магазина (главная, каталог, товар, корзина...)
- `app/admin/` — админ-панель (защищена middleware)
- `app/api/auth/[...nextauth]/` — авторизация
- `components/sketch/` — hand-drawn UI-компоненты
- `components/sections/` — секции главной страницы
- `prisma/schema.prisma` — модели БД

## Дизайн-система
- **Цвета**: paper `#f8f1e3`, ink `#3f2a1e`, moss `#4a7043`, terra `#c26f3d`
- **Шрифты**: Patrick Hand (заголовки/скетч), Merriweather (заголовки), Nunito (текст)
- **Скетч-эффекты**: `rounded-sketch`, `border-[1.5px]`, `shadow-sketch`, paper texture

## Главная страница (/)
1. **Hero** — hand-drawn SVG-иллюстрация сада + приветствие
2. **Хиты продаж** — карточки товаров с sketch-рамками
3. **Сезонные разделы** — рассада, цветы, инвентарь, комнатные
4. **Преимущества** — 4 блока с нарисованными иконками
5. **Галерея** — masonry-сетка с лайтбоксом
6. **Отзывы** — карточки с цитатами

## TODO (следующие шаги)
- [ ] Загрузить реальные товары в БД + каталог с фильтрами
- [ ] Корзина через Zustand + API
- [ ] Избранное с optimistic updates
- [ ] Админка CRUD товаров
- [ ] Загрузка изображений (Cloudinary / UploadThing)
- [ ] SEO + метаданные на всех страницах
