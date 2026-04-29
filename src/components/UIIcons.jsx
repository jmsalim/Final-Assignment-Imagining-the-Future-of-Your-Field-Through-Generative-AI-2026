// Tiny inline UI icons for buttons (refresh, plus).
export function RefreshIcon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
         stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 8a6 6 0 1 1 -1.76 -4.24" />
      <polyline points="14,2 14,4.5 11.5,4.5" />
    </svg>
  );
}

export function PlusIcon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
         stroke={color} strokeWidth="1.6" strokeLinecap="round">
      <line x1="8" y1="3" x2="8" y2="13" />
      <line x1="3" y1="8" x2="13" y2="8" />
    </svg>
  );
}

export function InfoIcon({ size = 14, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
         stroke={color} strokeWidth="1.4" strokeLinecap="round">
      <circle cx="8" cy="8" r="6.5" />
      <line x1="8" y1="7.5" x2="8" y2="11.5" />
      <circle cx="8" cy="5" r="0.6" fill={color} stroke="none" />
    </svg>
  );
}
