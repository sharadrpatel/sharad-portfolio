// A heart seen from the front, drawn in text characters the way the opening
// screen draws its helix (helix.js). Its surface is worked out once, as a
// cloud of points with normals. Each frame moves the points for the beat,
// turns them, and gives every character cell the brightness of its nearest one.
//
// Units: about 1 to the half-width of the heart; x to the right, y up, z
// toward the viewer. The heart's own left is on the viewer's right.

const RAMP = " .,:;-=+*%#@";
const TAU = Math.PI * 2;
// Between neighbouring points. A phone draws the heart smaller, in relatively
// larger characters, so it needs about half as many.
const PHONE = typeof window !== "undefined" && Math.max(window.screen.width, window.screen.height) < 1000;
const SPACING = PHONE ? 0.012 : 0.0088;

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const unit = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// ── The chambers: four ellipsoids run together ─────────────────────────────
// [centre, radii, turn about z, how softly it joins the others]
const CHAMBERS = [
  [[0.14, -0.22, 0], [0.47, 0.74, 0.44], 0.42, 0], // left ventricle
  [[-0.14, -0.12, 0.2], [0.45, 0.55, 0.36], 0.62, 0.12], // right ventricle
  [[-0.4, 0.2, 0.02], [0.27, 0.32, 0.3], 0.1, 0.05], // right atrium
  [[0.4, 0.3, -0.05], [0.2, 0.17, 0.24], -0.5, 0.05], // left atrium's ear
].map(([c, r, a, k]) => ({ c, r, k, cos: Math.cos(a), sin: Math.sin(a) }));

// Distance to their joined surface, near enough (negative inside)
function chambers(x, y, z) {
  let d = 0;
  for (let i = 0; i < CHAMBERS.length; i++) {
    const { c, r, k, cos, sin } = CHAMBERS[i];
    const dx = x - c[0];
    const dy = y - c[1];
    const u = (dx * cos + dy * sin) / r[0];
    const v = (dy * cos - dx * sin) / r[1];
    const w = (z - c[2]) / r[2];
    const a = Math.sqrt(u * u + v * v + w * w);
    const g = Math.sqrt((u / r[0]) ** 2 + (v / r[1]) ** 2 + (w / r[2]) ** 2) || 1e-6;
    const e = (a * (a - 1)) / g;
    if (i === 0) d = e;
    else {
      const h = clamp(0.5 + (0.5 * (e - d)) / k);
      d = e + (d - e) * h - k * h * (1 - h);
    }
  }
  return d;
}

// ── The great vessels: [path, radius at its start, at its end] ─────────────
const ARCH = Array.from({ length: 13 }, (_, i) => {
  const t = (i / 12) * Math.PI * 0.98;
  return [0.18 - 0.3 * Math.cos(t), 0.72 + 0.3 * Math.sin(t), 0.02 - (0.22 * i) / 12];
});
const VESSELS = [
  [[[-0.06, 0.2, 0.05], [-0.12, 0.48, 0.05], ...ARCH, [0.5, 0.4, -0.3]], 0.128, 0.1], // aorta
  [[ARCH[4], [-0.05, 1.14, -0.04], [-0.14, 1.32, -0.05]], 0.06, 0.055],
  [[ARCH[6], [0.17, 1.2, -0.09], [0.17, 1.37, -0.1]], 0.052, 0.05],
  [[ARCH[8], [0.36, 1.13, -0.13], [0.43, 1.31, -0.15]], 0.052, 0.05],
  [[[-0.03, 0.12, 0.4], [0.02, 0.32, 0.36], [0.11, 0.5, 0.26], [0.24, 0.64, 0.07], [0.45, 0.7, -0.04], [0.72, 0.67, -0.12]], 0.145, 0.078], // pulmonary artery
  [[[-0.42, 0.25, -0.03], [-0.42, 0.7, -0.05], [-0.4, 1.17, -0.05]], 0.112, 0.102], // superior vena cava
  [[[-0.38, 0.54, -0.12], [-0.75, 0.6, -0.15]], 0.07, 0.066],
];

