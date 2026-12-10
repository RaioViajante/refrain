import { test } from "node:test";
import assert from "node:assert/strict";
import { plantLinks, holdBrackets } from "../lib/links.js";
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

test("a link's brackets never wrap onto a line of their own", () => {
  assert.equal(
    holdBrackets('<a href="/garden/">[ the garden ]</a> [ not a link ]'),
    '<a href="/garden/">[&nbsp;the garden&nbsp;]</a> [ not a link ]',
  );
});
