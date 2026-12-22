// What the literature pages derive from their data: where a work, a collection
// or a bibliography lives, who wrote what, where else a work shows, and the
// numbered references of a list. Only the pages that exist are linked.
import authors from "./authors.js";
import works from "./works.js";
import collections from "./collections.js";
import bibliographies from "./bibliographies.js";
import pages from "./pages.js";

const byId = Object.fromEntries(works.map((w) => [w.id, w]));
const authorById = Object.fromEntries(authors.map((a) => [a.id, a]));
const hasPage = new Set(pages.works);
const prefix = (lang) => (lang === "en" ? "" : "/pt");
const code = (lang) => (lang === "en" ? "en" : "pt");

const workUrl = (id, lang) => `${prefix(lang)}/collections/literature/${id}/`;
const collectionUrl = (slug, lang) => `${prefix(lang)}/collections/literature/${slug}/`;
const bibliographyUrl = (slug, lang) => `${prefix(lang)}/collections/${slug}/`;

/** A work's title in a language: the published one, or else the original. */
const titleOf = (work, lang) => work.title[code(lang)] || work.title.original;

/** "Charlotte Brontë", "Charlotte Brontë and Emily Brontë". */
const authorsOf = (work, lang) => {
  const names = work.by.map((id) => authorById[id].name);
  const and = code(lang) === "en" ? " and " : " e ";
  return names.length > 1 ? `${names.slice(0, -1).join(", ")}${and}${names.at(-1)}` : names[0];
};

const entriesOf = (list) => (list.groups || list.sections || []).flatMap((g) => g.entries);

/**
 * A list's references, numbered: its own first (cited by hand in its text),
 * then each entry's own sources and its work's, in order, a repeated address keeping
 * its first number. `cite[id]` holds the numbers an entry carries.
 */
function referencesOf(list, lang) {
  const L = code(lang);
  const refs = [];
  const numberOf = new Map();
  const add = (url, text) => {
    if (!numberOf.has(url)) {
      refs.push({ id: `r${refs.length + 1}`, text });
      numberOf.set(url, refs.length);
    }
    return numberOf.get(url);
  };
  const text = (s) => `<a href="${s.url}">[ ${s.title} ]</a>, ${s.site[L]}`;
  for (const r of list.references || []) add(r.url, text(r));
  const cite = {};
  // an entry's own sources (those of its line) come before its work's
  for (const e of entriesOf(list)) cite[e.id] = [...new Set([...(e.sources || []), ...byId[e.id].sources].map((s) => add(s.url, text(s))))];
  return { refs, cite };
}

export default {
  byId,
  authorById,
  workUrl,
  collectionUrl,
  bibliographyUrl,
  titleOf,
  authorsOf,
  entriesOf,
  referencesOf,
  hasPage: (id) => hasPage.has(id),
  hrefOf: (work, lang) => (hasPage.has(work.id) ? workUrl(work.id, lang) : null),
  collectionsOf: (id) => collections.filter((c) => entriesOf(c).some((e) => e.id === id)),
  bibliographiesOf: (id) => bibliographies.filter((b) => entriesOf(b).some((e) => e.id === id)),
  sizeOf: (list) => entriesOf(list).length,
  /** The works the area gathers: every work some page lists or describes. */
  counted: () => new Set([...collections, ...bibliographies].flatMap((l) => entriesOf(l).map((e) => e.id)).concat(pages.works)).size,
};
