// The opening screen's DNA turning into the heart on the first screen. Both
// are drawn in text characters, so the helix's own characters fly across and
// become the heart's: the end nearest the heart goes first, and the rest
// streams after it. See Intro.jsx for when each part happens.
//
// Characters come as { list: [[x, y, char, accented]], size, weight, ink,
// accent }, in px on screen: what helix.cells() and Heart.jsx's give.

const FLIGHT = 760; // ms each character is in the air
const WAIT = 270; // the far end leaves this long after the near end
const SCATTER = 110; // ...and each character up to this much later still
export const MORPH_MS = FLIGHT + WAIT + SCATTER;

const SLABS = 60; // slices along the molecule, matched one to one
const clamp = (x) => Math.max(0, Math.min(1, x));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a, b, t) => a + (b - a) * t;

// Give every character of the heart one of the helix's to come from, and
// leave none of the helix's out. down: the molecule runs down the screen
// (phones), with the heart at the top.
function match(from, to, down) {
  const along = down ? 1 : 0;
  const across = down ? 0 : 1;
  const sorted = (l, k) => [...l].sort((p, q) => p[k] - q[k]);
  const slab = (l, s) => sorted(l.slice(Math.floor((s * l.length) / SLABS), Math.floor(((s + 1) * l.length) / SLABS)), across);
  const a = sorted(from, along);
  const b = sorted(to, along);
  const out = [];
  for (let s = 0; s < SLABS; s++) {
    const p = slab(a, s);
    const q = slab(b, s);
    if (!p.length || !q.length) continue;
    const n = Math.max(p.length, q.length);
    const at = s / SLABS;
    let before = null;
    for (let i = 0; i < n; i++) {
      const start = p[Math.floor((i * p.length) / n)];
      out.push({
        start,
        end: q[Math.floor((i * q.length) / n)],
        copy: start === before, // one character becoming several
        delay: (down ? at : 1 - at) * WAIT + Math.random() * SCATTER,
        // each takes its own slightly bowed path
        bow: (Math.random() - 0.5) * 70 - 26 * Math.sin(at * 6),
      });
      before = start;
    }
  }
  return out;
}

const parse = (ctx, color) => {
  ctx.fillStyle = color; // the canvas hands any colour back as #rrggbb
  const n = parseInt(ctx.fillStyle.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

// draw(ms, ground): ms since it began; ground, how far the background has
// turned from the opening screen's to the page's (0 to 1).
export function createMorph(ctx, from, to, down) {
  const parts = match(from.list, to.list, down);
  const inks = [from.ink, from.accent, to.ink, to.accent].map((c) => parse(ctx, c));
  const blend = (a, b, t) => `rgb(${inks[a].map((v, i) => Math.round(mix(v, inks[b][i], t))).join()})`;

  // On a device that can't keep up, only every second or third
  // character is drawn while it is in the air. All of them land.
  let every = 1;
  let slow = 0; // frames in a row under 25 a second
  let before = 0;

  return function draw(ms, ground) {
    slow = before > 0 && ms - before > 40 ? slow + 1 : 0;
    if (slow === 2 && every < 3) {
      every++;
      slow = 0;
    }
    before = ms;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.textBaseline = "top";
    // Characters of a size and colour are drawn together: changing the font
    // is the slow part
    const groups = new Map();
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const k = easeInOut(clamp((ms - part.delay) / FLIGHT));
      if (part.copy && k < 0.02) continue;
      if (every > 1 && k > 0.02 && k < 0.985 && i % every) continue;
      const landed = k >= 0.5;
      const c = landed ? part.end : part.start;
      const size = k > 0.985 ? to.size : k < 0.02 ? from.size : Math.round(mix(from.size, to.size, k));
      const key = size * 100 + (landed ? 2 : 0) + (c[3] ? 1 : 0);
      let group = groups.get(key);
      if (!group) groups.set(key, (group = { size, landed, accented: c[3], items: [] }));
      const bow = Math.sin(Math.PI * k) * part.bow;
      group.items.push(c[2], mix(part.start[0], part.end[0], k) + (down ? bow : 0), mix(part.start[1], part.end[1], k) + (down ? 0 : bow));
    }
    const colors = [blend(0, 2, ground), blend(1, 2, ground), blend(0, 2, ground), blend(0, 3, ground)];
    for (const { size, landed, accented, items } of groups.values()) {
      ctx.font = `${landed ? to.weight : from.weight} ${size}px "DM Mono", ui-monospace, Menlo, monospace`;
      ctx.fillStyle = colors[(landed ? 2 : 0) + (accented ? 1 : 0)];
      for (let i = 0; i < items.length; i += 3) ctx.fillText(items[i], items[i + 1], items[i + 2]);
    }
  };
}
