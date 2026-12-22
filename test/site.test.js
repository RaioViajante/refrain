// Checks the built site in _site/. Run `pnpm build` first (`pnpm check` does both).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = fileURLToPath(new URL("../_site/", import.meta.url));
assert.ok(existsSync(SITE), "build the site first: pnpm build");

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
const pages = files(SITE).filter((f) => f.endsWith(".html"));
// a URL has forward slashes, whatever the system's paths have
const urlOf = (file) => "/" + relative(SITE, file).split(sep).join("/").replace(/index\.html$/, "");
const read = (file) => readFileSync(file, "utf8");

const DESIGN = [
  "/",
  "/404.html",
  "/about/",
  "/archive/",
  "/bookmarks/",
  "/collections/",
  "/colophon/",
  "/garden/",
];

/**
 * A link to another site may go anywhere, as long as it is sound and safe:
 * an absolute https URL with a host, no credentials, no spaces.
 * @param {string} href
 * @returns {string | null} what is wrong with it, or null
 */
function unsoundExternalLink(href) {
  if (/\s/.test(href)) return "contains whitespace";
  let url;
  try {
    url = new URL(href.replace(/&amp;/g, "&"));
  } catch {
    return "is not a valid URL";
  }
  if (url.protocol !== "https:") return "is not https";
  if (!url.hostname.includes(".")) return "has no proper host";
  if (url.username || url.password) return "carries credentials";
  return null;
}
const isExternal = (href) => /^[a-z][a-z0-9+.-]*:|^\/\//i.test(href);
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

// The random links: picked at each build, so the two languages may differ.
const RANDOM_TEXT = "(?:take me somewhere random|pick a page for me|another page, at random|me leve a um lugar qualquer|escolha uma página para mim|outra página, ao acaso|a random page ↝|uma página ao acaso ↝)";
const RANDOM = new RegExp(`^${RANDOM_TEXT}$`);
// in the HTML, a link's last two words are held together by a no-break space
const RANDOM_HTML = RANDOM_TEXT.replace(/ /g, "(?: |&nbsp;)");

// A letter of the archive lists the titles that begin with it, which differ
// from one language to the other. Only those lists are left out of the
// comparison; "the archive lists every page once" checks them together.
const isArchiveLetter = (url) => /^(\/pt)?\/archive\/(num|[a-z])\/(\d+\/)?$/.test(url);
const withoutEntries = (url, html) => (isArchiveLetter(url) ? html.replace(/<ul class="plain">[\s\S]*?<\/ul>/g, "") : html);

/** Where a page's body links to, in its language-neutral form: the same in both translations. */
function destinations(html) {
  const body = html
    .replace(/<head>[\s\S]*?<\/head>/, "")
    .replace(/<nav aria-label="(?:Language|Idioma)"[\s\S]*?<\/nav>/, "");
  return [...body.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .filter(([, href, text]) => !href.startsWith("#") && !RANDOM.test(text.replace(/&nbsp;/g, " ")))
    .map(([, href]) => href.replace(/^\/pt(?=\/)/, ""))
    .sort();
}

for (const file of pages.filter((f) => !isPt(urlOf(f)))) {
  const url = urlOf(file);
  test(`${url}: its translation links to the same pages`, () => {
    const pt = join(SITE, counterpart(url).endsWith("/") ? `${counterpart(url)}index.html` : counterpart(url));
    if (!existsSync(pt)) return; // reported by "every page exists in both languages"
    assert.deepEqual(destinations(withoutEntries(url, read(pt))), destinations(withoutEntries(url, read(file))));
  });
}

for (const file of pages) {
  const url = urlOf(file);
  const html = read(file);

  test(`${url}: no JavaScript, no cookies, nothing fetched from elsewhere`, () => {
    assert.doesNotMatch(html, /<script\b/i);
    assert.doesNotMatch(html, /\son[a-z]+=/i, "inline event handlers");
    // links (<a>) may lead elsewhere; nothing else may fetch from another origin
    const external = [...html.matchAll(/<(\w+)\b[^>]*?\b(src|href)="((?:https?:)?\/\/[^"]*)"/gi)]
      .filter(([, , , target]) => !target.startsWith("http://www.w3.org/"))
      .map(([, tag, , target]) => ({ tag: tag.toLowerCase(), target }));
    for (const { tag, target } of external) {
      assert.equal(tag, "a", `${url}: <${tag}> loads ${target}`);
    }
  });

  test(`${url}: links to other sites are sound and safe`, () => {
    for (const [, attrs, href] of html.matchAll(/<a\b([^>]*?)\bhref="([^"]*)"[^>]*>/g)) {
      if (!isExternal(href)) continue;
      const problem = unsoundExternalLink(href);
      assert.equal(problem, null, `${url}: ${href} ${problem}`);
    }
    for (const [tag] of html.matchAll(/<a\b[^>]*\btarget="_blank"[^>]*>/g)) {
      assert.match(tag, /\brel="[^"]*\bnoopener\b/, `${url}: ${tag} opens a new tab without rel="noopener"`);
    }
  });

  test(`${url}: one title, its language, one h1`, () => {
    assert.match(html, isPt(url) ? /<html lang="pt-BR">/ : /<html lang="en">/);
    assert.match(html, url === "/" || url === "/pt/" ? /<title>refrain<\/title>/ : /<title>[^<]+ — refrain<\/title>/);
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
      if (isExternal(href)) continue; // checked by "links to other sites are sound and safe"
      assert.ok(href.startsWith("/"), `${url}: unexpected link ${href}`);
      const path = href.split("#")[0];
      const target = path.endsWith("/") ? join(SITE, path, "index.html") : join(SITE, path);
      assert.ok(existsSync(target), `${url}: ${href} leads nowhere`);
    }
  });

  test(`${url}: grows its own branches, top and foot, and keeps a creature`, () => {
    for (const where of ["top", "foot"]) {
      assert.match(html, new RegExp(`<svg class="band band-d band-${where}" aria-hidden="true"`), `${where}, desktop`);
      assert.match(html, new RegExp(`<svg class="band band-m band-${where}" aria-hidden="true"`), `${where}, phones`);
    }
    assert.match(html, /<svg class="creature" role="img" aria-label="[^"]+"[^>]*><title>[^<]+<\/title>/);
  });

  test(`${url}: random links never point back to the same page`, () => {
    const randoms = [...html.matchAll(new RegExp(`<a href="([^"]+)">${RANDOM_HTML}</a>`, "g"))].map((m) => m[1]);
    // Shown only where the design has one (the home page, the garden, the 404
    // page and every page with the garden page's layout), and only when there
    // is somewhere to go.
    const plain = url.replace(/^\/pt/, "");
    // and the one at the foot of every page
    const allowed = 1 + (["/", "/garden/", "/404.html"].includes(plain) || /^\/(garden|collections\/(music|cinema|games|literature)\/connections)\/[^/]+\/$/.test(plain) ? 1 : 0);
    assert.ok(randoms.length <= allowed, `${url}: random links found`);
    assert.ok(randoms.length >= 1, `${url}: the random link at the foot`);
    for (const href of randoms) {
      assert.notEqual(href, url);
      assert.doesNotMatch(href, /404\.html$/, `${url}: random link to the 404 page`);
      assert.equal(href.startsWith("/pt/"), url.startsWith("/pt/"), `${url}: random link ${href}`);
    }
  });

  // The design (v2) draws its branches inline, about 170 KB of SVG a page
  // (some 60 KB once compressed); the design's own pages weigh up to 264 KB.
  test(`${url}: small on purpose`, () => {
    assert.ok(html.length < 300_000, `${url} is ${html.length} bytes`);
  });
}

const branchesOf = (url) => read(join(SITE, url.endsWith("/") ? `${url}index.html` : url)).match(/<svg class="band band-d band-top"[\s\S]*?<\/svg>/)[0];

test("no two pages share the same branches, and both languages of a page share theirs", () => {
  const tops = DESIGN.map(branchesOf);
  assert.equal(new Set(tops).size, tops.length);
  for (const url of DESIGN) assert.equal(branchesOf(`/pt${url}`), branchesOf(url), url);
});

// The design gives each of its pages a creature of its own. The pages planted
// since then borrow one of the same ten.
for (const [lang, inLang] of [["English", (u) => !isPt(u)], ["Portuguese", isPt]]) {
  test(`every page of the design has its own creature, in ${lang}`, () => {
    const titles = pages
      .filter((f) => inLang(urlOf(f)) && DESIGN.includes(urlOf(f).replace(/^\/pt(?=\/)/, "")))
      .map((f) => read(f).match(/<svg class="creature"[^>]*><title>([^<]+)</)[1]);
    assert.equal(new Set(titles).size, titles.length);
  });
}

