---
layout: layouts/garden-page.njk
title: uma breve história dos cartuchos
here: cartuchos
kind: conhecimento
planted: 14 dez 2026
tended: 14 dez 2026
growth: brotando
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
<p class="note">um jogo que cabia na mão, e que sumia atrás do sofá.</p>

um cartucho é uma placa de circuito dentro de uma casca de plástico. o console não carrega o jogo: o processador lê o jogo direto dos chips, como se fosse parte da máquina.<sup><a href="#r1">1</a></sup> é por isso que os jogos em cartucho começavam quase na hora, e por isso que, por uns vinte anos, a caixinha pôde ficar cada vez mais esperta enquanto o console continuava o mesmo.

### os primeiros

o Magnavox Odyssey, de 1972, usava cartões que só religavam os circuitos do console; o primeiro console com cartuchos de ROM intercambiáveis foi o Channel F, da Fairchild, em 1976.<sup><a href="#r1">1</a></sup> foi também o primeiro construído em torno de um microprocessador, e a Fairchild chamava os cartuchos de “Videocarts”. Jerry Lawson comandava a nova divisão de video games da empresa.<sup><a href="#r2">2</a></sup> o Atari VCS, um ano depois, fez do cartucho o jeito normal de vender um jogo.<sup><a href="#r1">1</a></sup> (mais sobre o fabricante em [Atari](/pt/collections/games/machines/atari/).)

### quartos pequenos

o VCS tinha 128 bytes de RAM, e a entrada de cartucho só deixava o processador ver 4 KB de cada vez.<sup><a href="#r3">3</a></sup> os jogos maiores contornavam isso com troca de bancos (bank switching), trocando um pedaço do cartucho por outro durante o jogo: a versão de *Asteroids* para o VCS foi o primeiro jogo de 8 KB.<sup><a href="#r3">3</a></sup>

o Famicom tinha o mesmo problema numa escala maior. o hardware dele enxergava 40 KB de ROM no total, um limite que os jogos alcançaram nos dois primeiros anos, então os cartuchos começaram a levar chips próprios. a Nintendo chamava esses chips de controladores de gerenciamento de memória (MMC); os programadores hoje chamam de mappers.<sup><a href="#r4">4</a></sup> o MMC1 trocava bancos e conseguia manter uma pequena RAM viva com uma bateria, então o jogo se lembrava de você depois de desligado.<sup><a href="#r4">4</a></sup><sup><a href="#r5">5</a></sup> o *Legend of Zelda* norte-americano (1987) foi um dos primeiros jogos com bateria dentro para salvar.<sup><a href="#r6">6</a></sup> no Japão, um ano antes, ele tinha saído num disquete regravável para o Famicom Disk System, em parte porque os 128 KB dele sairiam caros num cartucho.<sup><a href="#r6">6</a></sup> (mais na [série *Zelda*](/pt/collections/games/series/the-legend-of-zelda/).)

### o chip na caixa

alguns chips faziam mais do que dar espaço. o VRC6 da Konami, no japonês *Akumajō Densetsu*, acrescentava três canais de som ao Famicom.<sup><a href="#r4">4</a></sup><sup><a href="#r7">7</a></sup> o NES não deixava os cartuchos acrescentarem som, então a música do *Castlevania III* ocidental foi refeita para os canais do próprio console.<sup><a href="#r4">4</a></sup> (veja [*Castlevania*](/pt/collections/games/series/castlevania/) e [como a música funcionava nos consoles antigos](/pt/garden/how-music-worked-on-old-consoles/).) no Super Nintendo, o Super FX, projetado pela Argonaut, era um pequeno processador que desenhava polígonos; o primeiro jogo com ele foi *Star Fox*, em 1993.<sup><a href="#r8">8</a></sup> um jogo em 3D, carregado dentro da caixinha (veja [sprites e modelos 3D](/pt/garden/sprites-and-3d-models/)).

### a virada

<table class="t">
<thead><tr><th scope="col">mídia</th><th scope="col">espaço</th></tr></thead>
<tbody>
<tr><td>janela de cartucho do Atari VCS</td><td>4 KB<sup><a href="#r3">3</a></sup></td></tr>
<tr><td>Famicom, sem mapper</td><td>40 KB<sup><a href="#r4">4</a></sup></td></tr>
<tr><td>Famicom, com um MMC1</td><td>até 512 KB de programa<sup><a href="#r4">4</a></sup></td></tr>
<tr><td>o maior cartucho de Nintendo 64</td><td>64 MB<sup><a href="#r1">1</a></sup></td></tr>
<tr><td>um CD de PlayStation ou Saturn</td><td>650–700 MB<sup><a href="#r1">1</a></sup></td></tr>
</tbody>
</table>

cartuchos custavam mais para fabricar do que discos e guardavam menos, e os que não vendiam eram dinheiro parado num depósito. lá pela metade dos anos noventa, a maioria dos consoles tinha passado para os discos ópticos; a Nintendo resistiu com o Nintendo 64 e só mudou com o GameCube, em 2001.<sup><a href="#r1">1</a></sup> o porquê, com mais detalhes: [por que os consoles passaram para os discos ópticos?](/pt/garden/why-consoles-moved-to-optical-discs/)

### e a volta

os portáteis nunca largaram de verdade: os cartuchos de Game Boy, alguns com bateria para salvar, depois os cartões do DS, com memória flash. o Switch, em 2017, também usava cartõezinhos de jogo, e o Switch 2 continuou com eles em 2025.<sup><a href="#r1">1</a></sup> (veja [Nintendo](/pt/collections/games/machines/nintendo/) e o caminho [cartuchos e memórias](/pt/collections/games/cartridges-and-memories/).) o que aconteceu com os saves quando as baterias foram embora está em [uma breve história dos memory cards](/pt/garden/a-short-history-of-memory-cards/).
