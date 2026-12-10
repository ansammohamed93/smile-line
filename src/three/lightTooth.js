// The tooth as a drawing given light. The silhouette comes first: a broad crown,
// widest near the biting surface, rolling under into a waist, and two thick roots
// splaying out of that waist to rounded tips. Everything else is line work drawn on
// that mass: the enamel outline, the dentine line, the pulp chamber, the canals, the
// occlusion line at the neck and the cusps.

import {
  Group,
  Mesh,
  Shape,
  ExtrudeGeometry,
  LatheGeometry,
  Vector2,
  PlaneGeometry,
  LineSegments,
  BufferGeometry,
  Float32BufferAttribute,
  ShaderMaterial,
  Color,
  DoubleSide,
} from "three";
import { inkLine, inkFill, edgeGeometry, INK } from "./ink.js";

const DEPTH = 1.25;
const Z_FACE = DEPTH / 2 + 0.16;

// The crown in front view. Widest near the top, a cusp either side of a shallow
// valley, and the sides rolling under into the waist at the bottom. No flat line
// anywhere: a flat underside is what turns the mass into a box.
function crownShape() {
  const s = new Shape();
  s.moveTo(-0.5, -0.2);
  s.quadraticCurveTo(-0.94, -0.16, -1.0, 0.42);
  s.lineTo(-1.0, 0.86);
  s.quadraticCurveTo(-0.96, 1.3, -0.64, 1.36);
  s.quadraticCurveTo(-0.3, 1.42, -0.18, 1.08);
  s.quadraticCurveTo(0.0, 0.96, 0.18, 1.08);
  s.quadraticCurveTo(0.3, 1.42, 0.64, 1.36);
  s.quadraticCurveTo(0.96, 1.3, 1.0, 0.86);
  s.lineTo(1.0, 0.42);
  s.quadraticCurveTo(0.94, -0.16, 0.5, -0.2);
  // the furcation: the underside lifts between the roots instead of running straight
  s.quadraticCurveTo(0.0, -0.02, -0.5, -0.2);
  s.closePath();
  return s;
}

// One root, as a profile turned on its own axis so the tip is round rather than
// pointed. A spike reads as a leg.
const ROOT_PROFILE = [
  [0.4, 0.06],
  [0.38, -0.35],
  [0.33, -0.8],
  [0.25, -1.2],
  [0.15, -1.44],
  [0.06, -1.54],
  [0.0, -1.56],
];

// Polylines that draw themselves along their length, each with its own start offset.
function strokeGeometry(lines, { spread = 0.46, fade = 1 } = {}) {
  const P = [];
  const T = [];
  const O = [];
  const F = [];
  const n = Math.max(1, lines.length - 1);
  lines.forEach((pts, li) => {
    const off = (li / n) * spread;
    const count = pts.length - 1;
    for (let i = 0; i < count; i += 1) {
      const a = pts[i];
      const b = pts[i + 1];
      P.push(a[0], a[1], a[2], b[0], b[1], b[2]);
      T.push(i / count, (i + 1) / count);
      O.push(off, off);
      F.push(fade, fade);
    }
  });
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(P, 3));
  g.setAttribute("aT", new Float32BufferAttribute(T, 1));
  g.setAttribute("aOff", new Float32BufferAttribute(O, 1));
  g.setAttribute("aFade", new Float32BufferAttribute(F, 1));
  return g;
}

function closed(pts) {
  return pts.concat([pts[0]]);
}

