/** The Behelit mark: an egg outline around an iron-red core. */
export const markEgg =
  "M16 3.5c5.2 0 9 6.1 9 13.4 0 6.6-4 11.6-9 11.6s-9-5-9-11.6C7 9.6 10.8 3.5 16 3.5Z";

export function Mark({ size = 20, core = "var(--accent)" }: { size?: number; core?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d={markEgg} fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16" cy="17" r="2.6" fill={core} />
    </svg>
  );
}
