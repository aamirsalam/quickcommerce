import type { Metadata } from 'next';
import { getOrders, getProducts } from '@/lib/commerce';
import { ApprovedSeller } from '@/components/ApprovedSeller';
import { OrdersTable } from '@/components/OrdersTable';
import { SellerNav } from '@/components/SellerNav';

export const metadata: Metadata = { title: 'Orders' };

export default function SellerOrders() {
  return (
    <ApprovedSeller>
      {async (seller) => {
        const [orders, products] = await Promise.all([getOrders({ sellerId: seller.id }), getProducts({ sellerId: seller.id, includeHidden: true })]);
        const titles = Object.fromEntries(products.map((p) => [p.id, p.title]));
        return (
          <div className="container page">
            <h1 className="page-title">{seller.businessName}</h1>
            <SellerNav current="/seller/orders" />
            <OrdersTable orders={orders} productTitles={titles} />
          </div>
        );
      }}
    </ApprovedSeller>
  );
}