export function createLightTooth() {
  const outer = new Group();
  const body = new Group();
  outer.add(body);
  const parts = [];

  const part = (parent, obj, t0, t1, mats, motion = "none", h = 0) => {
    parent.add(obj);
    const rec = { obj, t0, t1, mats: mats || [], motion, h, baseY: obj.position.y };
    parts.push(rec);
    return rec;
  };

  // ---- crown -------------------------------------------------------------
  const crownG = new Group();
  body.add(crownG);

  const geo = new ExtrudeGeometry(crownShape(), {
    depth: DEPTH,
    bevelEnabled: true,
    bevelSize: 0.1,
    bevelThickness: 0.1,
    bevelSegments: 1,
    curveSegments: 12,
  });
  geo.translate(0, 0, -DEPTH / 2);
  // Taper the far side in, so the crown has depth instead of reading as a cutout.
  {
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const t = (pos.getZ(i) + DEPTH / 2) / DEPTH;
      const k = 0.86 + 0.14 * t;
      pos.setX(i, pos.getX(i) * k);
      pos.setY(i, (pos.getY(i) - 0.6) * k + 0.6);
    }
    pos.needsUpdate = true;
  }
  geo.computeVertexNormals();
  // Flat fill: the mass is one tone and the structure lives in the lines.
  crownG.add(new Mesh(geo, inkFill({ opacity: 1 })));

  const crownMat = inkLine({ color: INK.line, opacity: 0.98 });
  const crownEdges = new LineSegments(edgeGeometry(geo), crownMat);
  crownEdges.frustumCulled = false;
  crownG.add(crownEdges);

  // The fissure: one shallow curve running between the two cusp tips, with a shorter
  // second line just inside it, the way a groove is drawn. Nothing rectangular.
  const fissureMat = inkLine({ color: INK.line, opacity: 0.9 });
  const fissurePts = [
    [
      [-0.56, 0.99, Z_FACE],
      [-0.34, 0.93, Z_FACE],
      [-0.12, 0.9, Z_FACE],
      [0.12, 0.9, Z_FACE],
      [0.34, 0.93, Z_FACE],
      [0.56, 0.99, Z_FACE],
    ],
    [
      [-0.28, 0.85, Z_FACE],
      [-0.1, 0.79, Z_FACE],
      [0.1, 0.79, Z_FACE],
      [0.28, 0.85, Z_FACE],
    ],
  ];
  const fissure = new LineSegments(strokeGeometry(fissurePts, { spread: 0.16, fade: 1 }), fissureMat);
  fissure.frustumCulled = false;
  crownG.add(fissure);

  // The cervical line where the crown meets the neck: a short curve on each side,
  // not one continuous bar across the width.
  const neckMat = inkLine({ color: INK.line, opacity: 0.95 });
  const neckPts = [
    [
      [-0.56, 0.04, Z_FACE],
      [-0.54, -0.08, Z_FACE],
      [-0.47, -0.19, Z_FACE],
      [-0.36, -0.25, Z_FACE],
    ],
    [
      [0.36, -0.25, Z_FACE],
      [0.47, -0.19, Z_FACE],
      [0.54, -0.08, Z_FACE],
      [0.56, 0.04, Z_FACE],
    ],
  ];
  const neck = new LineSegments(strokeGeometry(neckPts, { spread: 0.2, fade: 1 }), neckMat);
  neck.frustumCulled = false;
  crownG.add(neck);

  // The wall thickness: one inset contour at a constant offset from the silhouette,
  // so the crown reads as a shell rather than as two shapes sitting side by side.
  const outline = crownShape().getPoints(72);
  const ring = outline.slice(0, outline.length - 1);
  const offsetRing = (d) =>
    ring.map((p, i) => {
      const a = ring[(i - 1 + ring.length) % ring.length];
      const b = ring[(i + 1) % ring.length];
      const tx = b.x - a.x;
      const ty = b.y - a.y;
      const len = Math.hypot(tx, ty) || 1;
      // clockwise winding, so the inward normal is the tangent turned one way
      return [p.x + (ty / len) * d, p.y - (tx / len) * d, Z_FACE + 0.001];
    });
  // Open, not closed: it runs down each side to the cervical line and stops, so it
  // never doubles back through the furcation and loops on itself.
  const wall = offsetRing(0.12).filter((p) => p[1] > 0.06);
  const dentineMat = inkLine({ color: INK.line, opacity: 0.8 });
  const dentine = new LineSegments(strokeGeometry([wall], { spread: 0, fade: 1 }), dentineMat);
  dentine.frustumCulled = false;
  crownG.add(dentine);

  // Enamel rods: they leave the crown surface and run down toward the neck,
  // bowing with the wall, and each one breaks up before it reaches the dentine.
  // Lengths and breaks vary per rod so the crown does not read as a barcode.
  const striationMat = inkLine({ color: INK.lineDim, opacity: 0.34, head: 0 });
  const strands = [];
  const hash = (n) => {
    const v = Math.sin(n * 12.9898) * 43758.5453;
    return v - Math.floor(v);
  };
  const rod = (n, x0, top, bottom, lean, bow, pieces) => {
    const at = (t) => [
      x0 + lean * t + Math.sin(Math.PI * t) * bow + (hash(n + t * 7) - 0.5) * 0.02,
      top + (bottom - top) * t,
      Z_FACE + 0.002,
    ];
    pieces.forEach(([a, b]) => {
      const seg = [];
      for (let i = 0; i <= 3; i += 1) seg.push(at(a + (b - a) * (i / 3)));
      strands.push(seg);
    });
  };
  for (let i = 0; i < 6; i += 1) {
    const x0 = -0.84 + i * 0.336;
    const top = 0.62 - Math.abs(x0) * 0.26 + (hash(i) - 0.5) * 0.06;
    const bottom = -0.02 + (hash(i + 31) - 0.5) * 0.14;
    const lead = 0.05 * hash(i + 5);
    const pieces =
      i % 2 === 1
        ? [[0.03, 0.5 + lead], [0.62, 1]]
        : [[0, 0.3 + lead], [0.42 + lead, 0.74], [0.84, 1]];
    rod(i + 1, x0, top, bottom, x0 * 0.34, x0 * 0.1, pieces);
  }
  const striations = new LineSegments(strokeGeometry(strands, { spread: 0.5, fade: 1 }), striationMat);
  striations.frustumCulled = false;
  crownG.add(striations);

  part(body, crownG, 0.0, 0.4, [crownMat, fissureMat, neckMat, dentineMat, striationMat], "rise", 1.4);

  // ---- roots -------------------------------------------------------------
  const canalMat = inkLine({ color: INK.lineDim, opacity: 0.8, head: 0 });
  [-1, 1].forEach((s, i) => {
    const g = new Group();
    const rg = new LatheGeometry(
      ROOT_PROFILE.slice().reverse().map(([r, y]) => new Vector2(r, y)),
      9
    ).toNonIndexed();
    rg.computeVertexNormals();
    g.add(new Mesh(rg, inkFill({ opacity: 1 })));
    const mat = inkLine({ color: INK.line, opacity: 0.92 });
    const lines = new LineSegments(edgeGeometry(rg), mat);
    lines.frustumCulled = false;
    g.add(lines);

    // The canal, down the middle of the root's front face.
    const canalPts = [];
    for (let k = 0; k <= 8; k += 1) {
      const t = k / 8;
      canalPts.push([0, 0.02 - t * 1.5, 0.34 - t * 0.26]);
    }
    const canal = new LineSegments(strokeGeometry([canalPts], { spread: 0, fade: 1 }), canalMat);
    canal.frustumCulled = false;
    g.add(canal);

    g.rotation.z = s * 0.22;
    g.position.set(s * 0.34, -0.12, 0);
    part(body, g, 0.32 + i * 0.03, 0.58 + i * 0.03, [mat, canalMat], "rise", 1.56);
  });

  // ---- ground ------------------------------------------------------------
  // The shared contact shadow is a very wide, very soft ellipse; at this scale it
  // disappears, so the tooth carries its own tighter one and sits on the floor.
  const shadowMat = new ShaderMaterial({
    uniforms: {
      uA: { value: 0.5 },
      uC: { value: new Color(INK.dark) },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec2 vUv; uniform float uA; uniform vec3 uC;
      void main(){
        vec2 p = (vUv - 0.5) * 2.0;
        float d = length(p * vec2(1.0, 1.25));
        gl_FragColor = vec4(uC, smoothstep(1.0, 0.02, d) * uA);
      }`,
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
  });
  const shadow = new Mesh(new PlaneGeometry(5.8, 4.6), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.012;
  shadow.renderOrder = -3;
  outer.add(shadow);

  // Sized to the shared atmosphere: the villa is about sixteen units wide at a camera
  // radius of thirty-six, and the haze, the ground fade and the shadow are all tuned
  // to that distance, so the tooth is scaled into the same world.
  body.scale.setScalar(3.3);
  body.position.y = 1.56 * 3.3;

  parts.forEach((p) => {
    p.baseY = p.obj.position.y;
  });

  function setBuild(v) {
    const t = Math.min(1, Math.max(0, v));
    for (let i = 0; i < parts.length; i += 1) {
      const p = parts[i];
      const k = Math.min(1, Math.max(0, (t - p.t0) / Math.max(0.001, p.t1 - p.t0)));
      p.obj.visible = k > 0.001;
      if (!p.obj.visible) continue;
      p.mats.forEach((m) => {
        m.uniforms.uReveal.value = k * 1.02;
      });
      const e = 1 - Math.pow(1 - k, 3);
      if (p.motion === "rise") p.obj.position.y = p.baseY - p.h * (1 - e);
      else if (p.motion === "drop") p.obj.position.y = p.baseY + p.h * (1 - e);
    }
    shadowMat.uniforms.uA.value = 0.5 * Math.min(1, Math.max(0, (t - 0.1) / 0.5));
  }

  function setPower() {}

  function setIdle(time) {
    body.rotation.y = Math.sin(time * 0.13) * 0.04;
  }

  setBuild(0);
  return { root: outer, setBuild, setPower, setIdle };
}
