import { notFound } from 'next/navigation';
import { getProductBySlug, getAllProducts } from '@/lib/data';
import { ProductClientView } from '@/components/ProductClientView';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const allProducts = await getAllProducts();
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Товар не найден' };
  return {
    title: `${product.name} — Садовый центр Gardenia`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return notFound();

  const allProducts = await getAllProducts();
  const related = allProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return <ProductClientView product={product} related={related} />;
}
