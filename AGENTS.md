# AGENTS.md

Instructions for anyone, human or agent, changing this repository. Tool-specific files such as [`CLAUDE.md`](CLAUDE.md) add to these and never override them.

## 1. State

- **The root is Refrain, a digital garden**: a static website in English and Brazilian Portuguese, built with Eleventy ([README](README.md)). It is frontend only: no database, no server-side code, no accounts, and **no JavaScript in the browser** (the build fails if a page contains `<script>`).
- **The design is the owner's**, exported from Claude Design. Implement it faithfully; do not redesign it. Its rules are summarized in § 5.
- **The texts are the owner's own words.** Never write, rewrite, or invent the owner's writing, dates, or biographical claims; change content only as asked. The garden shows only what is really published: no demonstration content, no invented counts, histories or maintenance dates. `src/garden/slime-moulds.md` and `src/collections/hiroshi-yoshimura.njk` (and their Portuguese pages) are unpublished examples of their layouts (`permalink: false`). The music area's notes, and its music garden and connections pages, were drafted by Claude at the owner's request (2026-12-13) for the owner's review, with every fact checked against MusicBrainz or Wikipedia; the lines marked `owner: true` in `src/_data/music/songs.js` are the owner's, word for word. The Brazilian area (`src/_data/music/brazil/`, its notes and connections pages) was drafted the same way on the same day, for the owner's review; its lines marked `owner: "pt"` are the owner's, word for word in Portuguese. The cinema area (`src/_data/cinema/`, its film pages, connections pages and the garden notes on film) was drafted the same way on 2026-12-14, for the owner's review; its lines marked `owner: true` in `src/_data/cinema/works.js` are the owner's, word for word in English. The games area (`src/_data/games/`, its game, series and connection pages, and the garden notes on games) was drafted the same way on 2026-12-14, for the owner's review; its lines marked `owner: true` in `src/_data/games/games.js` and `series.js` are the owner's, word for word in English. Which games or consoles the owner has played, finished or owns is never stated or implied. Its “seen” and “on the watchlist” marks come only from the owner's Letterboxd export, which stays private: the repository holds those two marks and nothing else from it (no ratings, no dates). The art area (`src/_data/art/`, `src/collections/art/`) was drafted the same way on 2026-12-16, for the owner's review: each fact was read in the source its page cites, what could not be confirmed is left out, it shows no images, and none of its lines or marks is the owner's. The literature area (`src/_data/literature/`, `src/collections/literature/`, its selected bibliographies at `/collections/<author>/`) was drafted the same way on 2026-12-21, for the owner's review: the owner approved the Wuthering Heights page's text, which is the only place that names the owner's favourite book; no other line says or implies what the owner has read or likes. A Brazilian title is a published Brazilian edition's, cited in the work's sources, or else the original title is shown. Listening and viewing statuses, memories and dates of the owner's life are never invented.
- **Two languages, one garden. Whatever is published in English is published in Portuguese in the same pull request.** English is the original, in `src/`; its Portuguese translation, which the owner reviews, lives in `src/pt/` at the same path (`/garden/` ↔ `/pt/garden/`). A change to a page's content is made in both languages in the same pull request. CI fails if a page exists in one language only, or if its two versions link to different pages. The one exception is a letter of the archive (`/archive/a/`), whose list holds the titles that begin with that letter in its own language: there the two languages are checked as a whole, and must list the same pages between them. The layouts' words are in `src/_data/i18n.js`, and the creatures' Portuguese words are in `src/_data/creatures.js`.
- **Two applications are archived**, each with its own `ARCHIVE.md`, final tag, and branch: the mixtape archive (v4) in [`archive/mixtapes-v4/`](archive/mixtapes-v4/ARCHIVE.md) and the music diary (v3) in [`archive/music-diary-v3/`](archive/music-diary-v3/ARCHIVE.md). Their own `AGENTS.md` files apply only to work on their branches.

## 2. The archive boundary

- `archive/` is read-only. Do not edit, move, reformat, or delete it, and do not rewrite its history.
- The site never imports, loads, or links code from `archive/`. Eleventy reads only `src/`.
- Where the archive's documents are out of date, the root documents say so: every hosted resource of both archived applications was deleted on 2026-12-10, and their database backups were deleted afterwards on the owner's instruction. Nothing of their content remains.

## 3. Hosting

