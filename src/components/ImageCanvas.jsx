import { useRef, useEffect } from "react";
import { C } from "../theme";

// Per-specialist mask color (RGB triplet for pixel rewrite).
// these are roughly the same hues as the icon colors - kept as triplets
// because the canvas pixel loop wants raw values, not hex strings.
const MASK_COLORS = {
  flood_optical:   [30, 95, 181],
  landslide:       [139, 99, 66],
  sar_flood:       [61, 90, 100],
  building_damage: [139, 69, 19],
};

// Per-class colors for YOLO box rendering.
// (tried using a single hazard-red for all but you couldn't distinguish overlapping
//  pothole vs alligator-crack boxes - now each class has its own hue)
const BOX_CLASS_COLORS = {
  pothole:            "#C0392B",
  longitudinal_crack: "#C58A1F",
  transverse_crack:   "#C58A1F",
  alligator_crack:    "#D9531E",
  fire:               "#D9531E",
  smoke:              "#6B6B6B",
};

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export default function ImageCanvas({
  imageBase64,
  specialists = [],
  specialist,        // backwards-compat single
  opacity = 0.45,
  visibleKeys,       // optional Set of specialist keys to render
}) {
  const canvasRef = useRef(null);

  // Prefer the array; fall back to the single.
  const list = specialists?.length ? specialists : (specialist ? [specialist] : []);

  useEffect(() => {
    if (!imageBase64 || !canvasRef.current) return;
    let cancelled = false;

    const draw = async () => {
      const img = await loadImage(imageBase64);
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      // Render segmentation masks first (so detection boxes sit on top).
      for (const sp of list) {
        if (visibleKeys && !visibleKeys.has(sp.key)) continue;
        if (sp.type !== "segmentation" || !sp.mask_base64) continue;
        try {
          const maskImg = await loadImage(sp.mask_base64);
          if (cancelled) return;
          const off = document.createElement("canvas");
          off.width = img.width;
          off.height = img.height;
          const octx = off.getContext("2d");
          octx.drawImage(maskImg, 0, 0, img.width, img.height);
          const maskData = octx.getImageData(0, 0, img.width, img.height);
          const [r, g, b] = MASK_COLORS[sp.model] || [255, 200, 0];
          for (let i = 0; i < maskData.data.length; i += 4) {
            if (maskData.data[i] > 128) {
              maskData.data[i] = r;
              maskData.data[i + 1] = g;
              maskData.data[i + 2] = b;
              maskData.data[i + 3] = Math.round(opacity * 255);
            } else {
              maskData.data[i + 3] = 0;
            }
          }
          octx.putImageData(maskData, 0, 0);
          ctx.drawImage(off, 0, 0);
        } catch {}
      }

      // Detection boxes - hazard colors per class.
      ctx.lineWidth = 2;
      ctx.font = "500 13px 'JetBrains Mono', ui-monospace, monospace";
      for (const sp of list) {
        if (visibleKeys && !visibleKeys.has(sp.key)) continue;
        if (sp.type !== "detection" || !sp.boxes?.length) continue;
        for (const box of sp.boxes) {
          const [x1, y1, x2, y2] = box.xyxy;
          const color = BOX_CLASS_COLORS[box.class_name] || "#0A0A0A";
          ctx.strokeStyle = color;
          ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
          const label = `${box.class_name} · ${(box.confidence * 100).toFixed(0)}%`;
          const tw = ctx.measureText(label).width;
          ctx.fillStyle = color;
          ctx.fillRect(x1, y1 - 20, tw + 10, 20);
          ctx.fillStyle = "#FFFFFF";
          ctx.fillText(label, x1 + 5, y1 - 6);
        }
      }
    };

    draw();
    return () => { cancelled = true; };
  }, [imageBase64, list, opacity, visibleKeys]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width:        "100%",
        height:       "auto",
        border:       `1px solid ${C.rule}`,
        borderRadius: 10,
        display:      imageBase64 ? "block" : "none",
      }}
    />
  );
}
