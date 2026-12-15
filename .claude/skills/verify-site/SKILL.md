---
name: verify-site
description: How to verify a change to Refrain before and after it ships. Covers the build and tests, a look at every page in a real browser at ultrawide, desktop and phone widths (a script included), comparing against the owner's design, and confirming the live site on Vercel after merge. Use it before reporting any change to pages, styles, the branches, layouts or hosting as done.
argument-hint: "[what changed]"
---

# Verify the site

**Change:** $ARGUMENTS

Report only what you ran and saw. Say which checks you skipped and why.

## 1. Build and tests

```sh
pnpm check
```

This cleans `_site/`, builds it, and runs every test in `test/`:

- the branches, links and random-link units;
- every built page: no scripts, nothing loaded from elsewhere, links and anchors resolve, one `h1`, the language switch, the 404 per language, size;
- **both languages:** every page exists in English and in Portuguese, and the two versions link to the same pages.

`pnpm dev` can keep running meanwhile: it builds into `_dev/`, never into `_site/`.

## 2. Look at it in a browser

HTML tests cannot see layout. `scripts/look.mjs` opens every built page at 3440, 1280 and 390 px. It saves full-page screenshots and fails on:

- sideways scrolling;
- a margin note cut off by the window, or covering the text;
- a link breaking with a tiny fragment on a line of its own (such as a lone `]`);
- an HTTP error, or a console error outside the 404 pages.

Playwright is not a dependency of the site. Install it once, in the session's scratchpad (`$SCRATCH` below):

```sh
cd "$SCRATCH" && mkdir -p pw && cd pw && npm init -y >/dev/null && npm i playwright && npx playwright install chromium
```

Then serve the site (`pnpm dev` serves `http://localhost:8080`) and run, from the repository root:

```sh
pnpm build
PLAYWRIGHT_DIR="$SCRATCH/pw" node .claude/skills/verify-site/scripts/look.mjs --out "$SCRATCH/look"
```

Options:
- `--pages /,/pt/` checks only some pages; `--widths 1280,390` changes the widths;
- `--base` points at another server;
- `--site` names the built folder it lists pages from.

**Open the screenshots that matter and look at them.** The script finds breakage, not ugliness. For a Portuguese page, also check that nothing in it was left in English.

## 3. Against the design (layout or style changes)

The design is the owner's export, `~/Desktop/Refrain-v2.zip` (design v2, 2026-12-14): `site/` holds its 10 reference pages, `DESIGN.md` its guide, `design-source/` the desktop and mobile artboards. Unzip it into its own new folder in the scratchpad and serve `site/` with `python3 -m http.server`.

For each page at 1280 and 390 px, compare the top `y` of every `h1`, `h3`, `hr`, table, list, `pre`, figure and the footer between the design and the build. The v2 port keeps the owner's own texts, which are not the design's sample texts, so positions differ where the texts do; compare the structure (the same components in the same order, the column, the branches, the foot) and the spacing between components. Any other difference must be explained by the change.

If the zip is gone, say so, and compare against the live site instead.

## 4. After merging: the live site

Vercel deploys every push to `main` (project `refrain`, team `raioviajando`). Within a minute or two:

```sh
vercel ls refrain --prod | head -4        # newest production deployment is Ready
vercel api /v13/deployments/refrain.raioviajante.com \
  | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).meta.githubCommitSha))'
git rev-parse origin/main                  # the same commit
```

Then check the changed pages, in both languages:

```sh
for u in /the/page/ /pt/the/page/; do curl -s -o /dev/null -w "%{http_code} $u\n" https://refrain.raioviajante.com$u; done
PLAYWRIGHT_DIR="$SCRATCH/pw" node .claude/skills/verify-site/scripts/look.mjs \
  --base https://refrain.raioviajante.com --pages /the/page/,/pt/the/page/ --out "$SCRATCH/live"
```

`vercel.json` gives:
- a 308 from a path without a trailing slash;
- a 404 status with `/pt/404.html` under `/pt/` and `/404.html` elsewhere;
- a Content-Security-Policy that allows no scripts.

A change to `vercel.json` needs these checked on the pull request's preview first, with `vercel curl <preview-url>/path`, because previews are protected.
