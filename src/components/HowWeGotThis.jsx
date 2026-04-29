import { C, FONT, TYPE_COLORS } from "../theme";
import { PLAIN_LANGUAGE } from "../modelSpecs";

function describeSpecialist(s) {
  const plain = PLAIN_LANGUAGE[s.key] || PLAIN_LANGUAGE[s.model];
  const title = plain?.title?.toLowerCase() || s.key.replace(/_/g, " ");
  if (s.type === "segmentation") {
    return (
      <>
        a <strong>{title}</strong> mask covering{" "}
        <strong>{s.coverage_pct}%</strong> of the frame
        ({s.pixel_count?.toLocaleString()} px)
      </>
    );
  }
  if (s.type === "detection") {
    const classes = Object.entries(s.class_counts || {})
      .map(([k, v]) => `${v} ${k.replace(/_/g, " ")}`)
      .join(", ");
    return (
      <>
        <strong>{s.total_detections}</strong>{" "}
        <strong>{title}</strong> detection{s.total_detections === 1 ? "" : "s"}
        {classes ? ` (${classes})` : ""}
      </>
    );
  }
  return null;
}

function MetadataNarrative({ metadata: m }) {
  if (!m) return null;
  const claim = m.location_claim;
  let body = null;

  if (m.location_match === "match") {
    body = (
      <>
        The image's EXIF GPS ({m.lat.toFixed(3)}, {m.lon.toFixed(3)}){" "}
        <strong style={{ color: C.alertGreen }}>matches</strong> the claimed
        location <strong>"{claim}"</strong>.
      </>
    );
  } else if (m.location_match === "mismatch") {
    body = (
      <>
        ⚠ The image's EXIF GPS ({m.lat.toFixed(3)}, {m.lon.toFixed(3)}){" "}
        <strong style={{ color: C.alertRed }}>does not match</strong> the
        claimed location <strong>"{claim}"</strong>. The picture may have been
        taken somewhere else than stated.
      </>
    );
  } else if (m.location_match === "unresolved" && claim) {
    body = (
      <>
        Couldn't geocode the location claim <strong>"{claim}"</strong> via
        OpenStreetMap. Try a more specific name (city, country) or coordinates.
      </>
    );
  } else if (m.location_match === "no_gps" && claim) {
    body = (
      <>
        The image carries no EXIF GPS, so the claim <strong>"{claim}"</strong>{" "}
        couldn't be verified. Photos uploaded via social media usually have
        their EXIF stripped.
      </>
    );
  } else if (!claim) {
    body = (
      <>No location claim was given, so no metadata cross-check was performed.</>
    );
  }

  if (!body) return null;
  return (
    <p style={{
      fontSize: 15,
      color: C.ink2,
      lineHeight: 1.6,
      marginTop: 12,
    }}>
      {body}
    </p>
  );
}

export default function HowWeGotThis({ result }) {
  const triage = result.triage;
  const dt = triage.disaster_type;
  const dtColor = TYPE_COLORS[dt] || C.ink;
  const all = result.specialists || (result.specialist ? [result.specialist] : []);

  // Specialists are split into those that produced something and those that
  // ran but came up empty (always-on detectors mostly).
  const found = all.filter((s) =>
    (s.type === "detection" && s.total_detections > 0) ||
    (s.type === "segmentation" && s.pixel_count > 0)
  );
  const ranEmpty = all.filter((s) =>
    (s.type === "detection" && s.total_detections === 0) ||
    (s.type === "segmentation" && s.pixel_count === 0)
  );

  // Earthquake's natural specialist is building_damage, which is xBD-trained
  // and needs satellite pre/post pairs - it never runs on a single RGB photo.
  const earthquakeSkipped =
    dt === "earthquake" && !all.find((s) => s.key === "building_damage");

  let specialistText;
  if (found.length === 0) {
    // Nothing actionable came back.
    if (earthquakeSkipped) {
      specialistText = (
        <>
          The matching specialist for earthquake is a{" "}
          <strong>building-damage segmenter</strong>, but it was trained on
          satellite imagery and{" "}
          <strong>needs a 'before' and 'after' satellite pair</strong>{" "}
          to compare. A single ground photo doesn't have a 'before' to
          compare against, so the model was skipped on this image.
        </>
      );
    } else if (dt === "not_disaster") {
      specialistText = (
        <>
          The router didn't recognise this as a disaster scene, and the
          always-on detectors found nothing actionable either.
        </>
      );
    } else {
      specialistText = (
        <>
          No specialist returned a finding for this frame. The router still
          provided the triage labels above.
        </>
      );
    }
  } else if (found.length === 1) {
    specialistText = (
      <>
        DIRT then ran the <strong>{found[0].key.replace(/_/g, " ")}</strong>{" "}
        specialist, which returned {describeSpecialist(found[0])}.
      </>
    );
  } else {
    specialistText = (
      <>
        Because the picture showed signs of multiple categories, DIRT ran{" "}
        <strong>{found.length} specialists in parallel</strong> on the same
        frame:{" "}
        {found.map((s, i) => (
          <span key={s.key}>
            {i > 0 && (i === found.length - 1 ? ", and " : ", ")}
            {describeSpecialist(s)}
          </span>
        ))}.
      </>
    );
  }

  // Always-on detectors that came up empty get their own follow-up sentence.
  let emptyDetectorsText = null;
  if (ranEmpty.length > 0) {
    const names = ranEmpty
      .map((s) => s.key.replace(/_/g, " "))
      .join(" and ");
    emptyDetectorsText = (
      <>
        The always-on detectors ({names}) also looked at the frame and
        found nothing - that means the models inspected the picture but
        didn't see any of their target classes above the confidence
        threshold.
      </>
    );
  }

  return (
    <div style={{
      borderTop: `1px solid ${C.rule}`,
      paddingTop: 18,
      marginTop: 4,
    }}>
      <div style={{
        fontFamily: FONT.mono,
        fontSize: 13,
        letterSpacing: 2,
        textTransform: "uppercase",
        color: C.muted,
        marginBottom: 16,
      }}>
        How we got this
      </div>

      <p style={{
        fontSize: 15,
        color: C.ink2,
        lineHeight: 1.6,
        marginBottom: 12,
      }}>
        DIRT's <strong>scene router</strong> looked at the picture and called
        it{" "}
        <strong style={{ color: dtColor }}>{dt.replace(/_/g, " ")}</strong>{" "}
        with <strong>{(triage.disaster_type_confidence * 100).toFixed(0)}%</strong>{" "}
        confidence. The router gets the disaster type right{" "}
        <strong>about 80% of the time</strong> on its test split (macro-F1 0.72).
      </p>

      <p style={{
        fontSize: 15,
        color: C.ink2,
        lineHeight: 1.6,
      }}>
        {specialistText}
      </p>

      {emptyDetectorsText && (
        <p style={{
          fontSize: 14,
          color: C.muted,
          lineHeight: 1.6,
          marginTop: 10,
        }}>
          {emptyDetectorsText}
        </p>
      )}

      <MetadataNarrative metadata={result.metadata} />
    </div>
  );
}
