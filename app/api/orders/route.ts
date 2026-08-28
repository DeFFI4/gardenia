import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const orderSchema = z.object({
  name: z.string().min(1, 'Имя обязательно'),
  email: z.string().email('Некорректный email'),
  phone: z.string().min(7, 'Телефон должен содержать минимум 7 символов'),
  comment: z.string().optional(),
  userId: z.string().optional(),
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().int().min(1, 'Количество должно быть минимум 1'),
      price: z.coerce.number().positive('Цена должна быть положительной'),
    })
  ).min(1, 'Должно быть минимум одно изделие'),
});

import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const savedSettings = cookieStore.get('gardenia_store_settings')?.value;
    if (savedSettings) {
      try {
        const parsed = JSON.parse(decodeURIComponent(savedSettings));
        if (parsed.isOrdersPaused || parsed.isSiteClosed) {
          return NextResponse.json(
            { message: 'Приём новых заказов временно приостановлен администрацией оранжереи.' },
            { status: 403 }
          );
        }
      } catch {
        // Ignore
      }
    }

    const body = await req.json();
    const data = orderSchema.parse(body);

    // Log the incoming productIds for debugging
    console.log('Order request received with product IDs:', data.items.map(i => i.productId));

    // Verify products exist
    const productIds = data.items.map(i => i.productId);
    const existingProducts = await prisma.product.findMany({
      where: { id: { in: productIds } }
    });
    console.log(`Found ${existingProducts.length} of ${productIds.length} products in database`);
    
    if (existingProducts.length !== productIds.length) {
      const missingIds = productIds.filter(id => !existingProducts.find(p => p.id === id));
      console.error('Missing product IDs:', missingIds);
      return NextResponse.json(
        { message: 'Some products not found in database', missingIds },
        { status: 400 }
      );
    }

    const total = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const bonusPoints = Math.floor(total); // 1 рубль = 1 балл

    const order = await prisma.order.create({
      data: {
        status: 'PENDING',
        total: total,
        email: data.email,
        phone: data.phone,
        name: data.name,
        address: 'Самовывоз из Gardenia',
        city: 'Омск',
        comment: data.comment || null,
        userId: data.userId || null,
        bonusPointsEarned: bonusPoints,
        items: {
          create: data.items.map((item) => ({
            quantity: item.quantity,
            price: item.price,
            product: { connect: { id: item.productId } },
          })),
        },
      },
      include: { items: true },
    });

    // Update loyalty points if user is logged in
    if (data.userId) {
      const user = await prisma.user.findUnique({
        where: { id: data.userId },
      });

      if (user) {
        const newPoints = user.loyaltyPoints + bonusPoints;
        
        // Determine tier based on points
        let newTier = 'bronze';
        if (newPoints >= 500) newTier = 'gold';
        else if (newPoints >= 200) newTier = 'silver';

        await prisma.user.update({
          where: { id: data.userId },
          data: {
            loyaltyPoints: newPoints,
            loyaltyTier: newTier,
          },
        });

        console.log(`✅ Updated user ${data.userId}: +${bonusPoints} points, tier=${newTier}`);
      }
    }

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Validation error:', error.issues);
      return NextResponse.json(
        { message: 'Ошибка валидации', issues: error.issues },
        { status: 400 }
      );
    }
    console.error('Order error:', error);
    return NextResponse.json(
      { message: 'Ошибка при создании заказа' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(orders);
  } catch {
    return NextResponse.json(
      { message: 'Ошибка при получении заказов' },
      { status: 500 }
    );
  }
}
