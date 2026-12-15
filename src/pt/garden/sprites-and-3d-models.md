---
layout: layouts/garden-page.njk
title: sprites e modelos 3D
here: sprites e modelos 3D
kind: conhecimento
planted: 14 dez 2026
tended: 14 dez 2026
growth: muda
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
<p class="note">um fantasma que flutua sobre o cenário sem mexer nele. é daí que vem o nome.</p>

um sprite é uma pequena imagem bidimensional posta dentro de uma cena maior: um personagem, um tiro, uma moeda.<sup><a href="#r1">1</a></sup> no começo queria dizer algo mais estrito, um objeto de tamanho fixo que o próprio hardware sobrepunha ao cenário, linha por linha, enquanto a imagem ia para a televisão.<sup><a href="#r1">1</a></sup>

### a palavra

foi cunhada na Texas Instruments para o chip de vídeo TMS9918, de 1979. Karl Guttag, um dos dois engenheiros dele, conta que o nome veio de um gerente, David Ackley; antes disso, coisas parecidas se chamavam “player graphics”.<sup><a href="#r2">2</a></sup><sup><a href="#r1">1</a></sup> os sprites flutuam sobre a cena sem apagá-la, como um fantasma.<sup><a href="#r1">1</a></sup>

### os limites

sprites de hardware vinham com regras. o TMS9918 aguentava 32, mas só quatro em cada linha da tela; o NES aguentava 64, oito por linha.<sup><a href="#r1">1</a></sup> no NES, depois de encontrar oito numa linha, os que estão mais atrás simplesmente somem.<sup><a href="#r3">3</a></sup> então boa parte do visual dos jogos de 8 bits é uma negociação com um número. as máquinas estão em [Nintendo](/pt/collections/games/machines/nintendo/).

### entre o plano e o sólido

o 3D não substituiu os sprites de uma vez. *Doom* (1993) tem um mundo 3D cheio de monstros planos, com um desenho diferente para cada ângulo de onde você pode vê-los.<sup><a href="#r1">1</a></sup> veja [*Doom*](/pt/collections/games/series/doom/). *Donkey Kong Country* (1994) foi pelo caminho inverso: a Rare renderizou modelos 3D em estações da Silicon Graphics e os transformou em sprites que o SNES conseguia mostrar.<sup><a href="#r4">4</a></sup> (a música, quase toda de David Wise, está em [David Wise](/pt/collections/david-wise/).) o mesmo truque, aplicado a salas inteiras, está em [cenários pré-renderizados](/pt/garden/pre-rendered-backgrounds/).

hoje a maior parte dos objetos são modelos 3D, e os sprites sobrevivem nas coisas pequenas, faíscas, fumaça, partículas.<sup><a href="#r1">1</a></sup> e às vezes de propósito: *Octopath Traveler* (2018) pôs sprites no estilo do Super Famicom em mundos poligonais com efeitos modernos, um visual que os criadores chamaram de HD-2D.<sup><a href="#r5">5</a></sup>

### uma ideia

um sprite nunca finge ser gente, e talvez seja por isso que nunca cai no [vale da estranheza](/pt/garden/the-uncanny-valley/): ninguém espera que umas poucas dezenas de pixels respirem. o primo desenhado à mão do sprite está em [como *Cuphead* foi animado](/pt/garden/how-cuphead-was-animated/).
