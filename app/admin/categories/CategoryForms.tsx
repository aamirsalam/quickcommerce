'use client';

import { useActionState } from 'react';
import { emptyForm } from '@/lib/form-state';
import { addCategory, removeCategory, renameCategory } from '../actions';
import s from '../admin.module.css';

export function CategoryRow({ id, name, used }: { id: string; name: string; used: number }) {
  const [renamed, rename, renaming] = useActionState(renameCategory, emptyForm);
  const [removed, remove, removing] = useActionState(removeCategory, emptyForm);
  const error = renamed.error ?? removed.error;
  return (
    <li className={s.catRow}>
      <form action={rename} className={s.inline}>
        <input type="hidden" name="id" value={id} />
        <label htmlFor={`cat-${id}`} className="visually-hidden">Name</label>
        <input id={`cat-${id}`} name="name" className="input" defaultValue={name} maxLength={40} aria-invalid={renamed.error ? true : undefined} aria-describedby={`cat-${id}-msg`} />
        <button type="submit" className="btn btn-secondary btn-sm" disabled={renaming}>Save</button>
      </form>
      <div className={s.inline} style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="muted">{used === 0 ? 'No sellers yet' : `${used} ${used === 1 ? 'seller' : 'sellers'}`}</span>
        <form action={remove}>
          <input type="hidden" name="id" value={id} />
          <button type="submit" className="btn btn-quiet btn-sm" disabled={removing}>Remove<span className="visually-hidden"> {name}</span></button>
        </form>
      </div>
      <p id={`cat-${id}-msg`} role="status" className={error ? 'error' : 'muted'}>{error ?? renamed.ok ?? ''}</p>
    </li>
  );
}

export function AddCategory() {
  const [state, action, pending] = useActionState(addCategory, emptyForm);
  return (
    <form action={action} className="field" key={state.ok}>
      <label htmlFor="new-cat">Add a seller type</label>
      <div className={s.inline}>
        <input id="new-cat" name="name" className="input" maxLength={40} defaultValue={state.ok ? '' : state.values?.name} aria-invalid={state.error ? true : undefined} aria-describedby="new-cat-msg" />
        <button type="submit" className="btn btn-primary btn-sm" disabled={pending}>Add</button>
      </div>
      <p id="new-cat-msg" role="status" className={state.error ? 'error' : 'muted'}>{state.error ?? state.ok ?? ''}</p>
    </form>
  );
}