- **The site is hosted on Vercel**, project `refrain`, at <https://refrain.raioviajante.com> (the owner's decision, 2026-12-10). The project is connected to this repository: every push to `main` is deployed to production, and every pull request gets a preview.
- `vercel.json` holds the hosting rules: the build, security headers (a Content-Security-Policy that allows no scripts), a redirect from paths without a trailing slash, and a 404 page per language. Change it in a pull request, like the code.
- The site needs no environment variables or secrets. Do not add any; `.env*` files are ignored.

## 4. Privacy and security

- The repository is public. Security never depends on the code being secret.
- Never commit secrets or `.env` files. The site has no cookies, no analytics, no external fonts, and loads nothing from other origins: keep it that way.

## 5. The design

- The design is v2 (the owner's redesign, 2026-12-14, exported as `Refrain-v2.zip`, with its guide `DESIGN.md`). Linen paper `#EDE8DE`, ink `#1E1E1E`, ink-blue links `#2A4A8C`, visited links faded plum `#6A3A78`, stone rules `#A8A39A`, boxes `#E4DED2` / `#D9D2C4`, bark `#3B3129`, dry leaves `#A27846`. Verdana, no web fonts. Links are plain and underlined; older texts write them `[ like this ]`, and the build takes the brackets off (`lib/links.js`).
- Native HTML wherever it fits: `<details>`, `<progress>`, `<table>`, `<dl>`. A page's growth is its bullet in lists (`ul.m`, `li.seed` ○ / `li.bud` ■ / `li.ever` ●); notes carry an infobox; the foot has three columns ("the garden today", counted from the pages; "wander"; "elsewhere").
- One stylesheet, `src/assets/style.css`. One column, 600 px, on every page (the owner's decision, 2026-12-14): the same width and the same margins everywhere; a page does not set its own width. Margin notes sit beside the column from 1161 px and move into the text below that; phones below 640 px.
- Dry branches are grown at the top and the foot of every page by `lib/twigs.js` (a port of the design's `twigs2.py`) from each page's English URL; the 404 page shows the design's dry tree. Each page has its own creature at the foot (`src/_includes/creatures/`).
- A link appears only once the page it leads to is published: no visible link leads to the 404 page, and an element with no real destination yet (a section, a list entry, the random link, rss, the web ring) stays hidden (the owner's decision, 2026-12-13; `pnpm check` enforces it). `lib/links.js` still sends a link to a missing page to the 404 page in the page's language, as a safety net. Portuguese pages link only to `/pt/` pages, except the language switch.
- Links to other sites are welcome (a garden of discoveries and references), as long as they are sound and safe: absolute `https` URLs, with no credentials, and `rel="noopener"` if they open a new tab (`pnpm check` checks them). Only `<a>` may point elsewhere: pages load nothing from other origins. Authorship is credited as RaioViajante, linked to <https://raioviajante.com/>.
- The branches are drawn once for desktop (1280 px wide) and once for phones (390 px). They are never scaled up on wide screens: mirrored copies continue them to either side.
- A page weighs less than 300,000 bytes, and less than 100,000 without its branches (`pnpm check` enforces it in bytes for the games, art and literature areas). The branches alone take some 190–225 kB of every page: making them lighter is left for the final technical review (the owner's decision, 2026-12-15), and the design does not change before then. The test of every page measures characters, while the games test measures bytes: settling that difference is also left for that review (the owner’s decision, 2026-12-16).
- Accessibility: keyboard focus visible, decorative branches hidden from assistive technology, `lang` set to the page's language.

## 6. Engineering

- Use pnpm with the committed lockfile. Add a dependency only when a task needs it, at a version you have verified.
- `pnpm check` builds the site and runs every test; CI (`Verify`) runs the same, plus `pnpm audit`.
- Repository text is in English (site content is in both languages). Conventional Commits, one concern per commit, a focused branch per change; never commit directly to `main`.
- Claude may merge its own pull request once `Verify` is green and GitHub reports it mergeable without bypassing branch protection (the owner's permission, 2026-12-10). Never merge with `--admin` or any other bypass.
- Destructive operations (deleting files or branches, rewriting history, deleting hosted resources or data) need the owner's explicit approval.
- Never report a check as passing unless you ran it and saw the output.

## 7. Handoff

End each session with: **State** (branch, last commit, PR, working tree), **Done**, **Verified** (commands and actual results), **Not verified / risks**, and **Next**.
