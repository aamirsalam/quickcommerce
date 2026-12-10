'use client';

import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { resetDemo, setDemoRole } from '@/app/actions';
import { copy } from '@/lib/copy';
import s from './DemoBar.module.css';

export function DemoBarForm({ options, current }: { options: { value: string; label: string }[]; current: string }) {
  const pathname = usePathname();
  const form = useRef<HTMLFormElement>(null);
  return (
    <aside className={s.bar} aria-label={copy.demo.label}>
      <div className={`container ${s.inner}`}>
        <span className={s.tag}>{copy.demo.label}</span>
        <form ref={form} action={setDemoRole} className={s.form}>
          <input type="hidden" name="next" value={pathname} />
          <label htmlFor="demo-role" className={s.label}>{copy.demo.viewAs}</label>
          <select id="demo-role" name="role" defaultValue={current} key={current} className={s.select} onChange={() => form.current?.requestSubmit()}>
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <noscript><button type="submit" className="btn btn-sm btn-secondary">{copy.demo.switch}</button></noscript>
        </form>
        <form action={resetDemo} className={s.reset}>
          <input type="hidden" name="next" value={pathname} />
          <button type="submit" className={s.resetBtn}>{copy.demo.reset}</button>
        </form>
      </div>
    </aside>
  );
}
