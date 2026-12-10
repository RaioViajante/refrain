// Links inside the site are written to where a page will live, e.g.
// /garden/saudade/. Until that page is planted, the link leads to the 404
// page instead, as the design asks; once it exists, the link works by itself.

const HREF = /(<a\b[^>]*?\bhref=")(\/[^"#?]*)([^"]*")/g;

/**
 * Links are written "[ like this ]". A bracket must never wrap onto a line
 * of its own: the spaces inside the brackets become non-breaking.
 * @param {string} html
 * @returns {string}
 */
export function holdBrackets(html) {
  return html.replace(/(<a\b[^>]*>)\[ ([^<]*?) \](?=<\/a>)/g, "$1[&nbsp;$2&nbsp;]");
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
