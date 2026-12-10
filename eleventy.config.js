import { ivyTop, ivyBranch, hashSeed } from "./lib/ivy.js";
import { wander } from "./lib/wander.js";
import { plantLinks, holdBrackets } from "./lib/links.js";
import { readFileSync } from "node:fs";
import i18n from "./src/_data/i18n.js";
import creatureTitles from "./src/_data/creatures.js";

// Pages under /pt/ are the Portuguese garden; everything else is English.
const isPt = (url) => typeof url === "string" && url.startsWith("/pt/");
const notFoundFor = (url) => (isPt(url) ? "/pt/404.html" : "/404.html");

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets/style.css": "style.css" });
  eleventyConfig.addWatchTarget("./lib/");

  // The ivy at the top of each page, grown from the page's own URL.
  eleventyConfig.addShortcode("ivy", (url, wilted = false) =>
    ivyTop(url, "wide", wilted) + ivyTop(url, "narrow", wilted),
  );
  eleventyConfig.addShortcode("ivyBranch", (url, label, title) => ivyBranch(url, label, title));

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
    return holdBrackets(plantLinks(content, knownUrls, notFoundFor(this.page.url)));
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
