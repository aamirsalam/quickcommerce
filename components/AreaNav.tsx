import Link from 'next/link';
import s from './AreaNav.module.css';

/** Sub-navigation for the seller and admin areas. */
export function AreaNav({ label, links, current }: { label: string; links: { href: string; text: string }[]; current: string }) {
  return (
    <nav aria-label={label} className={s.nav}>
      <ul className={s.list}>
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className={s.link} aria-current={l.href === current ? 'page' : undefined}>{l.text}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
