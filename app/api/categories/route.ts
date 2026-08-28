import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

// GET /api/categories — все категории (публично)
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { name: 'asc' },
    });
    return NextResponse.json(categories);
  } catch {
    return NextResponse.json({ message: 'Ошибка загрузки категорий' }, { status: 500 });
  }
}

// POST /api/categories — создание (только admin)
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Нет доступа' }, { status: 403 });
  }

  try {
    const body = await req.json();
    
    // Validate required fields
    if (!body.name) {
      return NextResponse.json({ message: 'Название обязательно' }, { status: 400 });
    }
    
    // Generate slug if not provided
    const slug = body.slug || body.name
      .toLowerCase()
      .replace(/[^а-яёa-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const category = await prisma.category.create({
      data: {
        name: body.name,
        slug: slug,
        description: body.description || null,
        image: body.image || null,
      },
      include: { _count: { select: { products: true } } },
    });
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error('Category creation error:', error);
    return NextResponse.json({ message: 'Ошибка создания категории', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
