---
layout: layouts/garden-page.njk
title: roguelike e roguelite
here: roguelike e roguelite
kind: palavra
planted: 14 dez 2026
tended: 14 dez 2026
growth: brotando
creature: earthworm
references:
  - id: r1
    text: <a href="https://wichman.org/roguehistory.html">[ A Brief History of Rogue ]</a>, Glenn R. Wichman
  - id: r2
    text: <a href="https://en.wikipedia.org/wiki/Roguelike">[ Roguelike ]</a>, Wikipedia
  - id: r3
    text: <a href="https://groups.google.com/g/rec.games.roguelike.development/c/Orq2_7HhMjI">[ The Berlin Interpretation ]</a>, Jeff Lait, rec.games.roguelike.development, 26 de setembro de 2008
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
<p class="note">um gênero batizado com o nome de um jogo só, e depois uma segunda palavra para a discussão continuar.</p>

um roguelike é um jogo que funciona como *Rogue*. parece circular, e quem se importa com a palavra passou muito tempo tentando deixá-la menos circular.

### o jogo

*Rogue* foi feito por volta de 1980 por dois estudantes em Santa Cruz, na Califórnia: Michael Toy, que fez a maior parte da programação, e Glenn Wichman, que inventou o nome.<sup><a href="#r1">1</a></sup> os dois adoravam *Adventure*, o jogo de texto que todo mundo jogava nos computadores das universidades. só que um enigma só é novo uma vez, então eles fizeram o próprio programa construir a masmorra, o que queria dizer, nas palavras de Wichman, “uma aventura nova cada vez que você jogava”.<sup><a href="#r1">1</a></sup> tinha também um motivo prático: a máquina não conseguia guardar muitos níveis na memória ao mesmo tempo.<sup><a href="#r2">2</a></sup>

a biblioteca curses de Ken Arnold, escrita em Berkeley, deixava o jogo desenhar salas e monstros com letras em qualquer ponto da tela. quando Toy se mudou para Berkeley, *Rogue* entrou no BSD Unix 4.2 e, dali, foi parar em computadores de universidades do mundo inteiro.<sup><a href="#r1">1</a></sup>

os descendentes vieram rápido: *Hack*, depois *NetHack*, *Moria*, *Angband*.<sup><a href="#r2">2</a></sup> no Japão, *Torneko no Daibōken: Fushigi no Dungeon* (1993), da Chunsoft, levou a ideia para um spin-off de [*Dragon Quest*](/pt/collections/games/series/dragon-quest/) e começou a série *Mystery Dungeon*, que em geral não tira o seu personagem de você para sempre.<sup><a href="#r2">2</a></sup>

### a Interpretação de Berlim

em 2008, o pessoal da International Roguelike Development Conference, em Berlim, tentou pôr no papel o que fazia o gênero. Jeff Lait publicou o resultado em setembro: um cânone de cinco jogos (*ADOM*, *Angband*, *Crawl*, *NetHack* e *Rogue*) e duas listas de fatores.<sup><a href="#r3">3</a></sup>

<table class="t">
<thead><tr><th scope="col">muito peso</th><th scope="col">pouco peso</th></tr></thead>
<tbody>
<tr><td>ambiente gerado ao acaso, morte permanente (permadeath), turnos, grade, sem modos separados, complexidade, gestão de recursos, hack’n’slash, exploração e descoberta</td><td>um único personagem, monstros parecidos com o jogador, desafio tático, tela em ASCII, masmorras, números</td></tr>
</tbody>
</table>

não era para ser uma cerca. o objetivo declarado era que a comunidade “entendesse melhor o que está estudando”,<sup><a href="#r3">3</a></sup> e um jogo pode não ter um dos fatores e contar mesmo assim, ou ter todos e não contar.<sup><a href="#r2">2</a></sup>

### e aí, roguelite

a palavra que veio depois é para os jogos que pegam duas coisas da lista, a morte permanente e os níveis gerados ao acaso, e deixam quase todo o resto para trás: são em tempo real, ou de plataforma, ou com cartas.<sup><a href="#r2">2</a></sup><sup><a href="#r4">4</a></sup> muitos também deixam você guardar alguma coisa entre uma run e outra: um personagem novo, um item novo, dinheiro para a próxima tentativa.<sup><a href="#r2">2</a></sup> *Spelunky*, *The Binding of Isaac*, *FTL*, *Rogue Legacy*, *Slay the Spire*.<sup><a href="#r2">2</a></sup> pelas regras de Berlim, *Hades* nem é roguelike: é em tempo real, e o herói fica mais forte a cada morte.<sup><a href="#r4">4</a></sup>

alguém propôs “labirinto procedural da morte” (procedural death labyrinth) para a família inteira.<sup><a href="#r2">2</a></sup> pelo menos é honesto.

### o que viaja

para mim, a parte de *Rogue* que sobreviveu a todas as discussões é o trato que ele faz: você morre, perde a run, e o que fica é o que você aprendeu. é parente próximo dos [jogos em que o conhecimento é o progresso](/pt/garden/games-where-knowledge-is-progress/), e [*Blue Prince*](/pt/collections/games/blue-prince/) monta um quebra-cabeça com isso, numa casa que se redesenha todo dia. a “complexidade” da lista de Berlim é prima do [gameplay emergente](/pt/garden/what-is-emergent-gameplay/), e o costume de batizar um gênero com o nome de um jogo voltou com o [soulslike](/pt/garden/what-is-a-soulslike/). mais sobre perder como jeito de aprender em [dificuldade e aprendizado](/pt/garden/difficulty-and-learning/).
