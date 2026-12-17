# Piano di lavoro — Boudoir Archive

Stato: **P6 — Rifinitura**, iniziata il 17/12. La Fase 5 (Chi siamo, Between Us, footer, Vendi a noi sulla sua reference) è confermata il 17/12, poi tipografia passata a Syne con le linee guida del 17/12.
Fonte: due schizzi in `reference /`. La cartella ha uno spazio finale nel nome ed è esclusa da git.

## Decisioni prese (16/12/2026)

| Tema | Decisione |
|---|---|
| Direzione | Lo schizzo prevale (16/12). Il 17/12, all'arrivo del logo, colori e caratteri sono passati a una proposta presa dal marchio (vedi `design.md`, Superficie), da confermare |
| Vendita | Simulazione, opzione A (17/12): carrello finto nel browser, nessun servizio esterno, checkout dimostrativo che non incassa. Sostituibile in seguito con Stripe o Shopify |
| Vendi a noi, Chi siamo | Sia sezioni della home sia pagine proprie (17/12) |
| Lingua | Italiano. Menu: Home, Abbigliamento, Designer, Vendi a noi, Chi siamo |
| Nome | Boudoir Archive, anche per pacchetto, favicon e titolo (17/12). Astro resta il nome del motore e dei comandi (`astro dev`). La cartella locale e la repository GitHub mantengono il nome attuale finché non decidi |
| Apertura | Header dopo la foto. Logo a due colori: su desktop a sinistra, sul muro; su mobile al 59% dell'altezza, sopra le ginocchia, come nel riquadro di riferimento che hai mandato, largo il 72% dello schermo e tutto dentro la parte scura della foto; col telefono in orizzontale come su desktop (17/12) |
| Titoli | h1–h3 in blu (17/12) |
| Tenda | Vermiglio, logo color carta, si apre dal basso verso l'alto (17/12) |
| Cornice polaroid | Cartoncino invecchiato in CSS, misurato su un riferimento che è un'anteprima Adobe Stock e quindi non entra nel sito. Fascia in basso alta quanto la didascalia (17/12) |
| Vendi a noi | Impaginazione dal riferimento a mano del 17/12, con spazi più regolari (17/12): testi allineati alla colonna delle altre sezioni, titolo su una riga largo quasi quanto la foto, testo nella parte nera sopra le siepi, che restano leggibili. Titolo e testi in carta sulla foto, eccezione alla regola dei titoli blu. Pulsante a pillola arancio con scritta inchiostro in Satoshi Medium da 14 px (6,5:1). Sotto i 1024 px la foto sta sopra (sui telefoni ritagliata 4:5 sulla modella, sui tablet intera) e i testi sotto su fondo inchiostro: a 768 px, sulla foto, il testo finiva sulle siepi illuminate. Foto: `reference /vendi a noi.JPG`, l'originale senza scritte |
| Scheda e carrello | Ogni polaroid porta a `/capi/<slug>`: foto, campi del cartellino nel loro ordine, stato. Si aggiunge al carrello solo un capo disponibile e con prezzo (oggi solo Alaïa); senza prezzo resta il segnaposto. Carrello in `localStorage`, una volta per capo, in `src/scripts/carrello.ts`. Checkout dimostrativo: un solo pulsante, nessun campo di pagamento né di indirizzo, e la pagina dice che non si addebita nulla. Prezzi in euro, da confermare (17/12) |
| Reference del 17/12 | Vendi a noi e Chi siamo seguono le due reference arrivate il 17/12: pulsante a pillola arancio `#ff751f` con scritta inchiostro, Chi siamo su fondo carta, titolo arancio e corpo blu (titolo arancio a 2,4:1, sotto il minimo WCAG: eccezione tenuta il 17/12 in P6). Vendi a noi con la foto di sfondo da 1280 px; sotto, foto e testi impilati. Chi siamo: solo testo, senza foto sotto (tolta il 17/12: stava tra About Boudoir e Between Us) |
| Newsletter e footer | Newsletter a due colonne come `reference /reference posizioni between us.png`: foto a sinistra (`reference between us.JPG`), testi da `reference SOLO TESTO newsletter.png` (The Boudoir Circle) a destra sulla carta; sotto i 768 px foto sopra. Invio disattivato finché non scegli il servizio. Footer su fondo blu compatto (padding ridotto il 17/12), testo carta; voci senza pagina come testo semplice, senza elenco segnaposto in pagina |
| Header mobile | Lente a sinistra accanto al menu, così il logo resta leggibile (default tenuto il 17/12) |
| Materiali | In `reference /` (esclusa da git): logo PNG, foto d'apertura, foto per Chi siamo, tre screenshot del profilo Instagram. Entrano in `src/assets/` solo puliti (vedi `docs/design.md`, Foto). Il 17/12 sono arrivate tre foto di capi e le didascalie (`reference /immagini capi/`). Mancano: SVG del logo, nomi dei caratteri del marchio, foto del quarto capo. Il numero WhatsApp manca ancora (P4 fatta con segnaposto) |

