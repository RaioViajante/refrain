---
layout: layouts/garden-page.njk
title: emulation and simulation
here: emulation and simulation
kind: word
planted: 14 dec 2026
tended: 14 dec 2026
growth: seedling
creature: moth
references:
  - id: r1
    text: <a href="https://en.wikipedia.org/wiki/Emulator">[ Emulator ]</a>, Wikipedia
  - id: r2
    text: <a href="https://en.wikipedia.org/wiki/Video_game_console_emulator">[ Video game console emulator ]</a>, Wikipedia
  - id: r3
    text: <a href="https://en.wikipedia.org/wiki/Sony_Computer_Entertainment,_Inc._v._Connectix_Corp.">[ Sony Computer Entertainment, Inc. v. Connectix Corp. ]</a>, Wikipedia
linksTo:
  - /garden/what-is-backward-compatibility/
  - /garden/video-game-preservation/
  - /garden/a-short-history-of-flash-games/
  - /garden/what-is-emergent-gameplay/
---
<p class="note">an emulator is a machine pretending to be another machine. a simulation is a machine pretending to be the world.</p>

two words that get swapped all the time. the purists, Wikipedia notes with a straight face, continue to insist on the distinction.<sup><a href="#r1">1</a></sup>

### emulation

in computing, emulation usually means the complete imitation of a machine executing binary code: the original program runs, unchanged, on hardware it was never written for.<sup><a href="#r1">1</a></sup> a console emulator reproduces a console’s hardware so its games can run somewhere else, often with things the original never had: saving anywhere, fast-forward, rewind.<sup><a href="#r2">2</a></sup> emulators are usually built by reverse engineering, sometimes with clean-room design.<sup><a href="#r2">2</a></sup>

### simulation

simulation usually means a program that runs a model of something: not another machine’s code, but an abstraction of how a thing behaves.<sup><a href="#r1">1</a></sup> games borrowed the word for themselves, for flight simulators and city builders, and most games are simulations in a looser sense: a small set of rules standing in for a world, which is where [emergent gameplay](/garden/what-is-emergent-gameplay/) comes from.

the two meet at the edges. the people who design chips use especially accurate emulators, and they call them simulators.<sup><a href="#r1">1</a></sup>

### the law, briefly

this is the part to be careful with. in the United States, an emulator is not illegal in itself. in 2000, a federal appeals court ruled that Connectix, which had built the Virtual Game Station, a PlayStation emulator for the Mac, had made fair use of the PlayStation’s BIOS when it copied it to reverse engineer it.<sup><a href="#r3">3</a></sup> Sony bought the product the following year and discontinued it.<sup><a href="#r3">3</a></sup> what is protected is the rest: emulators can’t ship the consoles’ own BIOS code, and distributing or downloading the games themselves, as ROMs, is piracy.<sup><a href="#r2">2</a></sup> Refrain doesn’t link to either.

### the companies do it too

Nintendo sold its old games on the Virtual Console by emulating them, and the Xbox’s [backward compatibility](/garden/what-is-backward-compatibility/) is an emulator.<sup><a href="#r2">2</a></sup> emulation is also one of the main strategies of digital preservation: it keeps the original software as it was and rebuilds the old computer around it. the paradox, as the same article puts it, is that the emulator itself then has to be made to work on future computers.<sup><a href="#r1">1</a></sup>

more in [video game preservation](/garden/video-game-preservation/), and the case of a whole format that now depends on emulators in [a short history of Flash games](/garden/a-short-history-of-flash-games/).
