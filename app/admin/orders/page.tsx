import type { Metadata } from 'next';
import { getOrders, getProducts, getSellers } from '@/lib/commerce';
import { AdminPage } from '@/components/AdminPage';
import { OrdersTable } from '@/components/OrdersTable';

export const metadata: Metadata = { title: 'Orders' };

export default async function AdminOrders({ searchParams }: PageProps<'/admin/orders'>) {
  const sellerParam = (await searchParams).seller;
  const sellerId = typeof sellerParam === 'string' ? sellerParam : '';
  return (
    <AdminPage title="Orders" current="/admin/orders">
      {async () => {
        const [sellers, products] = await Promise.all([getSellers(), getProducts({ includeHidden: true })]);
        const valid = sellers.some((x) => x.id === sellerId) ? sellerId : '';
        const orders = await getOrders(valid ? { sellerId: valid } : {});
        const names = Object.fromEntries(sellers.map((x) => [x.id, x.businessName]));
        return (
          <>
            <form action="/admin/orders" className="toolbar" style={{ justifyContent: 'flex-start' }}>
              <label htmlFor="seller-filter">Seller</label>
              <select id="seller-filter" name="seller" defaultValue={valid} className="select" style={{ width: 'auto', maxWidth: '100%' }}>
                <option value="">All sellers</option>
                {sellers.filter((x) => x.status === 'approved').map((x) => <option key={x.id} value={x.id}>{x.businessName}</option>)}
              </select>
              <button type="submit" className="btn btn-secondary btn-sm">Show</button>
            </form>
            <OrdersTable orders={orders} productTitles={Object.fromEntries(products.map((p) => [p.id, p.title]))} sellerNames={names} />
          </>
        );
      }}
    </AdminPage>
  );
}
