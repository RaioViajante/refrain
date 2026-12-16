// What the cinema pages derive from the data beside this file, so that no
// count, index or cross-reference has to be kept by hand.
import works from "./works.js";
import collections from "./collections.js";
import filmographies from "./filmographies.js";
import pages from "./pages.js";
import { sortKey, localUrl } from "../../../lib/garden.js";

const byId = Object.fromEntries(works.map((w) => [w.id, w]));
const work = (id) => {
  if (!byId[id]) throw new Error(`cinema: no work with id ${id}`);
  return byId[id];
};

// the collections each work is in, in the order of the collections
const collectionsOf = {};
for (const c of collections) for (const e of c.works) (collectionsOf[work(e.id).id] ||= []).push(c.slug);

// the filmographies each work is in
const filmographiesOf = {};
for (const f of filmographies) for (const s of f.sections) for (const e of s.works) (filmographiesOf[work(e.id).id] ||= []).push(f.slug);

// works with a page of their own here
const specials = new Set(pages.specials);
for (const id of specials) work(id);

/** a work's name in the page's language ("en" or "pt") */
const nameOf = (w, code) => (code === "pt" ? w.pt || w.title : w.title);

/** where a work's title leads: its page here, Letterboxd, or TMDB */
const hrefOf = (w, lang) =>
  specials.has(w.id)
    ? localUrl(`/collections/cinema/${w.id}/`, lang)
    : w.lbx
      ? `https://letterboxd.com/film/${w.lbx}/`
      : `https://www.themoviedb.org/${w.tmdb}`;

const statusOf = (w) => (w.seen ? "seen" : w.watchlist ? "watchlist" : "");

// every work, a to z, in each language: English by title, Portuguese by the
// Brazilian title, both ignoring a leading definite article
const groupsIn = (code, keep = () => true) => {
  const lang = code === "pt" ? "pt-BR" : "en";
  const groups = [];
  const sorted = works.filter(keep).sort((a, b) => sortKey(nameOf(a, code), lang).localeCompare(sortKey(nameOf(b, code), lang)) || a.year - b.year);
  for (const w of sorted) {
    const key = sortKey(nameOf(w, code), lang);
    const letter = /^[a-z]/.test(key) ? key[0] : "#";
    const last = groups.at(-1);
    if (last && last.letter === letter) last.works.push(w);
    else groups.push({ letter, works: [w] });
  }
  return groups;
};

// the a-to-z is cut in four pages by era (a page must stay small, branches
// included), each alphabetical in its own language: an era is the same in
// both languages, so both versions of a page list the same works
const ERAS = [
  { url: "", to: 1979, label: { en: "until 1979", pt: "até 1979" } },
  { url: "1980-1999/", from: 1980, to: 1999, label: { en: "1980 to 1999", pt: "de 1980 a 1999" } },
  { url: "2000-2009/", from: 2000, to: 2009, label: { en: "2000 to 2009", pt: "de 2000 a 2009" } },
  { url: "2010-on/", from: 2010, label: { en: "2010 on", pt: "de 2010 em diante" } },
];
const partsOf = (code) => ERAS.map((era, index) => {
  const groups = groupsIn(code, (w) => (era.from ?? 0) <= w.year && w.year <= (era.to ?? 9999));
  return { ...era, index, label: era.label[code], groups, count: groups.reduce((n, g) => n + g.works.length, 0) };
});

const inCollections = new Set(Object.keys(collectionsOf));
const suggested = new Set(collections.flatMap((c) => c.works.filter((e) => e.added).map((e) => e.id)));
const listed = new Set(collections.flatMap((c) => c.works.filter((e) => !e.added).map((e) => e.id)));

// a filmography's works: how many have been seen, and which of them have a
// page here or sit in a collection
const filmWorks = (sections) => (sections || []).flatMap((s) => s.works.map((e) => work(e.id)));
const seenIn = (sections) => filmWorks(sections).filter((w) => w.seen).length;
const aroundFilmography = (sections) => {
  const ws = filmWorks(sections);
  return {
    specials: ws.filter((w) => specials.has(w.id)).map((w) => w.id),
    collections: [...new Set(ws.flatMap((w) => collectionsOf[w.id] || []))],
  };
};

export default {
  byId,
  seenIn,
  // how many works a filmography holds, each counted once
  worksIn: (sections) => filmWorks(sections).length,
  aroundFilmography,
  nameOf,
  hrefOf,
  statusOf,
  collectionsOf,
  filmographiesOf,
  filmographyOf: Object.fromEntries(filmographies.map((f) => [f.person, f.slug])),
  isSpecial: (id) => specials.has(id),
  worksOf: (c) => c.works.map((e) => ({ ...e, w: work(e.id) })),
  groups: { en: groupsIn("en"), pt: groupsIn("pt") },
  parts: { en: partsOf("en"), pt: partsOf("pt") },
  revisit: pages.revisitIds.map((e) => ({ ...e, w: work(e.id) })).sort((a, b) => a.w.year - b.w.year),
  watchlist: pages.watchlistIds.map((e) => ({ ...e, w: work(e.id) })).sort((a, b) => a.w.year - b.w.year),
  counts: {
    collections: collections.length,
    works: works.length,
    inCollections: inCollections.size,
    // in a collection only as a suggestion, never on the owner's lists
    suggestions: [...suggested].filter((id) => !listed.has(id)).length,
    seen: works.filter((w) => w.seen).length,
    watchlist: works.filter((w) => w.watchlist && !w.seen).length,
    filmographies: filmographies.length,
    specials: specials.size,
  },
};
