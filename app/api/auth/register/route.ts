import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!email || !password || password.length < 6) {
      return NextResponse.json(
        { message: 'Некорректные данные: нужен email и пароль от 6 символов' },
        { status: 400 }
      );
    }

    // Проверяем, что Prisma работает
    let existing;
    try {
      existing = await prisma.user.findUnique({ where: { email } });
    } catch (dbError: any) {
      console.error('Database connection error:', dbError?.message || dbError);
      return NextResponse.json(
        { message: 'Ошибка подключения к базе данных. Убедитесь, что PostgreSQL запущен и DATABASE_URL правильный.' },
        { status: 500 }
      );
    }

    if (existing) {
      return NextResponse.json(
        { message: 'Пользователь уже существует' },
        { status: 400 }
      );
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name: name || 'Садовод',
        email,
        password: hashed,
        role: 'USER',
      },
    });

    return NextResponse.json(
      { id: user.id, email: user.email, name: user.name },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Register error:', error?.message || error);
    return NextResponse.json(
      { message: 'Внутренняя ошибка сервера. Попробуйте позже.' },
      { status: 500 }
    );
  }
}
