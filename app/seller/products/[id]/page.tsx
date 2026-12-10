import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategories, getProductById } from '@/lib/commerce';
import { ApprovedSeller } from '@/components/ApprovedSeller';
import { ProductForm } from '@/components/ProductForm';

export const metadata: Metadata = { title: 'Edit product' };

export default async function EditProduct({ params }: PageProps<'/seller/products/[id]'>) {
  const { id } = await params;
  return (
    <ApprovedSeller>
      {async (seller) => {
        const product = await getProductById(id);
        if (!product || product.sellerId !== seller.id) notFound();
        return (
          <div className="container page">
            <h1 className="page-title">Edit product</h1>
            <ProductForm categories={await getCategories()} product={product} />
          </div>
        );
      }}
    </ApprovedSeller>
  );
}
