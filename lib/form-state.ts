export type FormState = { error?: string; fieldErrors?: Record<string, string>; values?: Record<string, string>; ok?: string };
export const emptyForm: FormState = {};

export function formValues(fd: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  fd.forEach((v, k) => { if (typeof v === 'string' && !k.startsWith('$')) out[k] = v; });
  return out;
}
