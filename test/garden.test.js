// The lists the site derives from its own pages (lib/garden.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDate, ptDate, shortDate, sortKey, archiveGroups, archivePages, archiveLetters, ARCHIVE_PART, gardenOfKind, recentlyTended, pagesAt, linkedFrom, releaseCounts, localUrl } from "../lib/garden.js";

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

// made-up pages: n in each language, all under one letter unless `letters` says more
const garden = (n, letters = "s") =>
  Array.from({ length: n }, (_, i) => {
    const title = `${letters[i % letters.length]} page ${String(i).padStart(6, "0")}`;
    return [item(`/garden/p${i}/`, { title, kind: "word" }), item(`/pt/garden/p${i}/`, { title, kind: "palavra" })];
  }).flat();

for (const total of [1000, 2500, 5000, 10000, 20000]) {
  test(`the archive holds ${total} pages of one letter in parts no larger than ${ARCHIVE_PART}`, () => {
    const items = garden(total);
    const [s] = archiveLetters(items, "en");
    assert.equal(s.parts.length, Math.ceil(total / ARCHIVE_PART));
    assert.ok(s.parts.every((p) => p.count <= ARCHIVE_PART));
    const urls = s.parts.flatMap((p) => p.entries.map((e) => e.url));
    assert.equal(new Set(urls).size, total);
  });
}

test("a part's address never moves when the archive grows", () => {
  const before = archivePages(garden(450)).map((p) => [p.id, p.part].join("/"));
  const after = archivePages(garden(5000, "sabc")).map((p) => [p.id, p.part].join("/"));
  for (const page of before) assert.ok(after.includes(page), page);
});

test("both languages share the archive's addresses, however their titles fall", () => {
  // 500 titles under s in English, 10 in Portuguese
  const items = [
    ...Array.from({ length: 500 }, (_, i) => item(`/garden/p${i}/`, { title: `s ${i}`, kind: "word" })),
    ...Array.from({ length: 500 }, (_, i) => item(`/pt/garden/p${i}/`, { title: i < 10 ? `s ${i}` : `t ${i}`, kind: "palavra" })),
  ];
  assert.deepEqual(archivePages(items).map((p) => [p.id, p.part, p.parts]), [["s", 1, 3], ["s", 2, 3], ["s", 3, 3], ["t", 1, 3], ["t", 2, 3], ["t", 3, 3]]);
  const [s] = archiveLetters(items, "pt-BR");
  assert.equal(s.parts.reduce((n, p) => n + p.count, 0), 10);
  assert.ok(s.parts.every((p) => p.count > 0));
  assert.deepEqual(archiveLetters(items, "en").map((g) => g.id), ["s"]);
});

// what the archive must never do, whatever the titles: lose a page, list one
// twice, or break the order from one part to the next
test("every page of each language is listed once, in order, whatever its title", () => {
  const odd = ["1999", "2046", "oak", "the ørn", "owl", "the Ω", "Ωmega", "北斎", "a “quoted” title", "Øystein", "Łódź", "æsir", "the 1984", "... and", "Émile", "zebra"];
  const words = [...odd, ...Array.from({ length: 40 }, (_, i) => `${odd[i % odd.length]} ${i}`)];
  const items = words.flatMap((w, i) => [item(`/garden/p${i}/`, { title: w, kind: "word" }), item(`/pt/garden/p${i}/`, { title: `o ${words.at(-1 - i)}`, kind: "palavra" })]);
  for (const lang of ["en", "pt-BR"]) {
    const letters = archiveLetters(items, lang, 3);
    const listed = letters.flatMap((g) => g.parts.flatMap((p) => p.entries));
    const expected = items.filter((i) => i.url.startsWith("/pt/") === (lang !== "en")).map((i) => i.url);
    assert.deepEqual(listed.map((p) => p.url).sort(), expected.sort(), lang);
    assert.equal(new Set(letters.map((g) => g.id)).size, letters.length, `${lang}: a letter twice`);
    for (const g of letters) {
      const keys = g.parts.flatMap((p) => p.entries.map((e) => e.key));
      assert.deepEqual(keys, [...keys].sort((a, b) => a.localeCompare(b)), `${lang} ${g.id}: order across parts`);
      assert.ok(g.parts.every((p) => p.range), `${lang} ${g.id}: a part with no label`);
    }
  }
});

test("letters written in one piece file under their plain letter", () => {
  assert.deepEqual(["Øystein", "Łódź", "æsir"].map((t) => sortKey(t)[0]), ["o", "l", "a"]);
});

test("a language fills the first parts before the others", () => {
  const items = [
    ...Array.from({ length: 9 }, (_, i) => item(`/garden/p${i}/`, { title: `s ${i}`, kind: "word" })),
    ...Array.from({ length: 4 }, (_, i) => item(`/pt/garden/p${i}/`, { title: `s ${i}`, kind: "palavra" })),
  ];
  assert.deepEqual(archiveLetters(items, "pt-BR", 3)[0].parts.map((p) => p.count), [2, 1, 1]);
});

test("titles that start with no letter are kept under num", () => {
  const items = [item("/garden/n/", { title: "1999", kind: "word" })];
  assert.deepEqual(archiveLetters(items, "en").map((g) => [g.id, g.letter, g.url]), [["num", "#", "/archive/num/"]]);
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
