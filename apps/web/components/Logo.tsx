export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden>
        <rect width="48" height="48" rx="16" fill="#176b38" />
        <path d="M14 30c8-1 12-8 13-18 8 6 11 14 8 22-7 2-15 1-21-4z" fill="#d9f5e1" />
        <path d="M24 14c-1 8-5 13-12 16" stroke="#2f9e57" strokeWidth="2" fill="none" />
      </svg>
      {!compact && (
        <span className="font-display text-xl tracking-tight text-ink">
          Krishi<span className="text-leaf">Gateway</span>
        </span>
      )}
    </span>
  );
}
