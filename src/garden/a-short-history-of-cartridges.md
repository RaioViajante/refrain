---
layout: layouts/garden-page.njk
title: a short history of cartridges
here: cartridges
kind: knowledge
planted: 14 dec 2026
tended: 14 dec 2026
growth: budding
creature: shell
references:
  - id: r1
    text: <a href="https://en.wikipedia.org/wiki/ROM_cartridge">[ ROM cartridge ]</a>, Wikipedia
  - id: r2
    text: <a href="https://en.wikipedia.org/wiki/Fairchild_Channel_F">[ Fairchild Channel F ]</a>, Wikipedia
  - id: r3
    text: <a href="https://en.wikipedia.org/wiki/Atari_2600">[ Atari 2600 ]</a>, Wikipedia
  - id: r4
    text: <a href="https://en.wikipedia.org/wiki/Memory_management_controller_(Nintendo)">[ Memory management controller (Nintendo) ]</a>, Wikipedia
  - id: r5
    text: <a href="https://www.nesdev.org/wiki/MMC1">[ MMC1 ]</a>, NESdev Wiki
  - id: r6
    text: <a href="https://en.wikipedia.org/wiki/The_Legend_of_Zelda_(video_game)">[ The Legend of Zelda (video game) ]</a>, Wikipedia
  - id: r7
    text: <a href="https://www.nesdev.org/wiki/VRC6">[ VRC6 ]</a>, NESdev Wiki
  - id: r8
    text: <a href="https://en.wikipedia.org/wiki/Super_FX">[ Super FX ]</a>, Wikipedia
linksTo:
  - /collections/games/machines/atari/
  - /collections/games/machines/nintendo/
  - /collections/games/series/the-legend-of-zelda/
  - /collections/games/series/castlevania/
  - /collections/games/cartridges-and-memories/
  - /garden/how-music-worked-on-old-consoles/
  - /garden/sprites-and-3d-models/
  - /garden/why-consoles-moved-to-optical-discs/
  - /garden/a-short-history-of-memory-cards/
---
<p class="note">a game you could hold in your hand, and lose behind the sofa.</p>

a cartridge is a circuit board in a plastic shell. the console doesn’t load it: the processor reads the game straight from the chips, as if it were part of the machine.<sup><a href="#r1">1</a></sup> that is why cartridge games started almost at once, and why, for about twenty years, the box could keep getting cleverer while the console stayed the same.

### the first ones

the Magnavox Odyssey of 1972 used jumper cards, which only rewired the console; the first console to use interchangeable ROM cartridges was Fairchild’s Channel F, in 1976.<sup><a href="#r1">1</a></sup> it was also the first built around a microprocessor, and Fairchild called its cartridges “Videocarts”. Jerry Lawson led the company’s new video game division.<sup><a href="#r2">2</a></sup> the Atari VCS, a year later, made cartridges the normal way to sell a game.<sup><a href="#r1">1</a></sup> (more on its maker in [Atari](/collections/games/machines/atari/).)

### small rooms

the VCS had 128 bytes of RAM, and its cartridge slot could only show the processor 4 KB at a time.<sup><a href="#r3">3</a></sup> bigger games got around it with bank switching, swapping one block of the cartridge for another as they ran: the VCS version of *Asteroids* was the first 8 KB game.<sup><a href="#r3">3</a></sup>

the Famicom had the same problem on a larger scale. its hardware could see 40 KB of ROM in all, a limit games reached within its first two years, so the cartridges started carrying chips of their own. Nintendo called them memory management controllers; programmers today call them mappers.<sup><a href="#r4">4</a></sup> the MMC1 could switch banks and could keep a small RAM alive with a battery, so the game remembered you after the power went off.<sup><a href="#r4">4</a></sup><sup><a href="#r5">5</a></sup> the North American *Legend of Zelda* (1987) was one of the first games with a battery inside for saving.<sup><a href="#r6">6</a></sup> in Japan, a year earlier, it had come out on a rewritable disk for the Famicom Disk System instead, partly because its 128 KB would have been expensive on a cartridge.<sup><a href="#r6">6</a></sup> (more in [the *Zelda* series](/collections/games/series/the-legend-of-zelda/).)

### the chip in the box

some chips did more than add room. Konami’s VRC6, in the Japanese *Akumajō Densetsu*, added three sound channels to the Famicom.<sup><a href="#r4">4</a></sup><sup><a href="#r7">7</a></sup> the NES didn’t let cartridges add sound, so the western *Castlevania III* had its music reworked for the console’s own channels.<sup><a href="#r4">4</a></sup> (see [*Castlevania*](/collections/games/series/castlevania/) and [how music worked on old consoles](/garden/how-music-worked-on-old-consoles/).) on the Super Nintendo, the Super FX, designed by Argonaut, was a small processor that drew polygons; its first game was *Star Fox*, in 1993.<sup><a href="#r8">8</a></sup> a 3D game, carried in the box (see [sprites and 3D models](/garden/sprites-and-3d-models/)).

### the turn

<table class="t">
<thead><tr><th scope="col">medium</th><th scope="col">room</th></tr></thead>
<tbody>
<tr><td>Atari VCS cartridge window</td><td>4 KB<sup><a href="#r3">3</a></sup></td></tr>
<tr><td>Famicom, without a mapper</td><td>40 KB<sup><a href="#r4">4</a></sup></td></tr>
<tr><td>Famicom, with an MMC1</td><td>up to 512 KB of program<sup><a href="#r4">4</a></sup></td></tr>
<tr><td>the largest Nintendo 64 cartridge</td><td>64 MB<sup><a href="#r1">1</a></sup></td></tr>
<tr><td>a PlayStation or Saturn CD</td><td>650–700 MB<sup><a href="#r1">1</a></sup></td></tr>
</tbody>
</table>

cartridges cost more to make than discs and held less, and unsold ones were money lying in a warehouse. by the middle of the nineties most consoles had moved to optical discs; Nintendo held out with the Nintendo 64 and only changed with the GameCube, in 2001.<sup><a href="#r1">1</a></sup> why, in more detail: [why did consoles move to optical discs?](/garden/why-consoles-moved-to-optical-discs/)

### and back

handhelds never really left them: Game Boy cartridges, some with batteries for saves, then the DS’s game cards, with flash memory. the Switch, in 2017, used small game cards too, and the Switch 2 kept them in 2025.<sup><a href="#r1">1</a></sup> (see [Nintendo](/collections/games/machines/nintendo/), and the path [cartridges and memories](/collections/games/cartridges-and-memories/).) what happened to saves when the batteries went away is in [a short history of memory cards](/garden/a-short-history-of-memory-cards/).
