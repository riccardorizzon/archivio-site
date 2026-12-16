# Note di design

Archivio pubblico dei capi. Il tono è quello di un inventario stampato, non di un negozio generico e non di un pannello di gestione.

## Cosa si vede

- Elenco dei capi consultabile: titolo, marca, categoria, taglia, colore, condizioni, prezzo, stato, link all'annuncio quando esiste.
- Una scheda per capo, con gli stessi campi e nient'altro.
- Lingua italiana.

I dati arrivano dall'archivio esistente. In questa fase il sito è solo la struttura: il catalogo non è ancora importato.

## Cosa non si pubblica

Il repository è pubblico. Restano fuori prezzo minimo, motivazione del prezzo, comparabili, note "da confermare", log di attività e stati interni di lavorazione. In pagina conta la scheda del capo, non il processo di vendita.

## Superficie

- Sfondo carta calda `#f4efe6`. Testo inchiostro `#1c1915`. Testo secondario `#5c564c`.
- Un solo accento, rosso ossido `#8f3d2c`, per link, stato e focus. Niente gradienti, niente viola, niente vetro smerigliato.
- Bordi sottili `1px` colore `#ddd6c8`. Angoli quasi retti, al massimo 2px. Ombre assenti.
- Titoli in serif (Fonte: "Newsreader"). Dati, etichette e interfaccia in sans (Fonte: "Schibsted Grotesk"). Entrambe da una sola famiglia variabile, caricate in modo esplicito, non tramite un plugin.
- Etichette in maiuscoletto, tracking largo, corpo piccolo. I prezzi in cifre tabellari.
- Griglia di schede su desktop, lista leggibile su mobile. Nessuna hero a tutto schermo.
- Foto assenti finché non ci sono file reali. Al loro posto, il codice SKU e la marca. Non inventare immagini.

## Movimento

- Lenis sullo scroll della pagina, durata corta.
- GSAP solo per l'ingresso delle schede e per l'apertura di una scheda. Niente loop, niente parallasse, niente testo che si scrive da solo.
- Se il sistema chiede meno animazione (`prefers-reduced-motion: reduce`), scroll nativo e nessun tween.

## Componenti Magic UI

Si usano solo se un pezzo preciso serve e non si riscrive in dieci righe. Prima scelta: markup Astro e utility Tailwind. Un componente Magic UI entra in `src/components/magicui/`, si adatta a questa palette e non porta una seconda estetica.
