import Link from 'next/link';
import { getCategories } from '@/lib/commerce';
import { copy } from '@/lib/copy';
import { Icon } from './Icon';
import { BagLink } from './BagLink';
import s from './Header.module.css';

export async function Header() {
  const categories = await getCategories();
  return (
    <header className={s.header}>
      <div className={`container ${s.bar}`}>
        <Link href="/" className={s.wordmark}>{copy.storeName}</Link>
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
          <Link href="/search" className={`${s.iconLink} ${s.searchIcon}`}><Icon name="search" label={copy.nav.search} /></Link>
          <Link href="/signin" className={s.iconLink}><Icon name="user" label={copy.nav.signIn} /></Link>
          <BagLink />
        </div>
      </div>
    </header>
  );
}
