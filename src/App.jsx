import { useState, useEffect } from "react";
import SituationRoom from "./components/SituationRoom";
import { C, FONT } from "./theme";

// top-level shell. used to also have a Research Charts tab here
// but pulled it for the DIRT-only build.
function App() {
  const [now, setNow]           = useState(new Date());
  const [apiReady, setApiReady] = useState(false);
  const [device, setDevice]     = useState("");

  // ticks the UTC clock in the masthead
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const tick = async () => {
      try {
        const res = await fetch("/api/health");
        const data = await res.json();
        if (!cancelled) {
          setApiReady(data.status === "ready");
          setDevice(data.device || "");
        }
      } catch {}
      if (!cancelled) setTimeout(tick, 5000);
    };
    tick();
    return () => { cancelled = true; };
  }, []);

  const iso = now.toISOString().split(".")[0] + "Z";

  return (
    <div style={{ background: C.bg, minHeight: "100vh" }}>

      {/* Masthead. (was a hazard stripe + tabs here, both removed) */}
      <div style={{
        borderBottom: `1px solid ${C.rule}`,
        padding: "20px 36px",
      }}>
        <div style={{
          display:        "flex",
          alignItems:     "flex-start",
          justifyContent: "space-between",
          gap:            32,
        }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <div style={{
              fontFamily: FONT.body,
              fontSize: 38,
              fontWeight: 700,
              letterSpacing: -1.5,
              color: C.ink,
              lineHeight: 1,
            }}>
              DIRT
            </div>
            <div style={{
              fontFamily: FONT.body,
              fontSize: 13,
              color: C.ink2,
              lineHeight: 1.3,
              maxWidth: 420,
            }}>
              <strong style={{ fontWeight: 600 }}>D</strong>isaster
              {" "}<strong style={{ fontWeight: 600 }}>I</strong>mage
              {" "}<strong style={{ fontWeight: 600 }}>R</strong>ecognition &amp;
              {" "}<strong style={{ fontWeight: 600 }}>T</strong>riage
              <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>
                rapid post-event scene assessment for relief operations
              </div>
            </div>
          </div>

          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 4,
          }}>
            <div style={{
              fontFamily: FONT.mono,
              fontSize: 12,
              color: apiReady ? C.alertGreen : C.alertRed,
              letterSpacing: 1,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}>
              <span style={{
                width: 8, height: 8, borderRadius: "50%",
                background: apiReady ? C.alertGreen : C.alertRed,
                boxShadow: apiReady ? `0 0 8px ${C.alertGreen}88` : "none",
              }} />
              {apiReady ? "PIPELINE NOMINAL" : "OFFLINE"}
            </div>
            <div style={{
              fontFamily: FONT.mono,
              fontSize: 12,
              color: C.muted,
              letterSpacing: 0.5,
            }}>
              {device ? `device · ${device}` : ""} · utc {iso}
            </div>
          </div>
        </div>
      </div>

      <SituationRoom />
    </div>
  );
}

export default App;
