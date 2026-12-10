import Link from 'next/link';
import { getCategories } from '@/lib/commerce';
import { copy } from '@/lib/copy';
import { Icon } from './Icon';
import { BagLink } from './BagLink';
import { Logo } from './Logo';
import { getRole } from '@/lib/session';
import s from './Header.module.css';

export async function Header() {
  const [categories, role] = await Promise.all([getCategories(), getRole()]);
  const area = role.role === 'admin' ? { href: '/admin', label: copy.nav.admin } : role.role === 'seller' ? { href: '/seller', label: copy.nav.yourShop } : null;
  return (
    <header className={s.header}>
      <div className={`container ${s.bar}`}>
        <Link href="/" className={s.wordmark} translate="no"><Logo className={s.mark} />{copy.storeName}</Link>
        <nav aria-label={copy.nav.label} className={s.nav}>
          <ul className={s.navList}>
            {categories.map((c) => (
              <li key={c.id}><Link href={`/c/${c.slug}`} className={s.navLink}>{c.name}</Link></li>
            ))}
          </ul>
        </nav>
        <form action="/search" role="search" className={s.search}>
          <label htmlFor="header-q" className="visually-hidden">{copy.nav.search}</label>
          <input id="header-q" name="q" type="search" placeholder={copy.nav.searchPlaceholder} className={s.searchInput} enterKeyHint="search" />
        </form>
        <div className={s.actions}>
          {area && <Link href={area.href} className={s.areaLink}>{area.label}</Link>}
          <Link href="/search" className={`${s.iconLink} ${s.searchIcon}`} aria-label={copy.nav.search}><Icon name="search" /></Link>
          {!area && <Link href="/signin" className={s.iconLink} aria-label={copy.nav.signIn}><Icon name="user" /></Link>}
          <BagLink />
        </div>
      </div>
    </header>
  );
}
