'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { CommerceError, createProduct, submitSellerApplication, updateProduct } from '@/lib/commerce';
import { formValues, type FormState } from '@/lib/form-state';
import { readProductForm } from '@/lib/product-form';
import { ROLE_COOKIE, serializeRole } from '@/lib/role';
import { getRole } from '@/lib/session';

function fromError(e: unknown, values: Record<string, string>): FormState {
  if (e instanceof CommerceError) {
    if (e.fieldErrors) return { fieldErrors: e.fieldErrors, values };
    return e.field ? { fieldErrors: { [e.field]: e.message }, values } : { error: e.message, values };
  }
  throw e;
}

export async function applyToSell(_: FormState, fd: FormData): Promise<FormState> {
  const values = formValues(fd);
  let sellerId: string;
  try {
    const seller = await submitSellerApplication({
      name: values.name ?? '', businessName: values.businessName ?? '', sellerCategoryId: values.sellerCategoryId ?? '',
      gstin: values.gstin ?? '', phone: values.phone ?? '',
    });
    sellerId = seller.id;
  } catch (e) {
    return fromError(e, values);
  }
  // Demo: the applicant becomes the current role so they can see their pending profile.
  (await cookies()).set(ROLE_COOKIE, serializeRole({ role: 'seller', sellerId }), { path: '/', sameSite: 'lax', httpOnly: true });
  redirect('/seller');
}

/** Creates or edits a product. Sellers act on their own; the admin posts as the store owner and may edit any. */
export async function saveProduct(_: FormState, fd: FormData): Promise<FormState> {
  const values = formValues(fd);
  const role = await getRole();
  if (role.role === 'shopper') return { error: 'Switch to a seller or the admin in the Demo bar first.', values };
  const { input, fieldErrors } = readProductForm(values);
  if (!input) return { fieldErrors, values };
  const actorSellerId = role.role === 'seller' ? role.sellerId : null;
  const back = role.role === 'admin' ? '/admin/products' : '/seller/products';
  try {
    if (values.id) await updateProduct(values.id, actorSellerId, input);
    else await createProduct(actorSellerId ?? 'owner', input);
  } catch (e) {
    return fromError(e, values);
  }
  redirect(`${back}?saved=1`);
}
