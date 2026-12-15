---
layout: layouts/garden-page.njk
title: sprites and 3D models
here: sprites and 3D models
kind: knowledge
planted: 14 dec 2026
tended: 14 dec 2026
growth: seedling
creature: moth
references:
  - id: r1
    text: <a href="https://en.wikipedia.org/wiki/Sprite_(computer_graphics)">[ Sprite (computer graphics) ]</a>, Wikipedia
  - id: r2
    text: '<a href="https://kguttag.com/2011/12/06/first-be-useful-home-computers-and-pico-projectors/">[ First, Be Useful (Home computers and Pico Projectors) ]</a>, Karl Guttag, 2011'
  - id: r3
    text: <a href="https://www.nesdev.org/wiki/PPU_sprite_evaluation">[ PPU sprite evaluation ]</a>, NESdev Wiki
  - id: r4
    text: <a href="https://en.wikipedia.org/wiki/Donkey_Kong_Country">[ Donkey Kong Country ]</a>, Wikipedia
  - id: r5
    text: <a href="https://en.wikipedia.org/wiki/Octopath_Traveler">[ Octopath Traveler ]</a>, Wikipedia
linksTo:
  - /collections/games/machines/nintendo/
  - /collections/games/series/doom/
  - /collections/david-wise/
  - /garden/pre-rendered-backgrounds/
  - /garden/the-uncanny-valley/
  - /garden/how-cuphead-was-animated/
---
<p class="note">a ghost that floats over the background without disturbing it. that’s where the name comes from.</p>

a sprite is a small two-dimensional picture placed into a larger scene: a character, a bullet, a coin.<sup><a href="#r1">1</a></sup> originally it meant something stricter, a fixed-size object that the hardware itself laid over the background, line by line, as the picture was sent to the television.<sup><a href="#r1">1</a></sup>

### the word

it was coined at Texas Instruments for the TMS9918 video chip of 1979. Karl Guttag, one of its two engineers, says the name came from a manager, David Ackley; before that, similar things were called “player graphics”.<sup><a href="#r2">2</a></sup><sup><a href="#r1">1</a></sup> sprites float over the scene without overwriting it, like a ghost.<sup><a href="#r1">1</a></sup>

### the limits

hardware sprites came with rules. the TMS9918 handled 32, but only four on any one line of the screen; the NES handled 64, eight per line.<sup><a href="#r1">1</a></sup> on the NES, once eight are found on a line, the ones further back simply drop out.<sup><a href="#r3">3</a></sup> so much of the look of 8-bit games is a negotiation with a number. the machines are in [Nintendo](/collections/games/machines/nintendo/).

### between flat and solid

3D did not replace sprites at once. *Doom* (1993) has a 3D world full of flat monsters, with a different drawing for each angle you might see them from.<sup><a href="#r1">1</a></sup> see [*Doom*](/collections/games/series/doom/). *Donkey Kong Country* (1994) went the other way: Rare rendered 3D models on Silicon Graphics workstations and turned them into sprites the SNES could show.<sup><a href="#r4">4</a></sup> (the music, mostly David Wise’s, is at [David Wise](/collections/david-wise/).) the same trick, applied to whole rooms, is in [pre-rendered backgrounds](/garden/pre-rendered-backgrounds/).

today most objects are 3D models, and sprites survive in the small things, sparks, smoke, particles.<sup><a href="#r1">1</a></sup> and sometimes on purpose: *Octopath Traveler* (2018) put sprites in the style of the Super Famicom into polygonal worlds with modern effects, a look its makers called HD-2D.<sup><a href="#r5">5</a></sup>

### a thought

a sprite never pretends to be a person, which may be why it never falls into [the uncanny valley](/garden/the-uncanny-valley/): nobody expects a few dozen pixels to breathe. the hand-drawn cousin of the sprite is in [how *Cuphead* was animated](/garden/how-cuphead-was-animated/).
