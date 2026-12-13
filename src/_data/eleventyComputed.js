// Values every page gets from its language.
import i18n from "./i18n.js";

const PT = /^\/pt(?=\/)/;

export default {
  // the words the layouts use, in the page's language
  t: (data) => i18n[data.lang],
  // the same page in the other language
  otherUrl: (data) => {
    const url = data.page.url;
    if (typeof url !== "string") return url;
    return PT.test(url) ? url.replace(PT, "") : `/pt${url}`;
  },
  // the page's address in English: both languages grow the same ivy. A page
  // whose ivy would hang over its text may give another seed (ivySeed).
  seedUrl: (data) => data.ivySeed || (typeof data.page.url === "string" ? data.page.url.replace(PT, "") : ""),
};
