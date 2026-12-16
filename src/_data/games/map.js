// What the games pages derive from the data beside this file, so that no
// count, index or cross-reference has to be kept by hand.
import games from "./games.js";
import series from "./series.js";
import collections from "./collections.js";
import ludographies from "./ludographies.js";
import machines from "./machines.js";
import pages from "./pages.js";
import { sortKey, localUrl } from "../../../lib/garden.js";

// a game with no platform of its own (unreleased, or a mod that plays wherever its base game does) has none listed
for (const g of games) g.on ||= [];
const byId = Object.fromEntries(games.map((g) => [g.id, g]));
const seriesById = Object.fromEntries(series.map((s) => [s.id, s]));
const game = (id) => {
  if (!byId[id]) throw new Error(`games: no game with id ${id}`);
  return byId[id];
};
const aSeries = (id) => {
  if (!seriesById[id]) throw new Error(`games: no series with id ${id}`);
  return seriesById[id];
};

// pages of their own: games at /collections/games/<id>/, series at /collections/games/series/<id>/
const specials = new Set(pages.specials);
for (const id of specials) game(id);
const seriesPages = new Set(pages.seriesPages);
for (const id of seriesPages) if (!aSeries(id).sections) throw new Error(`games: series ${id} has a page but no sections`);

// the favourites, as the owner named them
const favGames = new Set(pages.favourites.games);
const favSeries = new Set(pages.favourites.series);
for (const id of favGames) game(id);
for (const id of favSeries) aSeries(id);

/** a game's (or series') name in the page's language ("en" or "pt") */
const nameOf = (g, code) => (code === "pt" ? g.pt || g.title : g.title);

/** where a game's title leads: its page here, Wikipedia, or its own page */
const hrefOf = (g, lang) =>
  specials.has(g.id)
    ? localUrl(`/collections/games/${g.id}/`, lang)
    : g.wiki
      ? `https://en.wikipedia.org/wiki/${g.wiki}`
      : g.link;
const seriesHref = (s, lang) =>
  seriesPages.has(s.id)
    ? localUrl(`/collections/games/series/${s.id}/`, lang)
    : s.wiki
      ? `https://en.wikipedia.org/wiki/${s.wiki}`
      : s.link;

// a collection entry, with the game (g) or the series (s) it names
const entryOf = (e) => (e.series ? { ...e, s: aSeries(e.series) } : { ...e, g: game(e.id) });

// the collections each game and series is in, in the order of the collections
const collectionsOf = {};
const collectionsOfSeries = {};
for (const c of collections)
  for (const e of c.entries) {
    if (e.series) (collectionsOfSeries[aSeries(e.series).id] ||= []).push(c.slug);
    else (collectionsOf[game(e.id).id] ||= []).push(c.slug);
  }

// the series pages each game is listed in
const seriesOf = {};
for (const s of series.filter((x) => x.sections))
  for (const sec of s.sections) for (const e of sec.works) (seriesOf[game(e.id).id] ||= []).includes(s.id) || seriesOf[e.id].push(s.id);

// the ludographies each game is in (people and studios apart from composers)
const ludographiesOf = {};
for (const l of ludographies)
  for (const sec of l.sections) for (const e of sec.works) (ludographiesOf[game(e.id).id] ||= []).includes(l.slug) || ludographiesOf[e.id].push(l.slug);

// the machine pages that name a game among the ones to know a machine by
const machinesOf = {};
for (const m of machines) for (const p of m.platforms) for (const id of p.games || []) (machinesOf[game(id).id] ||= []).includes(m.slug) || machinesOf[id].push(m.slug);

// every game, a to z, in each language, both ignoring a leading definite article
const groupsIn = (code, keep = () => true) => {
  const lang = code === "pt" ? "pt-BR" : "en";
  const groups = [];
  const sorted = games.filter(keep).sort((a, b) => sortKey(nameOf(a, code), lang).localeCompare(sortKey(nameOf(b, code), lang)) || (a.year ?? 9999) - (b.year ?? 9999));
  for (const g of sorted) {
    const key = sortKey(nameOf(g, code), lang);
    const letter = /^[a-z]/.test(key) ? key[0] : "#";
    const last = groups.at(-1);
    if (last && last.letter === letter) last.games.push(g);
    else groups.push({ letter, games: [g] });
  }
  return groups;
};

