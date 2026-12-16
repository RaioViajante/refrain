import { hashSeed } from "./lib/seed.js";
import { bands } from "./lib/twigs.js";
import { wander } from "./lib/wander.js";
import { plantLinks, unbracket, holdTail, markNextCitations } from "./lib/links.js";
import { gardenOfKind, recentlyTended, pagesAt, linkedFrom, releaseCounts, shortDate, ptDate, localUrl, growthClass, gardenToday, sectionOf, sections, archivePages, archiveLetters } from "./lib/garden.js";
import { readFileSync } from "node:fs";
import i18n from "./src/_data/i18n.js";
import creatureTitles from "./src/_data/creatures.js";

// Pages under /pt/ are the Portuguese garden; everything else is English.
const isPt = (url) => typeof url === "string" && url.startsWith("/pt/");
const notFoundFor = (url) => (isPt(url) ? "/pt/404.html" : "/404.html");

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets/style.css": "style.css" });
  // The icons and the share image, drawn with the design (v2).
  eleventyConfig.addPassthroughCopy({ "src/assets/icons": "icons", "src/assets/icons/favicon.ico": "favicon.ico" });
  eleventyConfig.addWatchTarget("./lib/");

  // The dry branches at the top and the foot of each page, grown from the
  // page's English URL (lib/twigs.js).
  eleventyConfig.addShortcode("twigs", (url, where) => bands(url, where));
  // The dry tree of the 404 page, as the design drew it.
  eleventyConfig.addShortcode("tree", (label) =>
    `<svg class="tree404" role="img" aria-label="${label}" viewBox="10 34 250 206" width="300" height="247">${readFileSync("src/_includes/tree-404.svg", "utf8").trim()}</svg>`,
  );

  // The creature at the foot of a page. The drawings carry their English
  // words; in Portuguese they say theirs from src/_data/creatures.js.
  eleventyConfig.addShortcode("creature", (name, lang = "en") => {
    const svg = readFileSync(`src/_includes/creatures/${name}.svg`, "utf8").trim();
    if (lang === "en") return svg;
    const t = i18n[lang];
    return svg
      .replace(/aria-label="[^"]*"/, `aria-label="${name === "snail" ? t.snail : t.creature}"`)
      .replace(/<title>[^<]*<\/title>/, `<title>${creatureTitles[name]}</title>`);
  });

  // "take me somewhere random": picked when the site is built, never the
  // page you are on, and always in the page's language.
  eleventyConfig.addFilter("wander", (pages, currentUrl) =>
    wander(
      (pages || []).filter((p) => isPt(p.url) === isPt(currentUrl)),
      currentUrl,
      hashSeed(`${currentUrl}@${buildStamp}`),
      notFoundFor(currentUrl),
    ),
  );

  // Nunjucks has no map(); pluck(list, key) gives every item's key.
  eleventyConfig.addFilter("pluck", (items, key) => (items || []).map((item) => item[key]));

  // where(list, key, value): the items whose key equals value.
  eleventyConfig.addFilter("where", (items, key, value) =>
    (items || []).filter((item) => item[key] === value),
  );

  // Lists derived from the pages themselves (lib/garden.js): the archive,
  // the garden's sections, "recently tended", and links between pages.
  eleventyConfig.addFilter("archiveLetters", archiveLetters);
  eleventyConfig.addCollection("archivePages", (api) => archivePages(api.getAll()));
  eleventyConfig.addFilter("gardenOfKind", gardenOfKind);
  eleventyConfig.addFilter("recentlyTended", recentlyTended);
  eleventyConfig.addFilter("pagesAt", pagesAt);
  eleventyConfig.addFilter("linkedFrom", linkedFrom);
  eleventyConfig.addFilter("releaseCounts", releaseCounts);
  eleventyConfig.addFilter("shortDate", shortDate);
  eleventyConfig.addFilter("ptDate", ptDate);
  eleventyConfig.addFilter("localUrl", localUrl);
  // The design (v2): growth bullets, the counts at the foot, the section a
  // page belongs to, and the "contents" box of a page's sections.
  eleventyConfig.addFilter("growthClass", growthClass);
  eleventyConfig.addFilter("gardenToday", gardenToday);
  eleventyConfig.addFilter("sectionOf", sectionOf);
  eleventyConfig.addFilter("sections", sections);

  // The small mark a page carries in lists: its count, or how grown it is.
  eleventyConfig.addFilter("pageMark", (url, items) => {
    const item = (items || []).find((i) => i.url === url);
    return item ? item.data.mark || item.data.growth || item.data.kind : "";
  });

  // A date as the page's language writes it: "13 dec 2026", "13 dez 2026".
  eleventyConfig.addFilter("dateIn", (text, lang) => (lang === "pt-BR" ? ptDate(text) : text));

  // A discography's releases counted by section: ["9 studio albums", "3 EPs"].
  eleventyConfig.addFilter("releaseParts", (sections, lang) =>
    releaseCounts(sections).byKind.map(({ kind, n }) => i18n[lang].releases[kind](n)),
  );

  // A filmography's works counted by section: ["12 features", "3 shorts"].
  // Data text for the cinema pages: plain text is escaped, HTML written in
  // the data (references) is kept, and *titles* become italics.
  eleventyConfig.addFilter("prose", (text) => {
    if (!text) return "";
    const s = /<[a-z]/i.test(text) ? String(text) : String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    return s.replace(/(^|[\s(“‘—–/])\*([^*\s][^*]*?)\*(?=$|[\s.,;:!?)”’—–/])/g, "$1<em>$2</em>");
  });
  // A long title in a narrow column keeps its last two words together, so a
  // link never ends with a word or two alone on a line.
  eleventyConfig.addFilter("keepTail", (text) => {
    const s = String(text ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    return s.replace(/ (\S+)$/, "&nbsp;$1");
  });
  eleventyConfig.addFilter("filmParts", (sections, lang) =>
    (sections || []).map((s) => i18n[lang].filmSections[s.kind](s.works.length)),
  );
  // A ludography's games counted by role: ["9 directed", "3 produced"].
  eleventyConfig.addFilter("ludoParts", (sections, lang) =>
    (sections || []).map((s) => i18n[lang].ludoSections[s.kind](s.works.length)),
  );

  // Pages that can be wandered to: every planted page in the garden and in
  // collections.
  eleventyConfig.addCollection("planted", (api) =>
    api
      .getAll()
      .filter((item) => item.data.planted && !item.data.eleventyExcludeFromCollections)
      .sort((a, b) => a.url.localeCompare(b.url)),
  );

  // Links to pages that are not planted yet lead to the 404 page, on
  // purpose. Once the page exists, the link starts working by itself.
  let knownUrls = new Set();
  eleventyConfig.on("eleventy.contentMap", ({ urlToInputPath }) => {
    knownUrls = new Set(Object.keys(urlToInputPath));
  });
  eleventyConfig.addTransform("plant-links", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return markNextCitations(holdTail(unbracket(plantLinks(content, knownUrls, notFoundFor(this.page.url)))));
  });

  // Small on purpose: no JavaScript ever reaches the browser.
  eleventyConfig.addTransform("no-scripts", function (content) {
    if ((this.page.outputPath || "").endsWith(".html") && /<script\b/i.test(content)) {
      throw new Error(`${this.page.inputPath}: pages must not contain <script>`);
    }
    return content;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}

// One random draw per build, so "random" changes from build to build but is
// consistent within one.
const buildStamp = process.env.REFRAIN_WANDER_SEED ?? String(Date.now());
