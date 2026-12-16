// Links inside the site are written to where a page will live, e.g.
// /garden/saudade/. Until that page is planted, the link leads to the 404
// page instead, as the design asks; once it exists, the link works by itself.

const HREF = /(<a\b[^>]*?\bhref=")(\/[^"#?]*)([^"]*")/g;

/**
 * Links used to be written "[ like this ]", and the texts still are. The
 * design (v2) draws plain underlined links, so the brackets inside a link
 * are taken off when the site is built; the texts stay as they were written.
 * @param {string} html
 * @returns {string}
 */
export function unbracket(html) {
  return html.replace(/(<a\b[^>]*>)\[(?: |&nbsp;)((?:(?!<\/?a\b)[\s\S])*?)(?: |&nbsp;)\](?=<\/a>)/g, (m, open, inner) => open + inner.replace(/&nbsp;/g, " "));
}

/**
 * A link's last two words stay together, so that a link never ends with one
 * short word alone on a line (the brackets used to hold them), also when the
 * whole link is in italics (a title).
 * @param {string} html
 * @returns {string}
 */
export function holdTail(html) {
  return html.replace(/(<a\b[^>]*>(?:<(?:em|i)>)?)([^<]*\S) (\S{1,12})(?=(?:<\/(?:em|i)>)?<\/a>)/g, "$1$2&nbsp;$3");
}

const NEXT_CITATION = /(?<=<sup><a href="#r\d+">\d+<\/a><\/sup>)(?:\s|&nbsp;)*<sup>(?=<a href="#r\d+">)/g;

/**
 * Marks a citation that comes right after another one (<sup class="next">),
 * so that the stylesheet can draw a comma between the two: ¹,². A space left
 * between them goes, or the comma would stand after it: ¹ ,². It is done
 * here because CSS cannot: "sup + sup" ignores text, and also matches two
 * citations with a whole sentence between them.
 * @param {string} html
 * @returns {string}
 */
export function markNextCitations(html) {
  return html.replace(NEXT_CITATION, '<sup class="next">');
}

/** Normalizes a path to the form Eleventy uses for URLs. */
function asUrl(path) {
  if (path.endsWith("/") || /\.[a-z0-9]+$/i.test(path)) return path;
  return `${path}/`;
}

/**
 * @param {string} html
 * @param {Set<string>} knownUrls  every URL the site builds
 * @param {string} [notFound]  the 404 page in the page's language
 * @returns {string}
 */
export function plantLinks(html, knownUrls, notFound = "/404.html") {
  return html.replace(HREF, (match, start, path, rest) => {
    if (knownUrls.has(asUrl(path))) return match;
    return `${start}${notFound}${rest.replace(/^[^"]*/, "")}`;
  });
}
