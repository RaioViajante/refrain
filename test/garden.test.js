// The lists the site derives from its own pages (lib/garden.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDate, ptDate, shortDate, sortKey, archiveGroups, gardenOfKind, recentlyTended, pagesAt, linkedFrom, releaseCounts, localUrl } from "../lib/garden.js";

const item = (url, data) => ({ url, data });

test("dates are read in either language", () => {
  assert.equal(parseDate("13 dec 2026").toISOString(), "2026-12-13T00:00:00.000Z");
  assert.equal(parseDate("2 fev 2025").toISOString(), "2025-02-02T00:00:00.000Z");
  assert.equal(parseDate("someday"), null);
  assert.equal(ptDate("13 dec 2026"), "13 dez 2026");
  assert.equal(shortDate("7 dec 2026", "en"), "07 dec");
  assert.equal(shortDate("7 dec 2026", "pt-BR"), "07 dez");
});

test("titles sort without their definite article or accents", () => {
  assert.equal(sortKey("The Beatles"), "beatles");
  assert.equal(sortKey("a small history of grunge"), "a small history of grunge");
  assert.equal(sortKey("a árvore genealógica de Seattle", "pt-BR"), "arvore genealogica de seattle");
  assert.equal(sortKey("“quoted”"), "quoted”");
});

test("the archive groups pages by letter, in their language only", () => {
  const items = [
    item("/garden/b/", { title: "the bee", kind: "word" }),
    item("/garden/a/", { title: "an ant", kind: "word" }),
    item("/garden/x/", { title: "no kind" }),
    item("/pt/garden/a/", { title: "a formiga", kind: "palavra" }),
  ];
  assert.deepEqual(
    archiveGroups(items, "en").map((g) => [g.letter, g.pages.map((p) => p.url)]),
    [["a", ["/garden/a/"]], ["b", ["/garden/b/"]]],
  );
  assert.deepEqual(archiveGroups(items, "pt-BR").map((g) => g.letter), ["f"]);
});

test("the garden's sections take pages of one kind, whatever the language", () => {
  const items = [item("/pt/garden/q/", { title: "por quê?", kind: "pergunta" }), item("/garden/q/", { title: "why?", kind: "question" })];
  assert.deepEqual(gardenOfKind(items, "question", "pt-BR").map((i) => i.url), ["/pt/garden/q/"]);
  assert.deepEqual(gardenOfKind(items, "question", "en").map((i) => i.url), ["/garden/q/"]);
});

test("recently tended: newest first, then by the order a page asks for", () => {
  const items = [
    item("/a/", { tended: "1 dec 2026" }),
    item("/b/", { tended: "13 dec 2026" }),
    item("/c/", { tended: "13 dec 2026", recentOrder: 1 }),
    item("/d/", { tended: "13 dec 2026", recent: false }),
    item("/e/", {}),
  ];
  assert.deepEqual(recentlyTended(items, "en").map((i) => i.url), ["/c/", "/b/", "/a/"]);
  assert.equal(recentlyTended(items, "en", 1).length, 1);
});

test("links by English address resolve to the page in the reader's language", () => {
  const items = [item("/garden/a/", { title: "a", growth: "seedling" }), item("/pt/garden/a/", { title: "uma", growth: "muda" })];
  assert.deepEqual(pagesAt(["/garden/a/"], items, "pt-BR"), [{ url: "/pt/garden/a/", title: "uma", mark: "muda" }]);
  assert.throws(() => pagesAt(["/garden/missing/"], items, "en"), /no page at \/garden\/missing\//);
  assert.equal(localUrl("/garden/a/", "pt-BR"), "/pt/garden/a/");
  assert.equal(localUrl("https://example.org/", "pt-BR"), "https://example.org/");
});

test("“linked from” is worked out from the other pages", () => {
  const items = [
    item("/garden/a/", { title: "a", linksTo: ["/garden/b/"], growth: "budding" }),
    item("/pt/garden/a/", { title: "a", linksTo: ["/garden/b/"], growth: "brotando" }),
    item("/garden/c/", { title: "c", linksTo: [] }),
  ];
  assert.deepEqual(linkedFrom(items, "/garden/b/", "en"), [{ url: "/garden/a/", title: "a", mark: "budding" }]);
  assert.deepEqual(linkedFrom(items, "/pt/garden/b/", "pt-BR").map((p) => p.url), ["/pt/garden/a/"]);
});

// Restored from the first design (removed on 2026-12-13 with the example):
// "heard" counts the album playing now, as the design does: 4 of 7.
test("a discography counts what has been heard", () => {
  const albums = ["heard", "heard", "heard", "listening now", "not yet", "not yet", "not yet"].map((status) => ({ status }));
  assert.deepEqual(releaseCounts([{ kind: "albums", releases: albums }]), { byKind: [{ kind: "albums", n: 7 }], total: 7, heard: 4, marked: 7 });
  const unmarked = releaseCounts([{ kind: "studio", releases: [{}, {}] }, { kind: "ep", releases: [{}] }]);
  assert.deepEqual(unmarked, { byKind: [{ kind: "studio", n: 2 }, { kind: "ep", n: 1 }], total: 3, heard: 0, marked: 0 });
});