## Lo schizzo, blocco per blocco

| # | Blocco | Cosa dice lo schizzo | Strumento previsto | Da decidere |
|---|---|---|---|---|
| 1 | Caricamento | "Pagina di caricamento con effetto tenda" | Timeline GSAP, una volta per sessione, saltata con `prefers-reduced-motion` (fatta il 17/12, `src/components/Tenda.astro`) | Decisa il 17/12: vedi `design.md`, Movimento |
| 2 | Apertura | "Immagine come sfondo, logo centrale" | `<Image>` di Astro e logo SVG | Foto, file del logo |
| 3 | Header + Nuovi arrivi | Menu a sinistra, logo al centro, a destra cerca, area personale e carrello. Riga di 4 capi con freccia › | Header in `.astro`; riga in CSS scroll-snap | Cosa fanno le tre icone; dati dei capi |
| 4 | Vendi a noi | Per intercettare chi vuole vendere. Perché vendere a voi: autenticazione e valutazione. Bottone "scrivi qui" che apre WhatsApp | Link `wa.me` | Numero, messaggio precompilato, sezione o pagina dedicata |
| 5 | About us | Storia e team di Boudoir | Markup Astro | Testi, foto del team |
| 6 | Rimani in contatto | Form per news, offerte esclusive, eventi. Sotto, footer a 4 colonne | Form HTML verso un servizio esterno | Servizio, testo del consenso privacy, contenuto delle colonne |
| 7 | Menu a tendina | Home, Clothing ›, Designers, Sell to us, About us | `<dialog>` nativo con piccolo script | Sottocategorie di Clothing, elenco designer |
| 8 | Riquadro vuoto (foglio 2, in fondo) | Nessuna nota | — | Che cos'è |

## Fasi

Ogni fase finisce con l'anteprima su `localhost:4321`, che guardi tu: niente screenshot (deciso il 17/12). Si passa alla fase dopo solo con la tua conferma.

| Fase | Contenuto |
|---|---|
| P0 | Valutazione degli strumenti, decisioni di fondo, questo piano |
| P1 | Guscio: `docs/design.md` allineato alle decisioni, `lang="it"`, colori e font, layout, header con icone segnaposto, menu a tendina, pagine vuote per ogni voce |
| P2 | Apertura con immagine e logo, poi la tenda di caricamento |
| P3 | Nuovi arrivi e simulazione di vendita: schede capo, carrello, checkout dimostrativo |
| P4 | Vendi a noi |
| P5 | About us, Rimani in contatto, footer |
| P6 | Rifinitura: revisione di gusto, accessibilità, peso della pagina |
| P7 | Pubblicazione: hosting e dominio |

## Squadra di agenti

| Ruolo | Modello | Compiti |
|---|---|---|
| Regia | Opus | Decisioni di design, specifiche, revisione di ogni modifica, sintesi |
| Implementazione | Sonnet | Un blocco alla volta, da una specifica scritta, solo sui file indicati |
| Verifica | Haiku | Controlli in sola lettura: repository, licenze, link, documentazione |

