// Draws the ivy that hangs from the top of every page.
//
// Each page grows its own ivy from a seed (its URL), so no two tops are the
// same, and the same page always grows the same ivy. The ivy is a canopy of
// leaves along the top edge, with a few strands hanging down from it, also
// leafed. Leaves come in five greens, darkest at the back. On the 404 page it
// wilts: fewer strands, fewer leaves, and browns instead of greens.
//
// Output is a plain inline SVG string; nothing runs in the browser.

const LEAF =
  "M0 7 C-2 5 -7 4 -7 0 C-7 -2 -5 -3.5 -3.5 -3 C-3.5 -5.5 -1.5 -7 0 -7 " +
  "C1.5 -7 3.5 -5.5 3.5 -3 C5 -3.5 7 -2 7 0 C7 4 2 5 0 7 Z";

export const PALETTES = {
  green: {
    stem: "#24401A",
    outline: "#132B0B",
    // back to front; the first is used only in the canopy, behind the rest
    leaves: ["#1F4513", "#2E5A1C", "#3F7A26", "#5C9A38", "#7DB451"],
  },
  wilted: {
    stem: "#4A4024",
    outline: "#2E2A14",
    leaves: ["#4A4320", "#6B5B2E", "#8A7536", "#A68F4A", "#5C6A2C"],
  },
};

// How much of each tone, back to front.
const TONE_WEIGHTS = [16, 19, 33, 16, 16];
// Leaf sizes, as in the drawings: mostly 0.5 to 0.8, a few small ones.
const SCALES = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8];
const SCALE_WEIGHTS = [3, 7, 20, 24, 27, 19];

