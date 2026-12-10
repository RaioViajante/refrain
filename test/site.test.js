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

const DESIGN = [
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
];
const isPt = (url) => url.startsWith("/pt/");
const counterpart = (url) => (isPt(url) ? url.slice(3) : `/pt${url}`);

test("every page of the design is built", () => {
  const urls = new Set(pages.map(urlOf));
  for (const url of DESIGN) assert.ok(urls.has(url), url);
});

// The rule: whatever is published in English is published in Portuguese
// too, at the same path under /pt/, and the other way round.
test("every page exists in both languages", () => {
  const urls = new Set(pages.map(urlOf));
  for (const url of urls) {
    assert.ok(urls.has(counterpart(url)), `${url} has no ${isPt(url) ? "English" : "Portuguese"} page at ${counterpart(url)}`);
  }
});

const RANDOM = /^\[&nbsp;(?:take me somewhere random|pick a page for me|another page, at random|me leve a um lugar qualquer|escolha uma página para mim|outra página, ao acaso)&nbsp;\]$/;

/** Where a page's body links to, in its language-neutral form: the same in both translations. */
function destinations(html) {
  const body = html
    .replace(/<head>[\s\S]*?<\/head>/, "")
    .replace(/<nav aria-label="(?:Language|Idioma)"[\s\S]*?<\/nav>/, "");
  return [...body.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .filter(([, href, text]) => !href.startsWith("#") && !RANDOM.test(text))
    .map(([, href]) => href.replace(/^\/pt(?=\/)/, ""))
    .sort();
}

for (const file of pages.filter((f) => !isPt(urlOf(f)))) {
  const url = urlOf(file);
  test(`${url}: its translation links to the same pages`, () => {
    const pt = join(SITE, counterpart(url).endsWith("/") ? `${counterpart(url)}index.html` : counterpart(url));
    if (!existsSync(pt)) return; // reported by "every page exists in both languages"
    assert.deepEqual(destinations(read(pt)), destinations(read(file)));
  });
}

for (const file of pages) {
  const url = urlOf(file);
  const html = read(file);

  test(`${url}: no JavaScript, no cookies, nothing fetched from elsewhere`, () => {
    assert.doesNotMatch(html, /<script\b/i);
    assert.doesNotMatch(html, /\son[a-z]+=/i, "inline event handlers");
    assert.doesNotMatch(html, /(src|href)="(https?:)?\/\/(?!www\.w3\.org)/i, "external resource");
  });

  test(`${url}: one title, its language, one h1`, () => {
    assert.match(html, isPt(url) ? /<html lang="pt-BR">/ : /<html lang="en">/);
    assert.match(html, /<title>Refrain — [^<]+<\/title>/);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
  });

  test(`${url}: the language switch leads to the same page in the other language`, () => {
    const nav = html.match(/<nav aria-label="(?:Language|Idioma)" class="lang">(.*?)<\/nav>/);
    assert.ok(nav, "language switch");
    const links = [...nav[1].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(links, [counterpart(url)]);
    assert.match(nav[1], isPt(url) ? /<b aria-current="true"[^>]*>pt<\/b>/ : /<b aria-current="true"[^>]*>en<\/b>/);
    assert.match(html, new RegExp(`<link rel="alternate" hreflang="[^"]+" href="${counterpart(url)}">`));
  });

  test(`${url}: links stay in the page's language`, () => {
    const body = html.replace(/<nav aria-label="(?:Language|Idioma)"[\s\S]*?<\/nav>/, "").replace(/<head>[\s\S]*?<\/head>/, "");
    for (const [, href] of body.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
      assert.equal(isPt(href), isPt(url), `${url} links to ${href}`);
    }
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
    const randoms = [
      ...html.matchAll(
        /<a href="([^"]+)">\[&nbsp;(?:take me somewhere random|pick a page for me|another page, at random|me leve a um lugar qualquer|escolha uma página para mim|outra página, ao acaso)&nbsp;\]/g,
      ),
    ].map((m) => m[1]);
    const expected = ["/", "/garden/", "/garden/slime-moulds/", "/404.html"].includes(url.replace(/^\/pt/, "")) ? 1 : 0;
    assert.equal(randoms.length, expected, `${url}: random links found`);
    for (const href of randoms) {
      assert.notEqual(href, url);
      assert.equal(href.startsWith("/pt/"), url.startsWith("/pt/"), `${url}: random link ${href}`);
    }
  });

  test(`${url}: small on purpose`, () => {
    assert.ok(html.length < 200_000, `${url} is ${html.length} bytes`);
  });
}

const ivyOf = (url) => read(join(SITE, url.endsWith("/") ? `${url}index.html` : url)).match(/<svg class="ivy ivy-wide"[\s\S]*?<\/svg>/)[0];

test("no two pages share the same ivy, and both languages of a page share theirs", () => {
  const tops = DESIGN.map(ivyOf);
  assert.equal(new Set(tops).size, tops.length);
  for (const url of DESIGN) assert.equal(ivyOf(`/pt${url}`), ivyOf(url), url);
});

for (const [lang, inLang] of [["English", (u) => !isPt(u)], ["Portuguese", isPt]]) {
  test(`ten pages, ten different creatures, in ${lang}`, () => {
    const titles = pages
      .filter((f) => inLang(urlOf(f)))
      .map((f) => read(f).match(/<svg class="creature"[^>]*><title>([^<]+)</)[1]);
    assert.equal(new Set(titles).size, 10);
  });
}

for (const file of ["404.html", "pt/404.html"]) {
  test(`/${file} wilts and sends a branch down`, () => {
    const html = read(join(SITE, file));
    assert.match(html, /#A68F4A/);
    assert.doesNotMatch(html, /#7DB451/);
    assert.match(html, /<svg class="ivy-branch" role="img" [^>]*aria-label="[^"]+"><title>[^<]+<\/title>/);
  });
}

test("a planted page links to its pages, and unplanted ones to the 404", () => {
  const garden = read(join(SITE, "garden/index.html"));
  assert.match(garden, /<a href="\/garden\/slime-moulds\/">\[&nbsp;slime moulds can solve mazes&nbsp;\]/);
  assert.match(garden, /<a href="\/404.html">\[&nbsp;saudade&nbsp;\]/);
  const jardim = read(join(SITE, "pt/garden/index.html"));
  assert.match(jardim, /<a href="\/pt\/garden\/slime-moulds\/">\[&nbsp;bolores limosos resolvem labirintos&nbsp;\]/);
  assert.match(jardim, /<a href="\/pt\/404.html">\[&nbsp;saudade&nbsp;\]/);
});

test("the Portuguese pages speak Portuguese around their content too", () => {
  const html = read(join(SITE, "pt/collections/hiroshi-yoshimura/index.html"));
  assert.match(html, /coleção · 7 álbuns · 4 ouvidos ·/);
  assert.match(html, /<b>ouvindo agora<\/b>/);
  assert.match(html, /regado pela última vez em 9 de dezembro de 2026/);
  assert.match(html, /<summary>histórico — cuidada 5 vezes<\/summary>/);
  assert.doesNotMatch(html, />(heard|not yet|listening now)</);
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
