// What the music pages derive from the data beside this file, so that no
// count, index or cross-reference has to be kept by hand.
import artists from "./artists.js";
import collections from "./collections.js";
import discographies from "./discographies.js";
import records from "./records.js";
import songs from "./songs.js";
import { sortKey } from "../../../lib/garden.js";

const discographyOf = Object.fromEntries(discographies.map((d) => [d.artist, d.slug]));

// the collections each artist is in, in the order of the collections
const collectionsOf = {};
for (const c of collections) for (const a of c.artists) (collectionsOf[a.name] ||= []).push(c.slug);

// a song or record belongs to the first collection its artist is in
const home = (name) => collectionsOf[name][0];
const songsIn = Object.fromEntries(collections.map((c) => [c.slug, songs.filter((s) => home(s.artist) === c.slug)]));
const recordsIn = Object.fromEntries(collections.map((c) => [c.slug, records.filter((r) => home(r.artist) === c.slug)]));

const allArtists = Object.keys(collectionsOf);

// Two areas, international and Brazilian ("br"): a collection says which
// it is in, and a record, a song or a discography is in its artist's home.
const AREAS = ["intl", "br"];
const areaOfCollection = Object.fromEntries(collections.map((c) => [c.slug, c.area || "intl"]));
const areaOf = (name) => areaOfCollection[home(name)];
const inArea = (items, area) => items.filter((i) => areaOf(i.artist) === area);
const byYear = (items) => [...items].sort((a, b) => a.year - b.year || a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title));
const countsIn = (area) => ({
  collections: collections.filter((c) => areaOfCollection[c.slug] === area).length,
  artists: allArtists.filter((name) => collectionsOf[name].some((slug) => areaOfCollection[slug] === area)).length,
  records: inArea(records, area).length,
  songs: inArea(songs, area).length,
  discographies: inArea(discographies, area).length,
});

// every artist, a to z, ignoring a leading "the"
const artistGroups = [];
for (const name of [...allArtists].sort((a, b) => sortKey(a).localeCompare(sortKey(b)))) {
  const letter = /^[a-z]/.test(sortKey(name)) ? sortKey(name)[0] : "#";
  const last = artistGroups.at(-1);
  if (last && last.letter === letter) last.artists.push(name);
  else artistGroups.push({ letter, artists: [name] });
}

export default {
  mbid: artists,
  // where an artist's name leads when there is no discography here: its
  // MusicBrainz page, or the page given instead of an id
  artistUrl: (name) => (/^https:/.test(artists[name]) ? artists[name] : `https://musicbrainz.org/artist/${artists[name]}`),
  areas: AREAS,
  areaOf,
  collectionsIn: Object.fromEntries(AREAS.map((a) => [a, collections.filter((c) => areaOfCollection[c.slug] === a)])),
  discographiesIn: Object.fromEntries(AREAS.map((a) => [a, inArea(discographies, a)])),
  recordsByYearIn: Object.fromEntries(AREAS.map((a) => [a, byYear(inArea(records, a))])),
  countsIn: Object.fromEntries(AREAS.map((a) => [a, countsIn(a)])),
  discographyOf,
  collectionsOf,
  songsIn,
  recordsIn,
  songsBy: (name) => songs.filter((s) => s.artist === name),
  recordsBy: (name) => records.filter((r) => r.artist === name),
  artistGroups,
  recordsByYear: byYear(records),
  counts: {
    collections: collections.length,
    artists: allArtists.length,
    records: records.length,
    songs: songs.length,
    discographies: discographies.length,
  },
};
