import type { Metadata } from 'next';
import Link from 'next/link';
import { getOrders, getProducts, getSellers } from '@/lib/commerce';
import { AdminPage } from '@/components/AdminPage';

export const metadata: Metadata = { title: 'Admin' };

export default function AdminHome() {
  return (
    <AdminPage title="Your store" current="/admin">
      {async () => {
        const [pending, orders, hidden] = await Promise.all([
          getSellers('pending'), getOrders(), getProducts({ includeHidden: true }).then((p) => p.filter((x) => x.hidden)),
        ]);
        const toSend = orders.filter((o) => o.status === 'placed').length;
        return (
          <ul className="overview">
            <li><Link href="/admin/sellers"><strong>{pending.length}</strong> {pending.length === 1 ? 'seller is' : 'sellers are'} waiting for you</Link></li>
            <li><Link href="/admin/orders"><strong>{toSend}</strong> {toSend === 1 ? 'order' : 'orders'} not sent yet</Link></li>
            <li><Link href="/admin/products"><strong>{hidden.length}</strong> hidden {hidden.length === 1 ? 'product' : 'products'}</Link></li>
          </ul>
        );
      }}
    </AdminPage>
  );
}
