import { useState, useRef } from "react";
import { C, FONT } from "../theme";

// Upload drop-zone + location claim input.
// claim/setClaim are optional - if not passed, the component manages its own.
// (lifted up in SituationRoom so it survives across analyze -> reset -> reupload)
export default function ImageUpload({ onAnalyze, loading, claim, setClaim }) {
  const [dragOver, setDragOver]           = useState(false);
  const [internalClaim, setInternalClaim] = useState("");
  const [focused, setFocused]             = useState(false);

  // controlled-or-uncontrolled fallback
  const claimValue    = claim    ?? internalClaim;
  const setClaimValue = setClaim ?? setInternalClaim;

  const fileRef  = useRef();
  const claimRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    onAnalyze(file, { locationClaim: claimValue });
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => fileRef.current?.click()}
        style={{
          border:       `1px ${dragOver ? "solid" : "dashed"} ${dragOver ? C.ink : C.ghost}`,
          borderRadius: 10,
          padding:      "68px 24px",
          textAlign:    "center",
          cursor:       loading ? "wait" : "pointer",
          background:   dragOver ? "#FAFAFA" : C.bg,
          transition:   "border-color 0.15s, background 0.15s",
          opacity:      loading ? 0.55 : 1,
        }}
      >
        <input
          ref={fileRef}
          type="file"
          accept=".jpg,.jpeg,.png,.tif,.tiff"
          style={{ display: "none" }}
          onChange={(e) => handleFile(e.target.files[0])}
        />
        <div style={{
          fontSize: 34,
          fontWeight: 500,
          color: loading ? C.muted : C.ink,
          letterSpacing: -0.5,
        }}>
          {loading ? "Analysing…" : "Upload a picture"}
        </div>
        <div style={{
          marginTop: 10,
          fontSize: 15,
          color: C.muted,
        }}>
          drop or click to browse · jpg · png · tif
        </div>
      </div>

      {/* Location claim - proper labelled form field.
          earlier version was just a borderless input; users couldn't tell
          it was clickable, hence the explicit label + filled box treatment. */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 12,
        }}>
          <label
            htmlFor="location-claim"
            style={{
              fontFamily: FONT.mono,
              fontSize: 12,
              color: C.ink,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Location claim <span style={{ color: C.muted, fontWeight: 400 }}>· optional</span>
          </label>
          <span style={{
            fontSize: 12,
            color: C.muted,
          }}>
            cross-checked against the image's EXIF GPS
          </span>
        </div>
        <div
          onClick={() => claimRef.current?.focus()}
          style={{
            display:      "flex",
            alignItems:   "center",
            gap:          10,
            padding:      "12px 14px",
            border:       `1px solid ${focused ? C.ink : C.ghost}`,
            borderRadius: 8,
            background:   "#FAFAFA",
            cursor:       "text",
            transition:   "border-color 0.15s, background 0.15s",
            boxShadow:    focused ? "inset 0 0 0 1px rgba(0,0,0,0.05)" : "none",
          }}
        >
          <PinIcon color={C.muted} />
          <input
            id="location-claim"
            ref={claimRef}
            type="text"
            value={claimValue}
            onChange={(e) => setClaimValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Type a place - e.g. Rio de Janeiro, Spain, 41.4N 2.2E"
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: 16,
              color: C.ink,
              fontFamily: FONT.body,
              background: "transparent",
              padding: 0,
              minWidth: 0,
              caretColor: C.alertRed,
            }}
          />
          {claimValue && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setClaimValue(""); claimRef.current?.focus(); }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: C.muted,
                fontSize: 18,
                lineHeight: 1,
                padding: "0 4px",
              }}
              aria-label="Clear"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PinIcon({ color = "#888" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
         stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8,1 C5,1 3,3 3,6 C3,10 8,15 8,15 C8,15 13,10 13,6 C13,3 11,1 8,1 Z" />
      <circle cx="8" cy="6" r="1.6" />
    </svg>
  );
}
