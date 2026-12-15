---
layout: layouts/garden-page.njk
title: uma breve história do chiptune
here: chiptune
kind: conhecimento
planted: 14 dez 2026
tended: 14 dez 2026
growth: brotando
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
    text: <a href="https://www.littlesounddj.com/lsd/index.php">[ Little Sound Dj ]</a>, site oficial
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
<p class="note">música feita com a voz da própria máquina, muito depois de a máquina deixar de ser nova.</p>

chiptune, chip music, música 8-bit: música feita com os chips de som de computadores e consoles antigos, ou à imagem deles.<sup><a href="#r1">1</a></sup> começou como trilha sonora de jogos e virou uma cena própria. Kevin Driscoll e Joshua Diaz descrevem bem o caminho: longe do chip, depois longe dos jogos, depois de volta ao chip.<sup><a href="#r2">2</a></sup>

### os chips como instrumentos

as primeiras máquinas domésticas não foram feitas para música. o Apple II tinha um único alto-falante; o Atari VCS tocava duas vozes, famosas por serem difíceis de afinar, então jogos como *Missile Command* faziam ritmo com rajadas de ruído.<sup><a href="#r2">2</a></sup>

aí veio um chip projetado por alguém que se importava. Bob Yannes, um amador de música eletrônica que achava primitivo o hardware de som da época, começou a projetar o SID para a MOS Technology em 1981, querendo que ele servisse tanto num sintetizador quanto num computador; ele foi parar no Commodore 64.<sup><a href="#r2">2</a></sup><sup><a href="#r3">3</a></sup> três vozes, cada uma com quatro formas de onda (pulso, triângulo, dente de serra, ruído), envelopes e filtros.<sup><a href="#r2">2</a></sup><sup><a href="#r3">3</a></sup> não havia software amigável: os primeiros compositores do C64 escreviam a música e o programa que a tocava, em assembly. Rob Hubbard fez a música de mais de 75 jogos entre 1985 e 1989, e outros compositores estudaram a rotina dele para montar as suas.<sup><a href="#r2">2</a></sup> Hubbard, Martin Galway e Ben Daglish são os nomes que aparecem primeiro.<sup><a href="#r3">3</a></sup>

cada máquina tinha a sua voz:

<table class="t">
<thead><tr><th scope="col">chip</th><th scope="col">máquina</th><th scope="col">voz</th></tr></thead>
<tbody>
<tr><td>SID (6581)</td><td>Commodore 64</td><td>três vozes de sintetizador com filtros<sup><a href="#r3">3</a></sup></td></tr>
<tr><td>2A03</td><td>Famicom / NES</td><td>duas ondas de pulso, um triângulo sem controle de volume, ruído e samples de 1 bit<sup><a href="#r4">4</a></sup></td></tr>
<tr><td>Game Boy</td><td>Game Boy</td><td>duas ondas de pulso, uma onda desenhada pelo usuário, ruído<sup><a href="#r5">5</a></sup></td></tr>
<tr><td>YM2612</td><td>Mega Drive</td><td>seis canais de síntese FM, um deles capaz de tocar samples<sup><a href="#r6">6</a></sup></td></tr>
</tbody>
</table>

como os compositores espremiam músicas nessas poucas vozes está em [como a música funcionava nos consoles antigos](/pt/garden/how-music-worked-on-old-consoles/). o compositor mais conhecido do YM2612 é Yuzo Koshiro:<sup><a href="#r6">6</a></sup> veja [Yuzo Koshiro](/pt/collections/yuzo-koshiro/).

### trackers e a demoscene

em 1987, Karsten Obarski, cansado de programar música à mão no trabalho com jogos na Rainbow Arts, escreveu o *The Ultimate Soundtracker* para o seu Amiga 500: os quatro canais de som dispostos na tela como um rolo de pianola vertical, para que quem não sabia programar pudesse compor.<sup><a href="#r2">2</a></sup> os trackers tocavam samples, não síntese, então, a rigor, aquilo já não era chiptune; mas muitos compositores mantiveram as ondas quadradas e as baterias de ruído mesmo assim, por escolha.<sup><a href="#r2">2</a></sup> a própria palavra parece vir daí: formas de onda minúsculas em loop, pequenas o bastante para caber na memória “chip” do Amiga.<sup><a href="#r1">1</a></sup>