// ── The coronary arteries, on the front of the chambers ────────────────────
// [path across the front, width at its start, at its end]
const CORONARIES = [
  [[[0.12, 0.27], [0.17, 0.08], [0.2, -0.14], [0.27, -0.38], [0.36, -0.62], [0.43, -0.83]], 0.026, 0.011],
  [[[0.17, 0.08], [0.31, -0.04], [0.42, -0.2], [0.49, -0.38]], 0.019, 0.009],
  [[[0.2, -0.14], [0.33, -0.26], [0.43, -0.42], [0.48, -0.58]], 0.018, 0.009],
  [[[0.2, -0.14], [0.09, -0.24], [0.04, -0.36], [0.03, -0.5]], 0.016, 0.008],
  [[[-0.17, 0.24], [-0.27, 0.08], [-0.36, -0.1], [-0.37, -0.27], [-0.26, -0.43], [-0.07, -0.57]], 0.025, 0.01],
  [[[-0.36, -0.1], [-0.25, -0.17], [-0.17, -0.28], [-0.12, -0.4]], 0.016, 0.008],
];

// A smooth line through the points (Catmull-Rom)
function curve(points, per = 8) {
  const out = [];
  const at = (i) => points[clamp(i, 0, points.length - 1)];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let j = 0; j < per; j++) {
      const t = j / per;
      out.push(
        b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))
      );
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

const LINES = CORONARIES.map(([p, a, b]) => ({ pts: curve(p, 5), a, b }));
function onCoronary(x, y) {
  for (const { pts, a, b } of LINES) {
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1];
      const vx = pts[i][0] - p[0];
      const vy = pts[i][1] - p[1];
      const h = clamp(((x - p[0]) * vx + (y - p[1]) * vy) / (vx * vx + vy * vy));
      const w = a + ((b - a) * (i - 1 + h)) / (pts.length - 1);
      if ((x - p[0] - vx * h) ** 2 + (y - p[1] - vy * h) ** 2 < w * w) return true;
    }
  }
  return false;
}

// Every point: x y z, normal x y z, and how much it takes part in the
// ventricles' squeeze, the atria's, the descent of the base, and the pulse.
const STRIDE = 10;

