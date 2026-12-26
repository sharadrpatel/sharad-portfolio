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
// band (the 404 page).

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

// Base pairs per radius along the axis: 3.4 radii per turn, 10.5 per turn
export const BP = 3.4 / 10.5;

// The bases shown where the molecule is melted open, and their partners
const BASES = "ATGC";
const PAIR = { A: "T", T: "A", G: "C", C: "G" };
// A wrong partner for each base, for a marked mismatch (see draw)
const MISMATCH = { A: "C", T: "G", G: "T", C: "A" };
// A fixed, varied sequence: base pair n always reads the same
const randomBase = (n) => {
  let x = Math.imul(n ^ 0x2c1b3c6d, 0x297a2d39);
  x ^= x >>> 15;
  return BASES[(x >>> 0) % 4];
};

// With { gene: true } (the opening screen), the middle of the molecule
// carries a real reading frame: eleven codons, one per letter of the name,
// each a codon for that amino acid's one-letter code (S H A R A D P A T E L),
// then a stop codon. The fork reads it as it opens, and the translation is
// set under it, 5′ to 3′, ending in "end" where the stop codon is.
export const GENE = {
  start: -16, // base pair index of the first base
  codons: ["TCC", "CAC", "GCC", "CGC", "GCC", "GAC", "CCC", "GCC", "ACC", "GAG", "CTG", "TAA"],
  protein: "SHARADPATEL", // one letter per codon; the last codon is the stop
};
const GENE_SEQ = GENE.codons.join("");

// With life.nodes, the second strand is drawn as the model: not a smooth
// tube but beads on a thread, the points it is computed at.
const NODE = 0.6; // spacing of the beads along the axis, units of R

