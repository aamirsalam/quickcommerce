import type { Product } from '@/lib/commerce';
import { ProductCard } from './ProductCard';

export function ProductGrid({ products, names }: { products: Product[]; names: Record<string, string> }) {
  return (
    <div className="grid">
      {products.map((p, i) => <ProductCard key={p.id} product={p} sellerName={names[p.sellerId]} priority={i < 2} />)}
    </div>
  );
}
