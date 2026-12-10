'use client';

import { useEffect, useState } from 'react';
import { copy } from '@/lib/copy';
import { useCart } from './CartProvider';

export function AddToBag({ productId, stock }: { productId: string; stock: number }) {
  const { lines, dispatch } = useCart();
  const [added, setAdded] = useState(false);
  const inBag = lines.find((l) => l.productId === productId)?.qty ?? 0;
  const atLimit = inBag >= stock;

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2400);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
      <button type="button" className="btn btn-primary" disabled={stock === 0 || atLimit}
        onClick={() => { dispatch({ type: 'add', productId, stock }); setAdded(true); }}>
        {stock === 0 ? copy.product.outOfStock : copy.product.addToBag}
      </button>
      <p role="status" className="muted" style={{ minHeight: '1.55em', fontSize: 'var(--text-xs)' }}>
        {added ? `${copy.product.added} (${inBag})` : atLimit && stock > 0 ? `You have all ${stock} in your bag.` : ''}
      </p>
    </div>
  );
}
