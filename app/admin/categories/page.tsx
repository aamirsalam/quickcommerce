import type { Metadata } from 'next';
import { getSellerCategories, getSellers } from '@/lib/commerce';
import { AdminPage } from '@/components/AdminPage';
import { AddCategory, CategoryRow } from './CategoryForms';

export const metadata: Metadata = { title: 'Seller types' };

export default function AdminCategories() {
  return (
    <AdminPage title="Seller types" current="/admin/categories">
      {async () => {
        const [cats, sellers] = await Promise.all([getSellerCategories(), getSellers()]);
        return (
          <div style={{ display: 'grid', gap: 'var(--space-6)', maxWidth: '36rem' }}>
            <p className="muted">Sellers pick one of these when they apply. Rename them to match how you work.</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '1px solid var(--line)' }}>
              {cats.map((c) => (
                <CategoryRow key={c.id} id={c.id} name={c.name} used={sellers.filter((x) => x.sellerCategoryId === c.id).length} />
              ))}
            </ul>
            <AddCategory />
          </div>
        );
      }}
    </AdminPage>
  );
}
