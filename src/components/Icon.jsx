// Minimal line icon set - 32x32 viewBox, 1.5px stroke.
// `active` flips opacity. Color is inherited from CSS `currentColor`.

const PATHS = {
  // Disaster types
  earthquake: (
    <polyline points="2,18 8,12 12,22 16,8 20,20 24,14 30,18" />
  ),
  flood: (
    <g>
      <path d="M2,12 Q8,8 14,12 T26,12 T30,12" />
      <path d="M2,18 Q8,14 14,18 T26,18 T30,18" />
      <path d="M2,24 Q8,20 14,24 T26,24 T30,24" />
    </g>
  ),
  hurricane: (
    <g>
      <circle cx="16" cy="16" r="3" />
      <path d="M16,4 Q26,6 26,16 Q26,26 16,28 Q6,26 6,16 Q6,8 14,8" />
      <path d="M16,28 Q6,26 6,16 Q6,6 16,4" opacity="0" />
    </g>
  ),
  fire: (
    <path d="M16,28 C8,28 6,22 8,18 C9,21 11,21 12,19 C12,14 16,12 14,6 C20,10 24,16 24,22 C24,26 20,28 16,28 Z" />
  ),
  landslide: (
    <g>
      <path d="M2,26 L14,10 L24,22 L30,26" />
      <circle cx="20" cy="24" r="1.5" />
      <circle cx="16" cy="26" r="1.2" />
      <circle cx="24" cy="26" r="1.2" />
    </g>
  ),
  not_disaster: (
    <circle cx="16" cy="16" r="6" />
  ),
  other_disaster: (
    <g>
      <circle cx="16" cy="16" r="11" />
      <text x="16" y="22" textAnchor="middle" fontSize="16" fontWeight="500" fill="currentColor" stroke="none">?</text>
    </g>
  ),

  // Severity (1, 2, 3 dots)
  little_or_none: <circle cx="16" cy="16" r="2.5" fill="currentColor" stroke="none" />,
  mild: (
    <g fill="currentColor" stroke="none">
      <circle cx="11" cy="16" r="2.5" />
      <circle cx="21" cy="16" r="2.5" />
    </g>
  ),
  severe: (
    <g fill="currentColor" stroke="none">
      <circle cx="7" cy="16" r="2.5" />
      <circle cx="16" cy="16" r="2.5" />
      <circle cx="25" cy="16" r="2.5" />
    </g>
  ),

  // Informativeness
  informative: (
    <g>
      <path d="M2,16 Q16,4 30,16 Q16,28 2,16 Z" />
      <circle cx="16" cy="16" r="3" fill="currentColor" stroke="none" />
    </g>
  ),
  not_informative: (
    <g>
      <path d="M2,16 Q16,4 30,16 Q16,28 2,16 Z" />
      <line x1="6" y1="6" x2="26" y2="26" />
    </g>
  ),

  // Humanitarian
  affected_injured_dead: (
    <g>
      <circle cx="16" cy="9" r="3" />
      <path d="M9,28 V20 Q9,16 16,16 Q23,16 23,20 V28" />
    </g>
  ),
  infrastructure_utility_damage: (
    <g>
      <rect x="6" y="10" width="20" height="18" />
      <line x1="6" y1="18" x2="14" y2="18" />
      <line x1="18" y1="18" x2="26" y2="18" />
      <line x1="14" y1="14" x2="18" y2="22" />
      <polyline points="11,10 16,4 21,10" />
    </g>
  ),
  not_humanitarian: (
    <line x1="6" y1="16" x2="26" y2="16" />
  ),
  rescue_donation_efforts: (
    <g>
      <line x1="16" y1="6" x2="16" y2="26" />
      <line x1="6" y1="16" x2="26" y2="16" />
    </g>
  ),

  // Specialists
  flood_optical: (
    <g>
      <path d="M2,12 Q8,8 14,12 T26,12 T30,12" />
      <path d="M2,20 Q8,16 14,20 T26,20 T30,20" />
    </g>
  ),
  landslide_specialist: (
    <g>
      <path d="M2,26 L14,10 L24,22 L30,26" />
      <circle cx="20" cy="24" r="1.5" fill="currentColor" stroke="none" />
    </g>
  ),
  sar_flood: (
    <g>
      <path d="M16,28 A12,12 0 0,1 4,16" />
      <path d="M16,24 A8,8 0 0,1 8,16" />
      <path d="M16,20 A4,4 0 0,1 12,16" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </g>
  ),
  road_damage: (
    <g>
      <line x1="2" y1="22" x2="30" y2="22" />
      <line x1="2" y1="10" x2="30" y2="10" />
      <polyline points="10,10 13,16 9,18 13,22" />
      <polyline points="22,10 19,16 23,18 19,22" />
    </g>
  ),
  fire_detection: (
    <g>
      <path d="M16,28 C8,28 6,22 8,18 C9,21 11,21 12,19 C12,14 16,12 14,6 C20,10 24,16 24,22 C24,26 20,28 16,28 Z" />
      <rect x="2" y="2" width="6" height="6" fill="none" />
      <rect x="24" y="2" width="6" height="6" fill="none" />
      <rect x="2" y="24" width="6" height="6" fill="none" />
      <rect x="24" y="24" width="6" height="6" fill="none" />
    </g>
  ),
  building_damage: (
    <g>
      <polyline points="4,28 4,12 16,4 28,12 28,28" />
      <line x1="4" y1="28" x2="28" y2="28" />
      <polyline points="12,28 12,18 20,18 20,28" />
      <line x1="6" y1="14" x2="14" y2="22" strokeDasharray="2,2" />
    </g>
  ),

  // Metadata / location states
  pin_match: (
    <g>
      <path d="M16,4 C10,4 6,8 6,14 C6,21 16,28 16,28 C16,28 26,21 26,14 C26,8 22,4 16,4 Z" />
      <polyline points="11,14 14,17 21,11" />
    </g>
  ),
  pin_mismatch: (
    <g>
      <path d="M16,4 C10,4 6,8 6,14 C6,21 16,28 16,28 C16,28 26,21 26,14 C26,8 22,4 16,4 Z" />
      <line x1="12" y1="10" x2="20" y2="18" />
      <line x1="20" y1="10" x2="12" y2="18" />
    </g>
  ),
  pin_no_gps: (
    <g>
      <path d="M16,4 C10,4 6,8 6,14 C6,21 16,28 16,28 C16,28 26,21 26,14 C26,8 22,4 16,4 Z" />
      <line x1="4" y1="4" x2="28" y2="28" />
    </g>
  ),
  pin_no_claim: (
    <g>
      <path d="M16,4 C10,4 6,8 6,14 C6,21 16,28 16,28 C16,28 26,21 26,14 C26,8 22,4 16,4 Z" />
      <text x="16" y="18" textAnchor="middle" fontSize="11" fontWeight="500" fill="currentColor" stroke="none">?</text>
    </g>
  ),
  pin_unresolved: (
    <g>
      <path d="M16,4 C10,4 6,8 6,14 C6,21 16,28 16,28 C16,28 26,21 26,14 C26,8 22,4 16,4 Z" />
      <line x1="11" y1="14" x2="21" y2="14" />
    </g>
  ),
};

export default function Icon({ name, size = 32, active = false, color = "#0A0A0A", stroke = 1.6 }) {
  const path = PATHS[name];
  if (!path) return <span style={{ display: "inline-block", width: size, height: size }} />;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        color: active ? color : "#D6D6D6",
        transition: "color 0.2s",
      }}
    >
      {path}
    </svg>
  );
}
