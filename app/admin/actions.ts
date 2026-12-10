'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import {
  CommerceError, addSellerCategory, approveSeller, rejectSeller, removeSellerCategory, renameSellerCategory, setProductHidden,
} from '@/lib/commerce';
import { formValues, type FormState } from '@/lib/form-state';
import { getRole } from '@/lib/session';

async function requireAdmin() {
  if ((await getRole()).role !== 'admin') throw new CommerceError('forbidden', 'Only the store owner can do this.');
}

function fail(e: unknown, values?: Record<string, string>): FormState {
  if (e instanceof CommerceError) return { error: e.message, values };
  throw e;
}

export async function approve(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get('id'));
  await approveSeller(id);
  redirect(`/admin/sellers/${id}?done=approved`);
}

export async function turnDown(_: FormState, fd: FormData): Promise<FormState> {
  const values = formValues(fd);
  try {
    await requireAdmin();
    await rejectSeller(values.id, values.reason ?? '');
  } catch (e) {
    if (e instanceof CommerceError && e.code === 'invalid') return { fieldErrors: { reason: 'Tell the seller why, so they can fix it and apply again.' }, values };
    return fail(e, values);
  }
  redirect(`/admin/sellers/${values.id}?done=rejected`);
}

export async function addCategory(_: FormState, fd: FormData): Promise<FormState> {
  const values = formValues(fd);
  try {
    await requireAdmin();
    await addSellerCategory(values.name ?? '');
  } catch (e) {
    return fail(e, values);
  }
  revalidatePath('/admin/categories');
  return { ok: `Added “${values.name?.trim()}”.` };
}

export async function renameCategory(_: FormState, fd: FormData): Promise<FormState> {
  const values = formValues(fd);
  try {
    await requireAdmin();
    await renameSellerCategory(values.id, values.name ?? '');
  } catch (e) {
    return fail(e, values);
  }
  revalidatePath('/admin/categories');
  return { ok: 'Saved.' };
}

export async function removeCategory(_: FormState, fd: FormData): Promise<FormState> {
  const values = formValues(fd);
  try {
    await requireAdmin();
    await removeSellerCategory(values.id);
  } catch (e) {
    return fail(e, values);
  }
  revalidatePath('/admin/categories');
  return { ok: 'Removed.' };
}

export async function toggleHidden(fd: FormData) {
  await requireAdmin();
  await setProductHidden(String(fd.get('id')), fd.get('hidden') === 'true');
  revalidatePath('/admin/products');
}
