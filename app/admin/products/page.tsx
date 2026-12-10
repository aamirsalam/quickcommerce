import type { Metadata } from 'next';
import Link from 'next/link';
import { getProducts, getSellers } from '@/lib/commerce';
import { formatINR } from '@/lib/format';
import { AdminPage } from '@/components/AdminPage';
import { toggleHidden } from '../actions';

export const metadata: Metadata = { title: 'Products' };

export default async function AdminProducts({ searchParams }: PageProps<'/admin/products'>) {
  const saved = (await searchParams).saved === '1';
  return (
    <AdminPage title="Products" current="/admin/products">
      {async () => {
        const [products, sellers] = await Promise.all([getProducts({ includeHidden: true }), getSellers()]);
        const byId = Object.fromEntries(sellers.map((x) => [x.id, x]));
        return (
          <>
            {saved && <p className="notice notice-ok" role="status" style={{ marginBottom: 'var(--space-5)' }}>Product saved.</p>}
            <div className="toolbar">
              <p className="muted">{products.length} products from {new Set(products.map((p) => p.sellerId)).size} sellers</p>
              <Link href="/admin/products/new" className="btn btn-primary">Add your own product</Link>
            </div>
            <table className="table">
              <thead><tr><th>Product</th><th>Seller</th><th>Price</th><th>Stock</th><th>In the store?</th><th><span className="visually-hidden">Actions</span></th></tr></thead>
              <tbody>
                {products.map((p) => {
                  const seller = byId[p.sellerId];
                  const sellerOk = seller?.status === 'approved';
                  return (
                    <tr key={p.id}>
                      <td data-label="Product">{p.title}</td>
                      <td data-label="Seller">{seller?.businessName}</td>
                      <td data-label="Price">{formatINR(p.pricePaise)}</td>
                      <td data-label="Stock">{p.stock === 0 ? 'Out of stock' : p.stock}</td>
                      <td data-label="In the store?">
                        {p.hidden ? <span className="pill pill-neutral">Hidden</span>
                          : sellerOk ? <span className="pill pill-ok">Showing</span>
                          : <span className="pill pill-warn">Seller not approved</span>}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                          <form action={toggleHidden}>
                            <input type="hidden" name="id" value={p.id} />
                            <input type="hidden" name="hidden" value={String(!p.hidden)} />
                            <button type="submit" className="btn btn-secondary btn-sm">{p.hidden ? 'Show in store' : 'Hide from store'}<span className="visually-hidden">: {p.title}</span></button>
                          </form>
                          <Link href={`/admin/products/${p.id}`} className="btn btn-quiet btn-sm">Edit<span className="visually-hidden"> {p.title}</span></Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </>
        );
      }}
    </AdminPage>
  );
}
