import { test } from "node:test";
import assert from "node:assert/strict";
import { plantLinks, unbracket, holdTail, markNextCitations } from "../lib/links.js";
import { wander } from "../lib/wander.js";

const known = new Set(["/", "/garden/", "/garden/slime-moulds/", "/404.html"]);

test("links to planted pages are kept", () => {
  const html = '<a href="/garden/slime-moulds/">x</a><a href="/garden/">y</a>';
  assert.equal(plantLinks(html, known), html);
});

test("links to pages not planted yet lead to the 404 page", () => {
  assert.equal(
    plantLinks('<a href="/garden/saudade/">saudade</a>', known),
    '<a href="/404.html">saudade</a>',
  );
});

test("a missing page's fragment is dropped with it", () => {
  assert.equal(plantLinks('<a href="/garden/x/#top">x</a>', known), '<a href="/404.html">x</a>');
});

test("fragments, stylesheets and outside links are left alone", () => {
  const html =
    '<a href="#r1">1</a><link rel="stylesheet" href="/style.css"><a href="https://example.org/">e</a>';
  assert.equal(plantLinks(html, known), html);
});

test("paths without a trailing slash still find their page", () => {
  assert.equal(plantLinks('<a href="/garden">g</a>', known), '<a href="/garden">g</a>');
});

test("in Portuguese, missing pages lead to the Portuguese 404", () => {
  assert.equal(
    plantLinks('<a href="/pt/garden/saudade/">saudade</a>', known, "/pt/404.html"),
    '<a href="/pt/404.html">saudade</a>',
  );
});

test("wandering never stays on the same page", () => {
  const pages = [{ url: "/a/" }, { url: "/b/" }, { url: "/c/" }];
  for (let seed = 0; seed < 200; seed++) {
    assert.notEqual(wander(pages, "/b/", seed), "/b/");
  }
});

test("with nowhere else to go, wandering leads to the 404 page", () => {
  assert.equal(wander([{ url: "/a/" }], "/a/", 1), "/404.html");
  assert.equal(wander([], "/", 1), "/404.html");
  assert.equal(wander([], "/pt/", 1, "/pt/404.html"), "/pt/404.html");
});

test("a link's brackets come off, and nothing else's", () => {
  assert.equal(
    unbracket('<a href="/garden/">[ the garden ]</a> [ not a link ] <a href="/x/">[&nbsp;página&nbsp;sobre&nbsp;]</a>'),
    '<a href="/garden/">the garden</a> [ not a link ] <a href="/x/">página sobre</a>',
  );
  assert.equal(unbracket('<a href="/a/">[ <em>Loveless</em> ]</a>'), '<a href="/a/"><em>Loveless</em></a>');
  assert.equal(unbracket('<a href="#r1">1</a> [ <a href="/b/">b</a> ]'), '<a href="#r1">1</a> [ <a href="/b/">b</a> ]');
});

test("a link's last word never sits alone on a line", () => {
  assert.equal(holdTail('<a href="/a/">Gilberto Gil</a>'), '<a href="/a/">Gilberto&nbsp;Gil</a>');
  assert.equal(holdTail('<a href="/a/">one</a>'), '<a href="/a/">one</a>');
  assert.equal(holdTail('<a href="/a/">the <em>Loveless</em> sessions</a>'), '<a href="/a/">the <em>Loveless</em> sessions</a>');
  assert.equal(holdTail('<a href="/a/"><em>Resident Evil 7</em></a>'), '<a href="/a/"><em>Resident Evil&nbsp;7</em></a>');
});

// Citations. cite(1) is how the texts write one; next(2) is one the build
// marked, the only kind the stylesheet draws a comma before.
const cite = (n) => `<sup><a href="#r${n}">${n}</a></sup>`;
const next = (n) => cite(n).replace("<sup>", '<sup class="next">');

test("a single citation after a sentence is left alone", () => {
  for (const html of [`<p>you drop them when you die.${cite(5)}</p>`, `<p>você perde tudo quando morre.${cite(5)}</p>`]) {
    assert.equal(markNextCitations(html), html);
  }
});

test("citations side by side are marked, from the second on", () => {
  assert.equal(markNextCitations(`<p>a film.${cite(1)}${cite(2)}</p>`), `<p>a film.${cite(1)}${next(2)}</p>`);
  assert.equal(markNextCitations(`<p>um filme.${cite(1)}${cite(12)}${cite(3)}</p>`), `<p>um filme.${cite(1)}${next(12)}${next(3)}</p>`);
});

test("a space between two citations goes, and every other space stays", () => {
  assert.equal(markNextCitations(`<p>a film.${cite(1)} ${cite(2)} it</p>`), `<p>a film.${cite(1)}${next(2)} it</p>`);
  assert.equal(markNextCitations(`<p>um filme.${cite(1)} ${cite(2)}&nbsp;${cite(3)}\n  ${cite(4)} ele</p>`), `<p>um filme.${cite(1)}${next(2)}${next(3)}${next(4)} ele</p>`);
  for (const html of [`<p>a ${cite(1)} b ${cite(2)} c</p>`, `<p>a ${cite(1)} , ${cite(2)} </p>`, `<p>x${cite(1)} <em>y</em> ${cite(2)}</p>`, `<p>x${cite(1)}</p> <p>${cite(2)} y</p>`]) {
    assert.equal(markNextCitations(html), html);
  }
});

test("citations with text between them are not marked", () => {
  for (const between of [" and then a whole sentence.", " e depois uma frase inteira.", " <em>Dark Souls</em> ", "<em>x</em>", " a ", "</p><p>", "</td><td>"]) {
    const html = `<p>one.${cite(1)}${between}${cite(2)}</p>`;
    assert.equal(markNextCitations(html), html, between);
  }
});

test("punctuation between citations is text: it stays, and gets no comma of its own", () => {
  for (const between of [",", ", ", ".", ". ", ";", ")", " (", "), ", "”, ", " — ", "…"]) {
    const html = `<p>(one${cite(1)}${between}${cite(2)}).</p>`;
    assert.equal(markNextCitations(html), html, between);
  }
  assert.equal(markNextCitations(`<p>(one,${cite(1)}${cite(2)}), two.</p>`), `<p>(one,${cite(1)}${next(2)}), two.</p>`);
});

test("citations are marked the same at the start, in the middle and at the end of a paragraph", () => {
  for (const [a, b] of [["one", "two"], ["início", "não é só isso"]]) {
    assert.equal(
      markNextCitations(`<p>${cite(1)}${cite(2)} ${a}${cite(3)}, ${b}${cite(4)}${cite(5)}; ${a}.${cite(6)}${cite(7)}</p><p>${cite(8)} ${b}.${cite(9)}</p>`),
      `<p>${cite(1)}${next(2)} ${a}${cite(3)}, ${b}${cite(4)}${next(5)}; ${a}.${cite(6)}${next(7)}</p><p>${cite(8)} ${b}.${cite(9)}</p>`,
    );
  }
});

test("only citations are marked, and marking changes nothing else", () => {
  const html = `x<sup>2</sup><sup>3</sup> <a href="#r1">1</a>${cite(1)}${cite(2)}, ${cite(3)}`;
  const marked = markNextCitations(html);
  assert.equal(marked, `x<sup>2</sup><sup>3</sup> <a href="#r1">1</a>${cite(1)}${next(2)}, ${cite(3)}`);
  assert.equal(marked.replaceAll(' class="next"', ""), html);
  assert.equal(markNextCitations(marked), marked);
});
