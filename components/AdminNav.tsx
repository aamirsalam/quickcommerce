import { AreaNav } from './AreaNav';

export function AdminNav({ current }: { current: string }) {
  return <AreaNav label="Admin" current={current} links={[
    { href: '/admin', text: 'Overview' },
    { href: '/admin/sellers', text: 'Sellers' },
    { href: '/admin/products', text: 'Products' },
    { href: '/admin/orders', text: 'Orders' },
    { href: '/admin/categories', text: 'Seller types' },
  ]} />;
}