const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function createHelix(canvas, colors, { strip = false, size = 7, gene = false } = {}) {
  const baseAt = (n) => {
    const g = n - GENE.start;
    return gene && g >= 0 && g < GENE_SEQ.length ? GENE_SEQ[g] : randomBase(n);
  };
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
  let sq = 1; // how much the molecule is drawn in (winding, see draw)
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
  function splat(u0, v0, w1, nx0, ny, nz0, heat, dim = 1, code = 0) {
    // wound up, the molecule draws in a little about its axis
    const v = v0 * sq;
    const w0 = w1 * sq;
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

  // Where a point on the axis lands on screen, px (as splat projects it)
  function project(u, v) {
    const uu = u * cyF;
    const w = -u * syF;
    const p = 1 / (1 - w * 0.032);
    const a = uu * R * p;
    const b = v * sq * R * p;
    return [(vertical ? midX - b : midX + a) + shiftX, (vertical ? midY + a : midY - b) + shiftY];
  }

  // One frame. t: seconds; pulse: position of the colour pulse along the
  // axis (units of R); zip: 0 = closed, 1 = fully apart.
  // look: { yaw, spin, x, y } from the cursor (all small, default 0): yaw
  // turns one end of the molecule toward the viewer, spin turns it about its
  // own axis, x and y shift it in px. origin: where along the axis the fork
  // starts, in units of R (0 = the middle). melt: { u, amount } where the
  // cursor is unwinding the molecule (amount 0 → 1; `show`, optional, is how
  // open it must be for the letters to appear), or null. mark: { n } makes
  // base pair n a mismatch, the one rung in the accent colour (the 404 page);
  // optional: glow (0 → 1, how strongly it is marked), wrong (false once it
  // is repaired), letters (show its bases even where it isn't melted), open
  // (a small bubble the mismatch pushes open).
  // life (the opening screen only), all optional:
  //   nodes: draw the second strand as the model, beads on a thread
  //   lag: how far the second strand's turn trails the first's, radians (the
  //     model following the body a beat behind); the rungs stretch to suit
  //   trail: { x, y } how far the second strand sits from the first, px
  //   wind: how wound up the molecule is (1 = tight, below 0 = loosened)
  //   clamp: { u, fade } a sliding clamp, a ring around the molecule
  //   translate: true sets the amino acids under the gene where it is open
  //   callout: { alpha } labels the marked pair above the molecule, "G·T"
  //     while it is wrong (accent), "G·C" once it is right
  function draw(t, pulse, zip, look = null, origin = 0, melt = null, mark = null, life = null) {
    const yaw = YAW + (look ? look.yaw : 0);
    cyF = Math.cos(yaw);
    syF = Math.sin(yaw);
    shiftX = look ? look.x : 0;
    shiftY = look ? look.y : 0;
    depth.fill(0);
    lum.fill(0);
    hot.fill(0);
    letter.fill(0);
    const wind = life?.wind ?? 0;
    sq = 1 - 0.06 * wind;
    const lag = life?.lag ?? 0;
    // Each strand can sit at its own place (the model trailing the body)
    const baseX = shiftX;
    const baseY = shiftY;
    const trail = life?.trail;
    const side = (s) => {
      shiftX = baseX + (s && trail ? trail.x : 0);
      shiftY = baseY + (s && trail ? trail.y : 0);
    };
    const nodes = !!life?.nodes;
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
    // Wound up, the twist tightens (and the ends turn as it does)
    const kw = K * (1 + 0.2 * wind);
    const twist = (u) => kw * u - (m ? relax * erf((u - m.u) / sigma) : 0);
    // A marked pair (a mismatch) pushes a small bubble open around itself
    const markU = mark ? mark.n * BP : 0;
    const markOpen = mark?.open ?? 0;
    const markBell = (u) => markOpen * Math.exp(-((u - markU) ** 2) / 0.5);
    const opened = (u) => (zip > 0 ? smooth(-2.2, 0, front - Math.abs(u - origin)) : 0);
    const sep = (u) => {
      const bubble = Math.max(bell(u) * BUBBLE.part, markBell(u) * 0.5);
      if (zip <= 0) return bubble;
      const local = opened(u);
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
        (life?.pulse ?? 1) * Math.exp(-((u - pulse) ** 2) / 1.6),
        zip > 0 ? Math.exp(-((Math.abs(u - origin) - front + 0.8) ** 2) / 2.2) : 0,
        mark ? 0 : bell(u) * 0.6
      );

    for (let s = 0; s < 2; s++) {
      const phase = s === 0 ? 0 : OFFSET - lag;
      const sign = s === 0 ? 1 : -1;
      const model = s === 1 && nodes;
      side(s);
      for (let u = -half; u <= half; u += du) {
        const th = twist(u) + spin + phase;
        const cy = Math.cos(th);
        const cz = Math.sin(th);
        const dv = sign * sep(u);
        const heat = heatAt(u);
        // The tube around the backbone, swept as circles across the axis.
        // (A true tube would be perpendicular to the strand; at this
        // resolution the difference doesn't show.) The model's is a fine
        // thread, swelling to a bead at each node.
        let tube = TUBE;
        let dim = 1;
        if (model) {
          const off = Math.abs(u - Math.round(u / NODE) * NODE);
          const bead = smooth(0.12, 0.05, off);
          tube = TUBE * (0.15 + 1.2 * bead);
          dim = 0.3 + 0.75 * bead;
        }
        const n = model ? 8 : ring;
        for (let k = 0; k < n; k++) {
          const ps = (k / n) * TAU;
          const ny = Math.cos(ps);
          const nz = Math.sin(ps);
          // The far half of the ring can be skipped: each far point has a
          // twin on the near half at the same height (the ring is
          // symmetric), which lands in the same cell and is always nearer,
          // so the far one could never show. Saves a third of the work in
          // the strip, which is redrawn on every scrolled frame.
          if (strip && nz < -1e-6) continue;
          splat(u, cy + tube * ny + dv, cz + tube * nz, 0, ny, nz, heat, dim);
        }
      }
    }

    // Base pairs: a rod between the backbones every 1/10.5 of a turn, split
    // in the middle where the two bases meet.
    const start = Math.ceil(-half / BP) * BP;
    for (let u = start; u <= half; u += BP) {
      const t1 = twist(u) + spin;
      const t2 = t1 + OFFSET - lag;
      const ay = Math.cos(t1);
      const az = Math.sin(t1);
      const by = Math.cos(t2);
      const bz = Math.sin(t2);
      const d = sep(u);
      // A marked pair (the 404 page) is the one rung in the accent colour
      const n = Math.round(u / BP);
      const hit = !!mark && n === mark.n;
      const glow = hit ? (mark.glow ?? 1) : 0;
      const wrong = hit && mark.wrong !== false;
      const heat = hit ? Math.max(heatAt(u), glow / 0.8) : heatAt(u);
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
          const rod = glow > 0.3 ? ROD * 2 : ROD;
          side(f < 0.5 ? 0 : 1);
          splat(u + nx * rod, py + ny * rod, pz + nz * rod, nx, ny, nz, heat * 0.8, 0.42 + 0.58 * glow);
        }
      }
      // Where the molecule is melted open, the tip of each base reads as its
      // letter, facing its partner across the gap (A with T, G with C).
      // A marked pair gets the wrong partner (A with C, G with T...).
      // Opened by the fork, every base shows its letter: the sequence being
      // read. A marked pair can show its letters on its own.
      if (bell(u) > (m?.show ?? 0.45) || opened(u) > 0.6 || (mark?.letters && markBell(u) > 0.3 && (!hit || glow > 0.15))) {
        const b1 = baseAt(n);
        const tips = [
          [0.3, d, b1],
          [0.7, -d, wrong ? MISMATCH[b1] : PAIR[b1]],
        ];
        for (const [f, own, chr] of tips) {
          side(f < 0.5 ? 0 : 1);
          const py = ay + (by - ay) * f + own;
          const pz = az + (bz - az) * f;
          // nudged toward the viewer so the letter wins its cell
          splat(u, py, pz + (hit ? 0.3 : 0.12), 0, -ez, ey, hit ? Math.max(glow, heat) : heat, 1, chr.charCodeAt(0));
        }
      }
    }

    // The sliding clamp: a ring around both strands that runs along the
    // molecule (mismatch repair, see Intro.jsx)
    side(0);
    const clamp = life?.clamp;
    if (clamp && clamp.fade > 0.04) {
      const RC = 1.45;
      const dphi = Math.max(0.03, (0.4 * Math.min(cw, ch)) / (R * RC));
      for (let phi = 0; phi < TAU; phi += dphi) {
        const cy = Math.cos(phi);
        const cz = Math.sin(phi);
        for (let k = 0; k < 6; k++) {
          const ps = (k / 6) * TAU;
          const a = Math.cos(ps);
          const b = Math.sin(ps);
          // a torus: the tube's normal mixes the axis and the radius
          const r = RC + 0.09 * b;
          splat(clamp.u + 0.08 * a, cy * r, cz * r, a, cy * b, cz * b, 0, clamp.fade);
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

    // The marked pair's label, with a fine tick down to the molecule
    if (life?.callout && mark && life.callout.alpha > 0.02) {
      const b1 = baseAt(mark.n);
      const wrongNow = mark.wrong !== false;
      const text = `${b1}·${wrongNow ? MISMATCH[b1] : PAIR[b1]}`;
      const u = mark.n * BP;
      const a = life.callout.alpha;
      const top = 1 + TUBE + sep(u);
      const [x0, y0] = project(u, top + 0.25);
      const [x1, y1] = project(u, top + 0.85);
      const big = Math.round(fs * 1.45);
      ctx.font = `500 ${big}px "DM Mono", ui-monospace, Menlo, monospace`;
      ctx.textBaseline = "middle";
      ctx.globalAlpha = a * 0.45;
      ctx.fillStyle = ink;
      if (vertical) ctx.fillRect(x1, y1, x0 - x1, 1);
      else ctx.fillRect(x1, y1, 1, y0 - y1);
      ctx.globalAlpha = a;
      ctx.fillStyle = wrongNow ? accent : ink;
      ctx.textAlign = vertical ? "right" : "center";
      ctx.fillText(text, vertical ? x1 - big * 0.3 : x1, vertical ? y1 : y1 - big * 0.6);
      ctx.globalAlpha = 1;
      ctx.textAlign = "start";
      ctx.textBaseline = "top";
      ctx.font = `400 ${fs}px "DM Mono", ui-monospace, Menlo, monospace`;
    }

    // A codon's amino acid appears once the fork has read past all three of
    // its bases, or, faintly, while the cursor holds it melted open.
    if (life?.translate && gene) {
      annotate((c) => {
        const n0 = GENE.start + c * 3;
        let read = 1;
        for (let k = 0; k < 3; k++) read = Math.min(read, smooth(0.6, 0.95, opened((n0 + k) * BP)));
        const held = smooth(m?.show ?? 0.45, 0.8, bell((n0 + 1) * BP));
        return Math.max(read, held * 0.7);
      }, sep);
    }
  }

  // The translation, set under the gene: each amino acid under its codon,
  // with a fine bracket spanning the three bases, "end" under the stop codon,
  // and 5′ / 3′ at either end. `amount(c)` gives how far codon c is shown (0 → 1).
  function annotate(amount, sepAt) {
    const big = Math.round(fs * 1.45);
    const last = GENE.codons.length - 1;
    const label = (text, u, off, a, size, color) => {
      const [x, y] = project(u, off);
      ctx.font = `500 ${size}px "DM Mono", ui-monospace, Menlo, monospace`;
      ctx.globalAlpha = a;
      ctx.fillStyle = color;
      const lift = (1 - a) * 6;
      ctx.fillText(text, vertical ? x + size * 0.4 + lift : x, vertical ? y : y + size * 0.4 + lift);
    };
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    GENE.codons.forEach((_, c) => {
      const a = amount(c);
      if (a < 0.02) return;
      const n0 = GENE.start + c * 3;
      const uc = (n0 + 1) * BP;
      // just outside the second strand, wherever it has been moved to
      const off = -(1 + TUBE + sepAt(uc) + 0.55);
      const [x0, y0] = project((n0 - 0.4) * BP, off + 0.28);
      const [x1, y1] = project((n0 + 2.4) * BP, off + 0.28);
      ctx.fillStyle = ink;
      ctx.globalAlpha = a * 0.45;
      if (vertical) {
        ctx.fillRect(x0, y0, 1, y1 - y0);
      } else {
        ctx.fillRect(x0, y0, x1 - x0, 1);
      }
      if (c < GENE.protein.length) label(GENE.protein[c], uc, off, a, big, accent);
      else label("end", uc, off, a * 0.6, fs, ink);
      // the direction it is read in, at either end of the frame
      if (c === 0) label("5′", (n0 - 1.6) * BP, off, a * 0.5, fs, ink);
      if (c === last) label("3′", (n0 + 3.6) * BP, off, a * 0.5, fs, ink);
    });
    ctx.globalAlpha = 1;
    ctx.textAlign = "start";
    ctx.textBaseline = "top";
    ctx.font = `400 ${fs}px "DM Mono", ui-monospace, Menlo, monospace`;
  }

  // Every character on screen in the last frame, for morph.js
  function cells() {
    const last = RAMP.length - 1;
    const list = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        if (depth[i] === 0) continue;
        const chr = letter[i] ? String.fromCharCode(letter[i]) : RAMP[Math.max(1, Math.round(lum[i] * last))];
        list.push([c * cw, r * ch, chr, hot[i] > 0.35]);
      }
    }
    return { list, size: fs, weight: 400, ink, accent };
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