// the a-to-z is cut in pages by era (a page must stay small, branches included),
// each alphabetical in its own language; an era is the same in both
// languages, so both versions of a page list the same games
const ERAS = [
  { url: "", to: 1989, label: { en: "until 1989", pt: "até 1989" } },
  { url: "1990-1999/", from: 1990, to: 1999, label: { en: "1990 to 1999", pt: "de 1990 a 1999" } },
  { url: "2000-2009/", from: 2000, to: 2009, label: { en: "2000 to 2009", pt: "de 2000 a 2009" } },
  { url: "2010-2016/", from: 2010, to: 2016, label: { en: "2010 to 2016", pt: "de 2010 a 2016" } },
  { url: "2017-on/", from: 2017, label: { en: "2017 on", pt: "de 2017 em diante" } },
];
const partsOf = (code) => ERAS.map((era, index) => {
  // a game not released yet has no year: it goes with the latest era
  const groups = groupsIn(code, (g) => (era.from ?? 0) <= (g.year ?? 9999) && (g.year ?? 9999) <= (era.to ?? 9999));
  return { ...era, index, label: era.label[code], groups, count: groups.reduce((n, x) => n + x.games.length, 0) };
});

const listed = new Set(collections.flatMap((c) => c.entries.filter((e) => !e.added && e.id).map((e) => e.id)));
const suggested = new Set(collections.flatMap((c) => c.entries.filter((e) => e.added && e.id).map((e) => e.id)));

// what a ludography's or series' rows name, and what sits around them
const rowsOf = (sections) => (sections || []).flatMap((s) => s.works.map((e) => game(e.id)));
const around = (sections, exceptSeries) => {
  const gs = rowsOf(sections);
  return {
    specials: [...new Set(gs.filter((g) => specials.has(g.id)).map((g) => g.id))],
    collections: [...new Set(gs.flatMap((g) => collectionsOf[g.id] || []))],
    series: [...new Set(gs.flatMap((g) => seriesOf[g.id] || []))].filter((id) => id !== exceptSeries),
  };
};

const people = ludographies.filter((l) => l.kind === "person");
const studios = ludographies.filter((l) => l.kind === "studio");
const composers = ludographies.filter((l) => l.kind === "composer");

export default {
  byId,
  seriesById,
  nameOf,
  hrefOf,
  seriesHref,
  collectionsOf,
  collectionsOfSeries,
  seriesOf,
  ludographiesOf,
  machinesOf,
  isSpecial: (id) => specials.has(id),
  hasSeriesPage: (id) => seriesPages.has(id),
  isFav: (g) => favGames.has(g.id),
  // what a row says before its line: favourite, form, status, full release, free
  tagsOf: (g, t) => [
    ...(favGames.has(g.id) ? [`<b>${t.favourite}</b>`] : []),
    ...(g.form ? [t.gameForms[g.form]] : []),
    ...(g.status ? [t.gameStatus[g.status]] : []),
    ...(g.full ? [t.fullRelease(g.full)] : []),
    ...(g.free ? [t.free] : []),
  ],
  isFavSeries: (s) => favSeries.has(s.id),
  entriesOf: (c) => c.entries.map(entryOf),
  // a collection's groups that hold games from the list (a group of suggestions only has no heading there)
  groupsShown: (c) => (c.groups || [{ key: "", title: "" }]).filter((g) => !g.key || c.entries.some((e) => !e.added && e.group === g.key)),
  around,
  rowCount: (sections) => (sections || []).reduce((n, sec) => n + sec.works.length, 0),
  // the collections that name a series, or any game in its lists
  collectionsAroundSeries: (s) => [...new Set([...(collectionsOfSeries[s.id] || []), ...around(s.sections).collections])],
  ludography: Object.fromEntries(ludographies.map((l) => [l.slug, l])),
  people,
  studios,
  composers,
  // a game's facts in a list: year, developer, the platforms of its first year, and what it is when it is not simply a game
  parts: { en: partsOf("en"), pt: partsOf("pt") },
  counts: {
    collections: collections.length,
    games: games.length,
    entries: collections.reduce((n, c) => n + c.entries.length, 0),
    inCollections: new Set([...listed, ...suggested]).size,
    // in a collection only as a suggestion, never on the owner's lists
    suggestions: [...suggested].filter((id) => !listed.has(id)).length,
    series: series.length,
    seriesPages: seriesPages.size,
    specials: specials.size,
    ludographies: ludographies.length,
    people: people.length,
    studios: studios.length,
    composers: composers.length,
    machinePages: machines.length,
    machines: machines.reduce((n, m) => n + m.platforms.length, 0),
    favourites: favGames.size + favSeries.size,
  },
};
