# NETFLIX - Clone in React

Questa repository contiene il codice sorgente di un **clone di Netflix** realizzato in React come progetto settimanale per il corso di sviluppo web di Epicode. L'obiettivo è mostrare gallerie di film tramite l'API di OMDb, con ricerca, recensioni e una modalità dedicata ai bambini.

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-8.4.1-646CFF?style=flat-square&logo=vite&logoColor=white) ![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-2.10.10-41E0FD?style=flat-square&logo=reactbootstrap&logoColor=black) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![Bootstrap Icons](https://img.shields.io/badge/Bootstrap_Icons-1.13.1-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![OMDb API](https://img.shields.io/badge/OMDb-API-F5C518?style=flat-square) ![Strive API](https://img.shields.io/badge/Strive-Comments_API-E50914?style=flat-square)

![Home con la navbar e le righe di film](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/home-desktop.png)

---

<div align="center">

**Italiano** | [English](README.en.md)

</div>

> 🟢 **Stato del progetto:** completato, versione **1.0.0**. Funzionalità richieste realizzate, con alcune aggiunte descritte in [Extra e dettagli](#-extra-e-dettagli).

📄 **Documenti:** [Piano di lavoro](docs/piano-di-lavoro.md) · [Progetto del sito](docs/progetto-del-sito.md)

## 📑 Indice

- [Anteprime](#%EF%B8%8F-anteprime)
- [Funzionalità](#-funzionalità)
- [Accessibilità](#-accessibilità)
- [Tecnologie Utilizzate](#%EF%B8%8F-tecnologie-utilizzate)
- [Come Eseguire il Progetto Locale](#-come-eseguire-il-progetto-locale)
- [Struttura del progetto](#-struttura-del-progetto)
- [Extra e dettagli](#-extra-e-dettagli)
- [Convenzioni di codice](#-convenzioni-di-codice)
- [FAQ](#-faq)
- [Risoluzione dei problemi](#-risoluzione-dei-problemi)
- [Aggiornamenti](#-aggiornamenti)
- [Metodo di lavoro](#%EF%B8%8F-metodo-di-lavoro)
- [Realizzato da](#-realizzato-da)

---

## 🖼️ Anteprime

| Ricerca | Modale del film |
| :---: | :---: |
| ![Risultati della ricerca di un titolo](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/ricerca-desktop.png) | ![Modale con locandina, anno e recensioni di un film](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/modale-desktop.png) |
| **Modalità bambini** | **Mobile** |
| ![Modalità bambini con il carosello di Toy Story](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/kids-desktop.png) | ![Home su schermo di telefono con due locandine per riga](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/home-mobile.png) |

---

## ✨ Funzionalità

- **Header**: logo che riporta alla pagina principale, campo di ricerca, voci di pagina e bottoni KIDS, notifiche e account (KIDS attiva la modalità bambini; voci, notifiche e account per ora senza azione).
- **Barra della pagina**: titolo, menu **Genres** e due icone di vista, solo grafici; in modalità bambini resta solo il titolo.
- **Gallerie per saga**: tre righe (Pirates of the Caribbean, Step Up, Fast & Furious), ognuna con la propria `fetch` a OMDb al montaggio, annullata con `AbortController` allo smontaggio.
- **Caricamento ed errori**: ogni riga mostra il proprio stato di caricamento e, se qualcosa va storto, un messaggio, senza bloccare le altre.
- **Ricerca per titolo**: confermando con Invio i risultati prendono il posto delle righe; con il campo vuoto le righe tornano.
- **Modale del film**: il clic su una locandina apre titolo, anno, locandina e recensioni; si chiude con la **×** o con Esc.
- **Recensioni**: lettura all'apertura della modale, invio con testo e voto da 1 a 5, eliminazione; dopo ogni modifica l'elenco si ricarica.
- **Modalità bambini**: il bottone **KIDS** cambia colori, nasconde la ricerca e mostra le righe di Toy Story, Shrek e Kung Fu Panda; premendolo di nuovo si torna alla vista normale.
- **Carosello per bambini**: ogni riga tiene fino a 6 film e ne mostra 4 alla volta; con le frecce ai lati si scorre in un giro senza fine.
- **Navigazione con le frecce**: da una locandina **← →** passano alla precedente o alla successiva e **↑ ↓** alla riga sopra o sotto; nel carosello **← →** fanno anche scorrere le schermate; nelle ricerche recenti **↑ ↓** scorrono l'elenco.
- **Footer**: icone social, link in colonne, "Service Code" e copyright con l'anno corrente; icone, link e bottone sono senza azione.
- **Layout responsive**: 2, 3 o 6 locandine per riga su telefono, tablet e desktop; in modalità bambini 2 o 4.
- **Animazione delle card**: la locandina si ingrandisce al passaggio del mouse e con il focus da tastiera.
- **Accessibilità**: il sito si usa anche da tastiera e con tecnologie assistive; i dettagli sono nella sezione [Accessibilità](#-accessibilità).
- **SEO di base**: descrizione della pagina, titolo, favicon e `robots.txt`.

---

## 🫶 Accessibilità

- **Tastiera**: link **Skip to content** per saltare la navbar, tutti i controlli raggiungibili con Tab, tasti freccia tra locandine, righe, carosello e ricerche recenti, Esc per chiudere modale e ricerche recenti, focus visibile.
- **Screen reader**: elementi semantici, titoli come testo alternativo delle locandine, etichette dei campi, nomi per i bottoni con la sola icona, voce "TV Shows" indicata come pagina attiva con `aria-current`, caricamenti, errori e conferme annunciati.
- **Gestione del focus**: chiudendo la modale si torna alla locandina; dopo l'eliminazione di una recensione il focus passa al titolo "Reviews".
- **Moduli**: il campo della recensione è segnato come non valido e collegato al messaggio quando manca il testo.
- **Vista e movimento**: testi secondari più contrastati, voto leggibile anche come testo, meno animazioni per chi lo richiede.

### Verifiche

Oltre alle prove manuali da tastiera, è stato eseguito un audit con **Lighthouse** sulla build di anteprima:

| Prova | Accessibilità |
| :--- | :---: |
| Home, desktop | 100 |
| Home, mobile | 100 |
| Modale del film (Snapshot) | 28 controlli superati su 28 |

### Limiti

- I controlli automatici coprono solo una parte dei problemi possibili; non sono documentate prove con screen reader o con axe.
- Bottoni e link senza azione si raggiungono con Tab ma non fanno nulla.

---

## 🛠️ Tecnologie Utilizzate

- **React 19.3.1**: costruzione dell'interfaccia con class component.
- **Vite 8.4.1**: server di sviluppo e build del progetto.
- **React Bootstrap 2.10.10**: componenti Bootstrap pronti per React.
- **Bootstrap 5.3.9**: foglio di stile, griglia e classi di utilità.
- **Bootstrap Icons 1.13.1**: icone, collegate da CDN in `index.html`.
- **oxlint**: controllo del codice, incluso nel template di Vite.
- **OMDb API**: fonte dei dati e delle locandine dei film.
- **API dei commenti di Strive**: lettura, invio ed eliminazione delle recensioni, con token.
- **localStorage**: salvataggio delle ricerche recenti nel browser.

---

## 🚀 Come Eseguire il Progetto Locale

Serve **Node.js** 20.19 o successivo (nella linea 22, almeno 22.12).

1. **Clona il repository**:
   ```bash
   git clone https://github.com/lisasciacca/progetto-settimana-9
   cd progetto-settimana-9
   ```

2. **Installa le dipendenze**:
   ```bash
   npm install
   ```

3. **Configura le chiavi**: copia `.env.example` in un nuovo file `.env` e compila i due campi.

   | Variabile | Contenuto |
   | :--- | :--- |
   | `VITE_OMDB_KEY` | chiave dell'API di OMDb |
   | `VITE_API_TOKEN` | token delle API di Strive per i commenti |

4. **Avvia l'applicazione**:
   ```bash
   npm run dev
   ```
   Apri nel browser l'indirizzo mostrato nel terminale.

Altri comandi disponibili: `npm run build` (build di produzione), `npm run preview` (anteprima della build) e `npm run lint` (controllo del codice).

---

## 📁 Struttura del progetto

```text
.
├── docs/
│   ├── img/                   anteprime e immagini dei documenti
│   ├── piano-di-lavoro.md     roadmap, criteri di accettazione e checklist
│   └── progetto-del-sito.md   architettura e scelte di progettazione
├── public/                    file copiati così come sono nella build
│   ├── favicon.svg            icona della scheda del browser
│   └── robots.txt             indicazioni per i motori di ricerca
├── src/
│   ├── components/            componenti riutilizzabili e di contenuto
│   │   ├── ActionButton.jsx   bottone con testo o icona
│   │   ├── AddComment.jsx     modulo per scrivere una recensione
│   │   ├── CommentArea.jsx    caricamento delle recensioni di un film
│   │   ├── CommentList.jsx    elenco delle recensioni
│   │   ├── MovieCard.jsx      card di un film che apre la modale
│   │   ├── MovieCarousel.jsx  carosello di locandine della modalità bambini
│   │   ├── MovieGallery.jsx   riga di film con fetch, caricamento ed errori
│   │   ├── MovieModal.jsx     finestra con dettagli e recensioni
│   │   ├── Page.jsx           barra con titolo, menu Genres e icone di vista
│   │   ├── Poster.jsx         locandina con riquadro sostitutivo
│   │   ├── SearchForm.jsx     ricerca e ricerche recenti
│   │   └── SingleComment.jsx  singola recensione con eliminazione
│   ├── fixedComponents/       struttura fissa del sito
│   │   ├── Footer.jsx         piè di pagina
│   │   ├── Header.jsx         intestazione con navbar
│   │   └── Main.jsx           contenuto principale e gallerie
│   ├── styles/
│   │   └── index.css          stile globale
│   ├── App.jsx                componente principale
│   ├── config.js              URL, chiave e token delle API
│   └── main.jsx               punto di ingresso dell'applicazione
├── .env.example               modello delle variabili d'ambiente
├── index.html                 pagina HTML di partenza
├── package.json               dipendenze e comandi
├── vite.config.js             configurazione di Vite
├── README.md                  documentazione del progetto (italiano)
└── README.en.md               documentazione del progetto (inglese)
```

---

## 💿 Extra e dettagli

Aggiunte oltre la traccia, con il motivo della scelta. **Nel piano** indica ciò che era già previsto in progettazione; **in corso d'opera** ciò che è venuto in mente durante lo sviluppo.

- **Navigazione tra le pagine** (nel piano, per ora **disattivata** in corso d'opera): è già realizzata, con lo stesso componente `Page` per tutte le pagine e la funzione per cambiarle passata come prop. Il clic sulle voci è disabilitato; si riattiva con `PAGE_LINKS_ENABLED` in `Header.jsx`. Gestito da js.
- **Hover sulle voci senza azione** (nel piano): il sito risponde al mouse anche dove non c'è ancora una funzione. Gestito da css.
- **Modalità bambini** (nel piano): colori più vivaci, locandine più grandi e arrotondate ed emoji accanto ai titoli, per una schermata semplice da usare. Gestito da js e css.
- **Carosello senza fine** (in corso d'opera): mostra 4 locandine grandi senza rinunciare agli altri film; scorre solo con le frecce, senza movimento automatico. Gestito da js e css.
- **Ricerca nascosta ai bambini** (in corso d'opera): OMDb non filtra per età, quindi una ricerca libera potrebbe mostrare film non adatti. Gestito da js.
- **Sagome delle card con spinner** (in corso d'opera): occupano lo spazio delle locandine, così la pagina non salta e il caricamento è evidente. Gestito da js e css.
- **Film ordinati per anno** (in corso d'opera): in ogni riga si parte dal film uscito per primo, così la saga si legge in ordine di uscita. Gestito da js.
- **Spazio di 12px tra le card** (in corso d'opera): le locandine risultano meglio separate. Gestito da css.
- **Ombra chiara sulle card** (in corso d'opera): sulle locandine scure l'effetto hover non si notava sullo sfondo nero. Gestito da css.
- **Lente nel campo di ricerca** (in corso d'opera): il campo si riconosce subito; è solo decorativa. Gestito da html e css.
- **Ricerche recenti** (in corso d'opera): le ultime 5 ricerche si possono ripetere senza riscriverle, e l'elenco si può svuotare o chiudere con Esc. Gestito da js e css.
- **Campo e cronologia allineati** (in corso d'opera): stessa larghezza e un piccolo distacco, per leggerli come un unico elemento ordinato. Gestito da css.
- **Riquadro per le locandine mancanti** (in corso d'opera): alcuni indirizzi forniti da OMDb non funzionano; al posto dell'immagine rotta compare un riquadro con il titolo. Gestito da js e css.
- **Conferma di invio sotto la locandina** (in corso d'opera): il messaggio resta visibile a sinistra senza allungare la colonna delle recensioni. Gestito da js.
- **Modale senza barre di scorrimento visibili** (in corso d'opera): aspetto più pulito; il contenuto si scorre comunque con rotella, tocco o tastiera. Gestito da css.
- **Messaggi di errore in inglese** (cambiati in corso d'opera): il piano li prevedeva in italiano, poi si è scelta la coerenza con l'interfaccia. Gestito da js.
- **Skip to content** (in corso d'opera): da tastiera si arriva ai film senza attraversare tutta la navbar. Gestito da html e css.
- **Navigazione con le frecce** (in corso d'opera): sfogliare le locandine da tastiera è più rapido che premere Tab per ogni card; Tab continua a funzionare. Gestito da js e css.
- **SEO di base** (in corso d'opera): descrizione, titolo più chiaro, favicon e `robots.txt`. Gestito da html.

---

## 📝 Convenzioni di codice

- **Class component** per i componenti React.
- **PascalCase** per componenti e classi, **camelCase** per variabili, funzioni e metodi.
- **UPPER_SNAKE_CASE** per le costanti di configurazione, come `COMMENTS_URL`.
- **`config.js`** è l'unico punto in cui si leggono URL, chiave e token.
- **Commenti** in italiano.
- **Commit convenzionali** (per esempio `chore:`, `feat:`, `fix:`) sul ramo `main`.

---

## ❓ FAQ

**Perché il file `.env` non è nel repository?**
Contiene chiave e token personali, quindi è escluso tramite `.gitignore`. Il modello da compilare è `.env.example`.

**Perché le variabili iniziano con `VITE_`?**
Vite rende disponibili al codice dell'applicazione solo le variabili d'ambiente con questo prefisso.

**Dove vengono salvate le ricerche recenti?**
Nel `localStorage` del browser: restano dopo aver ricaricato la pagina, ma solo su quel browser. Si cancellano con **Clear history**.

**Perché in modalità bambini non c'è la ricerca?**
I risultati di OMDb non sono filtrati per età, quindi vengono proposte solo le saghe scelte.

**Come si scorre il carosello?**
Con le frecce ai lati di ogni riga, con un clic oppure raggiungendole con Tab e premendo Invio. Da tastiera si usano anche i tasti **← →**. Arrivati in fondo si ricomincia.

**Come ci si muove con la tastiera?**
Con **Tab** si passa da un elemento all'altro. Una volta su una locandina, i tasti freccia spostano il focus tra film e righe; **Invio** apre la modale ed **Esc** la chiude.

**La ricerca parte mentre si scrive?**
No, si conferma con Invio: parte così una sola richiesta a OMDb per ricerca.

**Perché al posto di una locandina vedo un riquadro con il titolo?**
L'immagine indicata da OMDb non è più disponibile. Il film si può aprire come gli altri.

---

## 🔧 Risoluzione dei problemi

| Problema | Soluzione |
| :--- | :--- |
| `npm run dev` segnala una versione di Node non supportata | Aggiornare Node.js alla 20.19 o successiva (nella linea 22, almeno 22.12) |
| Il comando `vite` non viene riconosciuto | Eseguire `npm install` nella cartella del progetto |
| Le modifiche al file `.env` non hanno effetto | Fermare e riavviare `npm run dev` |
| Compare "OMDb denied access" | Controllare `VITE_OMDB_KEY` in `.env` e riavviare `npm run dev` |
| Nelle recensioni compare "Access denied" | Controllare `VITE_API_TOKEN` in `.env` e riavviare `npm run dev` |
| In sviluppo la pagina resta bianca | Ricaricare con **Ctrl+F5**; se non basta, riavviare con `npm run dev -- --force` |

---

## 🔄 Aggiornamenti

| Versione | Descrizione |
| :--- | :--- |
| **ver. 0.1.0** | Boilerplate |
| **ver. 0.2.0** | **Header:** navbar, campo di ricerca, bottoni e cambio pagina |
| **ver. 0.3.0** | **Gallerie:** righe di film da OMDb ordinate per anno, loader, errori e animazione delle card |
| **ver. 0.4.0** | **Ricerca e modale:** ricerche recenti, lettura, invio ed eliminazione delle recensioni, riquadro per le locandine mancanti; voci della navbar disattivate |
| **ver. 0.5.0** | **Footer:** icone social, colonne di link, "Service Code" e copyright |
| **ver. 0.6.0** | **Barra della pagina:** menu Genres e icone di vista |
| └─ **ver. 0.6.1** | Annuncio e focus dopo l'eliminazione di una recensione; documenti allineati |
| **ver. 0.7.0** | **SEO di base:** descrizione, titolo, favicon e `robots.txt` |
| └─ **ver. 0.7.1** | **Accessibilità:** contrasti, "Skip to content", annunci di caricamento e campi del modulo |
| **ver. 0.8.0** | **Modalità bambini:** nuovi colori, saghe dedicate e caroselli senza fine |
| └─ **ver. 0.8.1** | Dimensioni delle card per bambini ed effetto hover non tagliato |
| **ver. 0.9.0** | **Tastiera:** frecce tra locandine, righe, carosello e ricerche recenti |
| **ver. 1.0.0** | **Versione finale:** README con anteprime e documenti aggiornati |

---

## 🗂️ Metodo di lavoro

Il progetto è stato sviluppato in modo **iterativo e incrementale**.

- **Prima la progettazione**: analisi della traccia, scelta di componenti e saghe, prove di OMDb con Postman.
- **Piccoli incrementi**: prima le richieste della traccia, poi rifiniture ed extra.
- **Tecniche del corso**: class component, stato e prop; le eccezioni sono state valutate prima di adottarle.
- **Git**: lavoro su `main`, commit convenzionali in inglese (tranne quello del boilerplate) e un tag per ogni tappa fino alla `1.0.0`.
- **Verifiche**: build, lint, prove nel browser e audit Lighthouse.

### 📄 Documenti del progetto

- [Piano di lavoro](docs/piano-di-lavoro.md): roadmap, criteri di accettazione e checklist.
- [Progetto del sito](docs/progetto-del-sito.md): architettura, componenti e scelte progettuali.

---

## 👥 Realizzato da

| Persona | Ruolo |
| :--- | :--- |
| [Lisa Irene Sciacca](https://github.com/lisasciacca) | README, progettazione, sviluppo |