Gli agenti che leggono lavorano in parallelo. Quelli che scrivono uno alla volta, con un solo dev server acceso.

## Segnaposto aperti

Restano visibili in pagina come `[SEGNAPOSTO: …]` finché non arrivano i contenuti veri.

- SVG del logo e nomi dei caratteri del marchio (serif delle copertine, mono della tagline)
- Foto del quarto capo (Gucci by Tom Ford, Fall / Winter 1997, Mary Jane pumps) e i campi del cartellino di Gucci e Chloé. Le tre foto arrivate sono del negozio (confermato il 17/12); per Alaïa serve il file originale al posto del ritaglio
- Numero WhatsApp del negozio e messaggio precompilato: vanno in `src/data/contatti.ts`. Finché manca il numero, il pulsante «Proponi i tuoi capi» non apre WhatsApp (niente segnaposto in pagina)
- Cerca e area personale: comportamento nella simulazione
- Prezzi di Gucci (pantaloni e Mary Jane) e Chloé, e i loro campi del cartellino: finché mancano, quei capi non si aggiungono al carrello
- Pagina Abbigliamento: elenco di tutti i capi o attesa delle sottocategorie
- Foto del team per Chi siamo (`src/assets/foto/chi-siamo.jpg` resta in assets, non in pagina)
- Sottocategorie di Clothing, elenco Designers
- Servizio newsletter e testo del consenso privacy
- Footer: pagine Contatti, Spedizioni, Resi e rimborsi, Pagamenti, FAQ e note legali; profilo TikTok; dati societari e partita IVA
- Riquadro 8 del foglio 2

## Strumenti

Valutati il 16/12/2026 da tre agenti in sola lettura (Haiku per le repository, due Sonnet per movimento e commercio). Le affermazioni che decidono il codice le ho ricontrollate sui pacchetti installati.

### Cosa usiamo, blocco per blocco

Nessuna dipendenza nuova per costruire i blocchi 1–7.

Le righe 1 e 2 valgono **solo se lo schizzo prevale** su `docs/design.md`, che oggi vieta hero a tutto schermo, foto e GSAP fuori dalle schede. Prima che qualunque agente scriva codice, `design.md` e `AGENTS.md` vengono riscritti secondo le tue risposte.

