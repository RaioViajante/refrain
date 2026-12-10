// Checks the built site in _site/. Run `pnpm build` first (`pnpm check` does both).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const SITE = new URL("../_site/", import.meta.url).pathname;
assert.ok(existsSync(SITE), "build the site first: pnpm build");

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
const pages = files(SITE).filter((f) => f.endsWith(".html"));
const urlOf = (file) => "/" + relative(SITE, file).replace(/index\.html$/, "");
const read = (file) => readFileSync(file, "utf8");

test("every page of the design is built", () => {
  const urls = pages.map(urlOf).sort();
  assert.deepEqual(urls, [
    "/",
    "/404.html",
    "/about/",
    "/archive/",
    "/bookmarks/",
    "/collections/",
    "/collections/hiroshi-yoshimura/",
    "/colophon/",
    "/garden/",
    "/garden/slime-moulds/",
  ]);
});

for (const file of pages) {
  const url = urlOf(file);
  const html = read(file);

  test(`${url}: no JavaScript, no cookies, nothing fetched from elsewhere`, () => {
    assert.doesNotMatch(html, /<script\b/i);
    assert.doesNotMatch(html, /\son[a-z]+=/i, "inline event handlers");
    assert.doesNotMatch(html, /(src|href)="(https?:)?\/\/(?!www\.w3\.org)/i, "external resource");
  });

  test(`${url}: one title, English, one h1, a language switch`, () => {
    assert.match(html, /<html lang="en">/);
    assert.match(html, /<title>Refrain — [^<]+<\/title>/);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.match(html, /<nav aria-label="Language"/);
  });

  test(`${url}: every link inside the site leads somewhere that exists`, () => {
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      if (href.startsWith("#")) {
        const id = href.slice(1);
        assert.match(html, new RegExp(`id="${id}"`), `${url}: anchor ${href}`);
        continue;
      }
      assert.ok(href.startsWith("/"), `${url}: unexpected link ${href}`);
      const path = href.split("#")[0];
      const target = path.endsWith("/") ? join(SITE, path, "index.html") : join(SITE, path);
      assert.ok(existsSync(target), `${url}: ${href} leads nowhere`);
    }
  });

  test(`${url}: grows its own ivy and keeps a creature`, () => {
    assert.match(html, /<svg class="ivy ivy-wide" aria-hidden="true"/);
    assert.match(html, /<svg class="ivy ivy-narrow" aria-hidden="true"/);
    assert.match(html, /<svg class="creature" role="img" aria-label="[^"]+"[^>]*><title>[^<]+<\/title>/);
  });

  test(`${url}: random links never point back to the same page`, () => {
    for (const [, href] of html.matchAll(/<a href="([^"]+)">\[ (?:take me somewhere random|pick a page for me|another page, at random) \]/g)) {
      assert.notEqual(href, url);
    }
  });

  test(`${url}: small on purpose`, () => {
    assert.ok(html.length < 200_000, `${url} is ${html.length} bytes`);
  });
}

test("no two pages share the same ivy", () => {
  const tops = pages.map((f) => read(f).match(/<svg class="ivy ivy-wide"[\s\S]*?<\/svg>/)[0]);
  assert.equal(new Set(tops).size, tops.length);
});

test("ten pages, ten different creatures", () => {
  const titles = pages.map((f) => read(f).match(/<svg class="creature"[^>]*><title>([^<]+)</)[1]);
  assert.equal(new Set(titles).size, 10);
});

test("the 404 page wilts and sends a branch down", () => {
  const html = read(join(SITE, "404.html"));
  assert.match(html, /#A68F4A/);
  assert.doesNotMatch(html, /#7DB451/);
  assert.match(html, /<svg class="ivy-branch" role="img"/);
});

test("a planted page links to its pages, and unplanted ones to the 404", () => {
  const garden = read(join(SITE, "garden/index.html"));
  assert.match(garden, /<a href="\/garden\/slime-moulds\/">\[ slime moulds can solve mazes \]/);
  assert.match(garden, /<a href="\/404.html">\[ saudade \]/);
});

test("a discography counts what has been heard", () => {
  const html = read(join(SITE, "collections/hiroshi-yoshimura/index.html"));
  assert.match(html, /collection · 7 albums · 4 heard ·/);
  assert.match(html, /Pier &amp; Loft/);
  assert.doesNotMatch(html, /&amp;amp;/);
});

test("the archive's alphabet links only to letters that have pages", () => {
  const html = read(join(SITE, "archive/index.html"));
  assert.match(html, /<a href="#l-a">a<\/a>/);
  assert.match(html, /<span>d<\/span>/);
  assert.match(html, /<h3 id="l-w" class="letter">W<\/h3>/);
});

test("the one stylesheet is there", () => {
  assert.ok(existsSync(join(SITE, "style.css")));
});
