import Icon from "./Icon";
import { C, FONT, TYPE_COLORS } from "../theme";
import { PLAIN_LANGUAGE } from "../modelSpecs";

// "Trained models" panel on the empty state.
// one card per recognisable category, with a plain-language description
// + accuracy + dataset detail.
//
// previously had a per-card "Examples of accepted imagery" tile row -
// removed, see EXAMPLES in modelSpecs.js (kept in case we want it back).
export default function WhatItDoes() {

  // display order = severity-ish, satellite-only models last
  const order = [
    "earthquake", "flood", "hurricane", "fire",
    "landslide", "road_damage", "building_damage",
  ];

  return (
    <div>
      <div style={{
        fontFamily: FONT.mono,
        fontSize: 13,
        color: C.muted,
        letterSpacing: 2,
        textTransform: "uppercase",
        marginBottom: 16,
      }}>
        Trained models
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
        gap: 0,
        border: `1px solid ${C.rule}`,
      }}>
        {order.map((key) => {
          const spec = PLAIN_LANGUAGE[key];
          const color = TYPE_COLORS[spec.iconKey] || C.ink;
          return (
            <div
              key={key}
              style={{
                padding: "18px 18px 16px",
                borderRight: `1px solid ${C.rule}`,
                borderBottom: `1px solid ${C.rule}`,
                background: C.bg,
                display: "flex",
                gap: 16,
                alignItems: "flex-start",
              }}
            >
              <div style={{ flexShrink: 0, paddingTop: 2 }}>
                <Icon name={spec.iconKey} size={32} active={true} color={color} stroke={1.6} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: C.ink,
                  letterSpacing: -0.3,
                  marginBottom: 6,
                }}>
                  {spec.title}
                </div>
                <div style={{
                  fontSize: 15,
                  color: C.ink2,
                  lineHeight: 1.5,
                  marginBottom: 8,
                }}>
                  {spec.blurb}
                </div>
                <div style={{
                  fontFamily: FONT.mono,
                  fontSize: 13,
                  color: color,
                  fontWeight: 500,
                  letterSpacing: 0.2,
                  fontVariantNumeric: "tabular-nums",
                }}>
                  {spec.accuracy}
                </div>
                <div style={{
                  fontFamily: FONT.mono,
                  fontSize: 12,
                  color: C.muted,
                  marginTop: 4,
                  letterSpacing: 0.3,
                }}>
                  {spec.accuracyDetail}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        marginTop: 18,
        fontSize: 14,
        color: C.muted,
        lineHeight: 1.55,
      }}>
        Every uploaded image also passes through a scene router (EfficientNet-B4),
        which scores the three-axis triage label (type · severity · signal)
        with macro-F1 between 0.72 and 0.88 depending on the task.
      </div>
    </div>
  );
}