function* buildCloud() {
  const data = [];
  const marks = [];
  const add = (p, n, vessel, along) => {
    if (n[2] < -0.55) return; // never turns far enough round to be seen
    const [x, y, z] = p;
    const base = smooth(0.42, 0.02, y);
    const atrium = vessel ? 0 : smooth(0.08, 0.3, y);
    data.push(
      x, y, z, n[0], n[1], n[2],
      vessel ? 0 : base,
      atrium,
      // the apex stays put; the base is drawn down to it, and the vessels'
      // roots give a little
      vessel ? smooth(0.85, 0.2, y) : smooth(-0.95, 0.15, y),
      vessel ? 1 - 0.6 * along : 0
    );
    marks.push(!vessel && n[2] > 0 && onCoronary(x, y) ? 1 : 0);
  };

  // The chambers, by looking out from the middle in evenly spread directions
  const middle = [0.02, -0.12, 0.06];
  const count = Math.round(4.6 / SPACING ** 2);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    if (i % 500 === 0) yield;
    const v = 1 - (2 * (i + 0.5)) / count;
    const s = Math.sqrt(1 - v * v);
    const dz = Math.sin(i * golden) * s * 0.75;
    if (dz < -0.35) continue;
    const d = unit([Math.cos(i * golden) * s, v * 1.35, dz]);
    let t = 0.55;
    for (let k = 0; k < 7; k++) {
      const e = chambers(middle[0] + d[0] * t, middle[1] + d[1] * t, middle[2] + d[2] * t);
      t += -e * 1.05;
      if (Math.abs(e) < 0.002) break;
    }
    const p = [middle[0] + d[0] * t, middle[1] + d[1] * t, middle[2] + d[2] * t];
    const e = 0.006;
    const o = chambers(p[0], p[1], p[2]);
    add(p, unit([chambers(p[0] + e, p[1], p[2]) - o, chambers(p[0], p[1] + e, p[2]) - o, chambers(p[0], p[1], p[2] + e) - o]), false, 0);
  }

  // The left atrium's ear hides part of itself from the middle, so it is laid
  // down again on its own. (Whatever ends up inside the heart never shows.)
  const { c, r, cos, sin } = CHAMBERS[3];
  const own = Math.round((4 * Math.PI * 0.05) / SPACING ** 2);
  for (let i = 0; i < own; i++) {
    const v = 1 - (2 * (i + 0.5)) / own;
    const s = Math.sqrt(1 - v * v);
    const q = [Math.cos(i * golden) * s, v, Math.sin(i * golden) * s];
    const out = (a, b, z) => [a * cos - b * sin, a * sin + b * cos, z];
    const [x, y, z] = out(q[0] * r[0], q[1] * r[1], q[2] * r[2]);
    add([c[0] + x, c[1] + y, c[2] + z], unit(out(q[0] / r[0], q[1] / r[1], q[2] / r[2])), false, 0);
  }

  // The vessels, as rings along their paths
  for (const [path, r0, r1] of VESSELS) {
    const pts = curve(path, 10);
    let side = null;
    for (let i = 0; i < pts.length - 1; i++) {
      yield;
      const a = pts[i];
      const b = pts[i + 1];
      const run = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const d = unit(run);
      // carry the ring's zero mark along, so the rings don't twist
      const ref = side ?? (Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]);
      const e2 = unit(cross(d, ref));
      const e1 = cross(e2, d);
      side = e1;
      const n = Math.max(1, Math.ceil(Math.hypot(...run) / SPACING));
      for (let j = 0; j < n; j++) {
        const f = (i + j / n) / (pts.length - 1);
        const r = r0 + (r1 - r0) * f;
        const m = Math.ceil((TAU * r) / SPACING);
        for (let q = 0; q < m; q++) {
          const g = (q / m) * TAU;
          const c = Math.cos(g);
          const s = Math.sin(g);
          const u = [e1[0] * c + e2[0] * s, e1[1] * c + e2[1] * s, e1[2] * c + e2[2] * s];
          add([a[0] + (run[0] * j) / n + u[0] * r, a[1] + (run[1] * j) / n + u[1] * r, a[2] + (run[2] * j) / n + u[2] * r], u, true, f);
        }
      }
    }
  }
  return { data: new Float32Array(data), marks: new Uint8Array(marks) };
}

// Working the surface out takes a tenth of a second, several on a slow phone,
// so it is done in slices: thin ones while the opening screen is playing, to
// keep its helix smooth, and thicker ones when the visitor is waiting for it.
let ready = null;
export function loadHeart() {
  ready ??= new Promise((done, fail) => {
    const work = buildCloud();
    const slice = () => {
      try {
        const playing = document.documentElement.classList.contains("is-scroll-locked");
        const until = performance.now() + (playing ? 6 : 24);
        let step = work.next();
        while (!step.done && performance.now() < until) step = work.next();
        if (step.done) done(step.value);
        else setTimeout(slice, playing ? 8 : 0);
      } catch (e) {
        fail(e);
      }
    };
    slice();
  });
  return ready;
}

// One beat, t from 0 to 1. The atria go first and fill the ventricles; the
// ventricles squeeze and let go; the vessels swell as the blood reaches them.
export function beat(t) {
  const bump = (from, peak, to) => (t < peak ? smooth(from, peak, t) : smooth(to, peak, t));
  return {
    atria: bump(0, 0.1, 0.24),
    ventricles: bump(0.14, 0.32, 0.6),
    pulse: bump(0.2, 0.36, 0.72),
  };
}
// The heart on the page, while there is one: the opening screen's DNA turns
// into it (Intro.jsx). cells() puts it at rest and gives its characters, in px
// on screen; show(false) hides it.
export const onPage = { current: null };

export const REST = { atria: 0, ventricles: 0, pulse: 0 };

