// A DNA double helix drawn in text characters, for the opening screen.
//
// The helix is built from points on two tubes (the backbones) and short rods
// between them (the base pairs). Every frame the points are rotated, lit, and
// projected onto a grid of character cells; each cell keeps its nearest point
// and shows a character as dense as that point is bright. A pulse of colour
// travels along the molecule, and "unzip" separates the strands outward from
// a starting point, the way a replication fork opens. The caller can lean the
// molecule toward the cursor (see draw).
//
// The molecule runs across the screen in landscape and down it in portrait.
// With { strip: true } it instead fills its own canvas as a thin horizontal
// band (the dividers between homepage sections, HelixRule.jsx).

const RAMP = " .,:;-=+*%#@";
const TAU = Math.PI * 2;

// The error function (Abramowitz and Stegun 7.1.26), for the untwisting
// below: it is the running total of a bell curve.
const erf = (x) => {
  const sgn = x < 0 ? -1 : 1;
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
  return sgn * y;
};

// Where the cursor rests on the molecule, the strands melt apart into a
// small bubble and the twist relaxes there, as DNA does when it is heated.
// BUBBLE: its half-width along the axis (units of R), how far the strands
// part, and how much of the twist comes out at its centre.
const BUBBLE = { width: 1.15, part: 0.85, untwist: 0.75 };

// The bases shown where the molecule is melted open, and their partners
const BASES = "ATGC";
const PAIR = { A: "T", T: "A", G: "C", C: "G" };
// A wrong partner for each base, for a marked mismatch (see draw)
const MISMATCH = { A: "C", T: "G", G: "T", C: "A" };
// A fixed, varied sequence: base pair n always reads the same
const baseAt = (n) => {
  let x = Math.imul(n ^ 0x2c1b3c6d, 0x297a2d39);
  x ^= x >>> 15;
  return BASES[(x >>> 0) % 4];
};

