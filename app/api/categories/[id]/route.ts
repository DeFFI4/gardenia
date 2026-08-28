import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

// GET /api/categories/[id]
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const category = await prisma.category.findUnique({
      where: { id },
      include: { _count: { select: { products: true } } },
    });
    if (!category) return NextResponse.json({ message: 'Категория не найдена' }, { status: 404 });
    return NextResponse.json(category);
  } catch {
    return NextResponse.json({ message: 'Ошибка' }, { status: 500 });
  }
}

// PUT /api/categories/[id] — обновление (admin)
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Нет доступа' }, { status: 403 });
  }

  const { id } = await params;
  try {
    const body = await req.json();
    
    const category = await prisma.category.update({
      where: { id },
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description || null,
        image: body.image || null,
      },
      include: { _count: { select: { products: true } } },
    });
    return NextResponse.json(category);
  } catch (error) {
    console.error('Category update error:', error);
    return NextResponse.json({ message: 'Ошибка обновления категории', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}

// DELETE /api/categories/[id] — удаление (admin)
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Нет доступа' }, { status: 403 });
  }

  const { id } = await params;
  try {
    // Check if category has products
    const category = await prisma.category.findUnique({
      where: { id },
      include: { _count: { select: { products: true } } },
    });

    if (!category) {
      return NextResponse.json({ message: 'Категория не найдена' }, { status: 404 });
    }

    if (category._count.products > 0) {
      return NextResponse.json({ message: 'Нельзя удалить категорию с товарами' }, { status: 400 });
    }

    await prisma.category.delete({ where: { id } });
    return NextResponse.json({ message: 'Категория удалена' });
  } catch (error) {
    console.error('Category deletion error:', error);
    return NextResponse.json({ message: 'Ошибка удаления категории', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
