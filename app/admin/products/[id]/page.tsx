import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategories, getProductById } from '@/lib/commerce';
import { AdminPage } from '@/components/AdminPage';
import { ProductForm } from '@/components/ProductForm';

export const metadata: Metadata = { title: 'Edit product' };

export default async function AdminEditProduct({ params }: PageProps<'/admin/products/[id]'>) {
  const { id } = await params;
  return (
    <AdminPage title="Edit product" current="/admin/products">
      {async () => {
        const product = await getProductById(id);
        if (!product) notFound();
        return <ProductForm categories={await getCategories()} product={product} />;
      }}
    </AdminPage>
  );
}
