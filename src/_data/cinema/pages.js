// The words of the cinema pages that are not in the data beside this file,
// and the pages the cinema page lists, by their English address.
export default {
  index: {
    title: { en: "cinema", pt: "cinema" },
    note: {
      en: "no posters, no stars, no trailers. just the films, and the paths between them.",
      pt: "sem pôsteres, sem estrelas, sem trailers. só os filmes, e os caminhos entre eles.",
    },
    intro: {
      en: "films, series and animation: collections that each follow a loose path, a few films with pages of their own, filmographies, pages about where cinema and music meet, and, in the garden, notes on how films work. a work marked seen has been seen; one marked on the watchlist is waiting its turn; everything else is unmarked, which proves nothing either way.",
      pt: "filmes, séries e animação: coleções que seguem cada uma um caminho solto, alguns filmes com página própria, filmografias, páginas sobre onde o cinema e a música se encontram e, no jardim, notas sobre como os filmes funcionam. uma obra marcada como vista foi vista; uma na watchlist está esperando a vez; o resto fica sem marca, o que não prova nada em nenhum sentido.",
    },
    headings: {
      collections: { en: "the collections", pt: "as coleções" },
      specials: { en: "films with a page of their own", pt: "filmes com página própria" },
      lists: { en: "lists", pt: "listas" },
      filmographies: { en: "filmographies", pt: "filmografias" },
      connections: { en: "connections", pt: "conexões" },
      garden: { en: "in the garden", pt: "no jardim" },
    },
    filmographiesNote: {
      en: "each one says what it counts. directing, writing and producing are kept apart.",
      pt: "cada uma diz o que conta. direção, roteiro e produção ficam separados.",
    },
  },
  collection: {
    works: { en: "the works", pt: "as obras" },
    nearby: { en: "nearby, for discovery", pt: "por perto, para descobrir" },
    nearbyNote: {
      en: "suggestions that seem to belong on this path. not favourites, and not necessarily seen.",
      pt: "sugestões que parecem pertencer a este caminho. não são favoritas, e não necessariamente foram vistas.",
    },
    statusNote: {
      en: "“seen” and “on the watchlist” come from a Letterboxd diary. no mark means no record, not “not seen”.",
      pt: "“visto” e “na watchlist” vêm de um diário do Letterboxd. sem marca quer dizer sem registro, não “não visto”.",
    },
  },
  aToZ: {
    title: { en: "every work, a to z", pt: "todas as obras, de a a z" },
    here: { en: "a to z", pt: "de a a z" },
    intro: {
      en: "every film, short and series named anywhere in the cinema pages, once, in four pages by era so that none gets too heavy. a title leads to its page here when it has one, and otherwise to Letterboxd.",
      pt: "todos os filmes, curtas e séries citados em qualquer página de cinema, uma vez só, em quatro páginas por época, para nenhuma ficar pesada demais. o título leva à página dele aqui, quando existe, e senão ao Letterboxd.",
    },
  },
  revisit: {
    title: { en: "films worth revisiting", pt: "filmes que merecem ser revisitados" },
    here: { en: "worth revisiting", pt: "para revisitar" },
    note: {
      en: "the second time, you know where it’s going, so you can watch how it gets there.",
      pt: "na segunda vez você já sabe aonde ele vai, então dá para reparar em como ele chega lá.",
    },
    intro: {
      en: "seen, and worth seeing again. no order of preference: they are listed by year, oldest first.",
      pt: "vistos, e que valem ser vistos de novo. sem ordem de preferência: estão por ano, do mais antigo ao mais novo.",
    },
  },
  watchlist: {
    title: { en: "a selected watchlist", pt: "uma watchlist selecionada" },
    here: { en: "watchlist", pt: "watchlist" },
    note: {
      en: "a watchlist is a promise made to a future evening.",
      pt: "uma watchlist é uma promessa feita a uma noite futura.",
    },
    intro: {
      en: "not seen yet, and waiting. each one is here because it continues a path from one of the collections. nothing below is a recommendation from experience, only a hunch.",
      pt: "ainda não vistos, e esperando. cada um está aqui porque continua um caminho de alguma das coleções. nada aqui é recomendação de quem já viu, só um palpite.",
    },
  },
  // works with a page of their own, at /collections/cinema/<id>/
  specials: [
    "bridge-to-terabithia",
    "dead-poets-society",
    "the-perks-of-being-a-wallflower",
    "stand-by-me",
    "over-the-garden-wall",
    "where-the-wild-things-are",
    "donnie-darko",
    "into-the-wild",
    "fallen-angels",
    "all-about-lily-chou-chou",
    "perfect-blue",
    "neon-genesis-evangelion",
    "deus-e-o-diabo-na-terra-do-sol",
    "the-truman-show",
    "jurassic-park",
    "ratatouille",
  ],
  // the films worth revisiting, and the selected watchlist: { id, line? }
  revisitIds: [
    {
        "id": "12-angry-men"
    },
    {
        "id": "a-trip-to-the-moon"
    },
    {
        "id": "all-about-lily-chou-chou"
    },
    {
        "id": "bridge-to-terabithia"
    },
    {
        "id": "dead-poets-society"
    },
    {
        "id": "death-note-2006"
    },
    {
        "id": "deus-e-o-diabo-na-terra-do-sol"
    },
    {
        "id": "dirty-dancing"
    },
    {
        "id": "django-unchained"
    },
    {
        "id": "donnie-darko"
    },
    {
        "id": "fallen-angels"
    },
    {
        "id": "forrest-gump"
    },
    {
        "id": "grave-of-the-fireflies"
    },
    {
        "id": "heat"
    },
    {
        "id": "inglourious-basterds"
    },
    {
        "id": "interstellar"
    },
    {
        "id": "into-the-wild"
    },
    {
        "id": "life-is-beautiful"
    },
    {
        "id": "neon-genesis-evangelion"
    },
    {
        "id": "neon-genesis-evangelion-the-end-of-evangelion"
    },
    {
        "id": "over-the-garden-wall"
    },
    {
        "id": "parasite"
    },
    {
        "id": "perfect-blue"
    },
    {
        "id": "psycho"
    },
    {
        "id": "raiders-of-the-lost-ark"
    },
    {
        "id": "ratatouille"
    },
    {
        "id": "requiem-for-a-dream"
    },
    {
        "id": "society-of-the-snow"
    },
    {
        "id": "spirit-stallion-of-the-cimarron"
    },
    {
        "id": "stand-by-me"
    },
    {
        "id": "taxi-driver"
    },
    {
        "id": "the-dark-knight"
    },
    {
        "id": "the-grand-budapest-hotel"
    },
    {
        "id": "the-lion-king"
    },
    {
        "id": "the-lord-of-the-rings-the-return-of-the-king"
    },
    {
        "id": "the-matrix"
    },
    {
        "id": "the-perks-of-being-a-wallflower"
    },
    {
        "id": "the-pianist"
    },
    {
        "id": "the-truman-show"
    },
    {
        "id": "there-will-be-blood"
    },
    {
        "id": "where-the-wild-things-are"
    },
    {
        "id": "whiplash"
    }
  ],
  watchlistIds: [
    {
        "id": "2001-a-space-odyssey"
    },
    {
        "id": "a-monster-calls"
    },
    {
        "id": "amelie"
    },
    {
        "id": "back-to-the-future"
    },
    {
        "id": "band-of-brothers"
    },
    {
        "id": "before-sunrise"
    },
    {
        "id": "billy-elliot"
    },
    {
        "id": "blade-runner"
    },
    {
        "id": "blade-runner-2049"
    },
    {
        "id": "carandiru"
    },
    {
        "id": "central-do-brasil"
    },
    {
        "id": "cidade-de-deus"
    },
    {
        "id": "cinema-paradiso"
    },
    {
        "id": "citizen-kane"
    },
    {
        "id": "frankenweenie"
    },
    {
        "id": "good-will-hunting"
    },
    {
        "id": "harakiri"
    },
    {
        "id": "i-saw-the-devil"
    },
    {
        "id": "little-miss-sunshine"
    },
    {
        "id": "look-back"
    },
    {
        "id": "me-and-earl-and-the-dying-girl"
    },
    {
        "id": "metropolis-1927"
    },
    {
        "id": "monster-2004"
    },
    {
        "id": "monster-2023"
    },
    {
        "id": "my-girl"
    },
    {
        "id": "mysterious-skin"
    },
    {
        "id": "nightcrawler"
    },
    {
        "id": "o-dragao-da-maldade-contra-o-santo-guerreiro"
    },
    {
        "id": "oldboy"
    },
    {
        "id": "one-flew-over-the-cuckoos-nest"
    },
    {
        "id": "pans-labyrinth"
    },
    {
        "id": "petite-maman"
    },
    {
        "id": "pirates-of-silicon-valley"
    },
    {
        "id": "project-hail-mary"
    },
    {
        "id": "raging-bull"
    },
    {
        "id": "seven-samurai"
    },
    {
        "id": "the-evil-dead"
    },
    {
        "id": "the-holdovers"
    },
    {
        "id": "the-kings-of-summer"
    },
    {
        "id": "the-lighthouse"
    },
    {
        "id": "the-machinist"
    },
    {
        "id": "the-passion-of-joan-of-arc"
    },
    {
        "id": "the-prestige"
    },
    {
        "id": "the-tale-of-the-princess-kaguya"
    },
    {
        "id": "whisper-of-the-heart"
    }
  ],
  connections: [
    "/collections/cinema/connections/brazilian-music-in-brazilian-cinema/",
    "/collections/cinema/connections/elliott-smith-and-good-will-hunting/",
    "/collections/cinema/connections/ennio-morricone-and-the-western/",
    "/collections/cinema/connections/jazz-and-whiplash/",
    "/collections/cinema/connections/joe-hisaishi-and-hayao-miyazaki/",
    "/collections/cinema/connections/music-documentaries/",
    "/collections/cinema/connections/nick-drake-on-screen/",
    "/collections/cinema/connections/radiohead-and-contemporary-cinema/",
    "/collections/cinema/connections/ryuichi-sakamoto-and-the-film-score/",
    "/collections/cinema/connections/sergio-ricardo-and-glauber-rocha/",
    "/collections/cinema/connections/songs-and-scores-in-animated-films/",
    "/collections/cinema/connections/tropicalia-cinema-novo-and-the-counterculture/"
  ],
  garden: [
    "/garden/a-history-of-brazilian-animation/",
    "/garden/a-short-history-of-stop-motion/",
    "/garden/a-short-history-of-werewolf-films/",
    "/garden/animating-on-ones-and-twos/",
    "/garden/cinema-marginal/",
    "/garden/cinema-novo/",
    "/garden/colour-in-wong-kar-wai/",
    "/garden/diegetic-and-non-diegetic-music/",
    "/garden/german-expressionism/",
    "/garden/how-claymation-works/",
    "/garden/italian-neorealism/",
    "/garden/lost-films-and-film-preservation/",
    "/garden/melies-and-the-invention-of-cinema/",
    "/garden/ozus-pillow-shots/",
    "/garden/silence-in-film/",
    "/garden/soviet-montage/",
    "/garden/the-180-degree-rule/",
    "/garden/the-aesthetics-of-hunger/",
    "/garden/the-french-new-wave/",
    "/garden/the-kuleshov-effect/",
    "/garden/the-practical-effects-of-jurassic-park/",
    "/garden/the-uncanny-valley/",
    "/garden/what-is-a-coming-of-age-story/",
    "/garden/what-is-folk-horror/",
    "/garden/what-is-slow-cinema/",
    "/garden/what-makes-a-film-cult/",
    "/garden/what-mise-en-scene-means/",
    "/garden/why-adaptations-dont-need-to-be-faithful/",
    "/garden/why-childhood-stories-matter-to-adults/",
    "/garden/why-some-fiction-feels-like-memory/"
  ],
};
