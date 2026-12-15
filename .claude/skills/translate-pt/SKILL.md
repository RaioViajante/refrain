---
name: translate-pt
description: How to translate Refrain's English pages into Brazilian Portuguese, in the garden's own voice. Holds the glossary the site already uses (muda / brotando / perene, favoritos, cuidada…), what stays untranslated, dates, punctuation, and how the Portuguese files mirror the English ones. Use it for every Portuguese page or string, and whenever an English text on the site changes.
argument-hint: "[the page or text to translate]"
---

# Translate into Portuguese

**Text:** $ARGUMENTS

The English is the owner's writing; the Portuguese is a translation of it for the owner to review. Translate what is there: no additions, no cuts, no explanations, no "improvements". If the English is ambiguous, ask rather than guess.

## Voice

- **Brazilian Portuguese**, informal and quiet, first person singular, addressing the reader as `você`. Brazilian words: `trem`, `ônibus`, `celular`, `arquivo`.
- **Keep the English's register.** Lowercase where it is lowercase (headings, notes, small text). Short sentences stay short. No exclamation marks, no emoji.
- **Translate meaning, not words.** "it keeps growing every time I read something new" → "ela cresce cada vez que leio algo novo".
- **Keep notes about as long as the English.** They sit in a narrow margin.

## Glossary

Use these, as the site already does. A new recurring term goes here, in the same pull request.

| English | Português |
| --- | --- |
| the garden / garden page | o jardim / página do jardim |
| seedling · budding · evergreen | muda · brotando · perene |
| planted (on) · last tended | plantada em · cuidada em |
| tended, not published | cuidado, não publicado |
| recently tended | cuidadas há pouco |
| history — tended N times | histórico — cuidada N vezes |
| last watered | regado pela última vez em |
| curiosity · knowledge · word · question · reference · images | curiosidade · conhecimento · palavra · pergunta · referência · imagens |
| collections · collection | coleções · coleção |
| discography · albums · records | discografia · álbuns · discos |
| collaborations (releases) · with others | parcerias · com outros artistas |
| heard · listening now · not yet | ouvido(s) · ouvindo agora · ainda não |
| bookmarks · bookmark | favoritos · favorito |
| archive · index of pages | arquivo · índice das páginas |
| about · colophon · home | sobre · colofão · início |
| connected pages · this page links to · linked from | páginas ligadas · esta página leva a · chega-se aqui por |
| take me somewhere random · pick a page for me · another page, at random | me leve a um lugar qualquer · escolha uma página para mim · outra página, ao acaso |
| small web ring | pequeno webring |
| branches · dry tree · creature · snail | galhos · árvore seca · bicho · caracol |
| contents · the garden today · wander · back to the top | conteúdo · o jardim hoje · passear · voltar ao topo |
| slime moulds | bolores limosos |
| paper · ink · links · rules (colours) | papel · tinta · links · fios |
| music · a music collection · nearby | música · uma coleção de música · por perto |
| artists · records · songs | artistas · discos · músicas |
| artists, a to z · records worth returning to · songs worth keeping | artistas, de a a z · discos aos quais vale voltar · músicas que vale guardar |
| studio albums · EPs · live albums · other releases | álbuns de estúdio · EPs · álbuns ao vivo · outros lançamentos |
| (a discography) started · what counts here | começada em · o que entra aqui |
| around here · elsewhere · from (an album) | por aqui · em outros lugares · de |
| connection (a kind of page) · list | conexão · lista |

## What stays as it is

- **The owner's lines** (`owner: true` in `src/_data/music/songs.js`) are translated like the rest, but never reworded in English. Lines marked `owner: "pt"` (the Brazilian area) were given in Portuguese: keep the Portuguese word for word, and translate it into English.
- **Brazilian music:** the Brazilian collections keep their Portuguese titles in both languages, and the names of movements, genres and scenes stay in Portuguese in the English text, with a short gloss the first time (Tropicália, manguebeat, Clube da Esquina, Pessoal do Ceará, Vanguarda Paulista, MPB (Brazilian popular music), baião, rock triste). Official names of artists, records and songs are never translated.
- **Titles of works:** albums, books, films, essays and articles keep their original title. Examples: *Music for Nine Post Cards*, *The Overstory*, “the garden and the stream”.
- **Names:** people, places used as names (white mountains), scientific names (*Physarum polycephalum*).
- **Words from other languages** that the page is about: mono no aware, wabi-sabi, saudade.
- **References:** citations keep authors, titles and journals. Only the describing words around them are translated ("a documentary about" → "um documentário sobre").
- **Slugs and paths:** the URL is the English one with `/pt` in front, so the `en / pt` switch finds the page.
- **Data keys and codes:** front matter keys, `status` values (`heard`, `listening now`, `not yet`), `id`s and anchors (`#r1`, `#l-a`), CSS classes.

## Form

- **Dates:**
  - short form: `14 fev 2025`, `09 dez`, with lowercase months: jan fev mar abr mai jun jul ago set out nov dez;
  - long form: `9 de dezembro de 2026`;
  - "added 02 dec" becomes "adicionado em 02 dez".
- **Punctuation:**
  - curly quotes “…”;
  - a spaced em dash ( — ), as in the English;
  - the decimal comma only when translating a number written in prose;
  - a link written `[ like this ]` keeps its brackets in the file, like the English (the build takes them off).
- **HTML:** keep every tag, attribute, class and `<br class="…">` exactly. Translate `aria-label`, `title` and `alt` text.
- **Lists that sort by title**, such as the archive, re-sort by the Portuguese title. Ignore a leading definite article (o, a, os, as), but not an indefinite one, the way the English ignores "the" but not "a".
- **The layout's words** are not in the pages. They are in `src/_data/i18n.js` (both languages) and `src/_data/creatures.js` (the creatures' captions). A new word in a layout needs both entries.

## Before you hand it over

- Read the Portuguese aloud in your head. If it sounds translated, rewrite it until it sounds written.
- Compare the two files side by side: the same paragraphs, notes, lists, links and references, in the same order. `pnpm check` also compares where each version links.
- In the pull request, list any choice the owner may want to change: a term not yet in the glossary, a pun, an idiom.
