import Icon from "./Icon";
import { C, FONT } from "../theme";

// One cell in the prediction grid.
//
// states:
//   - inactive  -> grey icon, label faint, metric hidden
//   - active    -> colored icon, label bold black, metric in category color
//   - ranEmpty  -> the model ran but found nothing. icon stays grey,
//                  but the metric is shown in muted text so the user knows
//                  it was inspected (e.g. "0 obj"). also covers
//                  building_damage being skipped (shows "needs SAT").
//
// previously had an active-state colored top bar + bg tint - removed,
// only icon + percentage colour now indicate active state.
export default function IconCell({
  iconName,
  label,
  metric,
  active   = false,
  ranEmpty = false,
  color    = C.ink,
  size     = 108,
}) {
  const showMetric  = active || ranEmpty;
  const metricColor = active ? color : (ranEmpty ? C.muted : "transparent");

  return (
    <div style={{
      width: size,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8,
      padding: "14px 6px 12px",
      borderRight: `1px solid ${C.rule}`,
    }}>
      <div style={{ height: 38, display: "flex", alignItems: "center" }}>
        <Icon name={iconName} size={36} active={active} color={color} stroke={1.6} />
      </div>

      <div style={{
        fontFamily: FONT.body,
        fontSize: 13,
        fontWeight: active ? 600 : 400,
        color: active ? C.ink : C.faint,
        textAlign: "center",
        letterSpacing: 0.1,
        lineHeight: 1.2,
        minHeight: 32,
      }}>
        {label}
      </div>

      <div style={{
        fontFamily: FONT.mono,
        fontSize: 12,
        fontWeight: 600,
        color: metricColor,
        letterSpacing: 0.5,
        height: 16,
        fontVariantNumeric: "tabular-nums",
      }}>
        {showMetric && metric ? metric : "·"}
      </div>
    </div>
  );
}
