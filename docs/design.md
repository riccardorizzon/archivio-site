# Note di design — Boudoir Archive

Boutique di capi vintage e di designer. Il tono è quello di un catalogo editoriale stampato: pochi elementi, molta carta, foto vere. Non è un negozio generico e non è un pannello di gestione.

La struttura della pagina viene dagli schizzi del 16/12/2026 (vedi `docs/piano.md`, blocchi 1–8).

## Cosa si vede

- Tenda di caricamento, poi apertura a tutto schermo con foto e logo centrale. Solo in home.
- Header: menu a sinistra, logo al centro, a destra cerca, area personale e carrello.
- Nuovi arrivi, Vendi a noi, Chi siamo, The Boudoir Circle (newsletter a due colonne: foto a sinistra, form a destra), footer.
- Vendi a noi e Chi siamo seguono le reference del 17/12 (`reference /Boudoir Archive è alla continua ricerca…png` e `reference /reference about us.png`): con i caratteri della tabella qui sotto. Chi siamo è su fondo carta, centrato: titolo arancio, corpo in blu.
- Footer: fondo blu con testo carta, logotipo in lettere spaziate, quattro colonne (Boudoir, Servizi, Assistenza, Seguici), poi note legali e «Italia · EUR € · Italiano». Una voce senza pagina resta testo, non link. Si mostrano solo i servizi disponibili al lancio. La newsletter resta sulla carta, sopra.
- Scheda del capo: gli stessi campi del cartellino del negozio, nell'ordine del cartellino: marca, anno, collezione, descrizione, taglia, composizione, condizioni, nota, prezzo. In più foto e stato (disponibile, venduto). Nient'altro.
- Card del capo nelle liste: una polaroid invecchiata, sul modello di `reference /reference cornice polaroid.JPG` (confermata il 17/12, anche su Safari). Il riferimento è un'anteprima Adobe Stock con filigrana: serve solo per le misure, non entra nel sito. Proporzioni: lati 5,6% della larghezza, alto 6%, fascia in basso intorno al 22%, alta quanto la didascalia. Cartoncino color filo con grana e angoli ingialliti, ricostruiti in CSS in `Polaroid.astro`. Finestra della foto bianca. Nella fascia, la didascalia mono maiuscola: marca in grassetto, poi stagione e anno, poi il nome del capo.
- Lingua italiana, `lang="it"`. Voci del menu: Home, Abbigliamento, Designer, Vendi a noi, Chi siamo.

## Vendita: simulazione

Per ora la vendita è una simulazione (decisa il 17/12/2026, opzione A): carrello finto nel browser, senza servizi esterni. Il checkout non incassa nulla e lo dice in pagina. Il codice del carrello sta in un punto solo (`src/scripts/carrello.ts`), così si potrà sostituire con Stripe o Shopify senza toccare le pagine. Il checkout dimostrativo non ha campi di pagamento né di indirizzo: un pulsante di conferma e un messaggio che dice che non si è addebitato nulla. Il numero del carrello nell'header è in inchiostro, non in vermiglio.

## Cosa non si pubblica

La repository è pubblica. Restano fuori:
- prezzo minimo, motivazione del prezzo, comparabili, note "da confermare";
- log di attività e stati interni di lavorazione;
- i metadati delle foto: ogni immagine entra nel progetto senza EXIF né posizione GPS.

Il numero WhatsApp sarà leggibile nell'HTML: deve essere quello del negozio.

Gli screenshot in `reference /` mostrano dati privati dell'account Instagram (visualizzazioni, insights): restano fuori da git.

## Marchio

- Logo del negozio, estratto dal PNG originale (`reference /logo Boudoir.png`) in versioni trasparenti in `src/assets/brand/`:
  - `logo-completo.png`: marchio con la tagline, nei due colori originali;
  - `logo-completo-carta.png`: lo stesso in colore carta, per le foto scure;
  - `logo-marchio.png`: solo "ARCHIVE boudoir" in vermiglio, per l'header.
- Quando arriva l'SVG del grafico, sostituisce questi file.
- Il linguaggio di riferimento sono i post Instagram del negozio:
  - polaroid con didascalia mono;
  - cartellino in kraft con la tabella dei campi;
  - copertine con serif condensato e etichette mono.

## Superficie — proposta del 17/12/2026, da confermare

I colori vengono dal logo, campionati sui pixel. Il marchio ha due colori, rosso e blu, quindi la regola "un solo accento" decade. Al suo posto vale una divisione dei ruoli, decisa dal contrasto misurato sulla carta:

| Ruolo | Colore | Contrasto su carta | Uso |
|---|---|---|---|
| Carta | `#f5f4ef` | — | Sfondo (lo stesso del logo) |
| Inchiostro | `#1c1915` | 15,9:1 | Testo corrente e voci del menu |
| Grafite | `#5c564c` | 6,6:1 | Testo secondario |
| Vermiglio | `#e44c2a` | 3,55:1 | Logo, titoli grandi (almeno 24px), focus, stato attivo. **Mai per testo piccolo** |
| Blu | `#2e5bff` | 4,70:1 | Titoli h1–h3 (deciso il 17/12; sulle foto scure i titoli sono in carta, come in Vendi a noi), etichette mono piccole e link come la tagline del logo. I link nel testo vanno sottolineati, per distinguerli dai titoli |
| Arancio | `#ff751f` | 2,4:1 | Dalle reference del 17/12. Fondo dei pulsanti a pillola, con la scritta in inchiostro (6,5:1). Titolo «About Boudoir» sulla carta: 2,4:1, eccezione del 17/12 da rivedere in P6. Altrimenti non usarlo come testo sulla carta |
| Filo | `#dcd9d0` | — | Bordi da 1px |

