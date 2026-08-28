import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Нет доступа' }, { status: 403 });
  }

  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        _count: { select: { orders: true } },
      },
      orderBy: { email: 'asc' },
    });
    return NextResponse.json(users);
  } catch {
    return NextResponse.json({ message: 'Ошибка загрузки пользователей' }, { status: 500 });
  }
}
