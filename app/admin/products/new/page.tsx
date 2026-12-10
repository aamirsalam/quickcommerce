import type { Metadata } from 'next';
import { getCategories } from '@/lib/commerce';
import { AdminPage } from '@/components/AdminPage';
import { ProductForm } from '@/components/ProductForm';

export const metadata: Metadata = { title: 'Add a product' };

export default function AdminNewProduct() {
  return (
    <AdminPage title="Add your own product" current="/admin/products">
      {async () => <ProductForm categories={await getCategories()} />}
    </AdminPage>
  );
}
