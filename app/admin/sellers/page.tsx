import type { Metadata } from 'next';
import Link from 'next/link';
import { getSellerCategories, getSellers, type SellerStatus } from '@/lib/commerce';
import { AdminPage } from '@/components/AdminPage';
import s from '../admin.module.css';

export const metadata: Metadata = { title: 'Sellers' };

const TABS: { status: SellerStatus; text: string }[] = [
  { status: 'pending', text: 'Waiting for you' },
  { status: 'approved', text: 'Approved' },
  { status: 'rejected', text: 'Turned down' },
];

const date = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

export default async function AdminSellers({ searchParams }: PageProps<'/admin/sellers'>) {
  const requested = (await searchParams).tab;
  const tab = TABS.find((t) => t.status === requested)?.status ?? 'pending';
  return (
    <AdminPage title="Sellers" current="/admin/sellers">
      {async () => {
        const [all, cats] = await Promise.all([getSellers(), getSellerCategories()]);
        const catName = Object.fromEntries(cats.map((c) => [c.id, c.name]));
        const shown = all.filter((x) => x.status === tab && x.id !== 'owner');
        return (
          <>
            <ul className={s.tabs}>
              {TABS.map((t) => {
                const n = all.filter((x) => x.status === t.status && x.id !== 'owner').length;
                return (
                  <li key={t.status}>
                    <Link href={`/admin/sellers?tab=${t.status}`} className={s.tab} aria-current={t.status === tab ? 'page' : undefined}>{t.text} ({n})</Link>
                  </li>
                );
              })}
            </ul>
            {shown.length === 0 ? (
              <p className="muted">{tab === 'pending' ? 'No one is waiting. New applications show up here.' : 'No sellers here yet.'}</p>
            ) : (
              <ul className={s.rows}>
                {shown.map((x) => (
                  <li key={x.id}>
                    <Link href={`/admin/sellers/${x.id}`} className={s.row}>
                      <span className={s.rowTitle}>{x.businessName}</span>
                      <span className="muted">{x.name}, {catName[x.sellerCategoryId] ?? 'no type'}</span>
                      <span className="muted">Applied {date.format(new Date(x.appliedAt))}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        );
      }}
    </AdminPage>
  );
}
