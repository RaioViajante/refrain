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
| discography | `src/collections/<slug>.njk` | `layouts/discography.njk` |
| other collection | `src/collections/<slug>.njk` | none (`base` by default) |

The slug is English, lowercase, with hyphens, and is the same in both languages: `src/garden/saudade.md` → `/garden/saudade/`, and `src/pt/garden/saudade.md` → `/pt/garden/saudade/`. Many pages are already linked from the site at the address they will have: search for it first (`grep -rn "/garden/saudade/" src`) and use that slug.

## 2. Write the English page

Copy the closest existing page and change its front matter:

Both example pages are unpublished (`permalink: false`, `eleventyExcludeFromCollections: true`, with a comment above them): drop those four lines in the copy.

**With the first real discography or garden page, restore the layout tests** removed on 2026-12-13, when the examples were unpublished: "a discography counts what has been heard" and "the Portuguese pages speak Portuguese around their content too" (in `test/site.test.js` before commit `8970a0b`), pointed at the new page. A comment in the test file marks the place.

- garden page: copy `src/garden/slime-moulds.md`. Its fields are `title`, `here` (short name for the trail), `kind`, `planted`, `tended`, `growth` (`seedling`, `budding` or `evergreen`), `creature`, `references`, `linksTo`, `linkedFrom` and `history`.
- discography: copy `src/collections/hiroshi-yoshimura.njk`. `albums[].status` is one of `heard`, `listening now` or `not yet`, always in English, because the layout translates it.

Rules:

- **Dates:** `14 feb 2025` in fields, `09 dec 2026` in history, as the existing pages do.
- **Creature:** use one of `src/_includes/creatures/`. A new creature needs its SVG (with an English `<title>`) and its Portuguese caption in `src/_data/creatures.js`.
- **Margin note:** `<p class="note">…</p>`, placed just before the paragraph it belongs to.
- **Links:** write them as `[ like this ]`, and only to pages that are published, or planted in the same pull request. No visible link may lead to the 404 page (the owner's decision, 2026-12-13); `pnpm check` fails if one does. A related page that is not planted yet is left out, not linked.
- **Raw HTML in Markdown** stays raw (`<p class="note">`, `<sup><a href="#r1">1</a></sup>`). In YAML, write `&` plainly; Nunjucks escapes it.

## 3. Write the Portuguese page

Create the same file under `src/pt/` and translate it with the `translate-pt` skill. Every internal link gets `/pt` in front: `/garden/x/` becomes `/pt/garden/x/`. The data (`albums`, `history`, `linksTo`…) is translated too, except the slugs, the URLs' tails and `status`.

## 4. Mention it everywhere it belongs, in both languages

Check each one, in `src/` **and** `src/pt/`:

- [ ] **The garden** (`garden/index.njk`): under its section, with its growth mark.
- [ ] **The archive** (`archive.njk`): in its letter group. English groups by the English title, Portuguese by the Portuguese title; both ignore a leading definite article (`the shelf` under s, `a estante` under e), but not an indefinite one. Add a letter group if it is new; the alphabet bar follows by itself.
- [ ] **Collections** (`collections/index.njk`), for a collection.
- [ ] **Home** (`index.njk`): its "recently tended" and "collections" sections were removed until there were real pages. Ask the owner before bringing them back.
- [ ] **Related pages**: their `linksTo` and `linkedFrom`, only if the owner asked for the connection.
- [ ] **"last watered"** in `src/_data/site.js`, for both `en` and `pt-BR`.

Never write a count, history or maintenance date that the published pages do not bear out. Counts written as text are the owner's words: add or change one only if the owner says so.

## 5. Tending an existing page

Change both languages in the same pull request:

- the text;
- `tended`;
- a new first entry in `history`, plus `timesTended` if the page sets it;
- the home page's "recently tended" list, if the owner has brought it back.

## 6. Check and ship

Use the `verify-site` skill. Then:

1. Make a branch: `content/<slug>`, or `fix/…` for a correction.
2. Commit with Conventional Commits, for example `feat(garden): plant saudade` or `feat(garden): tend slime moulds`.
3. Push and open a pull request. The body says what was published, and that the Portuguese is a translation for the owner to review.
4. When `Verify` is green and the pull request is mergeable without bypassing protection, merge it (the owner's permission, 2026-12-10).
5. Vercel deploys `main` by itself. Confirm the new page live in both languages (see `verify-site`).
