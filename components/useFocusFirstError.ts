'use client';

import { useEffect, useRef } from 'react';
import type { FormState } from '@/lib/form-state';

/** After a failed submit, move focus to the first invalid field so keyboard and screen-reader users land on the problem. */
export function useFocusFirstError(state: FormState) {
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!state.fieldErrors && !state.error) return;
    ref.current?.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]')?.focus();
  }, [state]);
  return ref;
}
