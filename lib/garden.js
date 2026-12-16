// Lists the site derives from its own pages when it is built, so that no
// index, count or connection has to be kept by hand (or can drift).

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/**
 * Reads a date written the way the pages write it: "13 dec 2026".
 * @param {string} text
 * @returns {Date | null}
 */
export function parseDate(text) {
  const m = /^(\d{1,2}) ([a-z]{3}) (\d{4})$/.exec(String(text ?? "").trim().toLowerCase());
  if (!m) return null;
  const month = MONTHS.indexOf(m[2]) >= 0 ? MONTHS.indexOf(m[2]) : MESES.indexOf(m[2]);
  if (month < 0) return null;
  return new Date(Date.UTC(Number(m[3]), month, Number(m[1])));
}

/** "13 dec 2026" in Portuguese: "13 dez 2026". */
export function ptDate(text) {
  const d = parseDate(text);
  if (!d) return text;
  return `${String(d.getUTCDate()).padStart(2, "0")} ${MESES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "13 dec 2026" → "13 dec" (or "13 dez"), for short lists. */
export function shortDate(text, lang = "en") {
  const d = parseDate(text);
  if (!d) return text;
  const months = lang === "en" ? MONTHS : MESES;
  return `${String(d.getUTCDate()).padStart(2, "0")} ${months[d.getUTCMonth()]}`;
}

const isPt = (url) => typeof url === "string" && url.startsWith("/pt/");
const inLang = (lang) => (item) => isPt(item.url) === (lang !== "en");

// letters that carry their mark in one piece, so removing accents leaves them
const PLAIN = { "ø": "o", "æ": "ae", "œ": "oe", "ł": "l", "đ": "d", "ß": "ss" };

/** The key a title sorts by: no leading definite article, no accents. */
export function sortKey(title, lang = "en") {
  const article = lang === "en" ? /^the\s+/ : /^(o|a|os|as)\s+/;
  return String(title)
    .toLowerCase()
    .replace(/[øæœłđß]/g, (c) => PLAIN[c])
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/^[^a-z0-9]+/, "")
    .replace(article, "");
}

/**
 * The archive: every published page that names its kind, grouped by letter.
 * @param {{url: string, data: any}[]} items
 * @param {string} lang  "en" or "pt-BR"
 */
export function archiveGroups(items, lang) {
  const pages = (items || [])
    .filter(inLang(lang))
    .filter((item) => item.data.kind && !item.data.eleventyExcludeFromCollections)
    .map((item) => ({ title: item.data.title, url: item.url, kind: item.data.kind, key: sortKey(item.data.title, lang) }))
    .sort((a, b) => a.key.localeCompare(b.key) || a.url.localeCompare(b.url));
  const groups = new Map();
  for (const page of pages) {
    const letter = /^[a-z]/.test(page.key) ? page.key[0] : "#";
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(page);
  }
  // "#" first, then a to z
  return [...groups].sort(([a], [b]) => (a < b ? -1 : 1)).map(([letter, list]) => ({ letter, pages: list }));
}

// The archive is split so that no page of it grows with the garden: a page
// per letter, and a letter in numbered parts of no more than this many.
export const ARCHIVE_PART = 200;

const LANGS = ["en", "pt-BR"];
const letterId = (letter) => (letter === "#" ? "num" : letter);
const byId = (items, lang) => new Map(archiveGroups(items, lang).map((g) => [letterId(g.letter), g.pages]));
// Both languages share their addresses, so a letter has as many parts as its
// longer language needs, and each language spreads its own pages over them.
const partsFor = (lists, size) => Math.max(1, ...lists.map((list) => Math.ceil(list.length / size)));
// the first parts take one more when the pages do not divide evenly
const slice = (list, part, parts) => {
  const each = Math.floor(list.length / parts);
  const start = (i) => i * each + Math.min(i, list.length % parts);
  return list.slice(start(part - 1), start(part));
};
// what a part is named by: the first letters of its first and last titles
const range = (entries) => (entries.length ? [entries[0], entries.at(-1)].map((p) => p.key.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 3) || p.title.slice(0, 3)).join(" – ") : "");

/**
 * Every page of the archive's letters, the same list for both languages.
 * @param {{url: string, data: any}[]} items
 * @returns {{id: string, part: number, parts: number}[]}
 */
export function archivePages(items, size = ARCHIVE_PART) {
  const langs = LANGS.map((lang) => byId(items, lang));
  const ids = [...new Set(langs.flatMap((m) => [...m.keys()]))].sort((a, b) => (a === "num" ? -1 : b === "num" ? 1 : a.localeCompare(b)));
  return ids.flatMap((id) => {
    const parts = partsFor(langs.map((m) => m.get(id) || []), size);
    return Array.from({ length: parts }, (_, i) => ({ id, part: i + 1, parts }));
  });
}

/**
 * The letters of one language's archive, with their parts.
 * @param {{url: string, data: any}[]} items
 * @param {string} lang
 */
export function archiveLetters(items, lang, size = ARCHIVE_PART) {
  const mine = byId(items, lang);
  const pages = archivePages(items, size);
  const base = lang === "en" ? "/archive/" : "/pt/archive/";
  return [...mine].map(([id, list]) => {
    const parts = pages.filter((p) => p.id === id).map(({ part, parts: n }) => {
      const entries = slice(list, part, n);
      return { part, url: `${base}${id}/${part > 1 ? `${part}/` : ""}`, entries, count: entries.length, range: range(entries) };
    }).filter((p) => p.count);
    return { id, letter: id === "num" ? "#" : id, url: parts[0].url, count: list.length, parts };
  });
}

// A garden page's kind, in either language, and the section it belongs to.
const KINDS = {
  curiosity: "curiosity", curiosidade: "curiosity",
  knowledge: "knowledge", conhecimento: "knowledge",
  word: "word", palavra: "word",
  reference: "reference", "referência": "reference",
  question: "question", pergunta: "question",
};

/**
 * The garden's pages of one kind, in the order they sort by title.
 * @param {{url: string, data: any}[]} items
 * @param {string} kind
 * @param {string} lang
 */
export function gardenOfKind(items, kind, lang) {
  const garden = lang === "en" ? "/garden/" : "/pt/garden/";
  return (items || [])
    .filter(inLang(lang))
    .filter((item) => item.url.startsWith(garden) && item.url !== garden && KINDS[item.data.kind] === kind)
    .sort((a, b) => sortKey(a.data.title, lang).localeCompare(sortKey(b.data.title, lang)));
}

/**
 * The pages tended most recently, newest first.
 * @param {{url: string, data: any}[]} items
 * @param {string} lang
 * @param {number} n
 */
export function recentlyTended(items, lang, n = 6) {
  return (items || [])
    .filter(inLang(lang))
    .filter((item) => parseDate(item.data.tended) && item.data.recent !== false)
    .sort((a, b) => parseDate(b.data.tended) - parseDate(a.data.tended) || (a.data.recentOrder ?? 99) - (b.data.recentOrder ?? 99) || a.url.localeCompare(b.url))
    .slice(0, n);
}

/** A page's address in the given language. */
export function localUrl(url, lang) {
  if (lang === "en" || typeof url !== "string" || !url.startsWith("/") || isPt(url)) return url;
  return `/pt${url}`;
}

/**
 * Pages named by their English address, as they are in the given language:
 * their title and mark come from the pages themselves.
 * @param {string[]} urls
 * @param {{url: string, data: any}[]} items
 * @param {string} lang
 */
export function pagesAt(urls, items, lang) {
  const byUrl = new Map((items || []).map((item) => [item.url, item]));
  return (urls || []).map((url) => {
    // a page written out by hand, as the layout examples do
    if (typeof url === "object") return url;
    const item = byUrl.get(localUrl(url, lang));
    if (!item) throw new Error(`no page at ${localUrl(url, lang)}`);
    return { url: item.url, title: item.data.title, mark: item.data.growth || item.data.kind };
  });
}

/**
 * The pages that link to this one through their `linksTo`.
 * @param {{url: string, data: any}[]} items
 * @param {string} url  this page's address
 * @param {string} lang
 */
export function linkedFrom(items, url, lang) {
  const english = isPt(url) ? url.slice(3) : url;
  return (items || [])
    .filter(inLang(lang))
    .filter((item) => (item.data.linksTo || []).includes(english))
    .map((item) => ({ url: item.url, title: item.data.title, mark: item.data.growth || item.data.kind }))
    .sort((a, b) => sortKey(a.title, lang).localeCompare(sortKey(b.title, lang)));
}

/**
 * Counts a discography's releases by section, and how many have been heard.
 * A release with no status is unmarked: it counts as neither heard nor not.
 * @param {{kind: string, releases: {status?: string}[]}[]} sections
 */
export function releaseCounts(sections) {
  const all = (sections || []).flatMap((s) => s.releases || []);
  const byKind = (sections || []).map((s) => ({ kind: s.kind, n: (s.releases || []).length }));
  const heard = all.filter((r) => r.status === "heard" || r.status === "listening now").length;
  const marked = all.filter((r) => r.status).length;
  return { byKind, total: all.length, heard, marked };
}

// How grown a page is, as the class of its bullet: ○ seed, ■ bud, ● ever.
const GROWTH = { seedling: "seed", muda: "seed", budding: "bud", brotando: "bud", evergreen: "ever", perene: "ever" };

/**
 * The bullet class for a page's growth ("budding" → "bud"), or "" for a
 * mark that is not a growth (a count, a kind).
 * @param {string} mark
 */
export function growthClass(mark) {
  return GROWTH[String(mark ?? "").trim()] || "";
}

/**
 * "the garden today": how many pages are planted in a language, and how
 * many of them are seedlings, budding or evergreen. Counted from the pages.
 * @param {{url: string, data: any}[]} items
 * @param {string} lang
 */
export function gardenToday(items, lang) {
  const planted = (items || []).filter(inLang(lang)).filter((item) => item.data.planted && !item.data.eleventyExcludeFromCollections);
  const count = { pages: planted.length, seed: 0, bud: 0, ever: 0 };
  for (const item of planted) {
    const g = growthClass(item.data.growth);
    if (g) count[g] += 1;
  }
  return count;
}

/**
 * The top-level part of the site a page belongs to, by its English URL:
 * "home", "garden", "collections", "bookmarks", "archive" or "about".
 * @param {string} url
 */
export function sectionOf(url) {
  if (typeof url !== "string") return "";
  const english = isPt(url) ? url.slice(3) : url;
  if (english === "/") return "home";
  return english.split("/")[1] || "";
}

const stripTags = (html) => html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();
const slug = (text) =>
  stripTags(text)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&[a-z#0-9]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * A page's sections: every <h3> in its text gets an anchor, and comes back
 * in a list for the "contents" box.
 * @param {string} html
 * @returns {{html: string, toc: {id: string, title: string}[], lead: string}}
 */
export function sections(html) {
  const toc = [];
  const used = new Set();
  const out = String(html ?? "").replace(/<h3( id="([^"]*)")?>([\s\S]*?)<\/h3>/g, (match, attr, given, inner) => {
    let id = given || `s-${slug(inner) || toc.length + 1}`;
    while (used.has(id)) id += "-";
    used.add(id);
    toc.push({ id, title: inner.trim() });
    return `<h3 id="${id}">${inner}</h3>`;
  });
  // margin notes at the very start go before the infobox, so that it does
  // not push them down
  const lead = out.match(/^\s*(?:<p class="note">[\s\S]*?<\/p>\s*)+/)?.[0] ?? "";
  return { html: out.slice(lead.length), toc, lead: lead.trim() };
}
