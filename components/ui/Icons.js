/** Small inline icons. Stroke-based, inherit currentColor. */

export function ArrowUpRight({ className = "h-3 w-3", ...props }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M3.5 8.5l5-5M4.5 3.5h4v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight({ className = "h-3 w-3", ...props }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M4.5 2.5L8 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Plus({ className = "h-3 w-3", ...props }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M6 2.5v7M2.5 6h7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function MenuLines({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M1.5 4h1M5 4h9.5M1.5 8h1M5 8h9.5M1.5 12h1M5 12h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function Close({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/** Half-filled circle used beside the wordmark. */
export function HalfCircle({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} {...props}>
      <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8 1.75a6.25 6.25 0 010 12.5z" fill="currentColor" />
    </svg>
  );
}

export function Sun({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M8 1.5v1.2M8 13.3v1.2M1.5 8h1.2M13.3 8h1.2M3.4 3.4l.85.85M11.75 11.75l.85.85M3.4 12.6l.85-.85M11.75 4.25l.85-.85"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Moon({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M13.5 9.6A5.75 5.75 0 016.4 2.5a5.75 5.75 0 107.1 7.1z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
