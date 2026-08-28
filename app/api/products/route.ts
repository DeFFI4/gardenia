import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

// GET /api/products — все товары (публично, без черновиков)
export async function GET() {
  try {
    const allProducts = await prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    });
    console.log('DEBUG: All products in DB:', allProducts.map(p => ({ id: p.id, name: p.name, isDraft: p.isDraft })));
    
    const products = await prisma.product.findMany({
      where: { isDraft: false },
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    });
    console.log('DEBUG: Filtered products (isDraft=false):', products.map(p => ({ id: p.id, name: p.name, isDraft: p.isDraft })));
    
    return NextResponse.json(products);
  } catch {
    return NextResponse.json({ message: 'Ошибка загрузки товаров' }, { status: 500 });
  }
}

// POST /api/products — создание (только admin)
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Нет доступа' }, { status: 403 });
  }

  try {
    const body = await req.json();
    
    console.log('Creating product with data:', { name: body.name, categoryId: body.categoryId, price: body.price });
    
    // Validate required fields
    if (!body.name || !body.categoryId || !body.price) {
      return NextResponse.json({ message: 'Missing required fields: name, categoryId, price' }, { status: 400 });
    }
    
    // Генерируем SKU если его нет
    const sku = body.sku || `SKU-${Date.now()}`;
    
    // Генерируем slug из имени если не указан
    const slug = body.slug || body.name
      .toLowerCase()
      .replace(/[^а-яёa-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    // Convert price to Decimal
    const price = typeof body.price === 'string' ? parseFloat(body.price) : body.price;
    const oldPrice = body.oldPrice ? (typeof body.oldPrice === 'string' ? parseFloat(body.oldPrice) : body.oldPrice) : null;

    const product = await prisma.product.create({
      data: {
        name: body.name,
        slug: slug,
        sku: sku,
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
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Product creation error:', error);
    if (error instanceof Error) {
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }
    return NextResponse.json({ message: 'Ошибка создания товара', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
