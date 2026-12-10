import { AreaNav } from './AreaNav';

export function SellerNav({ current }: { current: string }) {
  return <AreaNav label="Seller" current={current} links={[
    { href: '/seller', text: 'Overview' },
    { href: '/seller/products', text: 'Your products' },
    { href: '/seller/orders', text: 'Orders' },
  ]} />;
}
