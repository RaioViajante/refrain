import { test } from "node:test";
import assert from "node:assert/strict";
import { plantLinks, unbracket, holdTail } from "../lib/links.js";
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