| Blocco | Scelta | Perché, e cosa scartiamo |
|---|---|---|
| Font | `@font-face` in `global.css` più `@theme` di Tailwind. I file woff2 latin di Syne (variabile) e IBM Plex Mono 400 stanno in `public/fonts/` (licenza OFL), con preload nel layout | È il caricamento esplicito che chiede `design.md`. Niente CDN Google, quindi nessuna chiamata a terzi (GDPR). Se compare spostamento del layout, si passa all'API `fonts` di Astro 7, che è stabile e verificata nel pacchetto |
| 1 · Tenda (se lo schizzo prevale) | Timeline GSAP su due pannelli fissi, circa 0,9 s. Parte solo alla prima visita della sessione: uno script inline in `<head>` controlla `sessionStorage`. Con movimento ridotto o senza JS la tenda non compare. Un CSS di riserva la toglie dopo 2,5 s | GSAP è già installato ed è gratuito anche per uso commerciale, plugin compresi ([gsap.com/pricing](https://gsap.com/pricing/)). reanimate serve solo se mi porti una registrazione di una tenda che ti piace |
| 2 · Apertura (se lo schizzo prevale) | `<Image>` di Astro con `fetchpriority="high"`, logo SVG | Niente WebGL né shader: troppo pesanti per il Mac da 8 GB e lontani dal tono |
| 3 · Header | Componente `.astro`, icone Lucide copiate come SVG (licenza ISC) | Nessun pacchetto di icone |
| 3 · Nuovi arrivi | CSS scroll-snap più due bottoni con `scrollBy` | Nessuna libreria di carousel. Lenis gestisce solo lo scroll verticale, quindi la riga orizzontale resta nativa |
| 4 · Vendi a noi | Link `https://wa.me/<numero>?text=…` con `encodeURIComponent` | Nessuno script di Meta in pagina |
| 6 · Newsletter | `<form>` HTML che invia a un servizio esterno, con double opt-in e consenso privacy | Candidati: MailerLite (dati in UE, 250 iscritti gratis) e Buttondown (POST semplice e double opt-in di default, 100 iscritti gratis). Si decide in P5 |
| 7 · Menu | `<dialog>` nativo con `showModal()`, apertura in CSS (`@starting-style`), sottomenu Clothing con `<details>`. Si chiamano `lenis.stop()` e `lenis.start()` sull'evento `close` | Nessuna isola React, niente Radix né shadcn. Esc e il resto della pagina reso inerte vengono gratis dal browser |
| Scroll | Lenis con lo snippet ufficiale per ScrollTrigger (`gsap.ticker`, `lagSmoothing(0)`). Con movimento ridotto **non si crea** | Lenis 1.3.31 di default (`respectReducedMotion: true`) resta attivo e toglie solo la fluidità, mentre la regola del progetto vuole lo scroll nativo |
| Cambio pagina | Nessun router: al massimo le view transition native del browser | Barba, Swup e `<ClientRouter />` costano reinizializzazioni di GSAP e Lenis per un sito che è quasi tutto una home |
| Ricerca | Segnaposto. Col catalogo vero: filtro in pagina su un JSON generato in build; Pagefind se arrivano pagine editoriali | Nessuna dipendenza finché non ci sono dati |
| Hosting (P7) | Cloudflare o Netlify, entrambi gratuiti | **Vercel Hobby è escluso**: i termini lo limitano all'uso personale e non commerciale ([§4](https://vercel.com/legal/terms#4-hobby-plan)). Per una boutique servirebbe Vercel Pro, a pagamento |

### Commercio: decisione aperta

| Scenario | Strumento | Costo | Venduto automatico | Area personale |
|---|---|---|---|---|
| Solo catalogo | Bottone "Chiedi su WhatsApp" o link al marketplace | €0 | No, si segna a mano nei dati | No |
| Piccolo shop | Stripe Payment Link per capo, con limite di 1 pagamento | €0 + 1,5% + €0,25 per carte UE | Il link si chiude da solo; il badge sul sito va aggiornato | No |
| Shop vero | Shopify (Buy Button o Storefront API) | da €19/mese con pagamento annuale | Sì | Sì |

Snipcart (20 $/mese, account inclusi) è l'alternativa leggera a Shopify. Il sito resta statico in tutti e tre gli scenari.

### Skill AI per Claude Code: nessuna installata

Installarne una porta codice di terzi nella tua configurazione di Claude, quindi la installo solo con il tuo via libero, quando serve.

| Skill | Licenza | Cosa installa | Verdetto |
|---|---|---|---|
| gsap-skills (greensock) | MIT | Solo markdown | **Sì, in P2**: basso rischio, guida chi scrive la tenda |
| unslop (heydamir) | CC-BY-4.0 | SKILL.md + 3 script, Playwright | **Sì, in P6**: revisione di gusto sul sito finito. Installata il 17/12 in `~/.claude/skills/unslop` (commit 896748a) e usata in modalità ritocco: applicato solo il ritmo verticale unico |
| stop-slop (hardikpandya) | MIT | Solo markdown | **Sì, in P4–P5**: per i testi di Vendi a noi e About |
| Impeccable (pbakaus) | Apache-2.0 | Skill + hook che scansiona da solo ogni file UI modificato | Alternativa a unslop, non tutte e due: si sovrappongono. L'hook automatico è invasivo |
| taste-skill (Leonxlnx) | MIT | Molti asset JS, `install.sh`, Node 22+ e Chrome | Facoltativa: la direzione artistica arriva dai tuoi riferimenti |
| reanimate (NiazMorshed2007) | MIT | Bun, scarica ffmpeg e Chromium (~250 MB) | Solo se registri una tenda di riferimento. Pesante sul Mac da 8 GB |
| UI/UX Pro Max | MIT | Script Python | No: palette generiche, e decine di fork con lo stesso nome |
| rea-video, replica-skill, frontend-slides, diagram-design | varie | Python e altro | No: video, cloni di app, presentazioni e diagrammi non servono a questo sito |

Nelle repository lette non ci sono installer `curl | bash` né codice offuscato.

### Scartati, una riga ciascuno

- **Altre librerie di animazione** (Motion, Anime.js, Theatre.js): doppiano GSAP.
- **Locomotive Scroll**: è costruito su Lenis, e `AGENTS.md` vieta una seconda libreria di scroll.
- **LottieFiles, Rive, Remotion**: nello schizzo non ci sono animazioni vettoriali né video.
- **3D e shader** (Three.js, React Three Fiber, drei, Spline, OGL, curtains.js, Paper Shaders, Shadergradient, Unicorn Studio, Vanta, tsParticles, cobe): pesanti e decorativi.
- **Kit di componenti** (Magic UI, Aceternity, React Bits, Motion Primitives, Hover.dev, shadcn, Radix):
  - portano una seconda estetica o il pacchetto `motion`;
  - i pezzi di Magic UI vicini a questo schizzo sono marquee in loop, gradienti o vetro smerigliato: fuori tono per una boutique editoriale, qualunque sia la direzione scelta;
  - Blur Fade si riscrive in 5 righe di GSAP.
- **Generatori esterni** (v0, Lovable, Bolt, Framer, screenshot-to-code): lavorano fuori dal codice di questo progetto.
- **Next.js**: è un altro stack rispetto ad Astro, già scelto.

### Da usare a mano

- **Pannello Animazioni di Chrome DevTools**: per regolare le curve della tenda.
- **Wappalyzer**: per capire come sono fatti i siti di riferimento.
- **Gallerie** (Awwwards, Recent, SiteInspire, Minimal Gallery, Codrops): per scegliere 2–3 riferimenti.
- **Cloudflare Registrar**: per il dominio in P7.

## Note tecniche per le fasi successive

- P2: con l'arrivo di ScrollTrigger, `src/scripts/scroll.ts` passa da `autoRaf: true` a Lenis guidato da `gsap.ticker` (snippet ufficiale: `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`). Altrimenti girano due cicli di frame.
- P3: swipe orizzontale sulla riga Nuovi arrivi verificato il 17/12 con gesti reali (orizzontale, diagonale, verticale): `data-lenis-prevent-horizontal` funziona perché Lenis 1.3 calcola l'orientamento da ogni singolo gesto.
- P3b: fatta il 17/12. Per passare a Stripe o Shopify si cambia `src/scripts/carrello.ts` (stesse funzioni: `leggi`, `aggiungi`, `togli`, `svuota`, `ascolta`) e il pulsante di conferma in `src/pages/carrello.astro`.
- P7: il 17/12 hai scelto Vercel, come per gli altri tuoi siti. Progetto `boudoir-archive` nel tuo account; deploy dell'ultimo commit da una copia pulita (il lavoro non committato resta fuori). Il primo deploy di un progetto Vercel va in produzione: l'alias pubblico `boudoir-archive.vercel.app` è stato tolto subito, restano solo gli indirizzi del deploy, protetti dal login Vercel. Prima di aprirlo al pubblico: piano Pro (Hobby vieta l'uso commerciale), foto Alaïa originale, numero WhatsApp, pagine legali e partita IVA.
- P4: fatta il 17/12 in `src/components/VendiANoi.astro`, usata dalla home (h2) e da `/vendi-a-noi` (h1). La sezione non ha ancora l'ingresso GSAP: arriva insieme a quello delle altre sezioni.
