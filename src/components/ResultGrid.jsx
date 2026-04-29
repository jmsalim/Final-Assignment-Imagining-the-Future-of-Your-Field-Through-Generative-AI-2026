import IconCell from "./IconCell";
import { C, FONT, TYPE_COLORS } from "../theme";

// rows in display order. structure: [iconName, label, ...]
// (split by row label below for the actual layout)

const pct = (v) => (v == null ? "" : `${(v * 100).toFixed(1)}%`);

const DISASTER_TYPES = [
  ["earthquake",     "earthquake"],
  ["flood",          "flood"],
  ["hurricane",      "hurricane"],
  ["fire",           "fire"],
  ["landslide",      "landslide"],
  ["not_disaster",   "no disaster"],
  ["other_disaster", "other"],
];

const SEVERITY = [
  ["little_or_none", "little / none"],
  ["mild",           "mild"],
  ["severe",         "severe"],
];

const INFO = [
  ["informative",     "informative"],
  ["not_informative", "not informative"],
];

const SPECIALISTS = [
  ["flood_optical",        "flood mask",      "flood_optical"],
  ["landslide_specialist", "landslide mask",  "landslide"],
  ["sar_flood",            "sar flood",       "sar_flood"],
  ["road_damage",          "road damage",     "road_damage"],
  ["fire_detection",       "fire detection",  "fire_detection"],
  ["building_damage",      "building damage", "building_damage"],
];

// Metadata location-match states.
// keep these in priority order so the active one feels natural:
// match -> mismatch -> unresolved -> no_gps -> no_claim
const METADATA = [
  ["pin_match",      "location match",    "match",      "alertGreen"],
  ["pin_mismatch",   "location mismatch", "mismatch",   "alertRed"],
  ["pin_unresolved", "claim unresolved",  "unresolved", "alertAmber"],
  ["pin_no_gps",     "no gps in image",   "no_gps",     "muted"],
  ["pin_no_claim",   "no claim given",    "no_claim",   "muted"],
];

// one row of the result grid (label on the left, icon cells on the right).
// borderTop draws the separator between rows (first row hidden by overflow).
function Row({ label, sublabel, children }) {
  return (
    <div style={{
      display:    "flex",
      alignItems: "stretch",
      borderTop:  `1px solid ${C.rule}`,
    }}>
      <div style={{
        width: 132,
        padding: "16px 14px 16px 0",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}>
        <div style={{
          fontFamily: FONT.mono,
          fontSize: 13,
          fontWeight: 600,
          color: C.ink,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}>
          {label}
        </div>
        {sublabel && (
          <div style={{
            fontFamily: FONT.mono,
            fontSize: 12,
            color: C.muted,
            letterSpacing: 1,
            marginTop: 3,
          }}>
            {sublabel}
          </div>
        )}
      </div>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        flex: 1,
        borderLeft: `1px solid ${C.rule}`,
      }}>
        {children}
      </div>
    </div>
  );
}

export default function ResultGrid({ result }) {
  const triage = result?.triage;
  const specialist = result?.specialist;
  const routedTo = result?.routed_to;
  const all = triage?.disaster_type_all || {};

  return (
    <div style={{
      border:       `1px solid ${C.rule}`,
      borderRadius: 10,
      overflow:     "hidden",
    }}>
      <Row label="Type" sublabel="cls / 7">
        {DISASTER_TYPES.map(([key, label]) => {
          const conf = all[key];
          const active = triage?.disaster_type === key;
          return (
            <IconCell
              key={key}
              iconName={key}
              label={label}
              metric={conf != null ? pct(conf) : ""}
              active={active}
              color={TYPE_COLORS[key]}
            />
          );
        })}
      </Row>

      <Row label="Severity" sublabel="grade / 3">
        {SEVERITY.map(([key, label]) => {
          const active = triage?.damage_severity === key;
          return (
            <IconCell
              key={key}
              iconName={key}
              label={label}
              metric={active ? pct(triage.damage_severity_confidence) : ""}
              active={active}
              color={TYPE_COLORS[key]}
            />
          );
        })}
      </Row>

      <Row label="Signal" sublabel="info / 2">
        {INFO.map(([key, label]) => {
          const active = triage?.informativeness === key;
          return (
            <IconCell
              key={key}
              iconName={key}
              label={label}
              metric={active ? pct(triage.informativeness_confidence) : ""}
              active={active}
              color={TYPE_COLORS[key]}
            />
          );
        })}
      </Row>

<Row label="Specialist" sublabel="seg / det · multi">
        {SPECIALISTS.map(([icon, label, routedKey]) => {
          const match = (result?.specialists || []).find((s) => s.key === routedKey);
          const ranEmpty = match && (
            (match.type === "detection" && match.total_detections === 0) ||
            (match.type === "segmentation" && match.pixel_count === 0)
          );
          const active = !!match && !ranEmpty;
          // Building-damage requires a pre/post satellite pair, so it's
          // never run on a single RGB ground photo even when the scene is
          // classified as earthquake.
          const skippedSatellite =
            !match &&
            routedKey === "building_damage" &&
            triage?.disaster_type === "earthquake";
          let metric = "";
          if (match) {
            if (match.type === "segmentation") {
              metric = `${match.coverage_pct}%`;
            } else if (match.type === "detection") {
              metric = `${match.total_detections} obj`;
            }
          } else if (skippedSatellite) {
            metric = "needs SAT";
          }
          return (
            <IconCell
              key={icon}
              iconName={icon}
              label={label}
              metric={metric}
              active={active}
              color={TYPE_COLORS[icon]}
              ranEmpty={ranEmpty || skippedSatellite}
            />
          );
        })}
      </Row>

      <Row label="Metadata" sublabel="exif / claim">
        {METADATA.map(([icon, label, state, colorKey]) => {
          const active = result?.metadata?.location_match === state;
          return (
            <IconCell
              key={icon}
              iconName={icon}
              label={label}
              metric={active ? "verified" : ""}
              active={active}
              color={C[colorKey]}
            />
          );
        })}
      </Row>
    </div>
  );
}