o outro palco era menos legal. os crackers de software assinavam suas cópias de jogos com intros, e, com a competição entre os grupos, as intros cresceram até virar animações com texto rolando e música própria, e por fim se separaram em demos independentes.<sup><a href="#r2">2</a></sup> a demoscene adotou os trackers, que eram gratuitos e cujos arquivos traziam cada nota e cada sample, legíveis e editáveis por quem os abrisse: Driscoll e Diaz comparam isso ao “ver código-fonte” de um navegador.<sup><a href="#r2">2</a></sup> no fim dos anos 1990 a música de tracker já circulava sozinha, em musicdisks; um concurso de 1997 organizado pelo Hornet Archive teve mais de 300 inscritos.<sup><a href="#r2">2</a></sup> as máquinas desse mundo estão em [computadores](/pt/collections/games/machines/computers/).

### a geração Game Boy

o Game Boy, feito para só ler cartuchos, foi aberto por entusiastas com cartuchos regraváveis. o Nanoloop, de Oliver Wittchow, saiu em 1998, e o Little Sound DJ veio logo depois: as quatro vozes do Game Boy, os padrões e samples de um tracker e, mais tarde, MIDI para quem topasse soldar um cabo.<sup><a href="#r2">2</a></sup> o LSDj foi escrito por Johan Kotlinski,<sup><a href="#r7">7</a></sup> e continua sendo um download gratuito, rodando num cartucho flash ou num emulador e mantido por doações.<sup><a href="#r8">8</a></sup> o que faz dele, entre outras coisas, um exemplo de [homebrew](/pt/garden/what-is-homebrew/). netlabels como a Micromusic.net, de 1998, deram um lugar para essa música morar.<sup><a href="#r2">2</a></sup>

Driscoll e Diaz dão um motivo para o Game Boy ter vencido, além de ser barato: muito depois de os consoles pararem de vir com sintetizador dentro, ele manteve o seu, o que talvez faça dele o sintetizador mais difundido do mundo.<sup><a href="#r2">2</a></sup>

### agora

essa música está em toda parte e em lugar nenhum em especial. “Kernkraft 400” (1999), do Zombie Nation, é construída sobre uma melodia que David Whittaker escreveu para o jogo de C64 *Lazy Jones*;<sup><a href="#r2">2</a></sup><sup><a href="#r3">3</a></sup> a High Voltage SID Collection guarda quase 50 mil músicas de SID.<sup><a href="#r3">3</a></sup> festivais de chip reúnem dezenas de milhares de pessoas, e os músicos costumam dizer que a atração é menos nostalgia e mais limite: uma máquina pequena que obriga a tomar decisões.<sup><a href="#r7">7</a></sup> só em Los Angeles, a VICE encontrou o 8 Bit Weapon (formado em 1999), a ComputeHer, o Trash80, uma banda que usa o Famitracker para os sons de NES e um Game Boy tocado como um keytar.<sup><a href="#r9">9</a></sup> outros nomes da cena incluem Anamanaguchi, Disasterpeace e Chipzel.<sup><a href="#r1">1</a></sup>

tem algo em comum com [o encanto das gravações lo-fi](/pt/garden/the-appeal-of-lo-fi-recordings/): o limite se ouve, e é aí que está a graça. em 2009, Driscoll e Diaz se perguntavam se a geração Game Boy seria a última a sentir nostalgia desses sons.<sup><a href="#r2">2</a></sup> pode ser que a nostalgia nunca tenha sido a questão. jogos feitos desse som estão em [o som dos pixels](/pt/collections/games/the-sound-of-pixels/).
