import type { Metadata } from 'next';
import Link from 'next/link';
import { getProducts } from '@/lib/commerce';
import { formatINR } from '@/lib/format';
import { ApprovedSeller } from '@/components/ApprovedSeller';
import { SellerNav } from '@/components/SellerNav';

export const metadata: Metadata = { title: 'Your products' };

export default async function SellerProducts({ searchParams }: PageProps<'/seller/products'>) {
  const saved = (await searchParams).saved === '1';
  return (
    <ApprovedSeller>
      {async (seller) => {
        const products = await getProducts({ sellerId: seller.id, includeHidden: true });
        return (
          <div className="container page">
            <h1 className="page-title">{seller.businessName}</h1>
            <SellerNav current="/seller/products" />
            {saved && <p className="notice notice-ok" role="status" style={{ marginBottom: 'var(--space-5)' }}>Product saved.</p>}
            <div className="toolbar">
              <h2 className="section-title">Your products</h2>
              <Link href="/seller/products/new" className="btn btn-primary">Add a product</Link>
            </div>
            {products.length === 0 ? (
              <p className="muted">You haven&apos;t added any products yet.</p>
            ) : (
              <table className="table">
                <thead><tr><th>Product</th><th>Price</th><th>Stock</th><th>Status</th><th><span className="visually-hidden">Actions</span></th></tr></thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td data-label="Product"><Link href={`/p/${p.slug}`}>{p.title}</Link></td>
                      <td data-label="Price">{formatINR(p.pricePaise)}</td>
                      <td data-label="Stock">{p.stock === 0 ? 'Out of stock' : p.stock}</td>
                      <td data-label="Status">{p.hidden ? <span className="pill pill-neutral">Hidden by the store</span> : <span className="pill pill-ok">In the store</span>}</td>
                      <td><Link href={`/seller/products/${p.id}`} className="btn btn-secondary btn-sm">Edit<span className="visually-hidden"> {p.title}</span></Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        );
      }}
    </ApprovedSeller>
  );
}
