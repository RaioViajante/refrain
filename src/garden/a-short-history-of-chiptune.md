---
layout: layouts/garden-page.njk
title: a short history of chiptune
here: chiptune
kind: knowledge
planted: 14 dec 2026
tended: 14 dec 2026
growth: budding
creature: caterpillar
references:
  - id: r1
    text: <a href="https://en.wikipedia.org/wiki/Chiptune">[ Chiptune ]</a>, Wikipedia
  - id: r2
    text: '<a href="https://journal.transformativeworks.org/index.php/twc/article/view/96/94">[ Endless loop: A brief history of chiptunes ]</a>, Kevin Driscoll and Joshua Diaz, Transformative Works and Cultures, 2009'
  - id: r3
    text: '<a href="https://theconversation.com/the-sound-of-sid-35-years-of-chiptunes-influence-on-electronic-music-74935">[ The sound of SID: 35 years of chiptune’s influence on electronic music ]</a>, James Newman, The Conversation, 2017'
  - id: r4
    text: <a href="https://www.nesdev.org/wiki/APU">[ APU ]</a>, NESdev Wiki
  - id: r5
    text: <a href="https://gbdev.io/pandocs/Audio.html">[ Audio ]</a>, Pan Docs
  - id: r6
    text: <a href="https://en.wikipedia.org/wiki/Yamaha_YM2612">[ Yamaha YM2612 ]</a>, Wikipedia
  - id: r7
    text: <a href="https://www.abc.net.au/news/science/2019-08-10/chiptunes-8bit-music-of-video-games-reimagined/11383632">[ How 8-bit music, or chiptune, moved from illicit origins to mainstream popularity ]</a>, Belinda Smith, ABC Science, 2019
  - id: r8
    text: <a href="https://www.littlesounddj.com/lsd/index.php">[ Little Sound Dj ]</a>, official site
  - id: r9
    text: <a href="https://www.vice.com/en/article/las-chiptune-scene-is-more-than-just-nerds-with-game-boys/">[ LA’s Chiptune Scene Is More Than Just Nerds with Game Boys ]</a>, Aaron Carnes, VICE, 2016
linksTo:
  - /garden/how-music-worked-on-old-consoles/
  - /collections/games/machines/computers/
  - /collections/yuzo-koshiro/
  - /garden/what-is-homebrew/
  - /garden/the-appeal-of-lo-fi-recordings/
  - /collections/games/the-sound-of-pixels/
---
<p class="note">music made with the machine’s own voice, long after the machine stopped being new.</p>

chiptune, chip music, 8-bit music: music made with the sound chips of old computers and consoles, or in their image.<sup><a href="#r1">1</a></sup> it began as the soundtrack of games and turned into a scene of its own. Kevin Driscoll and Joshua Diaz describe the journey well: away from the chip, then away from games, then back to the chip again.<sup><a href="#r2">2</a></sup>

### the chips as instruments

early home machines were not built for music. the Apple II had a single speaker; the Atari VCS could play two voices, which were notoriously hard to keep in tune, so games like *Missile Command* made rhythm out of bursts of noise instead.<sup><a href="#r2">2</a></sup>

then came a chip designed by someone who cared. Bob Yannes, an electronic music hobbyist who found the existing sound hardware primitive, began designing the SID for MOS Technology in 1981, meaning it to be as good in a synthesiser as in a computer; it went into the Commodore 64.<sup><a href="#r2">2</a></sup><sup><a href="#r3">3</a></sup> three voices, each with four waveforms (pulse, triangle, sawtooth, noise), envelopes and filters.<sup><a href="#r2">2</a></sup><sup><a href="#r3">3</a></sup> there was no friendly software: early C64 composers wrote the music and the program that played it, in assembly. Rob Hubbard scored more than 75 games between 1985 and 1989, and other composers studied his playback routine to build their own.<sup><a href="#r2">2</a></sup> Hubbard, Martin Galway and Ben Daglish are the names that come up first.<sup><a href="#r3">3</a></sup>

every machine had its own voice:

