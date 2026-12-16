#!/usr/bin/env node
// Looks at every page of the built site in a real browser, at several widths,
// and reports what tests on HTML cannot see: sideways scrolling, margin notes
// cut off or over the text, a link breaking with a tiny fragment on a line of its own,
// console errors. Saves a full-page screenshot of each page at each width.
//
// Playwright is not a dependency of the site. Install it somewhere disposable
// and point PLAYWRIGHT_DIR at that folder (see ../SKILL.md).
//
//   PLAYWRIGHT_DIR=/path/to/pw node look.mjs [--base http://localhost:8080]
//     [--site _site] [--widths 3440,1280,390] [--pages /,/pt/] [--out dir]
import { createRequire } from "node:module";
import { readdirSync, statSync, mkdirSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const args = {};
for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, "")] = process.argv[i + 1];

const base = (args.base ?? "http://localhost:8080").replace(/\/$/, "");
const site = resolve(args.site ?? "_site");
const out = resolve(args.out ?? "look");
const widths = (args.widths ?? "3440,1280,390").split(",").map(Number);

if (!process.env.PLAYWRIGHT_DIR) {
  console.error("Set PLAYWRIGHT_DIR to a folder where playwright is installed (npm i playwright).");
  process.exit(2);
}
const { chromium } = createRequire(join(resolve(process.env.PLAYWRIGHT_DIR), "package.json"))("playwright");

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
const pages = args.pages
  ? args.pages.split(",")
  : files(site)
      .filter((f) => f.endsWith(".html"))
      .map((f) => "/" + relative(site, f).split(sep).join("/").replace(/index\.html$/, ""))
      .sort();

mkdirSync(out, { recursive: true });
const problems = [];
const browser = await chromium.launch();

for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  let current = "";
  page.on("console", (m) => {
    if (m.type() === "error" && !/404\.html$/.test(current)) problems.push(`${width}px ${current}: console: ${m.text()}`);
  });

  for (const url of pages) {
    current = url;
    const response = await page.goto(base + url);
    const status = response?.status() ?? 0;
    if (status >= 400 && !url.endsWith("404.html")) problems.push(`${width}px ${url}: HTTP ${status}`);

    const found = await page.evaluate(() => {
      const issues = [];
      const sw = document.documentElement.scrollWidth;
      if (sw > innerWidth) issues.push(`scrolls sideways (${sw}px wide)`);

      // margin notes: never cut off by the edge of the window, never over the text
      const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
      const blocks = [...document.querySelectorAll(".v2 > :not(.note), .prose > :not(.note)")].filter((el) => !el.classList.contains("prose") && el.offsetParent);
      for (const note of document.querySelectorAll(".note")) {
        if (!note.offsetParent) continue;
        const r = note.getBoundingClientRect();
        const what = note.textContent.trim().slice(0, 40);
        if (r.left < 0 || r.right > innerWidth) issues.push(`a margin note runs off the window: ${what}`);
        for (const el of blocks) if (overlap(r, el.getBoundingClientRect())) issues.push(`a margin note covers the text: ${what}`);
      }

      for (const a of document.querySelectorAll("a")) {
        if (!a.offsetParent) continue;
        const rects = [...a.getClientRects()];
        if (rects.length > 1 && rects.at(-1).width < 25) {
          issues.push(`link breaks with a stray "${a.textContent.trim().slice(-6)}": ${a.textContent.trim().slice(0, 50)}`);
        }
      }
      return issues;
    });
    for (const issue of found) problems.push(`${width}px ${url}: ${issue}`);

    const name = url === "/" ? "home" : url.replace(/^\/|\/$/g, "").replace(/\//g, "_");
    await page.screenshot({ path: join(out, `${name}-${width}.png`), fullPage: true });
  }
  await context.close();
}
await browser.close();

console.log(`${pages.length} pages × ${widths.length} widths, screenshots in ${out}`);
if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
console.log("no problems found");
