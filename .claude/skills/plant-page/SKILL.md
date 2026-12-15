---
name: plant-page
description: How to publish on Refrain, the bilingual digital garden at the repository root. Covers planting a new page (a garden page, a collection, a discography) or tending an existing one, with its Portuguese translation, every list that must mention it, and the "last watered" date. Use it whenever the owner gives text to publish, asks for a new page, or asks to change what a page says.
argument-hint: "[the page to plant or tend]"
---

# Plant or tend a page

**Work:** $ARGUMENTS

## The rule

**Whatever is published in English is published in Portuguese in the same pull request.** English is the original; the Portuguese page lives at the same path under `src/pt/` and says the same thing. CI enforces it: `test/site.test.js` fails if a page exists in one language only, or if the two versions link to different pages.

The English text is the owner's. Never write, complete, or "improve" it, and never invent dates, facts, or opinions. If something the page needs is missing (a date, a line, a link), ask. The Portuguese is your translation for the owner to review: follow the `translate-pt` skill.

If the owner gives the text in Portuguese only, ask whether to draft the English for their review before planting; both are needed.

## 1. Choose the kind of page

| Page | English file | Layout |
| --- | --- | --- |
| garden page (curiosity, knowledge, word, reference, question) | `src/garden/<slug>.md` | `layouts/garden-page.njk` |
| discography | an entry in `src/_data/music/discographies.js` | `layouts/discography.njk`, through `src/collections/music-discographies.njk` |
| music: a collection, a record, a song, an artist | an entry in `src/_data/music/*.js` | `src/_includes/music/` |
| music connection | `src/collections/music/connections/<slug>.njk` | `layouts/garden-page.njk` |
| other collection | `src/collections/<slug>.njk` | none (`base` by default) |

**The music area is data.** Its pages are generated, in both languages, from `src/_data/music/`: `collections.js`, `records.js`, `songs.js`, `discographies.js` and `artists.js` (each artist's MusicBrainz id), with every text as `{ en, pt }`; `pages.js` holds the music pages' own words, and `map.js` derives the rest (the counts, the lists by collection, who has a discography). The templates are identical in `src/` and `src/pt/`. Every record, song and discography belongs to an artist in a collection; every artist has a MusicBrainz id in `artists.js`. Every fact in a line is checked against its source first (MusicBrainz, Wikipedia); a line marked `owner: true` is the owner's, word for word in English; `owner: "pt"`, word for word in Portuguese (the English is a translation). Brazilian entries live in `src/_data/music/brazil/`, in the same shapes; their collections are `area: "br"`. An artist or release that MusicBrainz doesn't list gets `mbid: null` and a `url` (Bandcamp, an official page), and an artist's entry in `artists.js` is then that URL.

The slug is English, lowercase, with hyphens, and is the same in both languages: `src/garden/saudade.md` → `/garden/saudade/`, and `src/pt/garden/saudade.md` → `/pt/garden/saudade/`. Many pages are already linked from the site at the address they will have: search for it first (`grep -rn "/garden/saudade/" src`) and use that slug.

## 2. Write the English page

Copy the closest existing page and change its front matter:

Both example pages are unpublished (`permalink: false`, `eleventyExcludeFromCollections: true`, with a comment above them): drop those four lines in the copy.

- garden page: copy a published one in `src/garden/`, or the example `src/garden/slime-moulds.md`. Its fields are `title`, `here` (short name for the trail), `kind`, `planted`, `tended`, `growth` (`seedling`, `budding` or `evergreen`), `creature`, `references`, `linksTo` (English addresses, in both languages) and `history`.
- discography: add an entry to `src/_data/music/discographies.js`, like the others: sections of `studio`, `ep`, `live`, `collab` or `other` releases, each with its MusicBrainz release-group id. A release's `status` is one of `heard`, `listening now` or `not yet`, always in English, because the layout translates it; leave it out until the owner says (it then reads "—", and "heard" stays out of the count). `src/collections/hiroshi-yoshimura.njk` is the hand-written example of the same layout.

Rules:

- **Dates:** `14 feb 2025` in fields, `09 dec 2026` in history, as the existing pages do.
- **Creature:** use one of `src/_includes/creatures/`. A new creature needs its SVG (with an English `<title>`) and its Portuguese caption in `src/_data/creatures.js`.
- **Margin note:** `<p class="note">…</p>`, placed just before the paragraph it belongs to.
- **Links:** write them plainly, as `<a href="/garden/x/">like this</a>` (older pages write `[ like this ]`; the build takes the brackets off), and only to pages that are published, or planted in the same pull request. No visible link may lead to the 404 page (the owner's decision, 2026-12-13); `pnpm check` fails if one does. A related page that is not planted yet is left out, not linked.
- **Raw HTML in Markdown** stays raw (`<p class="note">`, `<sup><a href="#r1">1</a></sup>`). In YAML, write `&` plainly; Nunjucks escapes it.

## 3. Write the Portuguese page

Create the same file under `src/pt/` and translate it with the `translate-pt` skill. Every internal link gets `/pt` in front: `/garden/x/` becomes `/pt/garden/x/`. The data (`albums`, `history`, `linksTo`…) is translated too, except the slugs, the URLs' tails and `status`.

## 4. Mention it everywhere it belongs, in both languages

Check each one, in `src/` **and** `src/pt/`:

These follow by themselves, from the pages' front matter (`lib/garden.js`):

- **the garden** (`garden/index.njk`) lists every garden page under its `kind`, with its growth mark;
- **the archive** (`archive.njk`) groups every page with a `kind` by the first letter of its title in its own language, ignoring a leading definite article (`the shelf` under s, `a estante` under e) but not an indefinite one;
- **"recently tended"** on the home page shows the six newest `tended` dates (`recentOrder` breaks a tie; `recent: false` leaves a page out);
- **"linked from"** is worked out from the other pages' `linksTo` (English addresses, turned into the page's language).

Check each of these by hand, in `src/` **and** `src/pt/`:

- [ ] **Collections** (`collections/index.njk`), for a collection; the music page's lists (`src/_data/music/pages.js`), for a music connection or a music garden note.
- [ ] **Related pages**: their `linksTo`, only if the owner asked for the connection.
- [ ] **"last watered"** in `src/_data/site.js`, for both `en` and `pt-BR`.

Never write a count, history or maintenance date that the published pages do not bear out. Counts written as text are the owner's words: add or change one only if the owner says so.

## 5. Tending an existing page

Change both languages in the same pull request:

- the text;
- `tended`;
- a new first entry in `history`, plus `timesTended` if the page sets it;
- `recentOrder`, if the page should sit higher among pages tended the same day.

## 6. Check and ship

Use the `verify-site` skill. Then:

1. Make a branch: `content/<slug>`, or `fix/…` for a correction.
2. Commit with Conventional Commits, for example `feat(garden): plant saudade` or `feat(garden): tend slime moulds`.
3. Push and open a pull request. The body says what was published, and that the Portuguese is a translation for the owner to review.
4. When `Verify` is green and the pull request is mergeable without bypassing protection, merge it (the owner's permission, 2026-12-10).
5. Vercel deploys `main` by itself. Confirm the new page live in both languages (see `verify-site`).
