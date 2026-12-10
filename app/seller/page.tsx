import type { Metadata } from 'next';
import Link from 'next/link';
import { getOrders, getProducts, getSeller } from '@/lib/commerce';
import { RoleGate } from '@/components/RoleGate';
import { SellerNav } from '@/components/SellerNav';

export const metadata: Metadata = { title: 'Seller' };

export default function SellerHome() {
  return (
    <RoleGate allow={['seller']}>
      {async (role) => {
        if (role.role !== 'seller') return null;
        const seller = await getSeller(role.sellerId);
        if (!seller) return <div className="container page"><p className="notice">This seller profile no longer exists. Pick another role in the Demo bar.</p></div>;

        if (seller.status === 'pending') {
          return (
            <div className="container page">
              <h1 className="page-title">Thanks, {seller.name}</h1>
              <div className="notice measure"><p>We&apos;re checking your details for {seller.businessName}. You&apos;ll be able to add products as soon as your profile is approved.</p></div>
            </div>
          );
        }
        if (seller.status === 'rejected') {
          return (
            <div className="container page">
              <h1 className="page-title">Your application wasn&apos;t approved</h1>
              <div className="notice notice-danger measure"><p>Reason: {seller.rejectionReason}</p></div>
              <p className="muted measure" style={{ marginTop: 'var(--space-4)' }}>Fix the details and apply again.</p>
              <p style={{ marginTop: 'var(--space-4)' }}><Link href="/seller/apply" className="btn btn-secondary">Apply again</Link></p>
            </div>
          );
        }

        const [products, orders] = await Promise.all([getProducts({ sellerId: seller.id, includeHidden: true }), getOrders({ sellerId: seller.id })]);
        const open = orders.filter((o) => o.status === 'placed').length;
        return (
          <div className="container page">
            <h1 className="page-title">{seller.businessName}</h1>
            <SellerNav current="/seller" />
            <ul className="overview">
              <li><Link href="/seller/orders"><strong>{open}</strong> {open === 1 ? 'order' : 'orders'} to send</Link></li>
              <li><Link href="/seller/products"><strong>{products.length}</strong> {products.length === 1 ? 'product' : 'products'} listed</Link></li>
            </ul>
            <p style={{ marginTop: 'var(--space-6)' }}><Link href="/seller/products/new" className="btn btn-primary">Add a product</Link></p>
          </div>
        );
      }}
    </RoleGate>
  );
}
