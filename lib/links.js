// Links inside the site are written to where a page will live, e.g.
// /garden/saudade/. Until that page is planted, the link leads to the 404
// page instead, as the design asks; once it exists, the link works by itself.

const HREF = /(<a\b[^>]*?\bhref=")(\/[^"#?]*)([^"]*")/g;

/** Normalizes a path to the form Eleventy uses for URLs. */
function asUrl(path) {
  if (path.endsWith("/") || /\.[a-z0-9]+$/i.test(path)) return path;
  return `${path}/`;
}

/**
 * @param {string} html
 * @param {Set<string>} knownUrls  every URL the site builds
 * @returns {string}
 */
export function plantLinks(html, knownUrls) {
  return html.replace(HREF, (match, start, path, rest) => {
    if (knownUrls.has(asUrl(path))) return match;
    return `${start}/404.html${rest.replace(/^[^"]*/, "")}`;
  });
}
