import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProducts, getSeller, getSellerCategories } from '@/lib/commerce';
import { AdminPage } from '@/components/AdminPage';
import { approve } from '../../actions';
import { TurnDownForm } from './TurnDownForm';
import s from '../../admin.module.css';

export const metadata: Metadata = { title: 'Seller' };

const STATUS = { pending: ['Waiting for you', 'pill-warn'], approved: ['Approved', 'pill-ok'], rejected: ['Turned down', 'pill-danger'] } as const;

export default async function AdminSeller({ params, searchParams }: PageProps<'/admin/sellers/[id]'>) {
  const { id } = await params;
  const done = (await searchParams).done;
  return (
    <AdminPage title="Seller" current="/admin/sellers">
      {async () => {
        const seller = await getSeller(id);
        if (!seller) notFound();
        const [cats, products] = await Promise.all([getSellerCategories(), getProducts({ sellerId: id, includeHidden: true })]);
        const [statusText, tone] = STATUS[seller.status];
        return (
          <>
            <p><Link href={`/admin/sellers?tab=${seller.status}`} className="btn btn-quiet" style={{ paddingInline: 0 }}>Back to sellers</Link></p>
            {done === 'approved' && <p className="notice notice-ok" role="status" style={{ marginBottom: 'var(--space-5)' }}>Approved. {seller.businessName} can add products now.</p>}
            {done === 'rejected' && <p className="notice" role="status" style={{ marginBottom: 'var(--space-5)' }}>Turned down. The seller will see your reason.</p>}
            <h2 className="section-title" style={{ marginBottom: 'var(--space-3)' }}>{seller.businessName}</h2>
            <p style={{ marginBottom: 'var(--space-5)' }}><span className={`pill ${tone}`}>{statusText}</span></p>
            <dl className={s.facts}>
              <dt>Name</dt><dd>{seller.name}</dd>
              <dt>Seller type</dt><dd>{cats.find((c) => c.id === seller.sellerCategoryId)?.name ?? 'Not set'}</dd>
              <dt>GSTIN</dt><dd>{seller.gstin}</dd>
              <dt>Mobile</dt><dd><a href={`tel:+91${seller.phone}`}>+91 {seller.phone.slice(0, 5)} {seller.phone.slice(5)}</a></dd>
              <dt>Products</dt><dd>{products.length}</dd>
              {seller.rejectionReason && <><dt>Reason given</dt><dd>{seller.rejectionReason}</dd></>}
            </dl>
            {seller.id !== 'owner' && (
              <div className={s.decide}>
                {seller.status !== 'approved' && (
                  <form action={approve}>
                    <input type="hidden" name="id" value={seller.id} />
                    <button type="submit" className="btn btn-primary">Approve {seller.businessName}</button>
                  </form>
                )}
                {seller.status !== 'rejected' && <TurnDownForm id={seller.id} approved={seller.status === 'approved'} />}
              </div>
            )}
          </>
        );
      }}
    </AdminPage>
  );
}
