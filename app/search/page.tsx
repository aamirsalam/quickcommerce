import type { Metadata } from 'next';
import Link from 'next/link';
import { getProducts, getSellerNames } from '@/lib/commerce';
import { ProductGrid } from '@/components/ProductGrid';
import s from './search.module.css';

export const metadata: Metadata = { title: 'Search' };

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

export default async function SearchPage({ searchParams }: PageProps<'/search'>) {
  const sp = await searchParams;
  const q = first(sp.q).trim().slice(0, 100);
  const sellerId = first(sp.seller);
  const names = await getSellerNames();
  const seller = sellerId && names[sellerId] ? sellerId : '';
  // With no search yet, show everything so the page is never blank.
  const products = await getProducts({ query: q || undefined, sellerId: seller || undefined });
  const heading = seller ? `From ${names[seller]}` : q ? `Results for “${q}”` : 'All products';

  return (
    <div className="container page">
      <h1 className="page-title">{heading}</h1>
      <form action="/search" role="search" className={s.form}>
        <label htmlFor="q" className="visually-hidden">Search products</label>
        <input id="q" name="q" type="search" defaultValue={q} placeholder="Mugs, linen, kurta…" className="input" enterKeyHint="search" />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>
      {(q || seller) && products.length === 0 && (
        <div className={s.empty}>
          <p>Nothing matches{q ? ` “${q}”` : ''}. Try a shorter word, or browse a category.</p>
          <Link href="/" className="btn btn-secondary">Back to the shop</Link>
        </div>
      )}
      {products.length > 0 && (
        <>
          {(q || seller) && <p className="muted" role="status">{products.length} {products.length === 1 ? 'product' : 'products'}</p>}
          <ProductGrid products={products} names={names} />
        </>
      )}
    </div>
  );
}
