---
layout: layouts/garden-page.njk
title: como a música funcionava nos consoles antigos
here: música nos consoles antigos
kind: conhecimento
planted: 14 dez 2026
tended: 14 dez 2026
growth: brotando
creature: spider
references:
  - id: r1
    text: '<a href="https://journal.transformativeworks.org/index.php/twc/article/view/96/94">[ Endless loop: A brief history of chiptunes ]</a>, Kevin Driscoll and Joshua Diaz, Transformative Works and Cultures, 2009'
  - id: r2
    text: <a href="https://www.nesdev.org/wiki/APU">[ APU ]</a>, NESdev Wiki
  - id: r3
    text: <a href="https://en.wikipedia.org/wiki/Ricoh_2A03">[ Ricoh 2A03 ]</a>, Wikipedia
  - id: r4
    text: <a href="https://shmuplations.com/kojikondo/">[ Koji Kondo – 2001 Composer Interview ]</a>, Shmuplations (traduzida de game maestro, vol. 3)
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
<p class="note">uma música, um som de pulo e uma explosão, brigando por três lugares.</p>

não havia gravação para tocar. a música de um console era um conjunto de instruções para um pequeno chip de som, rodando ao vivo enquanto você jogava, e o chip tinha só umas poucas vozes para oferecer.

### antes

o Atari VCS (1977) cuidava da imagem e do som com o mesmo chip, o TIA, que tocava duas vozes e era famoso por ser difícil de afinar; *Missile Command* fazia ritmo com rajadas de ruído, e uma música licenciada do Journey saiu esganiçada.<sup><a href="#r1">1</a></sup> veja [Atari](/pt/collections/games/machines/atari/).

### cinco vozes, três para a música

o chip do Famicom/NES, o 2A03, tem cinco canais: duas ondas de pulso (com quatro larguras à escolha), uma onda triangular sem controle de volume, um canal de ruído e um que toca samples de 1 bit.<sup><a href="#r2">2</a></sup><sup><a href="#r3">3</a></sup> o canal de samples precisava de memória, então a maior parte da biblioteca o ignorou; jogos posteriores, quando a memória ficou mais barata, passaram a usá-lo, alguns para baterias simples.<sup><a href="#r3">3</a></sup>

Koji Kondo descreveu isso por dentro: o Famicom só tem três canais de som (os três que tocam notas, imagino), e com truques ele os fazia soar mais como cinco.<sup><a href="#r4">4</a></sup> os efeitos sonoros dividiam esses canais com a música, então ele falava em equilíbrio entre os dois; e o tema final de *Super Mario Bros.* perdeu a parte B porque não havia memória.<sup><a href="#r4">4</a></sup> a música dele está em [Koji Kondo](/pt/collections/koji-kondo/).

no Japão havia uma saída: a entrada de cartucho do Famicom podia devolver som extra ao console, então alguns cartuchos traziam chips próprios.<sup><a href="#r2">2</a></sup> o Famicom Disk System acrescentou um canal que tocava formas de onda desenhadas por você mesmo;<sup><a href="#r5">5</a></sup><sup><a href="#r4">4</a></sup> quando os jogos dele saíram depois em cartucho, esse canal se perdeu.<sup><a href="#r5">5</a></sup> as máquinas estão em [Nintendo](/pt/collections/games/machines/nintendo/).

### portáteis e FM

o Game Boy tem quatro canais: duas ondas de pulso, uma para ondas que você define, uma de ruído. eles são mixados em estéreo para o fone de ouvido, e o alto-falante junta tudo de volta em mono.<sup><a href="#r6">6</a></sup>

o Mega Drive tinha dois chips: um SN76489, da Texas Instruments, para tons simples, e o YM2612, da Yamaha, com seis canais de síntese FM, quatro operadores cada, um deles capaz de tocar samples.<sup><a href="#r7">7</a></sup> o FM dá aquele som metálico, brilhante, meio elástico; o mestre mais conhecido dele é Yuzo Koshiro.<sup><a href="#r7">7</a></sup> veja [Sega](/pt/collections/games/machines/sega/) e [Yuzo Koshiro](/pt/collections/yuzo-koshiro/).

### samples

o Super Famicom/SNES mudou as regras. o sistema de som, projetado por Ken Kutaragi e fabricado pela Sony, era quase um computador à parte: processador próprio, um DSP com oito vozes de samples comprimidos, eco e 64 KB de memória só para ele.<sup><a href="#r8">8</a></sup><sup><a href="#r9">9</a></sup> agora os compositores podiam usar instrumentos gravados, desde que coubessem. Kondo chamou isso de uma ruptura decisiva com a música de jogo do passado.<sup><a href="#r4">4</a></sup>

### lado a lado

<table class="t">
<thead><tr><th scope="col">máquina</th><th scope="col">como fazia som</th><th scope="col">vozes</th></tr></thead>
<tbody>
<tr><td>Atari VCS</td><td>tons simples e ruído, saindo do chip de vídeo<sup><a href="#r1">1</a></sup></td><td>2</td></tr>
<tr><td>Famicom / NES</td><td>pulso, triângulo, ruído, samples de 1 bit<sup><a href="#r2">2</a></sup></td><td>5</td></tr>
<tr><td>Game Boy</td><td>pulso, onda personalizada, ruído<sup><a href="#r6">6</a></sup></td><td>4</td></tr>
<tr><td>Mega Drive</td><td>síntese FM, mais um chip de tons simples<sup><a href="#r7">7</a></sup></td><td>6 FM, mais o chip de tons</td></tr>
<tr><td>Super Famicom / SNES</td><td>samples comprimidos, com eco<sup><a href="#r8">8</a></sup></td><td>8</td></tr>
</tbody>
</table>

### e depois, os discos

quando o PC Engine ganhou o acessório CD-ROM², em dezembro de 1988, virou o primeiro console a usar CD-ROM para seus jogos,<sup><a href="#r10">10</a></sup> e a questão de caber a música num chip aos poucos deixou de ser a questão. o lado do armazenamento está em [uma breve história dos cartuchos](/pt/garden/a-short-history-of-cartridges/) e [por que os consoles passaram para os discos ópticos?](/pt/garden/why-consoles-moved-to-optical-discs/). o que os chips viraram quando ninguém mais precisava deles está em [uma breve história do chiptune](/pt/garden/a-short-history-of-chiptune/), e como poucas notas podem carregar um personagem inteiro está em [o que é um leitmotiv?](/pt/garden/what-is-a-leitmotif/)