/** A string hash (FNV-1a), used to turn a page URL into a seed. */
export function hashSeed(text) {
  let h = 0x811c9dc5;
  for (const ch of String(text)) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** A small seeded random generator (mulberry32): same seed, same ivy. */
export function random(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rng = {
    next,
    between: (min, max) => min + next() * (max - min),
    int: (min, max) => Math.floor(min + next() * (max - min + 1)),
    chance: (p) => next() < p,
    pick: (items, weights) => {
      if (!weights) return items[Math.floor(next() * items.length)];
      const total = weights.reduce((s, w) => s + w, 0);
      let r = next() * total;
      for (let i = 0; i < items.length; i++) {
        r -= weights[i];
        if (r < 0) return items[i];
      }
      return items[items.length - 1];
    },
    // roughly normal, mean 0, sd 1
    normal: () => {
      let s = 0;
      for (let i = 0; i < 6; i++) s += next();
      return (s - 3) / Math.SQRT1_2 / 1.2;
    },
  };
  return rng;
}

const round = (n) => Math.round(n);

/**
 * Grows the ivy's shape: strands (polylines) and leaves.
 * Kept separate from the SVG so the tests can check the shape itself.
 *
 * @param {object} o
 * @param {string} o.seed      anything; usually the page URL
 * @param {number} o.width     drawing width, in SVG units
 * @param {number} o.canopy    how far the canopy reaches down
 * @param {number} o.strands   how many strands hang from it
 * @param {number} o.density   canopy leaves per unit of width
 * @param {number[]} [o.reach] [min, max] step between strand points
 * @param {number|number[]} [o.points]  points per strand, or a [min, max] range
 * @param {number} [o.bunch]   at most this many strands hang together
 * @param {number} [o.leafy]   how leafy the strands are (1 = as at the top)
 * @param {boolean} [o.taper] whether garlands thin out towards their ends
 * @param {number} [o.margin]  how far the canopy may spill past the edges
 */
export function grow({
  seed,
  width,
  canopy,
  strands,
  density,
  reach = [4, 8],
  points = 12,
  bunch: maxBunch = 3,
  leafy = 1,
  margin = 20,
  garland = [240, 400],
  gap = [15, 45],
  taper = true,
}) {
  const rng = random(hashSeed(seed));
  const left = -margin;
  const right = width + margin;

  // Canopy: garlands of leaves along the top, with small bare gaps between
  // them, each deepest in its middle and uneven along its edge, so the top
  // looks grown rather than printed.
  const leaves = [];
  const garlands = [];
  for (let x = left + rng.between(0, gap[1]); x < right; ) {
    const w = rng.between(garland[0], garland[1]);
    // a few control depths along the garland, joined smoothly
    const knots = Array.from({ length: 8 }, () => rng.between(0.45, 1.3));
    garlands.push({ a: x, b: Math.min(x + w, right), knots });
    x += w + rng.between(gap[0], gap[1]);
  }
  const depthAt = (g, x) => {
    const t = (x - g.a) / (g.b - g.a);
    const k = t * (g.knots.length - 1);
    const i = Math.min(Math.floor(k), g.knots.length - 2);
    const f = k - i;
    const wobble = g.knots[i] * (1 - f) + g.knots[i + 1] * f;
    const floor = taper ? 0.08 : 0.6;
    return canopy * (floor + (1 - floor) * Math.sin(Math.PI * t)) * wobble;
  };
  for (const g of garlands) {
    const count = Math.round((g.b - g.a) * density);
    for (let i = 0; i < count; i++) {
      // thinner towards the ends of the garland
      const u = taper && rng.chance(0.7) ? (rng.next() + rng.next()) / 2 : rng.next();
      const x = g.a + (g.b - g.a) * u;
      const y = -4 + depthAt(g, x) * Math.pow(rng.next(), 1.35);
      leaves.push({ x, y, canopy: true });
    }
  }

  // Strands hang in little bunches from the garlands.
  const lines = [];
  const starts = [];
  // single strands (the 404 branch) hang evenly across the whole width;
  // otherwise every garland gets its share, by width, a few at a time
  if (maxBunch === 1) {
    for (let i = 0; i < strands; i++) {
      starts.push(left + ((i + 0.5) / strands) * (right - left) + rng.between(-10, 10));
    }
  }
  const span = garlands.reduce((sum, g) => sum + (g.b - g.a), 0);
  let owed = 0;
  for (const g of garlands) {
    owed += (strands * (g.b - g.a)) / span;
    while (owed >= 0.5 && starts.length < strands) {
      const centre = rng.between(g.a + (g.b - g.a) * 0.12, g.b - (g.b - g.a) * 0.12);
      const bunch = Math.min(rng.int(1, maxBunch), Math.round(owed), strands - starts.length);
      for (let i = 0; i < bunch; i++) starts.push(centre + rng.between(-24, 24));
      owed -= bunch;
    }
  }
  while (starts.length < strands) starts.push(rng.between(0, width));
  for (let i = 0; i < starts.length; i++) {
    let x = Math.max(2, Math.min(width - 2, starts[i]));
    const step = rng.int(reach[0], reach[1]);
    const count = Array.isArray(points) ? rng.int(points[0], points[1]) : points;
    const line = [];
    let y = 0;
    for (let p = 0; p < count; p++) {
      line.push([round(x), round(y)]);
      x += rng.int(-2, 2);
      y += step + rng.int(-1, 1);
    }
    lines.push(line);
    // Leaves along the strand, thicker towards the tip.
    for (let p = 2; p < line.length; p++) {
      const [px, py] = line[p];
      const nearTip = p / line.length;
      if (rng.chance(Math.min(0.95, (0.2 + nearTip * 0.35) * leafy))) {
        leaves.push({ x: px + rng.between(-3, 3), y: py + rng.between(-2, 3), canopy: false });
      }
    }
  }

  // Tone, angle and size for every leaf.
  for (const leaf of leaves) {
    const tones = leaf.canopy ? [0, 1, 2, 3, 4] : [1, 2, 3, 4];
    const weights = tones.map((t) => TONE_WEIGHTS[t]);
    leaf.tone = rng.pick(tones, weights);
    leaf.rotate = rng.int(-70, 70);
    // leaves on the strands are younger, so smaller
    leaf.scale = leaf.canopy
      ? rng.pick(SCALES, SCALE_WEIGHTS)
      : rng.pick(SCALES.slice(0, 4), [15, 30, 35, 20]);
    leaf.x = round(leaf.x);
    leaf.y = round(leaf.y);
  }
  return { lines, leaves };
}

/** Renders grown ivy as SVG children (no outer <svg>). */
export function render({ lines, leaves }, palette, id) {
  const tones = palette.leaves;
  const strands = lines
    .map((l) => `<path d="M${l.map(([x, y]) => `${x} ${y}`).join(" L")}"/>`)
    .join("");
  const groups = tones
    .map((fill, t) => {
      const uses = leaves
        .filter((leaf) => leaf.tone === t)
        .map(
          (leaf) =>
            `<use href="#${id}" transform="translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(${leaf.scale})"/>`,
        )
        .join("");
      return `<g fill="${fill}">${uses}</g>`;
    })
    .join("");
  return (
    `<defs><path id="${id}" d="${LEAF}" stroke="${palette.outline}" stroke-width=".7"/></defs>` +
    `<g fill="none" stroke="${palette.stem}" stroke-width=".9">${strands}</g>` +
    groups
  );
}

// The two sizes of the top of the page, as drawn: a wide one, and a narrow
// one for phones.
const SIZES = {
  wide: {
    width: 1280, height: 92, canopy: 46, strands: 40, density: 1.05,
    garland: [240, 400], gap: [15, 45], reach: [4, 8],
  },
  narrow: {
    width: 390, height: 72, canopy: 36, strands: 12, density: 1.3,
    garland: [100, 150], gap: [10, 20], reach: [3, 6],
  },
};

/**
 * The ivy across the top of a page, as an inline SVG.
 * @param {string} seed  the page URL
 * @param {"wide"|"narrow"} size
 * @param {boolean} wilted
 */
export function ivyTop(seed, size = "wide", wilted = false) {
  const s = SIZES[size];
  const shape = grow({
    seed: `${seed}#${size}`,
    width: s.width,
    canopy: s.canopy,
    strands: wilted ? Math.round(s.strands * 0.45) : s.strands,
    density: wilted ? s.density * 0.45 : s.density,
    garland: s.garland,
    gap: s.gap,
    reach: s.reach,
    margin: 0,
  });
  const palette = wilted ? PALETTES.wilted : PALETTES.green;
  const id = `ivy-${size}`;
  const band = `${id}-band`;
  const w = s.width;
  // The ivy is never scaled up: on screens wider than the drawing, mirrored
  // copies of it continue to either side (they meet seamlessly, being
  // mirrors), so leaves keep their size and the strands their length. The
  // viewBox is three drawings wide, centred on the middle one; "slice"
  // only scales once the screen is wider than all three.
  return (
    `<svg class="ivy ivy-${size}" aria-hidden="true" focusable="false" ` +
    `viewBox="${-w} 0 ${3 * w} ${s.height}" preserveAspectRatio="xMidYMin slice">` +
    `<g id="${band}">${render(shape, palette, id)}</g>` +
    `<use href="#${band}" transform="scale(-1 1)"/>` +
    `<use href="#${band}" transform="translate(${2 * w} 0) scale(-1 1)"/>` +
    `</svg>`
  );
}

/**
 * The wilted branch that hangs down into the 404 page, looking for the
 * missing page.
 */
export function ivyBranch(
  seed,
  label = "A branch of the same wilted ivy as the top of the page, hanging down into the page",
  title = "the ivy came down to look for the missing page. it didn’t find it.",
) {
  const shape = grow({
    seed: `${seed}#branch`,
    width: 300,
    canopy: 40,
    strands: 8,
    density: 0.95,
    reach: [5, 7],
    points: [12, 34],
    bunch: 1,
    leafy: 1.9,
    taper: false,
    margin: -24,
    garland: [250, 252],
    gap: [0, 1],
  });
  return (
    `<svg class="ivy-branch" role="img" viewBox="0 -8 300 245" width="300" height="245" ` +
    `aria-label="${label}">` +
    `<title>${title}</title>` +
    render(shape, PALETTES.wilted, "ivy-branch") +
    `</svg>`
  );
}
