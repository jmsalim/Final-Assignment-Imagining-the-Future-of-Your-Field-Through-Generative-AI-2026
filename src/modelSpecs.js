// Real metrics extracted from project_log.txt (training runs).
// Each entry maps a routed-to specialist key (or scene_classifier) to its specs.
//
// TODO: pull these from /api/models at runtime so they're never stale.
//       for now they're hand-copied from the test_results.yaml of each run.

// Plain-language descriptions - one card per recognizable category.
// Used on the empty state and on the per-result "how we got this" explainer.
// Keep these short - the cards are dense already.
export const PLAIN_LANGUAGE = {
  earthquake: {
    title: "Earthquake scenes",
    blurb: "Tells you when a photo shows earthquake damage.",
    accuracy: "77% accurate",
    accuracyDetail: "F1 0.77 on the MEDIC test split",
    iconKey: "earthquake",
  },
  flood: {
    title: "Flood",
    blurb: "Recognises flooded scenes and outlines water on the ground in satellite frames.",
    accuracy: "81% accurate (recognition) · 56% pixel overlap (mapping)",
    accuracyDetail: "F1 0.81 classification · Flood IoU 0.562 (Sen1Floods11)",
    iconKey: "flood",
  },
  hurricane: {
    title: "Hurricane",
    blurb: "Spots hurricane / cyclone scenes from aerial or ground photos.",
    accuracy: "62% accurate",
    accuracyDetail: "F1 0.62 on MEDIC - confusable with flood / wind damage",
    iconKey: "hurricane",
  },
  fire: {
    title: "Fire",
    blurb: "Recognises fire scenes and draws boxes around flames or smoke.",
    accuracy: "80% accurate (recognition) · 86% accurate (flame detection)",
    accuracyDetail: "F1 0.80 classification · mAP@50 0.86 fire detection",
    iconKey: "fire",
  },
  landslide: {
    title: "Landslide",
    blurb: "Recognises landslide scenes and traces the slide footprint on the ground.",
    accuracy: "70% accurate (recognition) · 72% pixel overlap (mapping)",
    accuracyDetail: "F1 0.70 classification · Landslide IoU 0.717",
    iconKey: "landslide",
  },
  road_damage: {
    title: "Road damage",
    blurb: "Finds potholes and cracks in dashcam or road-survey photos.",
    accuracy: "79% accurate at locating road defects",
    accuracyDetail: "mAP@50 0.794 with test-time augmentation (RDD2022)",
    iconKey: "road_damage",
  },
  building_damage: {
    title: "Building damage",
    blurb: "Maps damaged buildings from before/after satellite pairs.",
    accuracy: "51% pixel overlap on damaged structures",
    accuracyDetail: "mIoU 0.505 · damage-class mIoU 0.362 (xBD)",
    iconKey: "building_damage",
  },
};

// Short per-category gallery - describes accepted imagery types.
// (the gallery row was removed from the cards, but kept in case
//  we want to bring it back as actual thumbnails later)
export const EXAMPLES = {
  earthquake: [
    "Collapsed or cracked buildings",
    "Rubble piled in streets",
    "Aerial / drone damage shots",
  ],
  flood: [
    "Flooded streets and houses",
    "Aerial shots of water cover",
    "Sentinel-1 SAR pre/post pairs",
  ],
  hurricane: [
    "Wind-damaged structures",
    "Uprooted trees, debris fields",
    "Coastal storm-surge scenes",
  ],
  fire: [
    "Active flames or smoke plumes",
    "Burnt vegetation / structures",
    "Aerial wildfire perimeters",
  ],
  landslide: [
    "Slope failures, debris flows",
    "Fresh scarp on a hillside",
    "Aerial post-event imagery",
  ],
  road_damage: [
    "Dashcam pothole shots",
    "Cracks (long. / trans. / alligator)",
    "Drone road-survey photos",
  ],
  building_damage: [
    "Pre/post satellite pairs",
    "High-res aerial shots",
    "Inspector ground photos",
  ],
};


export const SCENE_CLASSIFIER = {
  name: "scene_classifier_v7",
  arch: "EfficientNet-B4 · multi-head",
  input: "380 × 380",
  trained: "MEDIC · 7 disaster classes",
  epoch: 32,
  metrics: [
    ["Disaster type",   "macro F1", 0.716, "acc", 0.803],
    ["Severity",        "macro F1", 0.674, "acc", 0.801],
    ["Informativeness", "macro F1", 0.884, "acc", 0.886],
    ["Humanitarian",    "macro F1", 0.662, "acc", 0.831],
  ],
  perClassF1: {
    earthquake:     0.768,
    flood:          0.814,
    hurricane:      0.619,
    fire:           0.799,
    landslide:      0.704,
    not_disaster:   0.893,
    other_disaster: 0.414,
  },
};

export const SPECIALIST_SPECS = {
  flood_optical: {
    name: "flood_v3",
    arch: "U-Net · EfficientNet-B4",
    input: "512 × 512",
    trained: "Sen1Floods11 (optical)",
    metrics: [
      ["mIoU",      0.754],
      ["Flood IoU", 0.562],
    ],
  },
  landslide: {
    name: "landslide_cas_v1",
    arch: "U-Net · EfficientNet-B4",
    input: "512 × 512",
    trained: "Mapbiomas + CAS",
    metrics: [
      ["mIoU",          0.830],
      ["Landslide IoU", 0.717],
      ["Precision",     0.802],
      ["Recall",        0.871],
    ],
  },
  sar_flood: {
    name: "spacenet8_v3",
    arch: "U-Net · pre/post/diff",
    input: "512 × 512",
    trained: "SpaceNet 8 (SAR)",
    metrics: [
      ["mIoU",      0.648],
      ["Flood IoU", 0.353],
      ["Recall",    0.760],
    ],
  },
  road_damage: {
    name: "road_damage_v3",
    arch: "YOLOv8-L · TTA",
    input: "640 × 640",
    trained: "RDD2022 (4 classes)",
    metrics: [
      ["mAP@50",    0.794],
      ["Pothole F1", 0.81],
    ],
  },
  fire_detection: {
    name: "fire_detection_v1",
    arch: "YOLOv8 · 2 classes",
    input: "640 × 640",
    trained: "DFire + custom",
    metrics: [
      ["mAP@50",     0.803],
      ["Fire mAP",   0.861],
    ],
  },
  building_damage: {
    name: "building_damage_v2",
    arch: "U-Net · ConvNeXt",
    input: "512 × 512",
    trained: "xBD",
    metrics: [
      ["mIoU",       0.505],
      ["Damage mIoU", 0.362],
    ],
  },
};
