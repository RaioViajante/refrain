// The literature pages' own words, which works have a page of their own
// (src/collections/literature/<id>.md), and the pages the area leads to.
export default {
  index: {
    title: { en: "literature", pt: "literatura" },
    note: {
      en: "no covers, no stars, no reading log. just the books, and the paths between them.",
      pt: "sem capas, sem estrelas, sem registro de leitura. só os livros, e os caminhos entre eles.",
    },
    intro: {
      en: "novels, stories, plays, poems, essays and testimony, gathered slowly. the area begins with eight books and the shelves around them: what is listed here is all there is so far.",
      pt: "romances, contos, peças, poemas, ensaios e testemunhos, reunidos devagar. a área começa com oito livros e as estantes em volta deles: o que está listado aqui é tudo o que há por enquanto.",
    },
    headings: {
      books: { en: "books with a page of their own", pt: "livros com página própria" },
      collections: { en: "the collections", pt: "as coleções" },
      bibliographies: { en: "selected bibliographies", pt: "bibliografias selecionadas" },
      connections: { en: "connections", pt: "conexões" },
      garden: { en: "in the garden", pt: "no jardim" },
    },
  },
  // in order of first publication
  works: [
    "frankenstein",
    "wuthering-heights",
    "the-picture-of-dorian-gray",
    "dracula",
    "mans-search-for-meaning",
    "no-longer-human",
    "to-kill-a-mockingbird",
    "a-legiao-estrangeira",
  ],
  connections: [
    "/collections/literature/connections/dracula-from-stoker-to-castlevania/",
    "/collections/literature/connections/frankenstein-and-frankenweenie/",
  ],
  garden: [],
};
