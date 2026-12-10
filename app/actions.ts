'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { parseRole, ROLE_COOKIE, serializeRole } from '@/lib/role';
import { resetDemoData } from '@/lib/commerce';

function safeNext(value: FormDataEntryValue | null): string {
  const next = typeof value === 'string' ? value : '/';
  return next.startsWith('/') && !next.startsWith('//') ? next : '/';
}

export async function setDemoRole(formData: FormData) {
  const role = parseRole(String(formData.get('role') ?? ''));
  (await cookies()).set(ROLE_COOKIE, serializeRole(role), { path: '/', sameSite: 'lax', httpOnly: true });
  redirect(safeNext(formData.get('next')));
}

export async function resetDemo(formData: FormData) {
  resetDemoData();
  redirect(safeNext(formData.get('next')));
}
