import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategories, getProducts, getSellerNames } from '@/lib/commerce';
import { ProductGrid } from '@/components/ProductGrid';

async function category(slug: string) {
  return (await getCategories()).find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: PageProps<'/c/[slug]'>): Promise<Metadata> {
  const c = await category((await params).slug);
  return { title: c?.name ?? 'Not found' };
}

export default async function CategoryPage({ params }: PageProps<'/c/[slug]'>) {
  const { slug } = await params;
  const c = await category(slug);
  if (!c) notFound();
  const [products, names] = await Promise.all([getProducts({ categorySlug: slug }), getSellerNames()]);
  return (
    <div className="container page">
      <h1 className="page-title">{c.name}</h1>
      {products.length ? <ProductGrid products={products} names={names} /> : <p className="muted">Nothing here yet. New products are added every week.</p>}
    </div>
  );
}
