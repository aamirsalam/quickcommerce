'use client';

import { useFocusFirstError } from '@/components/useFocusFirstError';
import { useActionState } from 'react';
import { Field } from '@/components/Field';
import type { SellerCategory } from '@/lib/commerce';
import { emptyForm } from '@/lib/form-state';
import { applyToSell } from '../actions';

export function ApplyForm({ categories }: { categories: SellerCategory[] }) {
  const [state, action, pending] = useActionState(applyToSell, emptyForm);
  const formRef = useFocusFirstError(state);
  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};
  return (
    <form ref={formRef} action={action} className="form" noValidate>
      {state.error && <p className="notice notice-danger" role="alert" tabIndex={-1}>{state.error}</p>}
      <Field id="name" label="Your name" error={e.name}>
        {(a) => <input {...a} name="name" className="input" autoComplete="name" defaultValue={v.name} />}
      </Field>
      <Field id="businessName" label="Business name" help="As it appears on your GST registration." error={e.businessName}>
        {(a) => <input {...a} name="businessName" className="input" autoComplete="organization" defaultValue={v.businessName} />}
      </Field>
      <Field id="sellerCategoryId" label="What kind of seller are you?" error={e.sellerCategoryId}>
        {(a) => (
          <select {...a} name="sellerCategoryId" className="select" defaultValue={v.sellerCategoryId ?? ''}>
            <option value="" disabled>Choose one</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        )}
      </Field>
      <Field id="gstin" label="GSTIN" help="15 characters, for example 32ABCDE1234F1Z5." error={e.gstin}>
        {(a) => <input {...a} name="gstin" className="input" autoCapitalize="characters" spellCheck={false} maxLength={15} defaultValue={v.gstin} />}
      </Field>
      <Field id="phone" label="Mobile number" help="We'll use this to contact you about your application." error={e.phone}>
        {(a) => <input {...a} name="phone" type="tel" className="input" autoComplete="tel" inputMode="tel" defaultValue={v.phone} />}
      </Field>
      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>{pending ? 'Sending…' : 'Send application'}</button>
      </div>
    </form>
  );
}