for (const file of ["404.html", "pt/404.html"]) {
  test(`/${file} shows the dry tree, described in its language`, () => {
    const html = read(join(SITE, file));
    const label = html.match(/<svg class="tree404" role="img" aria-label="([^"]+)"/);
    assert.ok(label, "the tree");
    assert.match(label[1], file.startsWith("pt/") ? /^Uma árvore seca/ : /^A bare, windswept dry tree/);
  });
}

// Until a page is planted, nothing links to it: a visitor never follows a
// link only to land on the 404 page (the owner's decision, 2026-12-13).
test("no link leads to the 404 page", () => {
  for (const file of pages) {
    // the 404 page's own language switch leads to the 404 page in the other language
    const body = read(file).replace(/<nav aria-label="(?:Language|Idioma)"[\s\S]*?<\/nav>/, "");
    assert.ok(!/<a\b[^>]*\bhref="(?:\/pt)?\/404\.html"/.test(body), `${urlOf(file)} links to the 404 page`);
  }
});

test("examples that are not published stay out of the site", () => {
  for (const url of ["/garden/slime-moulds/", "/collections/hiroshi-yoshimura/"]) {
    assert.ok(!existsSync(join(SITE, url, "index.html")), url);
    assert.ok(!existsSync(join(SITE, "pt", url, "index.html")), `/pt${url}`);
  }
});

