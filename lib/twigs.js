// Draws the dry branches at the top and the foot of every page.
//
// A port of the design's tools/twigs2.py. Each page grows its own branches
// from a seed (its English URL), so no two pages share them and both
// languages of a page share theirs. Branches start near the top edge, sag a
// little, fork, stop before the edges, curl into spirals at their tips and
// keep a few dry leaves. Leaves that would leave the band are not drawn.
//
// Output is plain inline SVG; nothing runs in the browser.

import { hashSeed, random } from "./seed.js";

export const BARK = ["#3B3129", "#4E4136", "#64564A"];
export const LEAF = ["#A27846", "#B8925A", "#8C5A33", "#C9A86E", "#7A5B3A"];
const RIB = "#5A3F28";
const PAPER = "#EDE8DE";

const f = (n) => n.toFixed(1);
const sign = (n) => (n < 0 ? -1 : 1);

/** A ribbon of varying width along points [x, y, w], as a closed path. */
export function ribbon(pts) {
  const L = [];
  const R = [];
  pts.forEach(([x, y, w], i) => {
    const [x0, y0] = pts[Math.max(0, i - 1)];
    const [x1, y1] = pts[Math.min(pts.length - 1, i + 1)];
    const dx = x1 - x0;
    const dy = y1 - y0;
    const d = Math.hypot(dx, dy) || 1;
    const nx = -dy / d;
    const ny = dx / d;
    L.push([x + (nx * w) / 2, y + (ny * w) / 2]);
    R.push([x - (nx * w) / 2, y - (ny * w) / 2]);
  });
  // after M, further pairs are lines: no need to write L each time
  return "M" + [...L, ...R.reverse()].map(([a, b]) => `${f(a)} ${f(b)}`).join(" ") + "Z";
}

/** A pointed, slightly curled dry leaf with its base at (x, y). */
export function leafPath(x, y, a, sc, curl) {
  const L = 14 * sc;
  const Wd = 4.2 * sc;
  const ca = Math.cos(a);
  const sa = Math.sin(a);
  const P = (u, v) => [x + u * ca - v * sa, y + u * sa + v * ca];
  const c = curl * L * 0.5;
  const p0 = P(0, 0);
  const p1 = P(L * 0.3, Wd * 1.2);
  const p2 = P(L * 0.8, Wd * 0.9 + c);
  const tip = P(L, c * 1.3);
  const q1 = P(L * 0.8, -Wd * 0.7 + c);
  const q2 = P(L * 0.3, -Wd * 1.1);
  const m1 = P(L * 0.5, c * 0.35);
  const pt = ([a1, b1]) => `${f(a1)} ${f(b1)}`;
  return {
    d: `M${pt(p0)} C ${pt(p1)} ${pt(p2)} ${pt(tip)} C ${pt(q1)} ${pt(q2)} ${pt(p0)} Z`,
    rib: `M${pt(p0)} Q ${pt(m1)} ${pt(tip)}`,
  };
}

const DOWN = Math.PI / 2;
const towards = (target, a) => Math.atan2(Math.sin(target - a), Math.cos(target - a));

function grow(r, W, H) {
  const branches = [];
  const leaves = [];
  const knots = [];

  function branch(x, y, a, length, w0, depth, gravity, spiral = true) {
    const pts = [];
    const step = 4;
    const n = Math.max(5, Math.floor(length / step));
    let k = 0;
    let side = r.pick([-1, 1]);
    let nextLeaf = r.between(8, 16);
    let dist = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      pts.push([x, y]);
      k = k * 0.9 + r.between(-0.035, 0.035);
      // gravity pulls the heading towards straight down
      a += k + towards(DOWN, a) * gravity * (0.3 + t);
      // keep inside the band
      const lim = H * (depth === 2 ? 0.38 : 0.62);
      if (y > lim && Math.sin(a) > 0) a -= 0.22 * sign(Math.cos(a) || 1);
      x += Math.cos(a) * step;
      y += Math.sin(a) * step;
      dist += step;
      if (y < 9 && Math.sin(a) < 0) a += 0.25 * sign(Math.cos(a) || 1);
      if (y > H - 24 || x < 24 || x > W - 24 || y < 2) break;
      if (depth > 0 && t > 0.12 && t < 0.8 && r.chance(depth === 2 ? 0.06 : 0.04)) {
        const sd = r.pick([-1, 1]);
        knots.push([x, y, w0 * (1 - t) * 0.55]);
        branch(x, y, a + sd * r.between(0.45, 0.85), length * r.between(0.15, 0.28), Math.max(0.9, w0 * (1 - t) * 0.8), depth - 1, gravity * 1.6, r.chance(0.75));
      }
      if (dist >= nextLeaf && t > 0.08) {
        dist = 0;
        nextLeaf = r.between(11, 20);
        side = -side;
        if (r.chance(0.62)) {
          let la = a + side * r.between(0.7, 1.2);
          // droop: blend towards down
          la += towards(DOWN, la) * 0.45;
          const sc = r.between(0.75, 1.2) * (1 - 0.35 * t);
          const ex = x + Math.cos(la) * 17 * sc;
          const ey = y + Math.sin(la) * 17 * sc;
          if (!(ey > 3 && ey < H - 3 && ex > 3 && ex < W - 3 && y < H - 6)) continue;
          leaves.push([x, y, la, sc, r.pick(LEAF), r.chance(0.2), r.between(-0.35, 0.35)]);
        }
      }
    }
    if (spiral) {
      // curl inwards, towards whichever side has more room
      const R0 = r.between(4.5, 8) * (depth >= 1 ? 1 : 0.8);
      const opts = [-1, 1].map((sd) => {
        const ph = a - (sd * Math.PI) / 2;
        const cy = y - R0 * Math.sin(ph);
        const cx = x - R0 * Math.cos(ph);
        return [Math.min(cy - R0, H - cy - R0, cx - R0, W - cx - R0), sd];
      });
      opts.sort((p, q) => q[0] - p[0] || q[1] - p[1]);
      const sd = opts[0][0] < R0 + 2 || r.chance(0.5) ? opts[0][1] : opts[1][0] > 2 ? opts[1][1] : opts[0][1];
      const phi0 = a - (sd * Math.PI) / 2;
      const cx = x - R0 * Math.cos(phi0);
      const cy = y - R0 * Math.sin(phi0);
      const turns = r.between(1.2, 1.9);
      const b = Math.log(R0 / 0.7) / (turns * 2 * Math.PI);
      const m = Math.floor(turns * 18);
      for (let j = 1; j <= m; j++) {
        const th = (j / m) * turns * 2 * Math.PI;
        const rr = R0 * Math.exp(-b * th);
        const ph = phi0 + sd * th;
        pts.push([cx + rr * Math.cos(ph), cy + rr * Math.sin(ph)]);
      }
    }
    if (pts.length < 10 && depth === 2) return;
    const N = pts.length;
    branches.push([
      pts.map(([px, py], i) => [px, py, Math.max(0.35, w0 * (1 - i / N) ** 0.8 * Math.min(1, 0.35 + (0.65 * i) / Math.max(1, N * 0.12)))]),
      depth < 2 ? r.pick(BARK) : BARK[0],
    ]);
  }

  const count = (density) => Math.max(2, Math.floor((W / 120) * density));
  return { branch, branches, leaves, knots, count };
}