<table class="t">
<thead><tr><th scope="col">chip</th><th scope="col">machine</th><th scope="col">voice</th></tr></thead>
<tbody>
<tr><td>SID (6581)</td><td>Commodore 64</td><td>three synthesiser voices with filters<sup><a href="#r3">3</a></sup></td></tr>
<tr><td>2A03</td><td>Famicom / NES</td><td>two pulse waves, a triangle with no volume control, noise, and 1-bit samples<sup><a href="#r4">4</a></sup></td></tr>
<tr><td>Game Boy</td><td>Game Boy</td><td>two pulse waves, one user-drawn wave, noise<sup><a href="#r5">5</a></sup></td></tr>
<tr><td>YM2612</td><td>Mega Drive</td><td>six channels of FM synthesis, one able to play samples<sup><a href="#r6">6</a></sup></td></tr>
</tbody>
</table>

how composers squeezed songs into those few voices is in [how music worked on old consoles](/garden/how-music-worked-on-old-consoles/). the YM2612’s best-known composer is Yuzo Koshiro:<sup><a href="#r6">6</a></sup> see [Yuzo Koshiro](/collections/yuzo-koshiro/).

### trackers and the demoscene

in 1987 Karsten Obarski, tired of coding music by hand for his game work at Rainbow Arts, wrote *The Ultimate Soundtracker* for his Amiga 500: the four sound channels laid out on screen like a vertical piano roll, so people who couldn’t program could compose.<sup><a href="#r2">2</a></sup> trackers played back samples, not synthesis, so strictly speaking their music wasn’t chiptune anymore; but many composers kept the square waves and noisy drums anyway, by choice.<sup><a href="#r2">2</a></sup> the word itself seems to come from there: tiny looped waveforms small enough to fit in the Amiga’s “chip” memory.<sup><a href="#r1">1</a></sup>

the other stage was less legal. software crackers signed their copies of games with intros, and as the groups competed, the intros grew into animations with scrolling text and their own music, and finally broke off into stand-alone demos.<sup><a href="#r2">2</a></sup> the demoscene took up trackers, which were free, and whose files carried every note and every sample, readable and editable by anyone who opened them: Driscoll and Diaz compare it to a browser’s “view source”.<sup><a href="#r2">2</a></sup> by the late 1990s tracker music travelled on its own, in musicdisks; a 1997 contest run by the Hornet Archive had more than 300 entries.<sup><a href="#r2">2</a></sup> the machines of that world are in [computers](/collections/games/machines/computers/).

### the Game Boy generation

the Game Boy, read-only by design, was opened up by enthusiasts with rewritable cartridges. Oliver Wittchow’s Nanoloop came out in 1998, and Little Sound DJ followed: the Game Boy’s four voices, a tracker’s patterns and samples, and later MIDI for anyone willing to solder a cable.<sup><a href="#r2">2</a></sup> LSDj was written by Johan Kotlinski,<sup><a href="#r7">7</a></sup> and is still a free download, run from a flash cartridge or an emulator and kept alive by donations.<sup><a href="#r8">8</a></sup> that makes it, among other things, a piece of [homebrew](/garden/what-is-homebrew/). netlabels such as Micromusic.net, from 1998, gave the music somewhere to live.<sup><a href="#r2">2</a></sup>

Driscoll and Diaz offer a reason the Game Boy won, besides being cheap: long after consoles stopped shipping with synthesisers inside, it kept its own, which may make it the most widely available synthesiser in the world.<sup><a href="#r2">2</a></sup>

### now

the music is everywhere and nowhere in particular. Zombie Nation’s “Kernkraft 400” (1999) is built on a melody David Whittaker wrote for the C64 game *Lazy Jones*;<sup><a href="#r2">2</a></sup><sup><a href="#r3">3</a></sup> the High Voltage SID Collection holds nearly 50,000 SID tunes.<sup><a href="#r3">3</a></sup> chip festivals draw tens of thousands of people, and the musicians tend to say the attraction is less nostalgia than limits: a small machine that forces decisions.<sup><a href="#r7">7</a></sup> in Los Angeles alone, VICE found 8 Bit Weapon (formed in 1999), ComputeHer, Trash80, a band using Famitracker for its NES sounds, and a Game Boy played like a keytar.<sup><a href="#r9">9</a></sup> other names in the scene include Anamanaguchi, Disasterpeace and Chipzel.<sup><a href="#r1">1</a></sup>

it shares something with [the appeal of lo-fi recordings](/garden/the-appeal-of-lo-fi-recordings/): the limitation is audible, and that’s the charm. in 2009 Driscoll and Diaz wondered whether the Game Boy generation would be the last to feel nostalgic about these sounds.<sup><a href="#r2">2</a></sup> it may be that nostalgia was never the point. games built from this sound are in [the sound of pixels](/collections/games/the-sound-of-pixels/).
