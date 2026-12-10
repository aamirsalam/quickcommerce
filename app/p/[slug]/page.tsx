import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategories, getProduct, getSeller } from '@/lib/commerce';
import { copy } from '@/lib/copy';
import { formatINR, gstPortion } from '@/lib/format';
import { AddToBag } from '@/components/AddToBag';
import { PincodeCheck } from '@/components/PincodeCheck';
import { ProductImage } from '@/components/ProductImage';
import s from './product.module.css';

export async function generateMetadata({ params }: PageProps<'/p/[slug]'>): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  return p ? { title: p.title, description: p.description } : { title: 'Not found' };
}

export default async function ProductPage({ params }: PageProps<'/p/[slug]'>) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const [seller, categories] = await Promise.all([getSeller(product.sellerId), getCategories()]);
  const category = categories.find((c) => c.id === product.categoryId);

  return (
    <div className={`container ${s.layout}`}>
      <div className={s.gallery}>
        <ProductImage image={product.images[0]} priority sizes="(min-width: 900px) 55vw, 100vw" />
      </div>
      <div className={s.info}>
        {category && <Link href={`/c/${category.slug}`} className={s.back}>{category.name}</Link>}
        <h1 className={s.title}>{product.title}</h1>
        {seller && <p className="muted">{copy.product.soldBy} <Link href={`/search?seller=${seller.id}`}>{seller.businessName}</Link></p>}
        <p className={s.price}>
          {formatINR(product.pricePaise)} <span className={s.gst}>{copy.product.inclGst}</span>
        </p>
        {product.stock > 0 && product.stock <= 5 && <p className={s.few}>{copy.product.fewLeft(product.stock)}</p>}
        <AddToBag productId={product.id} stock={product.stock} />
        <PincodeCheck />
        <section className={s.details} aria-labelledby="details">
          <h2 id="details" className={s.detailsTitle}>{copy.product.details}</h2>
          <p className="measure">{product.description}</p>
          <dl className={s.facts}>
            <dt>{copy.product.gstRate}</dt><dd>{product.gstRate}% ({formatINR(gstPortion(product.pricePaise, product.gstRate))} of the price)</dd>
            <dt>{copy.product.hsn}</dt><dd>{product.hsn}</dd>
          </dl>
        </section>
      </div>
    </div>
  );
}
