import type { Metadata } from 'next';
import { getSellerCategories } from '@/lib/commerce';
import { ApplyForm } from './ApplyForm';

export const metadata: Metadata = { title: 'Apply to sell' };

export default async function ApplyPage() {
  const categories = await getSellerCategories();
  return (
    <div className="container page">
      <h1 className="page-title">Apply to sell on Kora</h1>
      <p className="muted measure" style={{ marginBottom: 'var(--space-6)' }}>
        We check every seller before they can list products.
      </p>
      <ApplyForm categories={categories} />
    </div>
  );
}
