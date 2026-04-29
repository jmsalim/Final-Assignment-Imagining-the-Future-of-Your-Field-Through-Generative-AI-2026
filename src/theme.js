// Scientific / disaster-relief palette - white surface, hazard-coded categories.
// went through a few iterations: dark navy -> warm paper -> pure b/w -> this one.
// keep the legacy aliases at the bottom around so older imports still resolve.
export const C = {
  bg:       "#FFFFFF",
  surface:  "#FFFFFF",
  ink:      "#0A0A0A",
  ink2:     "#2A2A2A",
  muted:    "#6B6B6B",
  faint:    "#A8A8A8",
  ghost:    "#D6D6D6",
  rule:     "#E5E5E5",
  rule2:    "#F0F0F0",

  // Hazard accents
  alertRed:    "#C0392B",
  alertOrange: "#D9531E",
  alertAmber:  "#C58A1F",
  alertGreen:  "#2E7D32",
  alertBlue:   "#1E5FB5",
  alertViolet: "#6B3FA0",
  alertEarth:  "#8B4513",
  alertLoam:   "#7A5C3F",
  alertSlate:  "#5C7B9A",

  // ---- legacy aliases (do not delete; some older components still import these) ----
  paper:   "#FFFFFF", paper2: "#FAFAFA", paper3: "#F2F2F2",
  navy:    "#0A0A0A", blue:   "#1E5FB5", mid:    "#2A2A2A",
  steel:   "#6B6B6B", sky:    "#A8A8A8", accent: "#C0392B",
  gold:    "#C58A1F", terra:  "#C0392B", terraDim:"#9A2D20",
  moss:    "#2E7D32", ochre:  "#C58A1F", dust:   "#7A5C3F",
  slate:   "#5C7B9A", ash:    "#6B6B6B", teal:   "#1E5FB5",
  green:   "#2E7D32", red:    "#C0392B", light:  "#0A0A0A",
  white:   "#FFFFFF", card:   "#FFFFFF", border: "#E5E5E5",
};

// FONT was previously: display Fraunces / body Inter / mono JetBrains Mono.
// unified to Inter so the page reads as a single typographic system.
// tabular numerals come from font-feature-settings: "tnum" in index.css.
export const FONT = {
  display: "'Inter', -apple-system, system-ui, sans-serif",
  body:    "'Inter', -apple-system, system-ui, sans-serif",
  mono:    "'Inter', -apple-system, system-ui, sans-serif",
};

// Per-category color identity - applied to icon stroke + lit cell
export const TYPE_COLORS = {
  // Disaster types
  earthquake:     C.alertEarth,
  flood:          C.alertBlue,
  hurricane:      C.alertViolet,
  fire:           C.alertOrange,
  landslide:      C.alertLoam,
  not_disaster:   C.muted,
  other_disaster: C.alertSlate,

  // Severity
  little_or_none: C.alertGreen,
  mild:           C.alertAmber,
  severe:         C.alertRed,

  // Informativeness
  informative:     C.alertGreen,
  not_informative: C.muted,

  // Humanitarian
  affected_injured_dead:         C.alertRed,
  infrastructure_utility_damage: C.alertOrange,
  rescue_donation_efforts:       C.alertBlue,
  not_humanitarian:              C.muted,

  // Specialists (mirror their disaster type)
  flood_optical:        C.alertBlue,
  landslide_specialist: C.alertLoam,
  sar_flood:            C.alertBlue,
  road_damage:          C.alertAmber,
  fire_detection:       C.alertOrange,
  building_damage:      C.alertEarth,
};

export const SEVERITY_COLORS = {
  little_or_none: C.alertGreen,
  mild:           C.alertAmber,
  severe:         C.alertRed,
};

export const DISASTER_COLORS = TYPE_COLORS;
