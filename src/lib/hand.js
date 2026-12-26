// The bones of a left hand, palm toward the viewer, drawn in text characters
// the way the opening screen draws its helix (helix.js): points on the bones
// are lit, projected onto a grid of character cells, and each cell shows a
// character as dense as its nearest point is bright.
//
// The thumb can touch the tip of any finger. That movement, opposition, is
// what the Kapandji test scores in clinic.
//
// Units are millimetres: x to the right, y up the hand, z toward the viewer.

const RAMP = " .,:;-=+*%#@";
const TAU = Math.PI * 2;
const RAD = Math.PI / 180;

const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a) => Math.hypot(a[0], a[1], a[2]);
const unit = (a) => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mix = (a, b, t) => a + (b - a) * t;

// Bone outlines: [how far along, radius]. Wide at the joints, narrow between.
const META = [[0, 0], [0.02, 5.4], [0.07, 7.4], [0.15, 6.4], [0.3, 3.7], [0.55, 3.2], [0.76, 4.2], [0.87, 7.3], [0.94, 7.2], [0.985, 4.6], [1, 0]];
const PHAL = [[0, 0], [0.02, 5.4], [0.08, 7.2], [0.2, 5.2], [0.42, 3.4], [0.68, 3.2], [0.85, 5.4], [0.95, 5.5], [0.99, 3.2], [1, 0]];
const TIP = [[0, 0], [0.03, 4.4], [0.12, 5.6], [0.32, 3.4], [0.6, 2.5], [0.8, 3.6], [0.92, 3.9], [0.98, 2.4], [1, 0]];
const SHAFT = [[0, 6], [0.45, 7], [0.75, 10.5], [0.93, 13], [0.985, 10], [1, 0]];

// Each finger: where its metacarpal starts and ends, how far it leans, the
// lengths of its three phalanges, and their thickness.
const FINGERS = [
  { base: [-13, 35, 0], head: [-25, 99, 0], lean: -11, bones: [42, 25, 18], thick: 1 },
  { base: [0, 36, 2], head: [-3, 100, 2], lean: -2, bones: [46, 29, 19], thick: 1.04 },
  { base: [11, 33, 1], head: [17, 91, 1], lean: 6, bones: [42, 27, 19], thick: 0.97 },
  { base: [21, 28, -2], head: [34, 80, -3], lean: 16, bones: [33, 19, 17], thick: 0.84 },
];
// How far each joint bends at rest, and with the thumb against the fingertip
const REST = [[7, 10, 6], [5, 9, 6], [8, 11, 7], [11, 13, 8]];
const TOUCH = [[44, 48, 22], [52, 50, 24], [58, 50, 26], [64, 46, 26]];

const THUMB = { base: [-26, 27, 8], bones: [46, 33, 25], thick: [1.08, 1.12, 1.22] };
const THUMB_REST = [-77, 111, 20]; // where its tip sits when it isn't touching

// The wrist: [centre, radii]
const CARPALS = [
  [[-16, 13, 3], [8, 8.5, 7]],
  [[-2, 9, 1], [7.5, 7.5, 7]],
  [[11, 12, 0], [7, 6.5, 6]],
  [[17, 14, 8], [4.5, 5, 4.5]],
  [[-23, 23, 6], [6.5, 6, 6.5]],
  [[-13, 28, 2], [6, 5.5, 6]],
  [[-1, 25, 1], [7.5, 10, 7]],
  [[12, 24, 2], [7.5, 7.5, 7]],
];

const MIDDLE = [-18, 82, 0]; // the hand turns about here, and is centred on it

