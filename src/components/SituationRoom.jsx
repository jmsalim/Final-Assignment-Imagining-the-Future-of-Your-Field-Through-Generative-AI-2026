import { useState, useRef } from "react";

import ImageUpload  from "./ImageUpload";
import ResultGrid   from "./ResultGrid";
import ImageCanvas  from "./ImageCanvas";
import WhatItDoes   from "./WhatItDoes";
import HowWeGotThis from "./HowWeGotThis";
import { RefreshIcon, PlusIcon } from "./UIIcons";

import { C, FONT, TYPE_COLORS } from "../theme";

// soft rounding used everywhere (cards, buttons, canvas).
// one place to tweak if we ever want sharper or rounder.
const RADIUS = 8;

export default function SituationRoom() {
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
  const [opacity, setOpacity] = useState(0.45);
  const [claim,   setClaim]   = useState("");

  // claim is lifted up here because the upload zone and the refresh button
  // both need to know about it -> kept across re-uploads.

  const handleAnalyze = async (file, opts = {}) => {
    const claimToSend = opts.locationClaim ?? claim ?? "";
    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append("image", file);
    if (claimToSend) formData.append("location_claim", claimToSend);
    try {
      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Both reset buttons return to the main page.
  // "New image" also clears the claim so the user starts fresh.
  // (refresh icon keeps the claim - common case is wanting to re-run with same claim.)
  const resetToMain = ({ clearClaim = false } = {}) => {
    setResult(null);
    setError(null);
    if (clearClaim) setClaim("");
  };

  return (
    <div style={{
      maxWidth: 1320,
      margin: "0 auto",
      padding: "44px 36px 100px",
    }}>
      {!result && (
        <>
          <div style={{ marginBottom: 36 }}>
            <div style={{
              fontSize: 21,
              color: C.ink,
              lineHeight: 1.5,
              maxWidth: 880,
              fontWeight: 400,
              letterSpacing: -0.2,
            }}>
              DIRT looks at one photo at a time and produces a three-axis triage label
              (disaster type · severity · signal value).
              Specialist damage-mapping for relief planning is{" "}
              <span style={{
                fontWeight: 600,
                color: C.alertAmber,
              }}>
                a feature in active development
              </span>{" "}
              - outputs may shift as models are retrained.
            </div>
          </div>

          <ImageUpload
            onAnalyze={handleAnalyze}
            loading={loading}
            claim={claim}
            setClaim={setClaim}
          />

          <div style={{ marginTop: 36 }}>
            <WhatItDoes />
          </div>
        </>
      )}

      {error && (
        <div style={{
          marginTop:    24,
          padding:      "12px 16px",
          border:       `1px solid ${C.alertRed}`,
          borderRadius: RADIUS,
          color:        C.alertRed,
          fontSize:     14,
          fontFamily:   FONT.mono,
        }}>
          ⚠ {error}
        </div>
      )}

      {result && (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {/* Routing receipt + actions */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 14,
            borderBottom: `1px solid ${C.rule}`,
            flexWrap: "wrap",
            gap: 16,
          }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{
                fontFamily: FONT.mono,
                fontSize: 12,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: C.muted,
              }}>
                Routed →
              </span>
              {(result.specialists || []).length === 0 && (
                <span style={{
                  fontSize: 20,
                  fontStyle: "italic",
                  color: C.muted,
                }}>
                  no specialist
                </span>
              )}
              {(result.specialists || []).map((s) => (
                <span
                  key={s.key}
                  style={{
                    fontSize:      16,
                    fontWeight:    600,
                    color:         TYPE_COLORS[s.key] || C.ink,
                    letterSpacing: -0.2,
                    padding:       "4px 10px",
                    border:        `1px solid ${TYPE_COLORS[s.key] || C.ink}`,
                    borderRadius:  RADIUS,
                  }}
                >
                  {s.key.replace(/_/g, " ")}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span style={{
                fontFamily: FONT.mono,
                fontSize: 12,
                color: C.muted,
                letterSpacing: 0.5,
                marginRight: 8,
              }}>
                {result.processing_ms?.toFixed(0)} ms
              </span>
              {/* refresh - keeps the claim, just returns to home */}
              <button
                onClick={() => resetToMain()}
                title="Reset · return to main page (keeps your claim)"
                disabled={loading}
                style={{
                  background:     "none",
                  border:         `1px solid ${C.rule}`,
                  borderRadius:   RADIUS,
                  width: 40, height: 40,
                  display:        "flex",
                  alignItems:     "center",
                  justifyContent: "center",
                  cursor:         loading ? "wait" : "pointer",
                  color:          C.ink2,
                  transition:     "border-color 0.15s, color 0.15s",
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = C.ink}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = C.rule}
              >
                <RefreshIcon size={18} />
              </button>

              {/* new image - clears the claim and returns home */}
              <button
                onClick={() => resetToMain({ clearClaim: true })}
                style={{
                  background:    C.ink,
                  color:         C.bg,
                  border:        `1px solid ${C.ink}`,
                  borderRadius:  RADIUS,
                  padding:       "10px 18px",
                  fontSize:      14,
                  fontWeight:    500,
                  cursor:        "pointer",
                  fontFamily:    FONT.body,
                  letterSpacing: 0.3,
                  display:       "flex",
                  alignItems:    "center",
                  gap:           8,
                }}
              >
                <PlusIcon size={15} />
                New image
              </button>
            </div>
          </div>

          {/* Icon prediction grid (full width) */}
          <ResultGrid result={result} />

          {/* Image dominates left, info populates right */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.85fr) minmax(320px, 1fr)",
            gap: 36,
            alignItems: "start",
          }}>
            <div>
              <ImageCanvas
                imageBase64={result.image_base64}
                specialists={result.specialists}
                specialist={result.specialist}
                opacity={opacity}
              />
              {(result.specialists || []).some(s => s.type === "segmentation") && (
                <div style={{
                  marginTop: 14,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontFamily: FONT.mono,
                  fontSize: 12,
                  color: C.muted,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}>
                  <span>Overlay</span>
                  <input
                    type="range"
                    min={0} max={1} step={0.05}
                    value={opacity}
                    onChange={(e) => setOpacity(parseFloat(e.target.value))}
                    style={{ flex: 1 }}
                  />
                  <span style={{
                    minWidth: 36,
                    textAlign: "right",
                    fontVariantNumeric: "tabular-nums",
                    color: C.ink,
                  }}>
                    {Math.round(opacity * 100)}%
                  </span>
                </div>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <ReadoutPanel result={result} />
              <HowWeGotThis result={result} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ReadoutPanel({ result }) {
  const t = result.triage;
  const all = result.specialists || (result.specialist ? [result.specialist] : []);
  const m = result.metadata;
  const rows = [
    ["Disaster type",   t.disaster_type,  t.disaster_type_confidence,  TYPE_COLORS[t.disaster_type]],
    ["Severity",        t.damage_severity, t.damage_severity_confidence, TYPE_COLORS[t.damage_severity]],
    ["Informativeness", t.informativeness, t.informativeness_confidence, TYPE_COLORS[t.informativeness]],
    // humanitarian/impact head removed from the UI - too noisy to display
    // ("casualties N%" reads as a stronger claim than the F1 0.66 head can back).
    // backend still computes it (multi-task model, single forward pass), just not rendered.
  ];

  const matchColor = {
    match:      C.alertGreen,
    mismatch:   C.alertRed,
    unresolved: C.alertAmber,
    no_gps:     C.muted,
    no_claim:   C.muted,
  }[m?.location_match] || C.muted;
  const matchLabel = {
    match:      "matches claim",
    mismatch:   "does NOT match claim",
    unresolved: "claim could not be geocoded",
    no_gps:     "no GPS in image",
    no_claim:   "no claim given",
  }[m?.location_match] || "-";

  return (
    <div>
      <div style={{
        fontFamily: FONT.mono,
        fontSize: 13,
        letterSpacing: 2,
        textTransform: "uppercase",
        color: C.muted,
        marginBottom: 16,
      }}>
        triage
      </div>
      {rows.map(([k, v, c, color]) => (
        <DataLine key={k} label={k} value={v.replace(/_/g, " ")} conf={c} color={color} />
      ))}

      {all.length > 0 && (
        <>
          <div style={{
            fontFamily: FONT.mono,
            fontSize: 13,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: C.muted,
            marginTop: 28,
            marginBottom: 16,
          }}>
            specialists ({all.length})
          </div>
          {all.map((s, idx) => {
            const color = TYPE_COLORS[s.key] || C.ink;
            return (
              <div key={s.key} style={{
                marginTop: idx === 0 ? 0 : 18,
                paddingTop: idx === 0 ? 0 : 14,
                borderTop: idx === 0 ? "none" : `1px solid ${C.rule2}`,
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}>
                  <span style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color,
                    letterSpacing: -0.2,
                  }}>
                    {s.key.replace(/_/g, " ")}
                  </span>
                  <span style={{
                    fontFamily: FONT.mono,
                    fontSize: 12,
                    color: C.muted,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                  }}>
                    {s.type}
                  </span>
                </div>
                {s.type === "segmentation" && (
                  <>
                    <DataLine label="Coverage" value={`${s.coverage_pct}%`} />
                    <DataLine label="Pixels" value={s.pixel_count?.toLocaleString()} />
                  </>
                )}
                {s.type === "detection" && (
                  <>
                    <DataLine label="Detections" value={s.total_detections} />
                    {Object.entries(s.class_counts || {}).map(([cls, n]) => (
                      <DataLine key={cls} label={cls.replace(/_/g, " ")} value={n} />
                    ))}
                  </>
                )}
              </div>
            );
          })}
        </>
      )}

      {m && (
        <>
          <div style={{
            fontFamily: FONT.mono,
            fontSize: 13,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: C.muted,
            marginTop: 28,
            marginBottom: 16,
          }}>
            metadata
          </div>
          <DataLine label="Verdict" value={matchLabel} color={matchColor} />
          {m.location_claim && (
            <DataLine label="Claim" value={m.location_claim} />
          )}
          {m.claim_resolved && (
            <DataLine
              label="Resolved as"
              value={m.claim_resolved.length > 50
                ? m.claim_resolved.slice(0, 48) + "…"
                : m.claim_resolved}
            />
          )}
          {m.has_gps && (
            <DataLine
              label="EXIF GPS"
              value={`${m.lat.toFixed(4)}, ${m.lon.toFixed(4)}`}
            />
          )}
          {m.captured_at && (
            <DataLine label="Captured" value={m.captured_at} />
          )}
          {m.camera && (
            <DataLine label="Camera" value={m.camera} />
          )}
        </>
      )}
    </div>
  );
}

function DataLine({ label, value, conf, color }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      padding: "13px 0",
      borderBottom: `1px solid ${C.rule2}`,
      fontSize: 15,
    }}>
      <span style={{ color: C.muted, fontSize: 14 }}>{label}</span>
      <span style={{ display: "flex", gap: 18, alignItems: "baseline" }}>
        <span style={{
          color: color || C.ink,
          fontWeight: 600,
          letterSpacing: -0.1,
          fontSize: 15,
        }}>
          {value}
        </span>
        {conf != null && (
          <span style={{
            color: C.muted,
            fontFamily: FONT.mono,
            fontSize: 13,
            fontVariantNumeric: "tabular-nums",
            minWidth: 60,
            textAlign: "right",
          }}>
            {(conf * 100).toFixed(1)}%
          </span>
        )}
      </span>
    </div>
  );
}