- Niente gradienti, niente viola, niente vetro smerigliato. Unica eccezione, confermata il 17/12: le macchie della cornice polaroid. Angoli quasi retti, al massimo 2px, tranne i pulsanti a pillola delle reference del 17/12 (utility `pulsante` in `global.css`). Ombre assenti.
- Caratteri: linee guida tipografiche del 17/12.
  - **Syne** per titoli, sottotitoli, descrizioni, menu, pulsanti, etichette, prezzi e footer.
  - **IBM Plex Mono** solo per la catalogazione dei capi sulle polaroid.
  - **TAN Nightline** solo nel logo, che è un'immagine e resta invariato.
  - Ospitati in `public/fonts/` (licenza OFL) e caricati con `@font-face` in `global.css`. Nessun CDN di terzi.

  | Elemento | Desktop | Mobile | Peso |
  |---|---|---|---|
  | Titolo hero | 76 px | 44 px | Medium 500 |
  | Titoli principali (h1) | 64 px | 40 px | Medium 500 |
  | Titoli secondari (h2, titoli di sezione) | 48 px | 32 px | Medium 500 |
  | Nome prodotto | 44 px | 30 px | Medium 500 |
  | About Boudoir | 21 px | 18 px | Regular 400 |
  | Descrizioni | 18 px | 17 px | Regular 400 |
  | Newsletter | 19 px | 18 px | Regular 400 |
  | Menu e pulsanti | 17 px | 17 px | Medium 500 |
  | Campi di compilazione | 18 px | 18 px | Regular 400 |
  | Prezzi | 20 px | 18 px | Semibold 600 |
  | Polaroid | 14 px | 13 px | Regular 400 |
  | Footer | 16 px | 16 px | Regular 400 |

  - Titoli: interlinea 1,15, spaziatura −0,02em, in minuscolo con iniziale maiuscola. Paragrafi: interlinea 1,65, spaziatura 0, al massimo circa 720 px di larghezza. Menu e pulsanti: +0,01em. Catalogazione: +0,04em.
  - Etichette (utility `etichetta`): Syne Medium 15 px, non più mono maiuscolo.
  - Il titolo hero oggi non c'è: l'apertura mostra il logo. La misura vale se arriverà un titolo di testo.
  - Niente pesi troppo sottili né grassetti eccessivi. Contrasto e leggibilità da verificare anche con zoom al 200%.
- Ritmo verticale (revisione di P6, 17/12): ogni sezione ha 128 px sopra e sotto su desktop e 80 su telefono (`py-20 md:py-32`); titolo→testo 24 px, testo→pulsanti 40 px, titolo→riga dei capi 40 px. Fa eccezione Vendi a noi da 1280 px, dove gli spazi seguono la foto. Il footer resta compatto.
- Prezzi in cifre tabellari.

## Foto

- Solo foto vere, fornite dal negozio. Finché un file manca, al suo posto marca e codice del capo con la dicitura `SEGNAPOSTO`.
- Mai immagini generate o di repertorio per i capi. Mai ritagli dagli screenshot di Instagram: sono foto di sfilata e d'archivio di terzi, e la repository è pubblica.
- Ogni foto entra in `src/assets/foto/` ridotta a 3000px, convertita in sRGB e senza EXIF, XMP o GPS (gli originali sono in Adobe RGB).
- Foto dei capi: in `src/assets/capi/`, quadrate 1200×1200 su fondo bianco, con il capo che occupa circa l'84% del lato. Anche queste sono in sRGB e senza metadati.
- Eccezione provvisoria (17/12): la foto Alaïa è ritagliata da uno screenshot di un post del negozio, che hai messo in `reference /immagini capi/`. Va sostituita con il file originale prima della pubblicazione.

## Movimento

- Breve e leggibile. Niente loop, niente parallasse, niente testo che si scrive da solo.
- Tenda: alla prima visita della sessione, al massimo circa 1 s. Non deve mai nascondere la pagina se il JavaScript fallisce.
  - Deciso il 17/12: un pannello vermiglio che copre lo schermo, con al centro il logo completo color carta (`logo-completo-carta.png`). Il logo svanisce in 0,2 s, poi la tenda sale e si apre dal basso verso l'alto in 0,6 s.
  - L'apertura aspetta che la foto d'apertura sia pronta, ma per non più di 0,5 s.
  - Compare su qualunque pagina sia la prima della sessione. La sessione è per scheda del browser: una scheda nuova la rivede.
  - Durante la tenda lo scroll è fermo, solo se il JavaScript gira.
- Sezioni: un ingresso breve con GSAP, una volta sola.
- Menu a tendina: transizione CSS.
- Lenis sullo scroll della pagina, durata corta.
- Con `prefers-reduced-motion: reduce`: niente tenda, Lenis non si crea, nessun tween. Scroll nativo.

## Componenti Magic UI

Si usano solo se un pezzo preciso serve e non si riscrive in dieci righe. La prima scelta resta markup Astro e utility Tailwind. Un componente Magic UI entra in `src/components/magicui/`, si adatta a questa palette e non porta una seconda estetica.
