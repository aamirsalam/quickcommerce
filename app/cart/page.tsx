import type { Metadata } from 'next';
import { getProducts, getSellerNames } from '@/lib/commerce';
import { copy } from '@/lib/copy';
import { CartView, type CartProduct } from './CartView';

export const metadata: Metadata = { title: copy.cart.title };

export default async function CartPage() {
  // shortcut: sends every visible product's summary to the client so the bag can render from localStorage; fine for a demo catalogue, replace with a cart API in phase 2
  const [products, names] = await Promise.all([getProducts(), getSellerNames()]);
  const catalogue: Record<string, CartProduct> = Object.fromEntries(
    products.map((p) => [p.id, { slug: p.slug, title: p.title, pricePaise: p.pricePaise, stock: p.stock, image: p.images[0], seller: names[p.sellerId] }]),
  );
  return (
    <div className="container page">
      <h1 className="page-title">{copy.cart.title}</h1>
      <CartView catalogue={catalogue} />
    </div>
  );
}
