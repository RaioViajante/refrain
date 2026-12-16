// What the art pages derive from their data: where a work or an artist leads,
// and where else it shows. Only the pages that exist are linked.
import artists from "./artists.js";
import works from "./works.js";
import collections from "./collections.js";
import catalogues from "./catalogues.js";
import pages from "./pages.js";

const byId = Object.fromEntries(works.map((w) => [w.id, w]));
const artistById = Object.fromEntries(artists.map((a) => [a.id, a]));
const catalogueOf = Object.fromEntries(catalogues.map((c) => [c.artist, c]));
const hasPage = new Set(pages.works);
const prefix = (lang) => (lang === "en" ? "" : "/pt");
const collectionUrl = (slug, lang) => `${prefix(lang)}/collections/art/${slug}/`;
const catalogueUrl = (artist, lang) => `${prefix(lang)}/collections/art/artists/${artist}/`;
const workUrl = (id, lang) => `${prefix(lang)}/collections/art/works/${id}/`;

export default {
  byId,
  artistById,
  catalogueOf,
  collectionUrl,
  catalogueUrl,
  workUrl,
  hasPage: (id) => hasPage.has(id),
  // a work leads to its page here, or else to the record of who holds it
  hrefOf: (work, lang) => (hasPage.has(work.id) ? workUrl(work.id, lang) : work.url),
  authors: (work) => work.by.map((id) => artistById[id].name).join(", "),
  collectionsOf: (id) => collections.filter((c) => c.entries.some((e) => e.id === id)),
  cataloguesOf: (id) => catalogues.filter((c) => c.sections.some((s) => s.entries.some((e) => e.id === id))),
  sizeOf: (catalogue) => catalogue.sections.reduce((n, s) => n + s.entries.length, 0),
};