/**
 * The branches for a band W × H, as SVG elements (no <svg> wrapper).
 * @param {number} W
 * @param {number} H
 * @param {number} seed
 * @param {number} [density]
 */
export function twigs(W, H, seed, density = 1) {
  const r = random(seed);
  const t = grow(r, W, H);
  const n = t.count(density);
  for (let i = 0; i < n; i++) {
    const d = i % 2 === 0 ? 1 : -1;
    const x = Math.min(W - 30, Math.max(30, ((i + r.between(0.2, 0.8)) * W) / n));
    const y = r.between(5, 10);
    const a = (d > 0 ? 0 : Math.PI) + d * r.between(0.05, 0.3);
    t.branch(x, y, a, r.between(W * 0.16, W * 0.26) + 50, r.between(2.8, 3.6), 2, 0.004);
  }
  const out = [];
  for (const [pts, col] of t.branches) out.push(`<path d="${ribbon(pts)}" fill="${col}"/>`);
  for (const [x, y, w] of t.knots) out.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(0.6, w))}" fill="${BARK[0]}"/>`);
  const ribs = [];
  for (const [x, y, a, sc, col, outline, curl] of t.leaves) {
    const { d, rib } = leafPath(x, y, a, sc, curl);
    out.push(outline ? `<path d="${d}" fill="${PAPER}" stroke="${col}" stroke-width=".8"/>` : `<path d="${d}" fill="${col}" stroke="${RIB}" stroke-width=".45"/>`);
    ribs.push(rib);
  }
  out.push(`<g fill="none" stroke="${RIB}" stroke-width=".45" opacity=".8">${ribs.map((q) => `<path d="${q}"/>`).join("")}</g>`);
  return out.join("");
}

// The four bands of a page, as the design's tools/make_bands.py draws them.
const BANDS = {
  top: [
    { cls: "band-d", W: 1280, H: 124, add: 0, density: 1, par: "xMidYMin slice" },
    { cls: "band-m", W: 390, H: 96, add: 1000, density: 1.7 },
  ],
  foot: [
    { cls: "band-d", W: 1280, H: 84, add: 2000, density: 0.85, par: "xMidYMax slice" },
    { cls: "band-m", W: 390, H: 64, add: 3000, density: 1.3 },
  ],
};

/**
 * The branches at the top of a page or at its foot (flipped, growing
 * upwards), for desktop and for phones, grown from the page's URL.
 * @param {string} url  the page's English URL
 * @param {"top" | "foot"} where
 */
export function bands(url, where = "top") {
  const seed = hashSeed(url) % 1000000;
  return BANDS[where]
    .map(({ cls, W, H, add, density, par }) => {
      const art = twigs(W, H, seed + add, density);
      const body = where === "foot" ? `<g transform="translate(0 ${H}) scale(1 -1)">${art}</g>` : art;
      if (cls === "band-m") return `<svg class="band ${cls} band-${where}" aria-hidden="true" focusable="false" viewBox="0 0 ${W} ${H}">${body}</svg>`;
      // On screens wider than the drawing it is never scaled up: mirrored
      // copies continue it to either side, at the same size.
      const id = `tw-${where}`;
      return `<svg class="band ${cls} band-${where}" aria-hidden="true" focusable="false" viewBox="${-W} 0 ${3 * W} ${H}" preserveAspectRatio="${par}"><g id="${id}">${body}</g><use href="#${id}" transform="scale(-1 1)"/><use href="#${id}" transform="translate(${2 * W} 0) scale(-1 1)"/></svg>`;
    })
    .join("\n");
}
