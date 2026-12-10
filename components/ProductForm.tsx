'use client';

import { useFocusFirstError } from '@/components/useFocusFirstError';
import { useActionState } from 'react';
import { saveProduct } from '@/app/seller/actions';
import type { Category, Product } from '@/lib/commerce';
import { GST_RATES, paiseToRupeesInput } from '@/lib/format';
import { emptyForm } from '@/lib/form-state';
import { PICTURES } from '@/lib/product-form';
import { Field } from './Field';

export function ProductForm({ categories, product }: { categories: Category[]; product?: Product }) {
  const [state, action, pending] = useActionState(saveProduct, emptyForm);
  const formRef = useFocusFirstError(state);
  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};
  const val = (k: string, fallback: string) => v[k] ?? fallback;
  const currentPicture = product?.images[0]?.src.match(/\/img\/p\/(.+)\.svg$/)?.[1] ?? '';

  return (
    <form ref={formRef} action={action} className="form" noValidate>
      {product && <input type="hidden" name="id" value={product.id} />}
      {state.error && <p className="notice notice-danger" role="alert" tabIndex={-1}>{state.error}</p>}
      <Field id="title" label="Product name" error={e.title}>
        {(a) => <input {...a} name="title" className="input" defaultValue={val('title', product?.title ?? '')} maxLength={140} />}
      </Field>
      <Field id="description" label="Description" help="A sentence or two: what it is, size, material." error={e.description}>
        {(a) => <textarea {...a} name="description" className="textarea" defaultValue={val('description', product?.description ?? '')} maxLength={1000} />}
      </Field>
      <Field id="categoryId" label="Category" error={e.categoryId}>
        {(a) => (
          <select {...a} name="categoryId" className="select" defaultValue={val('categoryId', product?.categoryId ?? '')}>
            <option value="" disabled>Choose a category</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        )}
      </Field>
      <Field id="price" label="Price in rupees, including GST" error={e.price ?? e.pricePaise}>
        {(a) => <input {...a} name="price" className="input" inputMode="decimal" defaultValue={val('price', product ? paiseToRupeesInput(product.pricePaise) : '')} />}
      </Field>
      <Field id="gstRate" label="GST rate" error={e.gstRate}>
        {(a) => (
          <select {...a} name="gstRate" className="select" defaultValue={val('gstRate', String(product?.gstRate ?? 5))}>
            {GST_RATES.map((r) => <option key={r} value={r}>{r}%</option>)}
          </select>
        )}
      </Field>
      <Field id="hsn" label="HSN code" help="4 to 8 digits. Your accountant or GST invoice will have it." error={e.hsn}>
        {(a) => <input {...a} name="hsn" className="input" inputMode="numeric" defaultValue={val('hsn', product?.hsn ?? '')} maxLength={8} />}
      </Field>
      <Field id="stock" label="How many do you have?" error={e.stock}>
        {(a) => <input {...a} name="stock" className="input" inputMode="numeric" defaultValue={val('stock', String(product?.stock ?? ''))} />}
      </Field>
      <Field id="picture" label="Picture" help="Photo uploads arrive with the live store. For now, pick a sample picture.">
        {(a) => (
          <select {...a} name="picture" className="select" defaultValue={val('picture', currentPicture)}>
            <option value="">No picture</option>
            {PICTURES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        )}
      </Field>
      <Field id="alt" label="Describe the picture" help="For people using screen readers, for example: a white mug on a table.">
        {(a) => <input {...a} name="alt" className="input" defaultValue={val('alt', product?.images[0]?.alt ?? '')} maxLength={200} />}
      </Field>
      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>{pending ? 'Saving…' : product ? 'Save changes' : 'Add product'}</button>
      </div>
    </form>
  );
}
