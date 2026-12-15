import { test } from "node:test";
import assert from "node:assert/strict";
import { twigs, bands, BARK, LEAF } from "../lib/twigs.js";

const numbers = (svg) => [...svg.matchAll(/-?\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));

test("the same seed grows the same branches, another seed others", () => {
  assert.equal(twigs(1280, 124, 21), twigs(1280, 124, 21));
  assert.notEqual(twigs(1280, 124, 21), twigs(1280, 124, 22));
});

test("branches and leaves stay inside their band", () => {
  for (const [W, H, d] of [[1280, 124, 1], [390, 96, 1.7], [1280, 84, 0.85], [390, 64, 1.3]]) {
    for (let seed = 1; seed <= 20; seed++) {
      const svg = twigs(W, H, seed, d);
      const paths = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
      assert.ok(paths.length > 0, `${W}×${H} #${seed}: draws something`);
      for (const p of paths) {
        const n = numbers(p);
        for (let i = 0; i + 1 < n.length; i += 2) {
          // spirals may curl a few pixels past where the twig stopped
          assert.ok(n[i] > -12 && n[i] < W + 12, `${W}×${H} #${seed}: x ${n[i]}`);
          assert.ok(n[i + 1] > -12 && n[i + 1] < H + 12, `${W}×${H} #${seed}: y ${n[i + 1]}`);
        }
      }
    }
  }
});

test("only bark and dry leaves", () => {
  const svg = twigs(1280, 124, 7);
  const colours = new Set([...svg.matchAll(/(?:fill|stroke)="(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1]));
  for (const c of colours) assert.ok([...BARK, ...LEAF, "#5A3F28", "#EDE8DE"].includes(c), c);
});

test("a page gets a wide and a narrow drawing, top and foot, hidden from assistive technology", () => {
  const top = bands("/garden/", "top");
  const foot = bands("/garden/", "foot");
  assert.match(top, /^<svg class="band band-d band-top" aria-hidden="true"[^>]*viewBox="-1280 0 3840 124"/);
  assert.match(top, /<svg class="band band-m band-top" aria-hidden="true"[^>]*viewBox="0 0 390 96"/);
  assert.match(foot, /<svg class="band band-d band-foot"[^>]*viewBox="-1280 0 3840 84"[^>]*><g id="tw-foot"><g transform="translate\(0 84\) scale\(1 -1\)">/);
  assert.match(foot, /<svg class="band band-m band-foot"[^>]*viewBox="0 0 390 64"/);
  assert.notEqual(bands("/garden/", "top"), bands("/about/", "top"));
});

test("on wide screens the branches are never scaled up: mirrored copies continue them", () => {
  const top = bands("/", "top").split("\n")[0];
  assert.match(top, /preserveAspectRatio="xMidYMin slice"/);
  assert.match(top, /<use href="#tw-top" transform="scale\(-1 1\)"\/><use href="#tw-top" transform="translate\(2560 0\) scale\(-1 1\)"\/><\/svg>$/);
});