const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function createHelix(canvas, colors, { strip = false, size = 7 } = {}) {
  let { ink, accent } = colors;
  const ctx = canvas.getContext("2d");
  let W = 0;
  let H = 0;
  let dpr = 1;
  let cols = 0;
  let rows = 0;
  let cw = 0; // cell width, px
  let ch = 0; // cell height, px
  let fs = 12;
  let vertical = false;
  let R = 0; // helix radius, px
  let half = 0; // half the helix length, in units of R
  let lum = null; // brightness per cell
  let depth = null; // nearest depth per cell
  let hot = null; // pulse strength per cell
  let letter = null; // a base letter to show in this cell, if any
  let midX = 0; // where the molecule's middle sits, px
  let midY = 0;

  // Geometry in helix units (radius 1): about 3.4 radii per turn and 10.5
  // base pairs per turn, as in B-DNA. The backbones are drawn opposite each
  // other (real DNA's are about 140 degrees apart, which from the side makes
  // the two strands run almost together and blur into one band).
  const PITCH = 3.4;
  const K = TAU / PITCH;
  const OFFSET = Math.PI;
  const TUBE = 0.17;
  const ROD = 0.05;
  const BP = PITCH / 10.5;

  // Light from the upper left, in front
  const lx = -0.45;
  const ly = 0.62;
  const lz = 0.64;

  // The molecule is turned away from the viewer a little, so one end comes
  // forward and the other recedes, and the turns read as a spiral rather
  // than a flat wave.
  const YAW = 0.12;
  const cy0 = Math.cos(YAW);
  const sy0 = Math.sin(YAW);
  // Per frame: the turn, nudged by the cursor (see draw), and a small shift
  // of the whole molecule toward the cursor, in px.
  let cyF = cy0;
  let syF = sy0;
  let shiftX = 0;
  let shiftY = 0;

  function resize() {
    if (strip) {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
    } else {
      W = window.innerWidth;
      H = window.innerHeight;
    }
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    vertical = !strip && H > W * 1.1;
    fs = strip ? size : Math.max(7, Math.min(11, Math.round(Math.min(W, H * 1.6) / 140)));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `400 ${fs}px "DM Mono", ui-monospace, Menlo, monospace`;
    ctx.textBaseline = "top";
    cw = ctx.measureText("M").width;
    ch = Math.round(fs * 1.12);
    cols = Math.ceil(W / cw);
    rows = Math.ceil(H / ch);
    lum = new Float32Array(cols * rows);
    depth = new Float32Array(cols * rows);
    hot = new Float32Array(cols * rows);
    letter = new Uint8Array(cols * rows);
    const across = vertical ? W : H;
    const along = vertical ? H : W;
    if (strip) {
      // a band: the molecule fills the height and runs off both ends
      R = H * 0.3;
      half = (along * 0.5) / (R * cy0) + 2;
    } else {
      R = Math.min(across * 0.16, along * 0.06);
      // In portrait, leave room under the molecule for the button
      half = (vertical ? along * 0.36 : along * 0.56) / (R * cy0);
    }
    midX = W / 2;
    midY = vertical ? H * 0.44 : H / 2;
  }

  // Put one lit point into the grid. (u, v, w): along the axis, up, toward
  // the viewer, all in units of R; n: its surface normal.
  // code: a base letter (its char code) to show here if this point is
  // the nearest in its cell.
  function splat(u0, v, w0, nx0, ny, nz0, heat, dim = 1, code = 0) {
    // turn the molecule (about the screen's vertical axis)
    const u = u0 * cyF + w0 * syF;
    const w = -u0 * syF + w0 * cyF;
    const nx = nx0 * cyF + nz0 * syF;
    const nz = -nx0 * syF + nz0 * cyF;
    const p = 1 / (1 - w * 0.032); // perspective
    const a = u * R * p;
    const b = v * R * p;
    const sx = (vertical ? midX - b : midX + a) + shiftX;
    const sy = (vertical ? midY + a : midY - b) + shiftY;
    const c = (sx / cw) | 0;
    const r = (sy / ch) | 0;
    if (c < 0 || r < 0 || c >= cols || r >= rows) return;
    const i = r * cols + c;
    if (depth[i] !== 0 && w <= depth[i]) return;
    // in portrait the light comes from the same screen direction
    const ldx = vertical ? -ly : lx;
    const ldy = vertical ? -lx : ly;
    const diffuse = Math.max(0, nx * ldx + ny * ldy + nz * lz);
    // Depth does most of the work: the strand passing in front reads in
    // dense characters, the one behind in faint ones, and the far end of
    // the molecule fades a little.
    const front = Math.max(0, Math.min(1, (w0 + 1.2) / 2.4));
    const far = Math.max(0, Math.min(1, (w + half * sy0) / (2 * half * sy0)));
    const shade = 0.4 + 0.6 * diffuse;
    depth[i] = w === 0 ? 1e-6 : w;
    lum[i] = Math.min(1, (0.22 + 0.78 * front) * (0.62 + 0.38 * far) * shade * dim * 1.35);
    hot[i] = heat;
    letter[i] = code;
  }

  // One frame. t: seconds; pulse: position of the colour pulse along the
  // axis (units of R); zip: 0 = closed, 1 = fully apart.
  // look: { yaw, spin, x, y } from the cursor (all small, default 0): yaw
  // turns one end of the molecule toward the viewer, spin turns it about its
  // own axis, x and y shift it in px. origin: where along the axis the fork
  // starts, in units of R (0 = the middle). melt: { u, amount } where the
  // cursor is unwinding the molecule (amount 0 → 1; `show`, optional, is how
  // open it must be for the letters to appear), or null. mark: { n } makes
  // base pair n a mismatch, the one rung in the accent colour (the 404 page).
  function draw(t, pulse, zip, look = null, origin = 0, melt = null, mark = null) {
    const yaw = YAW + (look ? look.yaw : 0);
    cyF = Math.cos(yaw);
    syF = Math.sin(yaw);
    shiftX = look ? look.x : 0;
    shiftY = look ? look.y : 0;
    depth.fill(0);
    lum.fill(0);
    hot.fill(0);
    letter.fill(0);
    const spin = t * 0.55 + (look ? look.spin : 0);
    const du = Math.max(0.02, (0.45 * Math.min(cw, ch)) / R);
    const ring = 14;

    // The fork opens from its starting point: nearer points separate first
    const front = zip * (half + Math.abs(origin) + 3);
    // The melt bubble under the cursor: a bell curve along the axis
    const m = melt && melt.amount > 0.001 ? melt : null;
    const bell = (u) => (m ? m.amount * Math.exp(-((u - m.u) ** 2) / (2 * BUBBLE.width ** 2)) : 0);
    // The twist angle along the axis. Inside the bubble the strands turn more
    // slowly (they straighten out); the integral of that is an erf step, so
    // the turns either side stay where they were.
    const sigma = BUBBLE.width * Math.SQRT2;
    const relax = m ? K * BUBBLE.untwist * m.amount * BUBBLE.width * Math.sqrt(Math.PI / 2) : 0;
    const twist = (u) => K * u - (m ? relax * erf((u - m.u) / sigma) : 0);
    const sep = (u) => {
      const bubble = bell(u) * BUBBLE.part;
      if (zip <= 0) return bubble;
      const local = smooth(-2.2, 0, front - Math.abs(u - origin));
      // Once apart, the strands drift a little further out; the two halves
      // of the screen then carry them the rest of the way (see Intro.jsx).
      return Math.max(bubble, local * (1.3 + smooth(0.55, 1, zip) * 0.5));
    };
    // Colour comes from the travelling pulse and, while opening, from the
    // fork itself: the point where the strands are coming apart glows as it
    // runs outward.
    // The middle of the melt bubble takes the colour too.
    const heatAt = (u) =>
      Math.max(
        Math.exp(-((u - pulse) ** 2) / 1.6),
        zip > 0 ? Math.exp(-((Math.abs(u - origin) - front + 0.8) ** 2) / 2.2) : 0,
        mark ? 0 : bell(u) * 0.6
      );

    for (let s = 0; s < 2; s++) {
      const phase = s === 0 ? 0 : OFFSET;
      const sign = s === 0 ? 1 : -1;
      for (let u = -half; u <= half; u += du) {
        const th = twist(u) + spin + phase;
        const cy = Math.cos(th);
        const cz = Math.sin(th);
        const dv = sign * sep(u);
        const heat = heatAt(u);
        // The tube around the backbone, swept as circles across the axis.
        // (A true tube would be perpendicular to the strand; at this
        // resolution the difference doesn't show.)
        for (let k = 0; k < ring; k++) {
          const ps = (k / ring) * TAU;
          const ny = Math.cos(ps);
          const nz = Math.sin(ps);
          splat(u, cy + TUBE * ny + dv, cz + TUBE * nz, 0, ny, nz, heat);
        }
      }
    }

    // Base pairs: a rod between the backbones every 1/10.5 of a turn, split
    // in the middle where the two bases meet.
    const start = Math.ceil(-half / BP) * BP;
    for (let u = start; u <= half; u += BP) {
      const t1 = twist(u) + spin;
      const t2 = t1 + OFFSET;
      const ay = Math.cos(t1);
      const az = Math.sin(t1);
      const by = Math.cos(t2);
      const bz = Math.sin(t2);
      const d = sep(u);
      // A marked pair (the 404 page) is the one rung in the accent colour
      const n = Math.round(u / BP);
      const wrong = !!mark && n === mark.n;
      const heat = wrong ? 1 / 0.8 : heatAt(u);
      const len = Math.hypot(by - ay, bz - az);
      const steps = Math.max(6, Math.ceil((len * R) / (0.5 * Math.min(cw, ch))));
      // rod direction and two normals around it
      const ey = (by - ay) / len;
      const ez = (bz - az) / len;
      for (let j = 1; j < steps; j++) {
        const f = j / steps;
        // Each base reaches about a third of the way across; the middle is
        // left open, so the two backbones read clearly.
        if (f > 0.34 && f < 0.66) continue;
        const own = f < 0.5 ? d : -d; // each half stays with its strand
        const py = ay + (by - ay) * f + own;
        const pz = az + (bz - az) * f;
        for (let k = 0; k < 8; k++) {
          const ps = (k / 8) * TAU;
          const c = Math.cos(ps);
          const sn = Math.sin(ps);
          // normals: the axis direction (x) and the in-plane perpendicular
          const nx = c;
          const ny = -ez * sn;
          const nz = ey * sn;
          const rod = wrong ? ROD * 2 : ROD;
          splat(u + nx * rod, py + ny * rod, pz + nz * rod, nx, ny, nz, heat * 0.8, wrong ? 1 : 0.42);
        }
      }
      // Where the molecule is melted open, the tip of each base reads as its
      // letter, facing its partner across the gap (A with T, G with C).
      // A marked pair gets the wrong partner (A with C, G with T...).
      if (bell(u) > (m?.show ?? 0.45)) {
        const b1 = baseAt(n);
        const tips = [
          [0.3, d, b1],
          [0.7, -d, wrong ? MISMATCH[b1] : PAIR[b1]],
        ];
        for (const [f, own, chr] of tips) {
          const py = ay + (by - ay) * f + own;
          const pz = az + (bz - az) * f;
          // nudged toward the viewer so the letter wins its cell
          splat(u, py, pz + (wrong ? 0.3 : 0.12), 0, -ez, ey, wrong ? 1 : heat, 1, chr.charCodeAt(0));
        }
      }
    }

    // Paint: ordinary characters, then the coloured ones on top.
    ctx.clearRect(0, 0, W, H);
    const last = RAMP.length - 1;
    for (let r = 0; r < rows; r++) {
      let line = "";
      let warm = "";
      let any = false;
      let anyHot = false;
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        if (depth[i] === 0) {
          line += " ";
          warm += " ";
          continue;
        }
        const chr = letter[i] ? String.fromCharCode(letter[i]) : RAMP[Math.max(1, Math.round(lum[i] * last))];
        if (hot[i] > 0.35) {
          warm += chr;
          line += " ";
          anyHot = true;
        } else {
          line += chr;
          warm += " ";
          any = true;
        }
      }
      if (any) {
        ctx.fillStyle = ink;
        ctx.fillText(line, 0, r * ch);
      }
      if (anyHot) {
        ctx.fillStyle = accent;
        ctx.fillText(warm, 0, r * ch);
      }
    }
  }

  resize();
  return {
    resize,
    draw,
    setColors(next) {
      ink = next.ink;
      accent = next.accent;
    },
    get radius() {
      return R * cy0;
    },
    // How far the fork has run from where it started, in screen px
    forkPx(zip, origin = 0) {
      return zip * (half + Math.abs(origin) + 3) * R * cy0;
    },
    // A point on screen (along the axis) to a position on the axis, units of R
    axisAt(x, y) {
      const a = vertical ? y - midY : x - midX;
      return Math.max(-half * 0.85, Math.min(half * 0.85, a / (R * cy0)));
    },
    // ...and back: a position on the axis to px along the screen
    axisPx(u) {
      return (vertical ? midY : midX) + u * R * cy0;
    },
    get half() {
      return half;
    },
    get vertical() {
      return vertical;
    },
  };
}