test("every page credits its author and speaks its language at the foot", () => {
  const home = read(join(SITE, "index.html"));
  assert.match(home, /tended by <a href="https:\/\/raioviajante\.com\/">RaioViajante<\/a>/);
  const inicio = read(join(SITE, "pt/index.html"));
  assert.match(inicio, /cuidado por <a href="https:\/\/raioviajante\.com\/">RaioViajante<\/a>/);
  assert.match(inicio, /regado pela última vez em \d+ de [a-zç]+ de \d{4}/);
  for (const html of [home, inicio]) {
    assert.doesNotMatch(html, /\/rss\.xml|\/webring\//, "footer links with no destination");
  }
});

test("the alphabets link only to letters that have pages", () => {
  for (const file of ["collections/music/artists-a-to-z/index.html", "pt/collections/music/artists-a-to-z/index.html"]) {
    const html = read(join(SITE, file));
    const groups = [...html.matchAll(/<h3 id="l-([a-z])" class="letter">/g)].map((m) => m[1]);
    const linked = [...html.matchAll(/<a href="#l-([a-z])">/g)].map((m) => m[1]);
    assert.deepEqual(linked, groups, file);
    assert.ok(groups.length > 0, `${file} lists nothing`);
    for (const letter of "abcdefghijklmnopqrstuvwxyz") {
      if (!groups.includes(letter)) assert.match(html, new RegExp(`<span>${letter}</span>`), `${file}: ${letter}`);
    }
  }
});

// ---- the archive: an index of the letters, and pages of each letter

const entriesOf = (html) => [...html.matchAll(/<ul class="plain">([\s\S]*?)<\/ul>/g)].flatMap((m) => [...m[1].matchAll(/<li><a href="([^"]+)">/g)].map((a) => a[1]));
const archiveLetterPages = (lang) => pages.map(urlOf).filter((u) => isArchiveLetter(u) && isPt(u) === (lang === "pt"));

test("the archive lists every page once, the same pages in both languages", () => {
  const listed = {};
  for (const lang of ["en", "pt"]) {
    const entries = archiveLetterPages(lang).flatMap((u) => entriesOf(read(join(SITE, u, "index.html"))));
    assert.equal(new Set(entries).size, entries.length, `${lang}: a page listed twice`);
    listed[lang] = entries.map((u) => u.replace(/^\/pt(?=\/)/, "")).sort();
    assert.ok(entries.length > 0, lang);
  }
  assert.deepEqual(listed.pt, listed.en);
  // nothing that names its kind is left out: the footer's count of planted pages is a lower bound
  const planted = Number(read(join(SITE, "index.html")).match(/the garden today<\/b>\s*<ul class="ft-l"><li>(\d+) pages/)[1]);
  assert.ok(listed.en.length >= planted, `${listed.en.length} listed, ${planted} planted`);
});

test("the archive's index leads to every letter page, and keeps its old anchors", () => {
  for (const [prefix, lang] of [["", "en"], ["/pt", "pt"]]) {
    const html = read(join(SITE, prefix, "archive/index.html"));
    const links = new Set([...html.matchAll(/<a href="((?:\/pt)?\/archive\/[^"]+)">/g)].map((m) => m[1]));
    for (const url of archiveLetterPages(lang)) {
      if (entriesOf(read(join(SITE, url, "index.html"))).length) assert.ok(links.has(url), `the index does not lead to ${url}`);
    }
    // the alphabet links only to letters that have pages, and /archive/#l-a still lands on A
    const ids = [...html.matchAll(/<li id="l-(num|[a-z])">/g)].map((m) => m[1]);
    const alphabet = html.match(/<p class="alphabet"[^>]*>([\s\S]*?)<\/p>/)[1];
    const linked = [...alphabet.matchAll(/<a href="[^"]*\/archive\/(num|[a-z])\/">/g)].map((m) => m[1]);
    assert.deepEqual(linked, ids, `${prefix}/archive/`);
    for (const letter of "abcdefghijklmnopqrstuvwxyz") {
      if (!ids.includes(letter)) assert.match(alphabet, new RegExp(`<span>${letter}</span>`), `${prefix}: ${letter}`);
    }
  }
});

// The archive is what grows with every page of the garden, so its pages are
// held to the limits in bytes: with the branches, and without them.
test("no page of the archive is too heavy", () => {
  for (const url of pages.map(urlOf).filter((u) => /^(\/pt)?\/archive\//.test(u))) {
    const html = read(join(SITE, url, "index.html"));
    const own = html.replace(/<svg class="band[\s\S]*?<\/svg>/g, "");
    assert.ok(Buffer.byteLength(html) < 300_000, `${url} is ${Buffer.byteLength(html)} bytes`);
    assert.ok(Buffer.byteLength(own) < 100_000, `${url} holds ${Buffer.byteLength(own)} bytes besides the branches`);
  }
});

test("every page has the same column, so the same margins", () => {
  for (const file of pages) assert.match(read(file), /<div class="page">/, urlOf(file));
});

test("the one stylesheet is there", () => {
  assert.ok(existsSync(join(SITE, "style.css")));
});

// A checkout with CRLF line endings carries them into the built site, so that
// it differs from the one that is published (.gitattributes keeps LF).
test("the built pages and stylesheet have LF line endings", () => {
  for (const file of [...pages, join(SITE, "style.css")]) assert.ok(!read(file).includes("\r"), `${urlOf(file)} has CRLF line endings`);
});

// ---- the music collection: every count and list comes from src/_data/music/

const music = {
  collections: (await import("../src/_data/music/collections.js")).default,
  discographies: (await import("../src/_data/music/discographies.js")).default,
  records: (await import("../src/_data/music/records.js")).default,
  songs: (await import("../src/_data/music/songs.js")).default,
};
// no-break spaces read as spaces: they only hold words together on a line
const page = (url) => read(join(SITE, url, "index.html")).replace(/&nbsp;/g, " ");
const textOf = (html) => html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");
// a page's own content, without the navigation and the foot
const bodyOf = (html) => html.slice(html.indexOf('<div class="v2">'), html.indexOf('<footer class="ft"'));

test("a discography counts what it holds, and what has been heard only once something has", () => {
  for (const d of music.discographies) {
    const counts = Object.fromEntries(d.sections.map((s) => [s.kind, s.releases.length]));
    const html = page(`/collections/${d.slug}/`);
    const meta = textOf(html.match(/<p class="meta meta-line">([\s\S]*?)<\/p>/)[1]);
    const marked = d.sections.flatMap((s) => s.releases).filter((r) => r.status);
    assert.match(meta, /^discography · /, d.slug);
    if (counts.studio) assert.match(meta, new RegExp(` ${counts.studio} studio albums? `), d.slug);
    if (counts.ep) assert.match(meta, new RegExp(` ${counts.ep} EPs? `), d.slug);
    if (counts.live) assert.match(meta, new RegExp(` ${counts.live} live albums? `), d.slug);
    if (!marked.length) assert.doesNotMatch(meta, /heard/, `${d.slug}: nothing has been heard yet`);
    assert.match(meta, /started \d+ [a-z]{3} \d{4} · last tended \d+ [a-z]{3} \d{4}$/, d.slug);
    // every release, once in the table and once in the list for phones
    const rows = [...html.matchAll(/<tr><td class="quiet">\d{4}<\/td>/g)].length;
    assert.equal(rows, d.sections.reduce((n, s) => n + s.releases.length, 0), d.slug);
    // no status is invented: an unmarked release reads "—"
    assert.doesNotMatch(html, />(heard|listening now|not yet)</, d.slug);
    assert.doesNotMatch(html, /&amp;amp;/, d.slug);
  }
});

test("the Portuguese pages speak Portuguese around their content too", () => {
  for (const d of music.discographies) {
    const html = page(`/pt/collections/${d.slug}/`);
    const meta = textOf(html.match(/<p class="meta meta-line">([\s\S]*?)<\/p>/)[1]);
    assert.match(meta, /^discografia · /, d.slug);
    assert.match(meta, /começada em \d+ [a-z]{3} \d{4} · cuidada em \d+ [a-z]{3} \d{4}$/, d.slug);
    assert.doesNotMatch(meta, /studio|started|tended|heard|dec /, d.slug);
    assert.doesNotMatch(html, />(heard|listening now|not yet|ouvido|ouvindo agora|ainda não)</, d.slug);
    assert.match(html, /regado pela última vez em \d+ de [a-zç]+ de \d{4}/);
  }
  for (const url of ["/pt/collections/music/", "/pt/collections/music/songs/", "/pt/collections/music/acoustic-days/"]) {
    assert.doesNotMatch(textOf(page(url)), /\b(\d+ (artists|songs|records)|last tended|planted)\b/, url);
  }
});

test("the music page counts what is really there", () => {
  const artists = new Set(music.collections.flatMap((c) => c.artists.map((a) => a.name)));
  const meta = textOf(page("/collections/music/").match(/<p class="meta meta-line">([\s\S]*?)<\/p>/)[1]);
  assert.equal(
    meta,
    `${music.collections.length} collections · ${artists.size} artists · ${music.records.length} records · ${music.songs.length} songs · ${music.discographies.length} discographies`,
  );
  for (const c of music.collections) {
    const html = page(`/collections/music/${c.slug}/`);
    assert.match(textOf(html), new RegExp(`a music collection · ${c.artists.length} artists ·`), c.slug);
    for (const a of c.artists) assert.ok(html.includes(`>${a.name.replace(/&/g, "&amp;").replace(/'/g, "&#39;")}</a>`), `${c.slug}: ${a.name}`);
  }
});

test("the artist index names every artist once", () => {
  const names = [...new Set(music.collections.flatMap((c) => c.artists.map((a) => a.name)))];
  const html = page("/collections/music/artists-a-to-z/");
  const items = [...bodyOf(html).matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => textOf(m[1]));
  assert.equal(items.length, names.length);
  for (const name of names) {
    const plain = name.replace(/&/g, "&amp;").replace(/'/g, "&#39;");
    assert.equal(items.filter((i) => i.startsWith(`${plain} `) || i.startsWith(`[ ${plain} ]`)).length, 1, name);
  }
});

const map = (await import("../src/_data/music/map.js")).default;
const esc = (text) => text.replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/</g, "&lt;");

test("the songs and records keep their lines, and the owner's lines word for word", () => {
  for (const [area, songsAt, recordsAt] of [["intl", "songs", "records"], ["br", "brazilian-songs", "brazilian-records"]]) {
    const songs = music.songs.filter((s) => map.areaOf(s.artist) === area);
    const records = map.recordsByYearIn[area];
    for (const [prefix, lang] of [["", "en"], ["/pt", "pt"]]) {
      const songsPage = page(`${prefix}/collections/music/${songsAt}/`);
      assert.equal([...songsPage.matchAll(/<li>“/g)].length, songs.length, `${prefix} ${songsAt}`);
      // the owner's lines, in the language the owner wrote them in
      for (const s of songs.filter((s) => s.owner)) {
        if ((s.owner === true ? "en" : s.owner) === lang) assert.ok(songsPage.includes(esc(s.note[lang])), s.title);
      }
      const recordsPage = page(`${prefix}/collections/music/${recordsAt}/`);
      const years = [...recordsPage.matchAll(/<tr><td class="quiet">(\d{4})<\/td>/g)].map((m) => Number(m[1]));
      assert.equal(years.length, records.length, `${prefix} ${recordsAt}`);
      assert.deepEqual(years, [...years].sort((a, b) => a - b), "records in order of year");
      for (const r of records.filter((r) => r.owner === lang)) assert.ok(recordsPage.includes(esc(r.note[lang])), r.title);
    }
  }
  // the nine lines the owner gave for the international songs
  assert.equal(music.songs.filter((s) => s.owner === true).length, 9);
});

test("the owner's Portuguese lines appear word for word on every Brazilian page that shows them", () => {
  const OWNER = [
    "é interessante ouvir o emo ganhar sotaques e referências que não dependem mais de uma cidade americana.",
    "talvez uma das poucas músicas que ficam mais interessantes conforme a gente muda de ideia.",
    "uma apresentação pessoal que acaba dizendo muito mais sobre um país inteiro.",
    "uma música inteira construída ao redor de detalhes aparentemente pequenos.",
    "um disco que parece desconfiar de praticamente todas as respostas prontas.",
    "uma boa demonstração de que tradição e experimentação não precisam ser opostas.",
    "impressionante como uma composição tão delicada consegue ser tão dura.",
    "um daqueles discos que tornam difícil explicar a música brasileira usando apenas um gênero.",
  ];
  const lines = [];
  for (const c of music.collections) for (const a of c.artists) if (a.owner === "pt") lines.push([a.line.pt, `/pt/collections/music/${c.slug}/`]);
  for (const d of music.discographies) for (const s of d.sections) for (const r of s.releases) if (r.owner === "pt") lines.push([r.line.pt, `/pt/collections/${d.slug}/`]);
  for (const r of music.records) if (r.owner === "pt") lines.push([r.note.pt, "/pt/collections/music/brazilian-records/"]);
  for (const s of music.songs) if (s.owner === "pt") lines.push([s.note.pt, "/pt/collections/music/brazilian-songs/"]);
  for (const text of OWNER) assert.ok(lines.some(([line]) => line === text), `missing: ${text}`);
  for (const [line, url] of lines) assert.ok(page(url).includes(esc(line)), `${url}: ${line}`);
});

test("the music page splits its collections, lists and discographies by area, with real counts", () => {
  for (const [prefix, words] of [["", ["Brazilian collections", "Brazilian discographies"]], ["/pt", ["coleções brasileiras", "discografias brasileiras"]]]) {
    const html = page(`${prefix}/collections/music/`);
    for (const w of words) assert.ok(html.includes(`<h3>${w}</h3>`), w);
    for (const c of music.collections) assert.ok(html.includes(`${prefix}/collections/music/${c.slug}/`), c.slug);
    for (const d of music.discographies) assert.ok(html.includes(`${prefix}/collections/${d.slug}/`), d.slug);
    for (const area of ["intl", "br"]) {
      const n = map.countsIn[area];
      assert.ok(n.collections > 0 && n.records > 0 && n.songs > 0 && n.discographies > 0, area);
      const list = area === "br" ? "brazilian-records/" : "records/";
      assert.match(html, new RegExp(`collections/music/${list}">[^<]+</a>\\s*<small>${n.records} `), `${prefix} ${area} records`);
    }
  }
  // every collection, record and song is in exactly one area
  assert.equal(map.countsIn.intl.collections + map.countsIn.br.collections, music.collections.length);
  assert.equal(map.countsIn.intl.records + map.countsIn.br.records, music.records.length);
  assert.equal(map.countsIn.intl.songs + map.countsIn.br.songs, music.songs.length);
});

// ---- cinema: every count, list and mark comes from src/_data/cinema/

const cinema = {
  works: (await import("../src/_data/cinema/works.js")).default,
  collections: (await import("../src/_data/cinema/collections.js")).default,
  filmographies: (await import("../src/_data/cinema/filmographies.js")).default,
  pages: (await import("../src/_data/cinema/pages.js")).default,
  map: (await import("../src/_data/cinema/map.js")).default,
};
const cinemaPages = pages.map(urlOf).filter((u) => /^(\/pt)?\/collections\/(cinema\/|[^/]+\/$)/.test(u) && !/\/collections\/(music\/|hiroshi)/.test(u))
  .filter((u) => u.includes("/cinema/") || cinema.filmographies.some((f) => u.endsWith(`/collections/${f.slug}/`)));

test("the cinema data holds together: one entry per work, every reference resolves", () => {
  const ids = cinema.works.map((w) => w.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate work ids");
  assert.equal(new Set(cinema.works.map((w) => w.wd)).size, ids.length, "two entries for one Wikidata item");
  for (const w of cinema.works) {
    assert.match(w.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, w.id);
    assert.ok(["film", "short", "series", "miniseries"].includes(w.format), w.id);
    assert.ok(Number.isInteger(w.year) && w.year >= 1888 && w.year <= 2026, `${w.id}: ${w.year}`);
    assert.ok(w.by?.length, `${w.id}: by`);
    assert.ok(w.lbx || /^(tv|movie)\/\d+$/.test(w.tmdb), `${w.id}: no Letterboxd or TMDB id`);
    assert.ok(!(w.seen && w.watchlist), `${w.id}: seen and on the watchlist`);
    assert.equal(w.rating, undefined, `${w.id}: a rating must never be stored`);
    if (w.note) assert.ok(w.note.en && w.note.pt, `${w.id}: note in both languages`);
    // credits: "by" is the director unless the work says its people created it; a co-director apart
    assert.ok(w.credit === undefined || w.credit === "created", `${w.id}: credit ${w.credit}`);
    if (w.co) assert.ok(w.co.length && w.co.every((n) => !w.by.includes(n)), `${w.id}: co-director also in by`);
    // dates: made, first shown and in cinemas, in that order; the year is the first showing, or the making when no showing is known
    const ds = [w.made, w.shown, w.released].filter((y) => y !== undefined);
    assert.deepEqual(ds, [...ds].sort((a, b) => a - b), `${w.id}: dates out of order`);
    if (w.shown) assert.equal(w.year, w.shown, `${w.id}: the year is the first showing`);
    else if (w.made) assert.equal(w.year, w.made, `${w.id}: the year is the making`);
    if (w.released) assert.ok(w.released > w.year, `${w.id}: a release in the same year needs no date`);
  }
  for (const c of cinema.collections) for (const e of c.works) assert.ok(cinema.map.byId[e.id], `${c.slug}: ${e.id}`);
  for (const f of cinema.filmographies) for (const s of f.sections) for (const e of s.works) assert.ok(cinema.map.byId[e.id], `${f.slug}: ${e.id}`);
  for (const id of cinema.pages.specials) assert.ok(cinema.map.byId[id], id);
});

test("credits and dates read the same in collections, filmographies and film pages", () => {
  const byId = cinema.map.byId;
  // created, not directed; a co-director named as one; production apart from release
  assert.match(page("/collections/cinema/stories-in-episodes/"), /Over the Garden Wall<\/a> <small>2014 · created by Patrick McHale/);
  assert.match(page("/pt/collections/cinema/stories-in-episodes/"), /O Segredo Além do Jardim<\/a> <small>2014 · criação de Patrick McHale/);
  assert.match(page("/collections/cinema/over-the-garden-wall/"), /miniseries · 2014 · created by Patrick McHale/);
  assert.match(page("/collections/cinema/another-kind-of-animation/"), /Tokyo Godfathers<\/a> <small>2003 · by Satoshi Kon, co-directed by Shōgo Furuya/);
  assert.match(page("/pt/collections/cinema/another-kind-of-animation/"), /Tokyo Godfathers<\/a> <small>2003 · de Satoshi Kon, codireção de Shōgo Furuya/);
  assert.match(page("/collections/cinema/made-in-brazil/"), /A Hora da Estrela<\/a> <small>premiered 1985, in cinemas 1986 · by Suzana Amaral/);
  assert.match(page("/pt/collections/cinema/made-in-brazil/"), /A Hora da Estrela<\/a> <small>estreou em 1985, nos cinemas em 1986 · de Suzana Amaral/);
  assert.match(page("/collections/eduardo-coutinho/"), /made 2000, in cinemas 2001\./);
  assert.match(page("/pt/collections/eduardo-coutinho/"), /feito em 2000, nos cinemas em 2001\./);
  assert.equal(byId["babilonia-2000"].year, 2000);
  assert.deepEqual(byId["tokyo-godfathers"].by, ["Satoshi Kon"]);
});

test("every cinema page is built in both languages, at addresses apart from the music pages", () => {
  const urls = new Set(pages.map(urlOf));
  const expected = ["/collections/cinema/", ...cinema.map.parts.en.map((p) => `/collections/cinema/a-to-z/${p.url}`), "/collections/cinema/worth-revisiting/", "/collections/cinema/watchlist/",
    ...cinema.collections.map((c) => `/collections/cinema/${c.slug}/`),
    ...cinema.pages.specials.map((id) => `/collections/cinema/${id}/`),
    ...cinema.filmographies.map((f) => `/collections/${f.slug}/`),
    ...cinema.pages.connections, ...cinema.pages.garden];
  for (const u of expected) {
    assert.ok(urls.has(u), u);
    assert.ok(urls.has(`/pt${u}`), `/pt${u}`);
  }
  const musicSlugs = new Set(music.discographies.map((d) => d.slug));
  for (const f of cinema.filmographies) assert.ok(!musicSlugs.has(f.slug), `${f.slug} is also a discography`);
  // a cinema collection with a music collection's name keeps its own trail
  for (const c of cinema.collections.filter((c) => music.collections.some((m) => m.slug === c.slug))) {
    assert.match(page(`/collections/cinema/${c.slug}/`), /<a href="\/collections\/cinema\/">cinema<\/a> \//, c.slug);
    assert.match(page(`/pt/collections/cinema/${c.slug}/`), /<a href="\/pt\/collections\/cinema\/">cinema<\/a> \//, c.slug);
  }
});

test("the cinema pages count what is really there", () => {
  const n = cinema.map.counts;
  assert.equal(n.works, cinema.works.length);
  assert.equal(n.seen, cinema.works.filter((w) => w.seen).length);
  const meta = (url) => textOf(page(url).match(/<p class="meta meta-line">([\s\S]*?)<\/p>/)[1]);
  assert.equal(meta("/collections/cinema/"), `${cinema.collections.length} collections · ${cinema.works.length} works · ${n.seen} seen · ${cinema.filmographies.length} filmographies`);
  for (const c of cinema.collections) {
    // every entry is on the page, grouped or not
    for (const prefix of ["", "/pt"]) assert.equal([...bodyOf(page(`${prefix}/collections/cinema/${c.slug}/`)).matchAll(/<li><a href=/g)].length, c.works.length, `${prefix} ${c.slug}: entries shown`);
    assert.match(meta(`/collections/cinema/${c.slug}/`), new RegExp(`^a film collection · ${c.works.length} works? · planted`), c.slug);
    assert.match(meta(`/pt/collections/cinema/${c.slug}/`), new RegExp(`^uma coleção de cinema · ${c.works.length} obras? · plantada`), c.slug);
  }
  for (const f of cinema.filmographies) {
    const html = page(`/collections/${f.slug}/`);
    const rows = [...html.matchAll(/<tr><td class="quiet">\d{4}<\/td>/g)].length;
    assert.equal(rows, f.sections.reduce((k, s) => k + s.works.length, 0), f.slug);
    const seen = f.sections.flatMap((s) => s.works).filter((e) => cinema.map.byId[e.id].seen).length;
    if (seen) assert.match(meta(`/collections/${f.slug}/`), new RegExp(` ${seen} seen · `), f.slug);
    else assert.doesNotMatch(meta(`/collections/${f.slug}/`), / seen /, f.slug);
  }
  // the a-to-z names every work once, in each language, across its pages
  for (const [prefix, code] of [["", "en"], ["/pt", "pt"]]) {
    const html = cinema.map.parts[code].map((p) => bodyOf(page(`${prefix}/collections/cinema/a-to-z/${p.url}`))).join("");
    assert.equal([...html.matchAll(/<li><a href=/g)].length, cinema.works.length, `${prefix} a-to-z`);
    for (const w of cinema.works) assert.ok(html.includes(`>${esc(cinema.map.nameOf(w, code)).replace(/"/g, "&quot;")}</a>`), `${prefix} ${w.id}`);
  }
});

test("a work is marked seen only where the export says so, and no rating ever shows", () => {
  for (const url of cinemaPages) {
    const html = page(url);
    const text = textOf(html);
    assert.doesNotMatch(text, /★|☆|\b\d(\.5)?\s*\/\s*5\b|\b(rated|rating|avaliação|nota) \d(\.5)?\s*(stars?|estrelas?|\/)/i, url);
    assert.doesNotMatch(html, /boxd\.it|letterboxd\.com\/(?!film\/|director\/)/i, `${url}: a Letterboxd link to anything but a film or a director (a profile, a diary, a list)`);
  }
  for (const c of cinema.collections) {
    const html = page(`/collections/cinema/${c.slug}/`);
    const marks = [...html.matchAll(/<b>seen<\/b>/g)].length;
    assert.equal(marks, c.works.filter((e) => cinema.map.byId[e.id].seen).length, c.slug);
    const wl = [...html.matchAll(/<b>on the watchlist<\/b>/g)].length;
    assert.equal(wl, c.works.filter((e) => cinema.map.byId[e.id].watchlist).length, c.slug);
  }
});

test("the owner's cinema lines appear word for word", () => {
  const OWNER = {
    "bridge-to-terabithia": "a children's film that understands childhood better than most films made for adults.",
    "dead-poets-society": "there are worse things a film could do than make someone curious about poetry.",
    "stand-by-me": "nothing particularly extraordinary happens, until you realize how extraordinary it all was.",
    "the-perks-of-being-a-wallflower": "a film about belonging without quite knowing where you belong.",
    "where-the-wild-things-are": "childhood isn't always gentle. i'm glad this film understands that.",
    "over-the-garden-wall": "ten episodes, an entire autumn.",
    "donnie-darko": "understanding everything would probably make it less interesting.",
    "fallen-angels": "loneliness has rarely looked this good.",
    "all-about-lily-chou-chou": "the internet, adolescence and music, tangled together before any of us quite understood what that meant.",
    whiplash: "an excellent film about a rather terrible idea of excellence.",
    "perfect-blue": "increasingly uncomfortable to watch in an age where everyone has an online identity.",
    "there-will-be-blood": "an impressive amount of human unpleasantness in one very good film.",
    ratatouille: "a surprisingly convincing argument for making things simply because you love making them.",
    "jurassic-park": "dinosaurs. sometimes that's a perfectly sufficient reason.",
    "deus-e-o-diabo-na-terra-do-sol": "a film that makes the landscape feel as important as the people inhabiting it.",
    "neon-genesis-evangelion": "came for the giant robots. there were a few other things involved, apparently.",
  };
  for (const [id, line] of Object.entries(OWNER)) {
    const w = cinema.map.byId[id];
    assert.ok(w, id);
    assert.equal(w.note?.en, line, id);
    assert.ok(w.owner, `${id}: marked as the owner's`);
    const where = cinema.map.collectionsOf[id] || [];
    assert.ok(where.length, `${id}: in a collection`);
    assert.ok(where.some((slug) => page(`/collections/cinema/${slug}/`).includes(esc(line))), `${id}: shown in a collection`);
    // a film page's margin note is Markdown, which leaves apostrophes as they are
    if (cinema.pages.specials.includes(id)) {
      const html = page(`/collections/cinema/${id}/`);
      assert.ok([esc(line), line].some((l) => html.includes(`<p class="note">${l}</p>`)), `${id}: its page's margin note`);
    }
  }
});

// ---- games: every count, list and mark comes from src/_data/games/

const games = {
  games: (await import("../src/_data/games/games.js")).default,
  series: (await import("../src/_data/games/series.js")).default,
  collections: (await import("../src/_data/games/collections.js")).default,
  ludographies: (await import("../src/_data/games/ludographies.js")).default,
  machines: (await import("../src/_data/games/machines.js")).default,
  pages: (await import("../src/_data/games/pages.js")).default,
  map: (await import("../src/_data/games/map.js")).default,
  words: (await import("../src/_data/i18n.js")).default.en,
};
const gamesPages = pages.map(urlOf).filter((u) => u.includes("/collections/games/") || games.ludographies.some((l) => u.endsWith(`/collections/${l.slug}/`)));
const PLATFORM_KINDS = ["home console", "handheld", "hybrid console", "home computer", "pc", "handheld pc", "add-on", "accessory", "remote play device", "arcade system"];

test("the games data holds together: one entry per game, every reference resolves", () => {
  const ids = games.games.map((g) => g.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate game ids");
  const wds = games.games.filter((g) => g.wd).map((g) => g.wd);
  assert.equal(new Set(wds).size, wds.length, "two entries for one Wikidata item");
  for (const g of games.games) {
    assert.match(g.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, g.id);
    assert.ok(g.title, `${g.id}: title`);
    // a game not released yet has no year; every other game has the year of its first release
    if (g.year === undefined) assert.ok(["announced", "cancelled", "prototype"].includes(g.status), `${g.id}: no year, yet ${g.status || "released"}`);
    else assert.ok(Number.isInteger(g.year) && g.year >= 1950 && g.year <= 2026, `${g.id}: year ${g.year}`);
    if (g.full !== undefined) assert.ok(Number.isInteger(g.full) && g.full > g.year && g.full <= 2026, `${g.id}: full release ${g.full}`);
    assert.ok((g.on?.length || ["cancelled", "announced", "prototype"].includes(g.status) || g.form === "mod") && g.dev?.length, `${g.id}: platforms and developer`);
    assert.ok(g.wiki || g.link, `${g.id}: somewhere to read about it`);
    if (g.link) assert.match(g.link, /^https:\/\/[^\s@]+$/, `${g.id}: link`);
    if (g.wiki) assert.doesNotMatch(g.wiki, /^https?:|\s/, `${g.id}: wiki is an article's name`);
    if (g.form) assert.ok(Object.keys(games.words.gameForms).includes(g.form), `${g.id}: form ${g.form}`);
    if (g.status) assert.ok(Object.keys(games.words.gameStatus).includes(g.status), `${g.id}: status ${g.status}`);
    if (g.of) assert.ok(games.map.byId[g.of], `${g.id}: of ${g.of}`);
    if (g.note) assert.ok(g.note.en && g.note.pt, `${g.id}: note in both languages`);
    // nothing about playing: no hours, no scores, no "finished"
    for (const k of ["hours", "rating", "score", "played", "finished", "owned", "fav"]) assert.equal(g[k], undefined, `${g.id}: ${k} must never be stored`);
  }
  for (const s of games.series) {
    assert.ok(s.title && Number.isInteger(s.from) && s.by?.length, `series ${s.id}`);
    if (s.sections) {
      assert.ok(s.scope?.en && s.scope?.pt, `series ${s.id}: scope`);
      // a game sits in one section of a series only: remakes, remasters and originals are never mixed
      const rows = s.sections.flatMap((sec) => sec.works.map((e) => e.id));
      assert.equal(new Set(rows).size, rows.length, `series ${s.id}: a game in two sections`);
      for (const sec of s.sections) for (const e of sec.works) {
        const g = games.map.byId[e.id];
        assert.ok(g, `series ${s.id}: ${e.id}`);
        const want = { remakes: "remake", remasters: "remaster", expansions: "expansion", compilations: "compilation", ports: "port" }[sec.kind];
        if (want) assert.equal(g.form, want, `series ${s.id}: ${e.id} in ${sec.kind}`);
        if (sec.kind === "main" || sec.kind === "spin-offs") assert.ok(!["remake", "remaster", "expansion", "compilation", "port"].includes(g.form), `series ${s.id}: ${e.id} (${g.form}) in ${sec.kind}`);
        if (sec.kind === "cancelled") assert.equal(g.status, "cancelled", `series ${s.id}: ${e.id}`);
      }
    }
  }
  for (const c of games.collections) for (const e of c.entries) assert.ok(e.series ? games.map.seriesById[e.series] : games.map.byId[e.id], `${c.slug}: ${e.id || e.series}`);
  const roles = { person: ["directed", "designed", "created", "wrote", "produced", "programmed", "music", "other"], studio: ["developed", "co-developed", "ported", "published", "other"], composer: ["music", "other"] };
  for (const l of games.ludographies) {
    assert.ok(l.scope?.en && l.scope?.pt, `${l.slug}: scope`);
    for (const sec of l.sections) {
      assert.ok(roles[l.kind].includes(sec.kind), `${l.slug}: ${sec.kind} for a ${l.kind}`);
      for (const e of sec.works) assert.ok(games.map.byId[e.id], `${l.slug}: ${e.id}`);
    }
  }
  for (const m of games.machines) for (const p of m.platforms) {
    assert.ok(PLATFORM_KINDS.includes(p.kind), `${m.slug}: ${p.id}: ${p.kind}`);
    for (const id of p.games) assert.ok(games.map.byId[id], `${m.slug}: ${p.id}: ${id}`);
  }
  for (const id of games.pages.specials) assert.ok(games.map.byId[id], id);
});

test("every games page is built in both languages, and none is too heavy", () => {
  const urls = new Set(pages.map(urlOf));
  const expected = ["/collections/games/", ...games.map.parts.en.map((p) => `/collections/games/a-to-z/${p.url}`), "/collections/games/machines/",
    ...games.collections.map((c) => `/collections/games/${c.slug}/`),
    ...games.pages.specials.map((id) => `/collections/games/${id}/`),
    ...games.pages.seriesPages.map((id) => `/collections/games/series/${id}/`),
    ...games.ludographies.map((l) => `/collections/${l.slug}/`),
    ...games.machines.map((m) => `/collections/games/machines/${m.slug}/`),
    ...games.pages.connections, ...games.pages.garden];
  for (const u of expected) {
    assert.ok(urls.has(u), u);
    assert.ok(urls.has(`/pt${u}`), `/pt${u}`);
  }
  const elsewhere = new Set([...music.discographies.map((d) => d.slug), ...cinema.filmographies.map((f) => f.slug)]);
  for (const l of games.ludographies) assert.ok(!elsewhere.has(l.slug), `${l.slug} is also a discography or a filmography`);
  // the branches take some 190–225 kB of every page (design v2): the whole page keeps to the site's limit, and what the
  // page itself holds, without the branches, stays small
  for (const u of gamesPages) {
    const html = page(u);
    const own = html.replace(/<svg class="band[\s\S]*?<\/svg>/g, "");
    assert.ok(Buffer.byteLength(html) < 300_000, `${u} is ${Buffer.byteLength(html)} bytes`);
    assert.ok(Buffer.byteLength(own) < 100_000, `${u} holds ${Buffer.byteLength(own)} bytes besides the branches`);
  }
});

test("the games pages count what is really there", () => {
  const n = games.map.counts;
  const meta = (url) => textOf(page(url).match(/<p class="meta meta-line">([\s\S]*?)<\/p>/)[1]);
  const plural = (k, one, many) => `${k} ${k === 1 ? one : many}`;
  assert.equal(meta("/collections/games/"), `${plural(games.collections.length, "collection", "collections")} · ${plural(games.games.length, "game", "games")} · ${plural(games.ludographies.length, "ludography", "ludographies")} · ${plural(n.machines, "machine", "machines")}`);
  for (const c of games.collections) {
    for (const prefix of ["", "/pt"]) assert.equal([...bodyOf(page(`${prefix}/collections/games/${c.slug}/`)).matchAll(/<li><a href=/g)].length, c.entries.length, `${prefix} ${c.slug}: entries shown`);
    assert.match(meta(`/collections/games/${c.slug}/`), new RegExp(`^a game collection · ${c.entries.length} entr(y|ies) · planted`), c.slug);
    assert.match(meta(`/pt/collections/games/${c.slug}/`), new RegExp(`^uma coleção de jogos · ${c.entries.length} entradas? · plantada`), c.slug);
  }
  for (const l of games.ludographies) {
    const rows = [...page(`/collections/${l.slug}/`).matchAll(/<tr><td class="quiet">(?:\d{4}|—)<\/td>/g)].length;
    assert.equal(rows, games.map.rowCount(l.sections), l.slug);
  }
  for (const id of games.pages.seriesPages) {
    const rows = [...page(`/collections/games/series/${id}/`).matchAll(/<tr><td class="quiet">(?:\d{4}|—)<\/td>/g)].length;
    assert.equal(rows, games.map.rowCount(games.map.seriesById[id].sections), id);
  }
  // the a-to-z names every game once, in each language, across its pages
  for (const [prefix, code] of [["", "en"], ["/pt", "pt"]]) {
    const html = games.map.parts[code].map((p) => bodyOf(page(`${prefix}/collections/games/a-to-z/${p.url}`))).join("");
    assert.equal([...html.matchAll(/<li><a href=/g)].length, games.games.length, `${prefix} a-to-z`);
    for (const g of games.games) assert.ok(html.includes(`>${esc(games.map.nameOf(g, code)).replace(/"/g, "&quot;")}</a>`), `${prefix} ${g.id}`);
  }
});

test("only the owner's favourites are marked, and nothing claims a game was played or owned", () => {
  const favs = new Set(games.pages.favourites.games);
  const favSeries = new Set(games.pages.favourites.series);
  for (const c of games.collections) {
    for (const [prefix, word] of [["", "favourite"], ["/pt", "favorito"]]) {
      const marks = [...page(`${prefix}/collections/games/${c.slug}/`).matchAll(new RegExp(`<b>${word}</b>`, "g"))].length;
      assert.equal(marks, c.entries.filter((e) => (e.series ? favSeries.has(e.series) : favs.has(e.id))).length, `${prefix} ${c.slug}`);
    }
  }
  for (const url of gamesPages) {
    // the references keep their sources' own titles ("Deals that shook the industry: 9/10")
    const text = textOf(page(url).replace(/<ol class="refs">[\s\S]*?<\/ol>/g, ""));
    assert.doesNotMatch(text, /★|☆|\b\d+(\.\d)?\s*\/\s*(5|10|100)\b|(?<!\bno )\bhours played\b|(?<!\bsem )\bhoras jogadas\b|\bachievements? unlocked\b|\btattoo|\btatuage/i, url);
    assert.doesNotMatch(text, /\bI (played|finished|beat|own|owned|bought)\b|\b(joguei|terminei|zerei|comprei|tenho o|tenho a)\b/i, `${url}: a claim about the owner's playing or owning`);
  }
});

test("the owner's game lines appear word for word", () => {
  const OWNER = {
    games: {
      "dark-souls": "a game that understands the difference between being alone and being lonely.",
      cuphead: "decades of animation history disguised as a very effective way to lose your patience.",
      "red-dead-redemption-2": "sometimes the best thing to do in this game is nothing at all.",
      "blue-prince": "a good reminder that getting lost can be the point.",
      minecraft: "a surprisingly convincing argument for giving people tools instead of instructions.",
      "outer-wilds": "knowledge is the only upgrade that really matters.",
      "disco-elysium": "finally, a role-playing game where thinking too much is an actual mechanic.",
    },
    series: {
      "resident-evil": "apparently, being a police officer requires an unreasonable amount of puzzle-solving.",
      "little-nightmares": "childhood fears, with considerably better art direction.",
      "final-fantasy": "a series that keeps reinventing what its own name means.",
      "the-legend-of-zelda": "curiosity is probably the most useful item in the inventory.",
      "silent-hill": "a town that seems to know considerably more about its visitors than it should.",
    },
  };
  const shown = (html, line) => [esc(line), line].some((l) => html.includes(l));
  for (const [id, line] of Object.entries(OWNER.games)) {
    const g = games.map.byId[id];
    assert.ok(g, id);
    assert.equal(g.note?.en, line, id);
    assert.ok(g.owner, `${id}: marked as the owner's`);
    const where = games.map.collectionsOf[id] || [];
    assert.ok(where.some((slug) => shown(page(`/collections/games/${slug}/`), line)), `${id}: shown in a collection`);
    if (games.pages.specials.includes(id)) assert.ok([esc(line), line].some((l) => page(`/collections/games/${id}/`).includes(`<p class="note">${l}</p>`)), `${id}: its page's margin note`);
  }
  for (const [id, line] of Object.entries(OWNER.series)) {
    const s = games.map.seriesById[id];
    assert.ok(s, id);
    assert.equal(s.note?.en, line, id);
    assert.ok(s.owner, `${id}: marked as the owner's`);
    assert.ok([esc(line), line].some((l) => page(`/collections/games/series/${id}/`).includes(`<p class="note">${l}</p>`)), `series ${id}: its page's margin note`);
  }
  // no other line claims to be the owner's
  for (const g of games.games) if (g.owner) assert.ok(OWNER.games[g.id], `${g.id}: owner mark`);
  for (const s of games.series) if (s.owner) assert.ok(OWNER.series[s.id], `series ${s.id}: owner mark`);
});

test("made in brazil lists only games developed in Brazil", () => {
  const c = games.collections.find((x) => x.slug === "made-in-brazil");
  assert.ok(c);
  for (const e of c.entries) if (e.id) assert.ok(games.map.byId[e.id].br, `${e.id}: not marked as developed in Brazil`);
});

// Refrain's own sentences carry no exclamation marks; an official title or a
// studio's name keeps the one it has, and is never shortened to lose it.
test("official names keep their punctuation, and only they carry exclamation marks", () => {
  const TITLES = {
    "brain-age-train-your-brain-in-minutes-a-day": "Brain Age: Train Your Brain in Minutes a Day!",
    "commander-keen-in-goodbye-galaxy": "Commander Keen in Goodbye, Galaxy!",
    "hyperspace-delivery-boy": "Hyperspace Delivery Boy!",
    pitfall: "Pitfall!",
    "punch-out": "Punch-Out!!",
    "warioware-snapped": "WarioWare: Snapped!",
  };
  for (const [id, title] of Object.entries(TITLES)) assert.equal(games.map.byId[id]?.title, title, id);
  assert.ok(games.map.byId["shining-the-holy-ark"].dev.includes("Sonic! Software Planning"));
  // titles named in the texts that are not games of the collection: a new one is added here once its punctuation is checked
  const ELSEWHERE = ["Blame!", "Destroy All Humans! 2", "Get a Horse!", "Let’s Go, Pikachu! and Let’s Go, Eevee!", "M! Games", "Panic at Multiverse High!", "Ryū ga Gotoku Kenzan!", "Swing You Sinners!", "The Cuphead Show!", "Tomba! 2"];
  // somebody else's words, quoted
  const QUOTED = ["no more zombies!", "chega de zumbis!", "not puzzles!", "não de quebra-cabeças!"];
  const plain = (s) => textOf(s).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const official = [...new Set([...ELSEWHERE, ...QUOTED, ...games.games.flatMap((g) => [g.title, g.original, g.pt, ...g.dev, ...(g.pub || [])]), ...games.series.flatMap((s) => [s.title, s.original, s.pt])])]
    .filter((n) => n?.includes("!")).sort((a, b) => b.length - a.length);
  for (const url of [...gamesPages, ...games.pages.garden, ...games.pages.garden.map((u) => `/pt${u}`)]) {
    // the references keep their sources' own titles
    let text = plain(page(url).replace(/<ol class="refs">[\s\S]*?<\/ol>/g, ""));
    for (const name of official) text = text.replaceAll(name, "");
    assert.equal(text.match(/.{0,60}!.{0,20}/)?.[0], undefined, `${url}: an exclamation mark outside an official name`);
  }
});

// "sup + sup" in CSS ignores the text between two citations, so it once drew a
// comma before any citation that had another one earlier in its paragraph.
test("a comma stands only between citations with nothing between them, in both languages", () => {
  const css = read(join(SITE, "style.css"));
  assert.match(css, /sup\.next::before\s*\{\s*content: ",";/);
  assert.doesNotMatch(css, /sup\s*[+~]\s*sup/);
  const marks = { en: 0, pt: 0 };
  for (const file of pages) {
    const url = urlOf(file);
    const html = read(file);
    let end = -1;
    for (const m of html.matchAll(/<sup( class="next")?><a href="#r(\d+)">(\d+)<\/a><\/sup>/g)) {
      const inside = end < 0 ? "start" : html.slice(end, m.index);
      assert.ok(inside === "" || inside.replace(/&nbsp;/g, " ").trim() !== "", `${url}: a space alone before citation ${m[3]}`);
      assert.equal(Boolean(m[1]), inside === "", `${url}: citation ${m[3]}, after ${JSON.stringify(inside.slice(-40))}`);
      assert.equal(m[2], m[3], `${url}: citation ${m[3]} leads to r${m[2]}`);
      if (m[1]) marks[isPt(url) ? "pt" : "en"]++;
      end = m.index + m[0].length;
    }
    assert.equal((html.match(/<sup\b/g) || []).length, (html.match(/<sup(?: class="next")?><a href="#r/g) || []).length, `${url}: a <sup> that is not a citation`);
  }
  assert.ok(marks.en > 0 && marks.pt > 0, "no citations side by side were found");
});

// ---- art: every list, count and link comes from src/_data/art/

const art = {
  artists: (await import("../src/_data/art/artists.js")).default,
  works: (await import("../src/_data/art/works.js")).default,
  collections: (await import("../src/_data/art/collections.js")).default,
  catalogues: (await import("../src/_data/art/catalogues.js")).default,
  pages: (await import("../src/_data/art/pages.js")).default,
  map: (await import("../src/_data/art/map.js")).default,
  forms: (await import("../src/_data/i18n.js")).default.en.artForms,
};
const artPages = pages.map(urlOf).filter((u) => /^(\/pt)?\/collections\/art\//.test(u));
const entriesIn = (list) => list.flatMap((x) => (x.sections ? x.sections.flatMap((s) => s.entries) : x.entries));
const plainKey = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

test("the art data holds together: one entry per work, every reference resolves, both languages", () => {
  for (const list of [art.works.map((w) => w.id), art.artists.map((a) => a.id), art.works.map((w) => `${w.by[0]} ${plainKey(w.title.original)}`), art.works.map((w) => `${w.by[0]} ${plainKey(w.title.en)}`), art.works.map((w) => `${w.by[0]} ${plainKey(w.title.pt)}`)]) {
    assert.equal(new Set(list).size, list.length, "a duplicate work or artist");
  }
  for (const w of art.works) {
    assert.match(w.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, w.id);
    for (const id of w.by) assert.ok(art.map.artistById[id], `${w.id}: ${id}`);
    assert.ok(art.forms[w.form], `${w.id}: form ${w.form}`);
    // what it is agrees with how it was made: a pastel is not a print
    assert.equal(w.form === "pastel", /pastel/i.test(w.medium.en), `${w.id}: ${w.form}, ${w.medium.en}`);
    for (const [name, value] of [["title", w.title], ["date", w.date], ["medium", w.medium], ["holder", w.holder]]) if (value) assert.ok(value.en && value.pt, `${w.id}: ${name} in both languages`);
    assert.ok(w.title.original && w.title.originalLang, `${w.id}: original title and its language`);
    assert.equal(unsoundExternalLink(w.url), null, w.id);
    // nothing personal: the owner has given no marks or lines for this area
    for (const k of ["owner", "fav", "seen", "rating"]) assert.equal(w[k], undefined, `${w.id}: ${k}`);
  }
  for (const e of [...entriesIn(art.collections), ...entriesIn(art.catalogues)]) {
    assert.ok(art.map.byId[e.id], e.id);
    assert.ok(e.line.en && e.line.pt, `${e.id}: a line in both languages`);
  }
  const used = new Set([...entriesIn(art.collections), ...entriesIn(art.catalogues)].map((e) => e.id));
  for (const w of art.works) assert.ok(used.has(w.id), `${w.id} is listed nowhere`);
  for (const c of art.catalogues) for (const e of entriesIn([c])) assert.deepEqual(art.map.byId[e.id].by, [c.artist], `${c.artist}: ${e.id}`);
});

test("every art page is built in both languages, and counts what it holds", () => {
  const expected = ["/collections/art/", ...art.collections.map((c) => `/collections/art/${c.slug}/`), ...art.catalogues.map((c) => `/collections/art/artists/${c.artist}/`), ...art.pages.works.map((id) => `/collections/art/works/${id}/`)];
  for (const [prefix, code] of [["", "en"], ["/pt", "pt"]]) {
    assert.deepEqual(artPages.filter((u) => isPt(u) === (code === "pt")).sort(), expected.map((u) => prefix + u).sort());
    for (const c of art.collections) {
      const html = page(`${prefix}/collections/art/${c.slug}/`);
      assert.equal([...bodyOf(html).matchAll(/<li><a href=/g)].length, c.entries.length, `${prefix} ${c.slug}`);
    }
    for (const c of art.catalogues) {
      const html = page(`${prefix}/collections/art/artists/${c.artist}/`);
      assert.equal([...bodyOf(html).matchAll(/<li><a href=/g)].length, art.map.sizeOf(c), `${prefix} ${c.artist}`);
    }
    for (const id of art.pages.works) assert.ok(textOf(page(`${prefix}/collections/art/works/${id}/`)).includes(art.map.byId[id].title[code]), `${prefix} ${id}`);
  }
});

// a citation leads to a reference on the same page, and no reference is left uncited
test("the art pages' citations and references match", () => {
  for (const url of artPages) {
    const html = page(url);
    const cited = new Set([...html.matchAll(/<sup(?: class="next")?><a href="#r(\d+)">/g)].map((m) => Number(m[1])));
    const listed = [...html.matchAll(/<li id="r(\d+)">/g)].map((m) => Number(m[1]));
    assert.deepEqual([...cited].sort((a, b) => a - b), listed, url);
  }
});

test("the art pages show no images, keep to the weight in bytes, and mark nothing as the owner's", () => {
  for (const url of artPages) {
    const html = page(url);
    assert.doesNotMatch(html, /<(img|picture|video|iframe|object|embed)\b/i, url);
    const own = html.replace(/<svg class="band[\s\S]*?<\/svg>/g, "");
    assert.ok(Buffer.byteLength(html) < 300_000, `${url} is ${Buffer.byteLength(html)} bytes`);
    assert.ok(Buffer.byteLength(own) < 100_000, `${url} holds ${Buffer.byteLength(own)} bytes besides the branches`);
    // a title may speak in the first person (“I saw it”); the garden may not speak for its owner
    let text = textOf(bodyOf(html)).replace(/“(I saw it|eu vi)”/g, "");
    for (const w of art.works) for (const title of Object.values(w.title)) text = text.replaceAll(title, "");
    assert.doesNotMatch(text, /\b(favourite|favorito)\b|\b(I saw|I have seen|I visited|my favou?rite|eu vi|já vi|meu favorito|visitei)\b/i, url);
  }
});

// a work page's way out says where it really goes
test("a work page names the record it links to", () => {
  for (const [prefix, code] of [["", "en"], ["/pt", "pt"]]) {
    for (const id of art.pages.works) {
      const w = art.map.byId[id];
      const link = page(`${prefix}/collections/art/works/${id}/`).match(/<p class="links"><a href="([^"]+)">([\s\S]*?)<\/a><\/p>/);
      assert.ok(link, `${prefix} ${id}: the record`);
      assert.equal(link[1], w.url, `${prefix} ${id}`);
      if (w.urlLabel) assert.equal(textOf(link[2]), w.urlLabel[code], `${prefix} ${id}`);
    }
  }
});

test("the collections page leads to the art area", () => {
  for (const prefix of ["", "/pt"]) assert.ok(page(`${prefix}/collections/`).includes(`href="${prefix}/collections/art/"`), prefix);
});

// The literature area: its data is in src/_data/literature/; its pages are
// under /collections/literature/, and its selected bibliographies at
// /collections/<slug>/, like the filmographies.
const lit = {
  authors: (await import("../src/_data/literature/authors.js")).default,
  works: (await import("../src/_data/literature/works.js")).default,
  collections: (await import("../src/_data/literature/collections.js")).default,
  bibliographies: (await import("../src/_data/literature/bibliographies.js")).default,
  pages: (await import("../src/_data/literature/pages.js")).default,
  map: (await import("../src/_data/literature/map.js")).default,
  forms: (await import("../src/_data/i18n.js")).default.en.litForms,
};
const litLists = [...lit.collections, ...lit.bibliographies];
const litBibliographyUrls = lit.bibliographies.map((b) => `/collections/${b.slug}/`);
const litPages = pages.map(urlOf).filter((u) => /^(\/pt)?\/collections\/literature\//.test(u) || litBibliographyUrls.includes(u.replace(/^\/pt(?=\/)/, "")));
const DISCOVERY_ONLY = /wikipedia\.org|wikidata\.org|openlibrary\.org|goodreads\.com|amazon\.|skoob\.com|estantevirtual\.com/i;

test("the literature data holds together: one record per work and author, every reference resolves, both languages", () => {
  for (const list of [lit.works.map((w) => w.id), lit.authors.map((a) => a.id), lit.works.map((w) => `${w.by.join("+")} ${plainKey(w.title.originalLatn || w.title.original)}`)]) {
    assert.equal(new Set(list).size, list.length, "a duplicate work or author");
  }
  const sourceOk = (s, where) => {
    assert.equal(unsoundExternalLink(s.url), null, `${where}: ${s.url}`);
    assert.doesNotMatch(s.url, DISCOVERY_ONLY, `${where}: ${s.url} is for discovery, not a source`);
    assert.ok(s.title && s.site?.en && s.site?.pt, `${where}: ${s.url} needs a title and its site in both languages`);
  };
  for (const a of lit.authors) {
    assert.match(a.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, a.id);
    if (a.born && a.died) assert.ok(a.born < a.died, a.id);
  }
  for (const w of lit.works) {
    assert.match(w.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, w.id);
    for (const id of w.by) assert.ok(lit.map.authorById[id], `${w.id}: ${id}`);
    assert.ok(lit.forms[w.form], `${w.id}: form ${w.form}`);
    assert.ok(w.title.original && w.title.originalLang && w.title.en, `${w.id}: original and English titles`);
    assert.ok("pt" in w.title, `${w.id}: a Brazilian title, or null`);
    assert.ok(Number.isInteger(w.year), `${w.id}: year`);
    assert.ok(w.date.en && w.date.pt, `${w.id}: date in both languages`);
    assert.ok(w.sources.length, `${w.id}: at least one source`);
    for (const s of w.sources) sourceOk(s, w.id);
    // a Brazilian title is a published Brazilian edition's, and says where it was read
    if (w.title.pt && w.title.pt !== w.title.original) assert.ok(w.sources.some((s) => s.supports?.includes("pt")), `${w.id}: where the Brazilian title comes from`);
    if (w.fullText) assert.equal(unsoundExternalLink(w.fullText.url), null, w.id);
    // the dates agree with the authors' lives: nothing before they were children, nothing after they died unless marked posthumous
    for (const id of w.by) {
      const a = lit.map.authorById[id];
      if (a.born && w.year > 0) assert.ok(w.year >= a.born + 8, `${w.id}: ${w.year}, ${a.name} born ${a.born}`);
      if (a.died && w.year > a.died) assert.ok(w.posthumous, `${w.id}: ${w.year}, after ${a.name} died, and not marked posthumous`);
    }
    // nothing personal: no reading marks, ratings or favourites in the data
    for (const k of ["owner", "fav", "seen", "read", "status", "rating"]) assert.equal(w[k], undefined, `${w.id}: ${k}`);
  }
  for (const l of litLists) {
    for (const r of l.references || []) sourceOk(r, l.slug);
    for (const e of lit.map.entriesOf(l)) {
      assert.ok(lit.map.byId[e.id], `${l.slug}: ${e.id}`);
      if (e.line) assert.ok(e.line.en && e.line.pt, `${l.slug}: ${e.id}: a line in both languages`);
      for (const s of e.sources || []) sourceOk(s, `${l.slug}: ${e.id}`);
    }
  }
  // a bibliography lists only its authors' works
  for (const b of lit.bibliographies) for (const e of lit.map.entriesOf(b)) assert.ok(lit.map.byId[e.id].by.every((a) => b.authors.includes(a)), `${b.slug}: ${e.id}`);
  // one home per work: no work is in two collections, and every work is listed somewhere
  const homes = lit.collections.flatMap((c) => lit.map.entriesOf(c).map((e) => e.id));
  assert.equal(new Set(homes).size, homes.length, "a work in two collections");
  const listed = new Set(litLists.flatMap((l) => lit.map.entriesOf(l).map((e) => e.id)));
  for (const w of lit.works) assert.ok(listed.has(w.id) || lit.pages.works.includes(w.id), `${w.id} is listed nowhere and has no page`);
  for (const id of lit.pages.works) assert.ok(lit.map.byId[id], `book page ${id} has no record`);
});

test("every literature page is built in both languages, and counts what it holds", () => {
  const expected = [
    "/collections/literature/",
    ...lit.collections.map((c) => `/collections/literature/${c.slug}/`),
    ...lit.pages.works.map((id) => `/collections/literature/${id}/`),
    ...lit.pages.connections,
    ...litBibliographyUrls,
  ];
  for (const [prefix, code] of [["", "en"], ["/pt", "pt"]]) {
    assert.deepEqual(litPages.filter((u) => isPt(u) === (code === "pt")).sort(), expected.map((u) => prefix + u).sort());
    for (const l of litLists) {
      const url = lit.collections.includes(l) ? `${prefix}/collections/literature/${l.slug}/` : `${prefix}/collections/${l.slug}/`;
      const html = bodyOf(page(url));
      assert.equal([...html.matchAll(/<li>(?:<a href=|<i>)/g)].length, lit.map.sizeOf(l), url);
      assert.ok(textOf(html).includes(code === "en" ? `${lit.map.sizeOf(l)} works` : `${lit.map.sizeOf(l)} obras`), `${url} counts its works`);
    }
    for (const id of lit.pages.works) {
      const w = lit.map.byId[id];
      const html = page(`${prefix}/collections/literature/${id}/`);
      assert.ok(textOf(html).includes(lit.map.titleOf(w, code === "en" ? "en" : "pt-BR")), `${prefix} ${id}: its title`);
      assert.ok(textOf(html).includes(w.date[code]), `${prefix} ${id}: its date`);
    }
  }
});

test("the literature pages' citations and references match", () => {
  for (const url of litPages) {
    const html = page(url);
    const cited = new Set([...html.matchAll(/<sup(?: class="next")?><a href="#r(\d+)">/g)].map((m) => Number(m[1])));
    const listed = [...html.matchAll(/<li id="r(\d+)">/g)].map((m) => Number(m[1]));
    assert.deepEqual([...cited].sort((a, b) => a - b), listed, url);
  }
});

test("the literature pages show no images, keep to the weight in bytes, and speak for the owner only where the owner did", () => {
  const favourite = /\/collections\/literature\/wuthering-heights\/$/;
  for (const url of litPages) {
    const html = page(url);
    assert.doesNotMatch(html, /<(img|picture|video|iframe|object|embed)\b/i, url);
    const own = html.replace(/<svg class="band[\s\S]*?<\/svg>/g, "");
    assert.ok(Buffer.byteLength(html) < 300_000, `${url} is ${Buffer.byteLength(html)} bytes`);
    assert.ok(Buffer.byteLength(own) < 100_000, `${url} holds ${Buffer.byteLength(own)} bytes besides the branches`);
    // what others said, in quotation marks, is theirs: Guillermo del Toro may call Frankenstein his favourite
    const text = textOf(bodyOf(html)).replace(/“[^”]*”/g, "“”");
    // the owner said one thing: Wuthering Heights is the favourite book. nothing else is said in the owner's name
    assert.doesNotMatch(text, /\b(I read|I've read|I have read|I reread|my favou?rite|eu li|já li|reli|meu (livro )?favorito)\b/i, url);
    if (!favourite.test(url)) assert.doesNotMatch(text, /the person who keeps this garden|quem cuida deste jardim|\bfavou?rite book\b|livro favorito/i, url);
  }
  assert.match(textOf(page("/collections/literature/wuthering-heights/")), /it’s also the favourite book of the person who keeps this garden\./);
  assert.match(textOf(page("/pt/collections/literature/wuthering-heights/")), /é também o livro favorito de quem cuida deste jardim\./);
});

test("the collections page leads to the literature area", () => {
  for (const prefix of ["", "/pt"]) assert.ok(page(`${prefix}/collections/`).includes(`href="${prefix}/collections/literature/"`), prefix);
});
