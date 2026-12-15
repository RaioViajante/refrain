---
layout: layouts/garden-page.njk
title: how music worked on old consoles
here: music on old consoles
kind: knowledge
planted: 14 dec 2026
tended: 14 dec 2026
growth: budding
creature: spider
references:
  - id: r1
    text: '<a href="https://journal.transformativeworks.org/index.php/twc/article/view/96/94">[ Endless loop: A brief history of chiptunes ]</a>, Kevin Driscoll and Joshua Diaz, Transformative Works and Cultures, 2009'
  - id: r2
    text: <a href="https://www.nesdev.org/wiki/APU">[ APU ]</a>, NESdev Wiki
  - id: r3
    text: <a href="https://en.wikipedia.org/wiki/Ricoh_2A03">[ Ricoh 2A03 ]</a>, Wikipedia
  - id: r4
    text: <a href="https://shmuplations.com/kojikondo/">[ Koji Kondo – 2001 Composer Interview ]</a>, Shmuplations (translated from game maestro, vol. 3)
  - id: r5
    text: <a href="https://en.wikipedia.org/wiki/Family_Computer_Disk_System">[ Family Computer Disk System ]</a>, Wikipedia
  - id: r6
    text: <a href="https://gbdev.io/pandocs/Audio.html">[ Audio ]</a>, Pan Docs
  - id: r7
    text: <a href="https://en.wikipedia.org/wiki/Yamaha_YM2612">[ Yamaha YM2612 ]</a>, Wikipedia
  - id: r8
    text: <a href="https://snes.nesdev.org/wiki/S-SMP">[ S-SMP ]</a>, SNESdev Wiki
  - id: r9
    text: <a href="https://en.wikipedia.org/wiki/Super_Nintendo_Entertainment_System">[ Super Nintendo Entertainment System ]</a>, Wikipedia
  - id: r10
    text: <a href="https://en.wikipedia.org/wiki/PC_Engine_CD-ROM%C2%B2">[ PC Engine CD-ROM² ]</a>, Wikipedia
linksTo:
  - /collections/games/machines/atari/
  - /collections/games/machines/nintendo/
  - /collections/koji-kondo/
  - /collections/games/machines/sega/
  - /collections/yuzo-koshiro/
  - /garden/a-short-history-of-cartridges/
  - /garden/why-consoles-moved-to-optical-discs/
  - /garden/a-short-history-of-chiptune/
  - /garden/what-is-a-leitmotif/
---
<p class="note">a song, a jump sound and an explosion, fighting over three seats.</p>

there was no recording to play back. a console’s music was a set of instructions for a small sound chip, running live while you played, and the chip had only a few voices to give.

### before

the Atari VCS (1977) drove picture and sound with the same chip, the TIA, which could play two voices and was notoriously hard to tune; *Missile Command* made its rhythm from bursts of noise, and a licensed Journey song came out squeaky.<sup><a href="#r1">1</a></sup> see [Atari](/collections/games/machines/atari/).

### five voices, three for music

the Famicom/NES chip, the 2A03, has five channels: two pulse waves (four widths to choose from), a triangle wave with no volume control, a noise channel, and one that plays 1-bit samples.<sup><a href="#r2">2</a></sup><sup><a href="#r3">3</a></sup> the sample channel needed memory, so most of the library ignored it; later games, as memory got cheaper, used it, some for simple drums.<sup><a href="#r3">3</a></sup>

Koji Kondo described it from the inside: “the Famicom only has three channels for sound” (the three that play notes, presumably), and with tricks he made them sound more like five.<sup><a href="#r4">4</a></sup> sound effects had to share those channels with the music, so he talked about balance between the two; and the *Super Mario Bros.* ending theme lost its B section because there wasn’t enough memory.<sup><a href="#r4">4</a></sup> his music is at [Koji Kondo](/collections/koji-kondo/).

in Japan, there was a way out: the Famicom’s cartridge slot could feed extra sound back into the console, so some cartridges carried their own chips.<sup><a href="#r2">2</a></sup> the Famicom Disk System added one channel that played waveforms you could draw yourself;<sup><a href="#r5">5</a></sup><sup><a href="#r4">4</a></sup> when its games were later released on cartridge, that channel was lost.<sup><a href="#r5">5</a></sup> the machines are in [Nintendo](/collections/games/machines/nintendo/).

### handhelds and FM

the Game Boy has four channels: two pulse waves, one for waves you define, one for noise. they are mixed in stereo for the headphones, and its speaker folds them back into mono.<sup><a href="#r6">6</a></sup>

the Mega Drive had two chips: a Texas Instruments SN76489 for simple tones and Yamaha’s YM2612, with six channels of FM synthesis, four operators each, one channel able to play samples.<sup><a href="#r7">7</a></sup> FM gives that metallic, bright, slightly elastic sound; its best-known master is Yuzo Koshiro.<sup><a href="#r7">7</a></sup> see [Sega](/collections/games/machines/sega/) and [Yuzo Koshiro](/collections/yuzo-koshiro/).

### samples

the Super Famicom/SNES changed the rules. its sound system, designed by Ken Kutaragi and made by Sony, was almost a separate computer: its own processor, a DSP with eight voices of compressed samples, echo, and 64 KB of memory of its own.<sup><a href="#r8">8</a></sup><sup><a href="#r9">9</a></sup> composers could now use recorded instruments, as long as they fit. Kondo called it “a decisive split from the game music of the past”.<sup><a href="#r4">4</a></sup>

### side by side

<table class="t">
<thead><tr><th scope="col">machine</th><th scope="col">how it made sound</th><th scope="col">voices</th></tr></thead>
<tbody>
<tr><td>Atari VCS</td><td>simple tones and noise, from the video chip<sup><a href="#r1">1</a></sup></td><td>2</td></tr>
<tr><td>Famicom / NES</td><td>pulse, triangle, noise, 1-bit samples<sup><a href="#r2">2</a></sup></td><td>5</td></tr>
<tr><td>Game Boy</td><td>pulse, custom wave, noise<sup><a href="#r6">6</a></sup></td><td>4</td></tr>
<tr><td>Mega Drive</td><td>FM synthesis, plus a simple tone chip<sup><a href="#r7">7</a></sup></td><td>6 FM, plus the tone chip</td></tr>
<tr><td>Super Famicom / SNES</td><td>compressed samples, with echo<sup><a href="#r8">8</a></sup></td><td>8</td></tr>
</tbody>
</table>

### and then, discs

when the PC Engine got its CD-ROM² add-on in December 1988, it became the first console to use CD-ROM for its games,<sup><a href="#r10">10</a></sup> and the question of fitting music into a chip slowly stopped being the question. the storage side of the story is in [a short history of cartridges](/garden/a-short-history-of-cartridges/) and [why did consoles move to optical discs?](/garden/why-consoles-moved-to-optical-discs/). what the chips became once nobody needed them is in [a short history of chiptune](/garden/a-short-history-of-chiptune/), and how a few notes can carry a whole character is in [what is a leitmotif?](/garden/what-is-a-leitmotif/)
