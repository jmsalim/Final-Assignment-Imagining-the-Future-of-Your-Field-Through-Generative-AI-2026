# Lab Assignment 7. Writing/Research Assignment 3
## *Imagining the Future of Your Field Through Generative AI* (2026)

> **Track B - (Design &) Implement a Product**
>
> **Step 3: Final Implementation**
>
> Build a working version of the product you designed. The implementation does
> not need to be production-ready, but it should be functional and demonstrate
> the core AI-powered features you proposed. Focus on depth over breadth. For
> example, a focused, working demo is more valuable than an ambitious system
> that partially works.
>
> Your implementation could demonstrate:
> - A functional core feature that uses generative AI in a meaningful way
> - Integration with at least one AI model or API
> - A user-facing interface or interaction point (web app or similar)
> - Clear code organization with comments explaining key design decisions
> - Error handling and consideration of edge cases
>
> **Deliverables**
> - Working implementation: code repository (this repo) with a clear README
> - A demo: short screen recording, live demo, or deployed link showing the product in action
> - A reflection document: see [`REFLECTION.md`](./REFLECTION.md)

---

A front-end web interface for **DIRT, Disaster Image Recognition & Triage**, a
research tool for rapid post-event scene assessment. The user uploads a single
photograph (satellite, aerial, dashcam, or handheld) and the app walks through
what a multi-task computer-vision pipeline would say about the scene: disaster
type, severity grade, signal value, and pixel or box-level damage maps from
specialist models.

The page also cross-checks the image's EXIF GPS against a free-text "location
claim" the user types in (geocoded via OpenStreetMap / Nominatim), so an analyst
can flag photos whose stated origin doesn't match the metadata.

> ⚠ This repository contains **only the front-end** (Vite + React). The
> inference pipeline runs on a separate FastAPI service that loads roughly
> a dozen model checkpoints (~1.5 GB) onto a CUDA GPU; it is not included
> here. Without that backend running, the upload flow will reach an empty
> `/api/analyze` endpoint and surface an error. The UI itself, the EXIF /
> geocoding logic, and the result rendering are fully exercisable on a
> static deploy as design artefacts.

---

## What the page does

| Stage | Output |
|------|--------|
| Image upload + optional location claim | EXIF extraction (lat/lon, capture time, camera) and OSM geocoding of the claim |
| Scene router (EfficientNet-B4) | Disaster type, severity, signal value (multi-task softmax) |
| Confidence-gated specialists | Mask or bounding boxes per specialist (landslide, flood, road damage, fire detection, building damage, SAR flood) |
| Plain-language explainer | A paragraph describing what fired, what didn't, and why (e.g. building damage skipped because it needs satellite pre/post pairs) |

The icon grid lights up only the matched cells, with their associated colour
identity. Always-on detectors (road damage, fire) are shown even when they find
nothing, so the user can tell apart *"the model looked but found nothing"* from
*"the model didn't apply."*

---

## Running locally

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:5173`. `vite.config.js` proxies
`/api/*` to `http://localhost:8000`, which is the inference backend. If the
backend isn't running, the page loads but uploads will fail.

---

## Tech notes

- **Vite + React 19**, no TypeScript.
- **No UI framework**. Every component is hand-styled inline so the design
  iterations show in the diff history.
- **EXIF + Nominatim**. Geocoded server-side; the front-end just renders the
  verdict (`match` / `mismatch` / `no_gps` / `no_claim` / `unresolved`).
- **Multi-specialist routing**. Confidence-gated cascade with always-on YOLO
  detectors. The UI was redesigned to show all firing specialists
  simultaneously rather than collapsing to a single "winner".
- **Iterative design**. The codebase went through several visual styles (dark
  navy command-center, then warm field-journal, then minimal monochrome, then
  the current scientific palette). Comments in the source mark which features
  were added or removed along the way.

---

## Project structure

```
src/
├── App.jsx                  # masthead + status strip
├── main.jsx                 # Vite entry
├── theme.js                 # palette + per-category colors
├── modelSpecs.js            # plain-language model descriptions + metrics
├── index.css                # base styles, font setup, placeholder rules
└── components/
    ├── SituationRoom.jsx    # main page (empty state + result state)
    ├── ImageUpload.jsx      # drop zone + location-claim input
    ├── ResultGrid.jsx       # icon grid (type / severity / signal / specialist / metadata)
    ├── IconCell.jsx         # single grid cell (active / ranEmpty / inactive)
    ├── Icon.jsx             # SVG icon set
    ├── UIIcons.jsx          # refresh / plus / info icons
    ├── ImageCanvas.jsx      # image with stacked masks + boxes
    ├── WhatItDoes.jsx       # "Trained models" panel on empty state
    └── HowWeGotThis.jsx     # plain-language explainer paragraph
```

---

## License

Coursework artifact, no warranty, no production claims. The underlying
research pipeline was trained on public datasets (MEDIC, Sen1Floods11, xBD,
RDD2022, SpaceNet 8) under their respective licenses.
