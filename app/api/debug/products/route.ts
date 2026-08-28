import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      select: { id: true, name: true, slug: true }
    });
    
    return NextResponse.json({
      count: products.length,
      products: products.map(p => ({ 
        id: p.id, 
        name: p.name,
        slug: p.slug
      }))
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
