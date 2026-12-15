---
layout: layouts/garden-page.njk
title: roguelike and roguelite
here: roguelike and roguelite
kind: word
planted: 14 dec 2026
tended: 14 dec 2026
growth: budding
creature: earthworm
references:
  - id: r1
    text: <a href="https://wichman.org/roguehistory.html">[ A Brief History of Rogue ]</a>, Glenn R. Wichman
  - id: r2
    text: <a href="https://en.wikipedia.org/wiki/Roguelike">[ Roguelike ]</a>, Wikipedia
  - id: r3
    text: <a href="https://groups.google.com/g/rec.games.roguelike.development/c/Orq2_7HhMjI">[ The Berlin Interpretation ]</a>, Jeff Lait, rec.games.roguelike.development, 26 September 2008
  - id: r4
    text: <a href="https://www.inverse.com/gaming/roguelike-games-definition-coined">[ How Hades revolutionized the most controversial genre in video games ]</a>, Danny Paez, Inverse, 2020
linksTo:
  - /garden/what-is-emergent-gameplay/
  - /garden/games-where-knowledge-is-progress/
  - /garden/what-is-a-soulslike/
  - /garden/difficulty-and-learning/
  - /collections/games/series/dragon-quest/
  - /collections/games/blue-prince/
---
<p class="note">a genre named after one game, and then a second word so the argument could go on.</p>

a roguelike is a game that works like *Rogue*. that sounds circular, and the people who care about the word have spent a long time trying to make it less so.

### the game

*Rogue* was made around 1980 by two students in Santa Cruz, California: Michael Toy, who did most of the programming, and Glenn Wichman, who came up with the name.<sup><a href="#r1">1</a></sup> both loved *Adventure*, the text game everyone was playing on university computers. but a puzzle is only new once, so they had the program build the dungeon itself, which meant, in Wichman’s words, “a new adventure every time you played.”<sup><a href="#r1">1</a></sup> there was a practical reason too: the machine couldn’t keep many levels in memory at once.<sup><a href="#r2">2</a></sup>

Ken Arnold’s curses library, written at Berkeley, let it draw rooms and monsters with letters anywhere on the screen. when Toy moved to Berkeley, *Rogue* went into BSD Unix 4.2, and from there onto university computers all over the world.<sup><a href="#r1">1</a></sup>

the descendants came quickly: *Hack*, then *NetHack*, *Moria*, *Angband*.<sup><a href="#r2">2</a></sup> in Japan, Chunsoft’s *Torneko no Daibōken: Fushigi no Dungeon* (1993) took the idea into a [*Dragon Quest*](/collections/games/series/dragon-quest/) spin-off and began the *Mystery Dungeon* series, which usually doesn’t take your character away for good.<sup><a href="#r2">2</a></sup>

### the Berlin Interpretation

in 2008, the people at the International Roguelike Development Conference in Berlin tried to write down what made the genre. Jeff Lait posted the result that September: a canon of five games (*ADOM*, *Angband*, *Crawl*, *NetHack* and *Rogue*) and two lists of factors.<sup><a href="#r3">3</a></sup>

<table class="t">
<thead><tr><th scope="col">high value</th><th scope="col">low value</th></tr></thead>
<tbody>
<tr><td>random environment generation, permadeath, turn-based, grid-based, non-modal, complexity, resource management, hack’n’slash, exploration and discovery</td><td>a single player character, monsters similar to players, tactical challenge, ASCII display, dungeons, numbers</td></tr>
</tbody>
</table>

it wasn’t meant as a fence. the stated purpose was “for the roguelike community to better understand what the community is studying”,<sup><a href="#r3">3</a></sup> and a game can miss a factor and still count, or tick them all and not.<sup><a href="#r2">2</a></sup>

### and then, roguelite

the word that followed is for games that take two things from the list, permadeath and random levels, and leave most of the rest behind: they run in real time, or on platforms, or with cards.<sup><a href="#r2">2</a></sup><sup><a href="#r4">4</a></sup> many also let you keep something between runs: a new character, a new item, money for the next attempt.<sup><a href="#r2">2</a></sup> *Spelunky*, *The Binding of Isaac*, *FTL*, *Rogue Legacy*, *Slay the Spire*.<sup><a href="#r2">2</a></sup> by the Berlin rules, *Hades* isn’t a roguelike at all: it runs in real time, and its hero grows stronger after every death.<sup><a href="#r4">4</a></sup>

someone proposed “procedural death labyrinth” for the whole family.<sup><a href="#r2">2</a></sup> it is, at least, honest.

### what travels

to these eyes, the part of *Rogue* that survived every argument is the deal it makes: you die, you lose the run, and what you keep is what you learned. that’s close kin to [games where knowledge is the progress](/garden/games-where-knowledge-is-progress/), and [*Blue Prince*](/collections/games/blue-prince/) builds a puzzle out of it, with a house that redraws itself every day. the Berlin list’s “complexity” is a cousin of [emergent gameplay](/garden/what-is-emergent-gameplay/), and the habit of naming a genre after one game came back with the [soulslike](/garden/what-is-a-soulslike/). more on losing as a way of learning in [difficulty and learning](/garden/difficulty-and-learning/).
