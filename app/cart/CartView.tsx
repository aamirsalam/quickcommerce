'use client';

import Link from 'next/link';
import type { ProductImage as Img } from '@/lib/commerce';
import { copy } from '@/lib/copy';
import { formatINR } from '@/lib/format';
import { useCart } from '@/components/CartProvider';
import { Icon } from '@/components/Icon';
import { ProductImage } from '@/components/ProductImage';
import s from './cart.module.css';

export type CartProduct = { slug: string; title: string; pricePaise: number; stock: number; image?: Img; seller: string };

export function CartView({ catalogue }: { catalogue: Record<string, CartProduct> }) {
  const { lines, ready, dispatch } = useCart();

  if (!ready) return <div className={s.empty} aria-busy="true" />;

  if (lines.length === 0) {
    return (
      <div className={s.empty}>
        <p>{copy.cart.empty}</p>
        <Link href="/#new" className="btn btn-primary">{copy.cart.emptyAction}</Link>
      </div>
    );
  }

  const total = lines.reduce((sum, l) => sum + (catalogue[l.productId] ? catalogue[l.productId].pricePaise * Math.min(l.qty, catalogue[l.productId].stock) : 0), 0);

  return (
    <div className={s.layout}>
      <ul className={s.lines}>
        {lines.map((l) => {
          const p = catalogue[l.productId];
          if (!p) {
            return (
              <li key={l.productId} className={s.line}>
                <p className="muted">{copy.cart.unavailable}</p>
                <button type="button" className="btn btn-quiet" onClick={() => dispatch({ type: 'remove', productId: l.productId })}>{copy.cart.remove}</button>
              </li>
            );
          }
          return (
            <li key={l.productId} className={s.line}>
              <Link href={`/p/${p.slug}`} className={s.thumb} tabIndex={-1} aria-hidden="true"><ProductImage image={p.image} /></Link>
              <div className={s.lineInfo}>
                <Link href={`/p/${p.slug}`} className={s.lineTitle}>{p.title}</Link>
                <p className="muted">{p.seller}</p>
                <div className={s.lineControls}>
                  <div className={s.stepper} role="group" aria-label={`${copy.cart.qty}: ${p.title}`}>
                    <button type="button" className={s.step} aria-label={copy.cart.decrease} onClick={() => dispatch({ type: 'setQty', productId: l.productId, qty: l.qty - 1, stock: p.stock })}><Icon name="minus" size={18} /></button>
                    <output className={s.qty} aria-live="polite">{l.qty}</output>
                    <button type="button" className={s.step} aria-label={copy.cart.increase} disabled={l.qty >= p.stock} onClick={() => dispatch({ type: 'setQty', productId: l.productId, qty: l.qty + 1, stock: p.stock })}><Icon name="plus" size={18} /></button>
                  </div>
                  <button type="button" className="btn btn-quiet btn-sm" onClick={() => dispatch({ type: 'remove', productId: l.productId })}>{copy.cart.remove}</button>
                </div>
              </div>
              <p className={s.linePrice}>{formatINR(p.pricePaise * l.qty)}</p>
            </li>
          );
        })}
      </ul>
      <aside className={s.summary} aria-label="Order summary">
        <p className={s.total}><span>{copy.cart.total}</span><span>{formatINR(total)}</span></p>
        <p className="muted">{copy.cart.gstNote}</p>
        <button type="button" className="btn btn-primary" aria-disabled="true" aria-describedby="checkout-note">{copy.cart.checkout}</button>
        <p id="checkout-note" className={s.note}>{copy.cart.checkoutSoon}</p>
      </aside>
    </div>
  );
}
