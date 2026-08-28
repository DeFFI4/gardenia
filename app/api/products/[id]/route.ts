import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

// GET /api/products/[id]
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!product) return NextResponse.json({ message: 'Товар не найден' }, { status: 404 });
    return NextResponse.json(product);
  } catch (error) {
    console.error('Product fetch error:', error);
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return NextResponse.json({ message: 'Ошибка загрузки товара', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}

// PUT /api/products/[id] — обновление (admin)
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Нет доступа' }, { status: 403 });
  }

  const { id } = await params;
  try {
    const body = await req.json();
    
    // Convert price to Decimal
    const price = typeof body.price === 'string' ? parseFloat(body.price) : body.price;
    const oldPrice = body.oldPrice ? (typeof body.oldPrice === 'string' ? parseFloat(body.oldPrice) : body.oldPrice) : null;
    
    const product = await prisma.product.update({
      where: { id },
      data: {
        name: body.name,
        slug: body.slug,
        sku: body.sku || null,
        description: body.description,
        shortDescription: body.shortDescription || null,
        price: price,
        oldPrice: oldPrice,
        image: body.images?.[0] || body.image || '',
        images: body.images || [body.image],
        imageAlts: body.imageAlts || [],
        stock: body.stock || 0,
        status: body.status || 'in_stock',
        featured: body.featured || false,
        sale: body.sale || false,
        isDraft: body.isDraft || false,
        tags: body.tags || [],
        
        // Plant characteristics
        plantHeight: body.plantHeight || null,
        potDiameter: body.potDiameter || null,
        bloomingSeason: body.bloomingSeason || [],
        flowerColors: body.flowerColors || [],
        lighting: body.lighting || null,
        frostHardiness: body.frostHardiness || false,
        frostTemperature: body.frostTemperature || null,
        watering: body.watering || null,
        soilType: body.soilType || null,
        growthSpeed: body.growthSpeed || null,
        
        // SEO
        metaTitle: body.metaTitle || null,
        metaDescription: body.metaDescription || null,
        
        category: { connect: { id: body.categoryId } },
      },
      include: { category: true },
    });
    return NextResponse.json(product);
  } catch (error) {
    console.error('Product update error:', error);
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return NextResponse.json({ message: 'Ошибка обновления', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}

// DELETE /api/products/[id] — удаление (admin)
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Нет доступа' }, { status: 403 });
  }

  const { id } = await params;
  try {
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ message: 'Товар удалён' });
  } catch (error) {
    console.error('Product deletion error:', error);
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return NextResponse.json({ message: 'Ошибка удаления товара', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