// surface: what loadHeart() gives
export function createHeart(canvas, colors, { data, marks }) {
  const ctx = canvas.getContext("2d");
  let { ink, accent } = colors;
  let W = 0;
  let H = 0;
  let fs = 7;
  let cw = 4;
  let ch = 8;
  let cols = 0;
  let rows = 0;
  let S = 300; // px per unit
  let lum = null;
  let depth = null;
  let lit = null;

  function resize() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    S = Math.min(W / 1.78, H / 2.5);
    fs = clamp(S * 0.0205, 4.4, 9);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `500 ${fs}px "DM Mono", ui-monospace, Menlo, monospace`;
    ctx.textBaseline = "top";
    cw = ctx.measureText("M").width;
    ch = fs * 1.12;
    cols = Math.ceil(W / cw);
    rows = Math.ceil(H / ch);
    lum = new Float32Array(cols * rows);
    depth = new Float32Array(cols * rows);
    lit = new Uint8Array(cols * rows);
  }

  // pose: { atria, ventricles, pulse, yaw, pitch }
  function draw({ atria, ventricles, pulse, yaw = 0, pitch = 0 }) {
    depth.fill(-9);
    const c1 = Math.cos(yaw);
    const s1 = Math.sin(yaw);
    const c2 = Math.cos(pitch);
    const s2 = Math.sin(pitch);
    const ox = W / 2 + 0.01 * S;
    const oy = H / 2 + 0.185 * S;
    for (let i = 0, k = 0; i < data.length; i += STRIDE, k++) {
      const nx = data[i + 3];
      const ny = data[i + 4];
      const nz = data[i + 5];
      const n1 = nz * c1 - nx * s1;
      const mz = ny * s2 + n1 * c2;
      if (mz < 0) continue; // faces away
      // The squeeze moves a point in along its normal; the pulse, out
      const push = 0.02 * pulse * data[i + 9] - 0.066 * ventricles * data[i + 6] + (0.022 * ventricles - 0.04 * atria) * data[i + 7];
      const x = data[i] + nx * push;
      const y = data[i + 1] + ny * push - 0.075 * ventricles * data[i + 8];
      const z = data[i + 2] + nz * push;
      const x1 = x * c1 + z * s1;
      const z1 = z * c1 - x * s1;
      const y1 = y * c2 - z1 * s2;
      const z2 = y * s2 + z1 * c2;
      const c = Math.floor((ox + x1 * S) / cw);
      const r = Math.floor((oy - y1 * S) / ch);
      if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
      const cell = r * cols + c;
      if (z2 <= depth[cell]) continue;
      depth[cell] = z2;
      const mx = nx * c1 + nz * s1;
      const my = ny * c2 - n1 * s2;
      // Light from the upper left, and a little back from the right
      const key = Math.max(0, -0.42 * mx + 0.4 * my + 0.81 * mz);
      const fill = Math.max(0, 0.8 * mx - 0.2 * my + 0.5 * mz);
      lum[cell] = marks[k] ? 0.93 : clamp(0.05 + 0.84 * key ** 1.8 + 0.13 * fill);
      lit[cell] = marks[k];
    }

    ctx.clearRect(0, 0, W, H);
    const last = RAMP.length - 1;
    for (const [part, color] of [[0, ink], [1, accent]]) {
      ctx.fillStyle = color;
      for (let r = 0; r < rows; r++) {
        let line = "";
        let any = false;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (depth[i] === -9 || lit[i] !== part) line += " ";
          else {
            line += RAMP[Math.max(1, Math.round(lum[i] * last))];
            any = true;
          }
        }
        if (any) ctx.fillText(line, 0, r * ch);
      }
    }
  }

  // Every character in the last drawing, for morph.js
  function cells() {
    const last = RAMP.length - 1;
    const list = [];
    for (let i = 0; i < depth.length; i++) {
      if (depth[i] === -9) continue;
      list.push([(i % cols) * cw, Math.floor(i / cols) * ch, RAMP[Math.max(1, Math.round(lum[i] * last))], lit[i] === 1]);
    }
    return { list, size: fs, weight: 500, ink, accent };
  }

  resize();
  return {
    resize,
    draw,
    cells,
    setColors(next) {
      ink = next.ink;
      accent = next.accent;
    },
  };
}
