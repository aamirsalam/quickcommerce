import type { Order, OrderStatus } from '@/lib/commerce';
import { formatINR } from '@/lib/format';

const STATUS: Record<OrderStatus, { text: string; tone: string }> = {
  placed: { text: 'To send', tone: 'pill-warn' },
  shipped: { text: 'On the way', tone: 'pill-neutral' },
  delivered: { text: 'Delivered', tone: 'pill-ok' },
  cancelled: { text: 'Cancelled', tone: 'pill-danger' },
};

const date = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' });

export function OrdersTable({ orders, productTitles, sellerNames }: { orders: Order[]; productTitles: Record<string, string>; sellerNames?: Record<string, string> }) {
  if (orders.length === 0) return <p className="muted">No orders yet. They&apos;ll show up here as soon as someone buys.</p>;
  return (
    <table className="table">
      <thead>
        <tr><th>Order</th><th>Date</th><th>Items</th>{sellerNames && <th>Seller</th>}<th>Customer</th><th>Total</th><th>Status</th></tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.id}>
            <td data-label="Order">{o.id}</td>
            <td data-label="Date">{date.format(new Date(o.placedAt))}</td>
            <td data-label="Items">{o.items.map((i) => `${productTitles[i.productId] ?? 'Removed product'} × ${i.qty}`).join(', ')}</td>
            {sellerNames && <td data-label="Seller">{sellerNames[o.sellerId]}</td>}
            <td data-label="Customer">{o.customerName}, {o.pincode}</td>
            <td data-label="Total">{formatINR(o.items.reduce((s, i) => s + i.unitPricePaise * i.qty, 0))}</td>
            <td data-label="Status"><span className={`pill ${STATUS[o.status].tone}`}>{STATUS[o.status].text}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
