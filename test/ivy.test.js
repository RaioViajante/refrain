import { test } from "node:test";
import assert from "node:assert/strict";
import { grow, ivyTop, ivyBranch, PALETTES } from "../lib/ivy.js";

const wide = { width: 1280, canopy: 46, strands: 40, density: 1.05 };

test("the same seed grows the same ivy", () => {
  assert.equal(ivyTop("/garden/"), ivyTop("/garden/"));
});

test("different pages grow different ivy", () => {
  assert.notEqual(ivyTop("/garden/"), ivyTop("/about/"));
});

test("the wide ivy is about as full as the drawings", () => {
  const { leaves, lines } = grow({ seed: "/", ...wide });
  assert.equal(lines.length, 40);
  assert.ok(leaves.length > 1200 && leaves.length < 1800, `${leaves.length} leaves`);
});

test("strands hang from the top edge and stay within reach", () => {
  const { lines } = grow({ seed: "/x/", ...wide });
  for (const line of lines) {
    assert.equal(line[0][1], 0);
    assert.equal(line.length, 12);
    assert.ok(line.at(-1)[1] <= 12 * 9, `strand ends at ${line.at(-1)[1]}`);
  }
});

test("leaves keep to the drawn sizes and angles", () => {
  const { leaves } = grow({ seed: "/y/", ...wide });
  for (const leaf of leaves) {
    assert.ok(leaf.scale >= 0.3 && leaf.scale <= 0.8);
    assert.ok(leaf.rotate >= -70 && leaf.rotate <= 70);
  }
});

test("the darkest green only grows in the canopy, at the back", () => {
  const { leaves } = grow({ seed: "/z/", ...wide });
  assert.ok(leaves.filter((l) => !l.canopy).every((l) => l.tone !== 0));
});

test("on the 404 page the ivy wilts", () => {
  const svg = ivyTop("/404.html", "wide", true);
  for (const brown of PALETTES.wilted.leaves) assert.ok(svg.includes(brown));
  for (const green of PALETTES.green.leaves) assert.ok(!svg.includes(green));
  const healthy = (ivyTop("/404.html").match(/<use /g) || []).length;
  const wilted = (svg.match(/<use /g) || []).length;
  assert.ok(wilted < healthy * 0.6, `${wilted} wilted vs ${healthy} healthy leaves`);
});

test("the 404 branch is an accessible image of wilted ivy", () => {
  const svg = ivyBranch("/404.html");
  assert.match(svg, /role="img"/);
  assert.match(svg, /aria-label="[^"]+"/);
  assert.match(svg, /<title>[^<]+<\/title>/);
});

test("on wide screens the ivy continues in mirrored copies instead of growing larger", () => {
  const svg = ivyTop("/");
  assert.match(svg, /viewBox="-1280 0 3840 92" preserveAspectRatio="xMidYMin slice"/);
  assert.equal((svg.match(/<use href="#ivy-wide-band" transform="[^"]*scale\(-1 1\)"\/>/g) || []).length, 2);
});

test("decorative ivy is hidden from assistive technology", () => {
  assert.match(ivyTop("/"), /^<svg [^>]*aria-hidden="true"/);
});
