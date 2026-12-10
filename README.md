# Refrain

A digital garden that never quite gets finished: curiosities, discographies, films, books, words, photographs and open questions, all linked to each other. Plain static HTML in English and Brazilian Portuguese, one CSS file, no JavaScript in the browser, no database, no accounts.

It is built with [Eleventy](https://www.11ty.dev/). Pages are written in Markdown or Nunjucks; the build draws the ivy across the top of each page, picks the "random" links, and sends links to pages that are not planted yet to the 404 page.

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
  bookmarks.njk, archive.njk, about.njk, colophon.njk, 404.njk
  _includes/layouts/     base (every page), garden-page, discography
  _includes/creatures/   the small creature at the foot of each page
  pt/                    the same pages in Portuguese, at /pt/
  _data/site.js          "last watered", shown on every page
  _data/i18n.js          the layouts' words, in both languages
  assets/style.css       the one stylesheet
lib/ivy.js               grows the ivy, from a seed per page
lib/links.js             links to unplanted pages lead to the 404
lib/wander.js            "take me somewhere random"
test/                    unit tests, and tests of the built site
```

## Plant a page

A garden page is a Markdown file in `src/garden/`; its file name is its address (`src/garden/saudade.md` → `/garden/saudade/`). Copy `src/garden/slime-moulds.md` and change the front matter:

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

Every link already pointing at `/garden/saudade/` (the garden, the archive, home) starts working with the next build, and the page joins the ones "random" can pick. Then list it where it belongs, by hand (the garden, the archive, "recently tended" on the home page), and change "last watered" in `src/_data/site.js`.

**Every page is published in both languages, in the same pull request** (CI checks it). Plant its Portuguese page at the same path under `src/pt/` (`src/pt/garden/saudade.md` → `/pt/garden/saudade/`), linking only to `/pt/` pages. The `en / pt` switch at the top of each page leads to the same page in the other language; until it exists, to the 404 page.

A margin note is `<p class="note">…</p>`, placed just before the paragraph it belongs to.

## The earlier applications

Two earlier Refrain applications are archived, read-only, in [`archive/`](archive/): the mixtape archive (v4) and the music diary (v3), each with its own `ARCHIVE.md`, final tag and branch. Their hosting and databases were deleted on 2026-12-10, and so, afterwards and on the owner's instruction, were the database backups: their content no longer exists. Only their code remains.

## Licence

The source code is under the [MIT License](LICENSE). To report a security problem, see [SECURITY.md](SECURITY.md).
