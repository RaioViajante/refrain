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
  discographyOf,
  collectionsOf,
  songsIn,
  recordsIn,
  songsBy: (name) => songs.filter((s) => s.artist === name),
  recordsBy: (name) => records.filter((r) => r.artist === name),
  artistGroups,
  recordsByYear: [...records].sort((a, b) => a.year - b.year || a.artist.localeCompare(b.artist)),
  counts: {
    collections: collections.length,
    artists: allArtists.length,
    records: records.length,
    songs: songs.length,
    discographies: discographies.length,
  },
};
