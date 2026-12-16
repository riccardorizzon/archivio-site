# Strumenti

Setup iniziale del sito Boudoir Archive. Versioni risolte al primo install.

| Pezzo | Pacchetto | Versione | A cosa serve |
|---|---|---|---|
| Sito | `astro` | 7.5.2 | Pagine statiche, routing, build |
| Stili | `tailwindcss` + `@tailwindcss/vite` | 4.3.5 | Utility CSS, niente file CSS sparsi |
| Isole | `@astrojs/react`, `react`, `react-dom` | React 19.3.1 | Componenti interattivi dentro pagine Astro |
| Animazione | `gsap` | 3.15.1 | Timeline, entrate, transizioni di catalogo |
| Scroll | `lenis` | 1.3.31 | Scroll fluido. Include anche l'adapter React |
| Linguaggio | TypeScript strict | — | `tsconfig` estende `astro/tsconfigs/strict`, JSX React |

Node richiesto: `>=22.23.4` (`package.json` → `engines`).

## Comandi

```sh
npm run dev       # sito locale su localhost:4321
npm run build     # build di produzione in dist/
npm run preview   # anteprima della build
```

In Cursor il dev server va avviato con `astro dev --background`.

## Come si usano insieme

- Tailwind è già nel config Vite (`astro.config.mjs`) e in `src/styles/global.css`. Ogni pagina o layout che disegna l'interfaccia importa quel file.
- Un componente React si importa in un file `.astro` e si marca `client:load` o `client:visible`. Senza direttiva client resta HTML statico e non può usare GSAP o Lenis.
- Lenis si inizializza una volta, nel browser, sul documento. GSAP anima elementi già in pagina. Non animare da un componente che non è montato nel client.
- Magic UI non è una dipendenza. È un componente React copiato in `src/components/magicui/` quando ne serve uno preciso. Si appoggia a Tailwind e a React, già presenti. Si aggiunge `motion` solo se quel componente lo importa.

## Cosa non aggiungere

- Un secondo sistema di stile, un UI kit npm completo, ScrollSmoother, o un'altra libreria di smooth scroll.
- Dati operativi dell'archivio vendite (prezzo minimo, log, note interne) in un repository pubblico.
