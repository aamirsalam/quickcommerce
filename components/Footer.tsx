import Link from 'next/link';
import { copy } from '@/lib/copy';
import s from './Footer.module.css';

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`container ${s.inner}`}>
        <p className={s.wordmark}>{copy.storeName}</p>
        <ul className={s.links}>
          <li><Link href="/seller/apply">{copy.nav.sell}</Link></li>
        </ul>
        <p className={s.demo}>{copy.footer.demo}</p>
      </div>
    </footer>
  );
}
