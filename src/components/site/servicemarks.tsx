export function MakeupMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      <path d="M24 92 C 50 62, 110 62, 136 92" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 92 C 50 110, 110 110, 136 92" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M128 78 L 148 68" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M132 86 L 152 80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M132 94 L 150 94" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="80" cy="92" r="9" stroke="currentColor" strokeWidth="3" />
      <path d="M32 124 C 60 112, 100 136, 134 116" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function MasksMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      <path d="M30 40 C 10 40, 8 90, 30 120 C 45 138, 65 138, 70 118 C 72 108, 60 100, 60 80 C 60 60, 50 40, 30 40 Z" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="34" cy="70" r="4" fill="currentColor" />
      <path d="M28 104 C 36 96, 48 96, 54 104" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M130 40 C 150 40, 152 90, 130 120 C 115 138, 95 138, 90 118 C 88 108, 100 100, 100 80 C 100 60, 110 40, 130 40 Z" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="126" cy="70" r="4" fill="currentColor" />
      <path d="M112 100 C 120 112, 136 112, 142 100" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
