# Boudoir Archive — regole di progetto

Sito pubblico della boutique Boudoir Archive. Leggi questo file prima di modificare il codice. I dettagli stanno in `docs/design.md`, `docs/strumenti.md` e `docs/piano.md`. Il piano dice in che fase siamo: non lavorare oltre la fase corrente.

## Stack

- Astro 7, template minimal, TypeScript strict. Le pagine sono file in `src/pages/`.
- Tailwind CSS 4, tramite il plugin Vite. L'unico foglio globale è `src/styles/global.css` (`@import "tailwindcss"`). Importalo dal layout o dalla pagina. Niente altri framework CSS.
- React 19 solo per isole interattive (`client:load` o `client:visible`). Il markup statico resta in componenti `.astro`.
- GSAP per le animazioni. Lenis per lo scroll fluido. Non aggiungere ScrollSmoother né un'altra libreria di scroll.
- Magic UI si copia nel progetto, un componente alla volta, in `src/components/magicui/`. Non installare l'intera libreria. Se un componente chiede `motion` o `framer-motion`, aggiungilo solo in quel momento.

## Stile

- Interfaccia in italiano. `lang="it"`.
- È un catalogo editoriale di capi vintage e di designer, non una dashboard operativa. Per ora la vendita è una simulazione (vedi `docs/design.md`).
- Colori, caratteri, foto e movimento: segui `docs/design.md`. È l'unica fonte; non ripeterne le regole qui.
- Movimento breve e leggibile. Con `prefers-reduced-motion: reduce` Lenis e GSAP restano fermi.
- Il repository GitHub è pubblico. Non committare segreti, prezzi minimi, motivazioni di prezzo, log interni o note di trattativa.

## Dove mettere il codice

- `src/pages/` — rotte.
- `src/layouts/` — guscio della pagina, incluso l'import di `global.css`.
- `src/components/` — componenti Astro. Le isole React stanno in `src/components/` e si montano solo se serve stato o animazione.
- `src/data/` — dati del catalogo, quando arriveranno. Campi pubblici soltanto.
- `public/` — file serviti così come sono.

## Dev server

Avvia in background:

```
astro dev --background
```

Poi `astro dev stop`, `astro dev status` e `astro dev logs`.

Documentazione Astro: https://docs.astro.build
