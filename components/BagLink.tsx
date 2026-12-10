'use client';

import Link from 'next/link';
import { cartCount } from '@/lib/cart';
import { copy } from '@/lib/copy';
import { useCart } from './CartProvider';
import { Icon } from './Icon';
import s from './Header.module.css';

export function BagLink() {
  const { lines } = useCart();
  const count = cartCount(lines);
  return (
    <Link href="/cart" className={s.iconLink} aria-label={count ? `${copy.nav.bag}, ${count} ${count === 1 ? 'item' : 'items'}` : copy.nav.bag}>
      <Icon name="bag" />
      {count > 0 && <span className={s.count} aria-hidden="true">{count > 99 ? '99+' : count}</span>}
    </Link>
  );
}
