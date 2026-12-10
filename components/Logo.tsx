/** Kora's demo mark: a clay pot with one indigo band. Decorative; the wordmark beside it carries the name. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4h10" />
      <path d="M12.5 4v4C7 10 5 14 5 18.5 5 24.5 10 28 16 28s11-3.5 11-9.5C27 14 25 10 19.5 8V4" />
      <path d="M5.4 17h21.2" className="logo-band" />
    </svg>
  );
}
