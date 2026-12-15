import { random } from "./seed.js";

/**
 * Picks a page to wander to: any planted page except the one you are on.
 * Returns its URL, or the 404 page if there is nowhere else to go.
 *
 * @param {{url: string}[]} pages
 * @param {string} currentUrl
 * @param {number} seed
 * @param {string} [notFound]
 */
export function wander(pages, currentUrl, seed, notFound = "/404.html") {
  const elsewhere = (pages || []).filter((p) => p.url && p.url !== currentUrl);
  if (elsewhere.length === 0) return notFound;
  return random(seed).pick(elsewhere).url;
}
