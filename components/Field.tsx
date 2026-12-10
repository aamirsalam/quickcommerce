import type { ReactNode } from 'react';

/** Label above, optional help, inline error tied to the input via aria-describedby. */
export function Field({ id, label, help, error, children }: { id: string; label: string; help?: string; error?: string; children: (a11y: { id: string; 'aria-invalid'?: true; 'aria-describedby'?: string }) => ReactNode }) {
  const describedBy = [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {help && <p id={`${id}-help`} className="help">{help}</p>}
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy })}
      {error && <p id={`${id}-error`} className="error">{error}</p>}
    </div>
  );
}