export function createHand(canvas, colors) {
  const ctx = canvas.getContext("2d");
  let { ink, accent } = colors;
  let W = 0;
  let H = 0;
  let fs = 8;
  let cw = 5;
  let ch = 9;
  let cols = 0;
  let rows = 0;
  let S = 3; // px per mm
  let cx = 0;
  let cy = 0;
  let step = 1; // spacing of the sampled points, mm
  let lum = null;
  let depth = null;
  let lit = null; // part of the thumb
  let turn = [1, 0, 1, 0]; // cos and sin of the yaw and pitch

  const font = () => `500 ${fs}px "DM Mono", ui-monospace, Menlo, monospace`;

  function resize() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    S = Math.min(H / 232, W / 168);
    fs = Math.max(4.6, Math.min(8, S * 1.78));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = font();
    ctx.textBaseline = "top";
    cw = ctx.measureText("M").width;
    ch = fs * 1.12;
    cols = Math.ceil(W / cw);
    rows = Math.ceil(H / ch);
    lum = new Float32Array(cols * rows);
    depth = new Float32Array(cols * rows);
    lit = new Uint8Array(cols * rows);
    cx = W / 2;
    cy = H * 0.51;
    step = (0.48 * cw) / S;
  }

  // The hand turned toward the cursor, then onto the screen
  function project(p) {
    const x = p[0] - MIDDLE[0];
    const y = p[1] - MIDDLE[1];
    const z = p[2] - MIDDLE[2];
    const [c1, s1, c2, s2] = turn;
    const x1 = x * c1 + z * s1;
    const z1 = -x * s1 + z * c1;
    const y1 = y * c2 - z1 * s2;
    const z2 = y * s2 + z1 * c2;
    const k = 1 / (1 - z2 / 620);
    return [cx + x1 * S * k, cy - y1 * S * k, z2];
  }

  function splat(p, n, isThumb) {
    const [c1, s1, c2, s2] = turn;
    const nx = n[0] * c1 + n[2] * s1;
    const n1 = -n[0] * s1 + n[2] * c1;
    const ny = n[1] * c2 - n1 * s2;
    const nz = n[1] * s2 + n1 * c2;
    if (nz < -0.05) return; // faces away
    const [sx, sy, z] = project(p);
    const c = Math.floor(sx / cw);
    const r = Math.floor(sy / ch);
    if (c < 0 || r < 0 || c >= cols || r >= rows) return;
    const i = r * cols + c;
    const near = z + 1000;
    if (near <= depth[i]) return;
    // Light from the upper left. The edges fall away into fine characters,
    // which is what keeps one bone apart from the next.
    const diffuse = Math.max(0, -0.42 * nx + 0.4 * ny + 0.81 * nz);
    const front = Math.max(0, Math.min(1, (z + 25) / 80));
    depth[i] = near;
    lum[i] = Math.min(1, (0.08 + 0.92 * diffuse ** 1.4) * (0.8 + 0.2 * front));
    lit[i] = isThumb ? 1 : 0;
  }

  function bone(a, b, outline, thick, isThumb) {
    const axis = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const L = len(axis);
    const d = unit(axis);
    const e1 = unit(cross(d, Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
    const e2 = cross(d, e1);
    for (let k = 1; k < outline.length; k++) {
      const [f0, r0] = outline[k - 1];
      const [f1, r1] = outline[k];
      const run = (f1 - f0) * L;
      const rise = (r1 - r0) * thick;
      const side = Math.hypot(run, rise);
      const n = Math.max(1, Math.ceil(side / step));
      // the outline's slope tips the surface toward one end of the bone
      const out = run / side;
      const along = -rise / side;
      for (let j = 0; j < n; j++) {
        const f = (j + 0.5) / n;
        const r = mix(r0, r1, f) * thick;
        const c = add(a, d, mix(f0, f1, f) * L);
        const m = Math.max(6, Math.ceil((TAU * r) / step));
        for (let q = 0; q < m; q++) {
          const t = (q / m) * TAU;
          const u = add([e1[0] * Math.cos(t), e1[1] * Math.cos(t), e1[2] * Math.cos(t)], e2, Math.sin(t));
          splat(add(c, u, r), add([u[0] * out, u[1] * out, u[2] * out], d, along), isThumb);
        }
      }
    }
  }

  function pebble([c, r]) {
    const m = Math.ceil((Math.PI * Math.max(...r)) / step);
    for (let i = 0; i <= m; i++) {
      const v = (i / m) * Math.PI;
      const ring = Math.max(1, Math.ceil((TAU * Math.max(...r) * Math.sin(v)) / step));
      for (let q = 0; q < ring; q++) {
        const t = (q / ring) * TAU;
        const n = [Math.sin(v) * Math.cos(t), Math.cos(v), Math.sin(v) * Math.sin(t)];
        splat([c[0] + n[0] * r[0], c[1] + n[1] * r[1], c[2] + n[2] * r[2]], unit([n[0] / r[0], n[1] / r[1], n[2] / r[2]]), false);
      }
    }
  }

  // Space left between two bones of a finger, for the cartilage
  const GAP = 2.4;

  // The joints of finger i, bent by `bend` (0 at rest, 1 against the thumb)
  function finger(i, bend) {
    const F = FINGERS[i];
    const pts = [F.base, F.head];
    // Bending also brings a finger in toward the middle of the palm
    const lean = F.lean * (1 - 0.75 * bend) * RAD;
    let angle = 0;
    let p = F.head;
    F.bones.forEach((L, k) => {
      angle += mix(REST[i][k], TOUCH[i][k], bend) * RAD;
      const d = [Math.sin(lean) * Math.cos(angle), Math.cos(lean) * Math.cos(angle), Math.sin(angle)];
      p = add(p, d, L);
      pts.push(p);
    });
    return pts;
  }

  // The thumb's joints with its tip at `target`: its two outer joints bend by
  // however much shortens the thumb to that distance, and the whole of it
  // bows outward, away from the palm.
  function thumb(target) {
    const [a, b, c] = THUMB.bones;
    const chain = (t) => {
      const t1 = t * 0.8;
      const t2 = t1 + t;
      return [
        [a, 0],
        [a + b * Math.cos(t1), b * Math.sin(t1)],
        [a + b * Math.cos(t1) + c * Math.cos(t2), b * Math.sin(t1) + c * Math.sin(t2)],
      ];
    };
    const to = add(target, THUMB.base, -1);
    const reach = len(to);
    let lo = 0;
    let hi = 1.5;
    for (let k = 0; k < 18; k++) {
      const m = (lo + hi) / 2;
      const [x, y] = chain(m)[2];
      if (Math.hypot(x, y) > reach) lo = m;
      else hi = m;
    }
    const pts = chain(lo);
    const e1 = unit(to);
    const pole = [-0.75, 0.25, 0.6];
    const e2 = unit(add(pole, e1, -dot(pole, e1)));
    const off = Math.atan2(pts[2][1], pts[2][0]);
    return [
      THUMB.base,
      ...pts.map(([x, y]) => {
        const l = Math.hypot(x, y);
        const g = off - Math.atan2(y, x);
        return add(add(THUMB.base, e1, l * Math.cos(g)), e2, l * Math.sin(g));
      }),
    ];
  }

  // Where the thumb's tip meets finger i: on the pad, a little short of the bone
  const touchPoint = (i) => {
    const pts = finger(i, 1);
    const tip = add(pts[4], pts[3], -1);
    return add(add(pts[3], tip, 0.72), unit([-0.75, -0.55, 0.25]), 9.5);
  };
  const TOUCHES = FINGERS.map((_, i) => touchPoint(i));

  // pose: { at: [4 weights], yaw, pitch }. at[i] is how far the thumb is
  // against finger i; they add up to 1 at most, and what is left is rest.
  function draw({ at, yaw = 0, pitch = 0 }) {
    turn = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    depth.fill(0);
    lum.fill(0);

    bone([-17, -78, -3], [-11, 1, 0], SHAFT, 1, false);
    bone([14, -78, -4], [15, 3, -3], SHAFT, 0.66, false);
    CARPALS.forEach(pebble);

    const free = 1 - at.reduce((s, v) => s + v, 0);
    let target = THUMB_REST.map((v) => v * free);
    let lift = free * (1 - free);
    FINGERS.forEach((F, i) => {
      const pts = finger(i, at[i]);
      bone(pts[0], pts[1], META, F.thick, false);
      bone(add(pts[1], unit(add(pts[2], pts[1], -1)), GAP), pts[2], PHAL, F.thick, false);
      bone(add(pts[2], unit(add(pts[3], pts[2], -1)), GAP), pts[3], PHAL, F.thick * 0.86, false);
      bone(add(pts[3], unit(add(pts[4], pts[3], -1)), GAP), pts[4], TIP, F.thick, false);
      target = add(target, TOUCHES[i], at[i]);
      lift += at[i] * (1 - at[i]) * 0.5;
    });
    // On its way between two places the thumb swings out over the palm
    target[2] += lift * 46;
    const t = thumb(target);
    [META, PHAL, TIP].forEach((outline, k) => {
      const d = unit(add(t[k + 1], t[k], -1));
      bone(add(t[k], d, k ? GAP : 0), t[k + 1], outline, THUMB.thick[k], true);
    });

    ctx.clearRect(0, 0, W, H);
    const last = RAMP.length - 1;
    for (const [part, color] of [[0, ink], [1, accent]]) {
      ctx.fillStyle = color;
      for (let r = 0; r < rows; r++) {
        let line = "";
        let any = false;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (depth[i] === 0 || lit[i] !== part) line += " ";
          else {
            line += RAMP[Math.max(1, Math.round(lum[i] * last))];
            any = true;
          }
        }
        if (any) ctx.fillText(line, 0, r * ch);
      }
    }
  }

  // The finger whose resting tip is nearest a point across the canvas, px
  function nearest(x) {
    let best = 0;
    let bestD = Infinity;
    FINGERS.forEach((_, i) => {
      const p = project(finger(i, 0)[4]);
      const d = Math.abs(p[0] - x);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  }

  resize();
  return {
    resize,
    draw,
    nearest,
    setColors(next) {
      ink = next.ink;
      accent = next.accent;
    },
  };
}
