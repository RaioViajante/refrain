import { random } from "./ivy.js";

/**
 * Picks a page to wander to: any planted page except the one you are on.
 * Returns its URL, or "/404.html" if there is nowhere else to go.
 *
 * @param {{url: string}[]} pages
 * @param {string} currentUrl
 * @param {number} seed
 */
export function wander(pages, currentUrl, seed) {
  const elsewhere = (pages || []).filter((p) => p.url && p.url !== currentUrl);
  if (elsewhere.length === 0) return "/404.html";
  return random(seed).pick(elsewhere).url;
}
