import Link from 'next/link';
import { getCategories, getProducts, getSellerCategories, getSellerNames, getSellers } from '@/lib/commerce';
import { ProductCard } from '@/components/ProductCard';
import { ProductImage } from '@/components/ProductImage';
import s from './home.module.css';

const CATEGORY_ART: Record<string, string> = { home: 'basket', kitchen: 'bowl', clothing: 'shirt', bath: 'soap' };

export default async function Home() {
  const [products, categories, names, sellers, sellerCats] = await Promise.all([
    getProducts(), getCategories(), getSellerNames(), getSellers('approved'), getSellerCategories(),
  ]);
  const hero = products.find((p) => p.slug === 'handwoven-cotton-throw') ?? products[0];
  const latest = products.filter((p) => p.id !== hero?.id && p.stock > 0).slice(-8).reverse();
  const catName = Object.fromEntries(sellerCats.map((c) => [c.id, c.name]));
  const makers = sellers.filter((x) => x.id !== 'owner');

  return (
    <>
      <section className={`container ${s.hero}`}>
        <div className={s.heroText}>
          <h1 className={s.headline}>Everyday goods from small makers and shops.</h1>
          <p className={s.lede}>Pottery, linen and clothing from sellers we check before they can list.</p>
          <div className={s.actions}>
            <a href="#new" className="btn btn-primary">Shop new arrivals</a>
            <Link href="/seller/apply" className="btn btn-secondary">Sell on Kora</Link>
          </div>
        </div>
        {hero && (
          <Link href={`/p/${hero.slug}`} className={s.heroStage}>
            <ProductImage image={hero.images[0]} priority sizes="(min-width: 900px) 50vw, 100vw" />
            <span className={s.heroCaption}>{hero.title}, by {names[hero.sellerId]}</span>
          </Link>
        )}
      </section>

      <section className="container" aria-labelledby="cats">
        <h2 id="cats" className="visually-hidden">Categories</h2>
        <ul className={s.cats}>
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/c/${c.slug}`} className={s.cat}>
                <ProductImage image={{ src: `/img/p/${CATEGORY_ART[c.slug] ?? 'tote'}.svg`, alt: '' }} />
                <span className={s.catName}>{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="new" className={`container ${s.section}`} aria-labelledby="new-title">
        <h2 id="new-title" className="section-title">New arrivals</h2>
        <div className="grid">
          {latest.map((p) => <ProductCard key={p.id} product={p} sellerName={names[p.sellerId]} />)}
        </div>
      </section>

      <section className={`container ${s.section}`} aria-labelledby="sellers-title">
        <h2 id="sellers-title" className="section-title">Who you&apos;re buying from</h2>
        <ul className={s.sellers}>
          {makers.map((m) => (
            <li key={m.id} className={s.seller}>
              <Link href={`/search?seller=${m.id}`} className={s.sellerLink}>{m.businessName}</Link>
              <span className="muted">{catName[m.sellerCategoryId]}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`container ${s.section}`}>
        <div className={s.sell}>
          <h2 className="section-title">Make or stock good things?</h2>
          <p className="muted measure">Apply with your GSTIN. Once we approve your profile, you can start listing products.</p>
          <Link href="/seller/apply" className="btn btn-primary">Apply to sell</Link>
        </div>
      </section>
    </>
  );
}
