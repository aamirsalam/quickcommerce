import type { Metadata } from 'next';
import { getCategories } from '@/lib/commerce';
import { ApprovedSeller } from '@/components/ApprovedSeller';
import { ProductForm } from '@/components/ProductForm';

export const metadata: Metadata = { title: 'Add a product' };

export default function NewProduct() {
  return (
    <ApprovedSeller>
      {async () => (
        <div className="container page">
          <h1 className="page-title">Add a product</h1>
          <ProductForm categories={await getCategories()} />
        </div>
      )}
    </ApprovedSeller>
  );
}
