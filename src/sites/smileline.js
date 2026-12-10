// smile-line is one consumer of the shared hero: a clinical mint palette, a deep
// pine mass, and the tooth.
import { definePalette } from "../hero/palette.js";
import { createLightTooth } from "../three/lightTooth.js";

// Mint and white with a deep pine for the mass. Nothing warm anywhere: the one low
// light is a cool clinical glow, not a lamp.
export const smileLinePalette = definePalette({
  line: "#ffffff",
  lineDim: "#e2f8f3",
  face: "#06231f",
  faceRim: "#07211d",
  warm: "#bff3e6",
  warmHot: "#e9fffa",
  water: "#bfe9e2",

  // bright air: clean mint at the crown, white at the horizon
  skyBase: "#a6ccc6",
  skyBand: "#f0f7f5",
  glow: "#c2e6df",
  glowDir: [-1.0, 0.06, -0.3],
  glowPower: 0.04,
  skySideFloor: 0.90,
  hazeNear: 22,
  hazeFar: 44,
  hazeFloor: 0.78,

  groundNear: "#b9cdc8",
  groundFar: "#ddebe7",
  groundLightSide: 0.05,
  shadowColor: [0.28, 0.34, 0.32],
  shadowAlpha: 0.34,
  gridColor: "#ffffff",
  gridOpacity: 0,

  clear: "#a6ccc6",
  exposure: 1.0,
  bloom: { strength: 0.08, radius: 0.12, threshold: 1.0 },
  grade: { vignette: 0.09, grain: 0.005 },
});

export const smileLineShots = [
  { p: 0.0, r: 31, elev: 0.16, az: 0.46, tx: 6.0, ty: 4.4 },
  { p: 0.45, r: 26, elev: 0.08, az: 0.16, tx: 5.0, ty: 4.2 },
  { p: 1.0, r: 26, elev: 0.34, az: 0.72, tx: 5.8, ty: 5.2 },
];

export const smileLineSite = {
  id: "smile-line",
  palette: smileLinePalette,
  shots: smileLineShots,
  createObject: createLightTooth,
  introTo: 0.68,
  introSeconds: 2.6,
  narrowRadius: 1.45,
  narrowTargetY: 3.7,
  narrowRadiusLtr: 1.55,
  narrowTargetYLtr: 4.8,
};

// The dark theme is its own entry, not an inversion: the same drawing at night, white
// edges on a pine-black air.
export const smileLinePaletteDark = definePalette({
  line: "#f4fffc",
  lineDim: "#b9e4da",
  face: "#02100e",
  faceRim: "#0a2420",
  warm: "#9fe8d8",
  warmHot: "#d9fff5",
  water: "#7fd0c4",

  skyBase: "#06181a",
  skyBand: "#0d2624",
  glow: "#2a6a5e",
  glowDir: [-1.0, 0.06, -0.3],
  glowPower: 0.34,
  skySideFloor: 0.9,

  groundNear: "#07191a",
  groundFar: "#0e2422",
  groundLightSide: 0.34,
  shadowColor: [0.01, 0.03, 0.03],
  shadowAlpha: 0.5,
  gridColor: "#ffffff",
  gridOpacity: 0,

  clear: "#06181a",
  exposure: 1.0,
  bloom: { strength: 0.16, radius: 0.16, threshold: 0.9 },
  grade: { vignette: 0.2, grain: 0.008 },
});

export const smileLineSiteDark = { ...smileLineSite, palette: smileLinePaletteDark };
