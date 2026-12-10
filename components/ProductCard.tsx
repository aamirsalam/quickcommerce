import Link from 'next/link';
import type { Product } from '@/lib/commerce';
import { copy } from '@/lib/copy';
import { formatINR } from '@/lib/format';
import { ProductImage } from './ProductImage';
import s from './ProductCard.module.css';

export function ProductCard({ product, sellerName, priority }: { product: Product; sellerName: string; priority?: boolean }) {
  return (
    <article className={s.card}>
      <Link href={`/p/${product.slug}`} className={s.link}>
        <ProductImage image={product.images[0]} priority={priority} />
        <h3 className={s.title}>{product.title}</h3>
      </Link>
      <p className={s.seller}>{sellerName}</p>
      <p className={s.price}>
        {formatINR(product.pricePaise)}
        {product.stock === 0 && <span className={s.out}>{copy.product.outOfStock}</span>}
      </p>
    </article>
  );
}
