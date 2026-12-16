# Refrain

refrain, things worth returning to: a digital garden, always under construction, for keeping, connecting and sharing ideas, discoveries and collections. By [RaioViajante](https://raioviajante.com/). Plain static HTML in English and Brazilian Portuguese, one CSS file, no JavaScript in the browser, no database, no accounts.

It is built with [Eleventy](https://www.11ty.dev/). Pages are written in Markdown or Nunjucks; the build draws the dry branches at the top and the foot of each page, and picks the "random" links. A link appears only once its page is published (CI fails on any visible link to the 404 page).

## Run it

Needs Node.js 24 (`.nvmrc`) and pnpm (version in `package.json`).

```sh
pnpm install
pnpm dev      # http://localhost:8080, rebuilds on save (into _dev/)
pnpm build    # writes the site to _site/
pnpm check    # build, then run every test
```

`_site/` is the whole website. It is hosted on Vercel at <https://refrain.raioviajante.com>: every push to `main` is deployed, and every pull request gets a preview. `vercel.json` holds the hosting rules (security headers, trailing slashes, the 404 page in each language).

## Where things live

```
src/                     the pages
  index.njk              home
  garden/                the garden, and one file per garden page
  collections/           collections, and one file per collection
  collections/music/     the music area: its pages, generated from src/_data/music/
  bookmarks.njk, archive.njk, about.njk, colophon.njk, 404.njk
  _includes/layouts/     base (every page), garden-page, discography
  _includes/creatures/   the small creature at the foot of each page
  pt/                    the same pages in Portuguese, at /pt/
  _data/site.js          "last watered", shown on every page
  _data/i18n.js          the layouts' words, in both languages
  _data/music/           the music area's data: collections, records, songs, discographies
  _includes/music/       the music pages' markup
  _data/cinema/          the cinema area's data: works, collections, filmographies, page texts
  _includes/cinema/      the cinema pages' markup
  _data/games/           the games area's data: games, series, collections, ludographies, machines, page texts
  _includes/games/       the games pages' markup
  assets/style.css       the one stylesheet
lib/twigs.js             grows the dry branches, from a seed per page
lib/garden.js            the lists derived from the pages: garden, archive, recently tended, linked from
lib/links.js             a safety net: links to missing pages lead to the 404
lib/wander.js            "take me somewhere random"
test/                    unit tests, and tests of the built site
```

## Plant a page

A garden page is a Markdown file in `src/garden/`; its file name is its address (`src/garden/saudade.md` → `/garden/saudade/`). Copy `src/garden/slime-moulds.md`, an unpublished example, drop its `permalink: false` and `eleventyExcludeFromCollections` lines (and the comment above them), and change the front matter:

```yaml
---
layout: layouts/garden-page.njk
title: saudade                  # the page's heading
here: saudade                   # its name in the trail at the top
kind: word
planted: 28 nov 2026
tended: 28 nov 2026
growth: evergreen               # seedling, budding or evergreen
creature: ladybird              # one of src/_includes/creatures/
history:
  - { date: 28 nov 2026, what: planted }
---
```

The page joins the ones "random" can pick, and the garden, the archive, "recently tended" on the home page and the "linked from" lists of the pages it links to follow by themselves (`lib/garden.js`). Then change "last watered" in `src/_data/site.js`.

**Every page is published in both languages, in the same pull request** (CI checks it). Plant its Portuguese page at the same path under `src/pt/` (`src/pt/garden/saudade.md` → `/pt/garden/saudade/`), linking only to `/pt/` pages. The `en / pt` switch at the top of each page leads to the same page in the other language.

A margin note is `<p class="note">…</p>`, placed just before the paragraph it belongs to.

## The music area

The music area (`/collections/music/` and the discographies at `/collections/<artist>/`) is generated from `src/_data/music/`: the collections and their artists, records, songs and discographies, every text as `{ en, pt }`, and every artist, record and release with its MusicBrainz id. Counts and cross-links are derived (`map.js`), so a new song is one entry in `songs.js`. The templates are the same file in `src/` and `src/pt/`. Releases carry no listening status until the owner gives one.

It has two areas, international and Brazilian. The Brazilian entries live in `src/_data/music/brazil/` and are joined to the others; each collection there has `area: "br"`, and `map.js` splits the music page, the records and the songs by area (the Brazilian records and songs have their own pages, `/collections/music/brazilian-records/` and `/collections/music/brazilian-songs/`). A record or song may carry a `credit` (a shared billing) and a `url` (Bandcamp or an official page, when MusicBrainz doesn't list it); an artist's entry in `artists.js` may be such a URL instead of an id. A discography may also carry `more` paragraphs, `references` and `collab` releases.


## The cinema area

The cinema area (`/collections/cinema/`, its collections at `/collections/cinema/<slug>/`, sixteen film pages beside them, connection pages at `/collections/cinema/connections/`, and the filmographies at `/collections/<person>/`) is generated from `src/_data/cinema/`. `works.js` holds every work once (Wikidata item, Letterboxd or TMDB id, English and Brazilian titles, its line as `{ en, pt }`); `collections.js` and `filmographies.js` name works by id; `pages.js` holds the page texts and the lists; `map.js` derives the counts, the a-to-z (four pages by era, so that each stays small and both languages list the same works) and every cross-link. A work's “seen” and “on the watchlist” marks are set from the owner's Letterboxd export when the data is assembled, and nothing else from that export is kept. Filmographies keep directing, writing and producing in separate sections, and each says in its scope what it counts. A work's `by` names its directors, unless `credit: "created"` says they created it (a series, mostly); `co` names co-directors apart. `year` is the first public showing when one is documented, otherwise the year it was made; where making, first showing and release in cinemas fall in different years, `made`, `shown` and `released` say so, and the pages show them.

## The games area

The games area (`/collections/games/`, its collections at `/collections/games/<slug>/`, thirty-two game pages beside them, series pages at `/collections/games/series/`, connection pages at `/collections/games/connections/`, the machines at `/collections/games/machines/`, and the ludographies of people, studios and composers at `/collections/<slug>/`) is generated from `src/_data/games/`. `games.js` holds every game once (title, the year of its first release and every platform it came out on that year, in any region, developer, and when documented director, publisher and composer; what it is when it is not an original game: remake, remaster, expansion, mod…; its status when it is not simply released; Wikidata item, Wikipedia article or own page); `series.js`, `collections.js`, `ludographies.js` and `machines.js` name games by id; `pages.js` holds the page texts and the lists; `map.js` derives the counts, the a-to-z (five pages by era) and every cross-link. Later ports are not listed, and a remake or a remaster is a record of its own. A game not released yet has no year. Ludographies keep directing, design, writing, producing, programming, music, developing and publishing in separate sections, and each says in its scope what it counts. Nothing records what the owner has played or owns: there are no hours, scores or ratings, and only the owner's named favourites are marked.

## The earlier applications

Two earlier Refrain applications are archived, read-only, in [`archive/`](archive/): the mixtape archive (v4) and the music diary (v3), each with its own `ARCHIVE.md`, final tag and branch. Their hosting and databases were deleted on 2026-12-10, and so, afterwards and on the owner's instruction, were the database backups: their content no longer exists. Only their code remains.

## Licence

The source code is under the [MIT License](LICENSE). To report a security problem, see [SECURITY.md](SECURITY.md).
