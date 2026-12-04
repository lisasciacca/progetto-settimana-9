# Netflix in React: progetto del sito

**Architettura, componenti e scelte progettuali**

Stato: funzionalità richieste realizzate, in fase di rifinitura.

Documento collegato: `piano-di-lavoro.md` (roadmap, criteri di accettazione e checklist).

## 1. Principi

| Principio | Motivo |
|---|---|
| Vite e React Bootstrap | Sono gli strumenti scelti per il progetto |
| Class component | Seguono quanto affrontato finora nel corso |
| Solo tecniche viste a lezione | Ogni deviazione va segnalata prima di adottarla |
| Componenti riutilizzabili | Riducono le duplicazioni e semplificano le modifiche |
| Mobile first e accessibilità | Il sito deve funzionare su ogni schermo e anche da tastiera |

### Modello di lavoro

**Processo iterativo e incrementale, con pianificazione iniziale.**

- Analisi, roadmap e documentazione precedono lo sviluppo.
- Priorità, piccoli incrementi, commit frequenti e criteri di accettazione permettono di adattare il progetto in corsa.
- Chiusa la progettazione, il primo obiettivo è una versione minima funzionante: header, gallerie e modale essenziale. Solo dopo averla provata si passa alle rifiniture e agli extra.

## 2. Struttura delle cartelle

```
src/
├── fixedComponents/      struttura principale, sempre presente
│   ├── Header
│   ├── Main
│   └── Footer
├── components/           parti riutilizzabili o dipendenti da prop e stato
│   ├── ActionButton
│   ├── SearchForm
│   ├── Page
│   ├── MovieGallery
│   ├── MovieCard
│   ├── MovieCarousel
│   ├── Poster
│   ├── MovieModal
│   ├── CommentArea
│   ├── CommentList
│   ├── SingleComment
│   └── AddComment
├── App
└── config
```

"Fisso" indica un componente sempre presente nella pagina. Può comunque ricevere prop: `Main` resta al suo posto, ma il contenuto cambia.

## 3. Albero dei componenti

```
App
├── Header
│   ├── navbar: logo e voci di pagina
│   ├── SearchForm
│   └── ActionButton × 3        KIDS, notifiche, account
├── Main
│   ├── Page                    titolo, menu "Genres", icone di vista
│   │   └── ActionButton × 2
│   └── MovieGallery × 3        una section per saga
│       ├── MovieCarousel       solo in modalità bambini
│       └── MovieCard × 6
│           ├── Poster
│           └── MovieModal      recensioni (sezione 10)
└── Footer
    ├── ActionButton × 4        icone social
    ├── colonne di link
    ├── ActionButton            "Service Code"
    └── copyright
```

## 4. Stato e flusso dei dati

```
                       App
          stato: page, query, isKids
              /                  \
   cambio pagina                  page, query
   e ricerca                          \
        ↑                              ↓
      Header                          Main
        ↑                         /          \
   SearchForm                  Page      MovieGallery ── OMDb
   (testo digitato)          (title)         │
                                         MovieCard
```

| Stato | Dove si trova | Perché |
|---|---|---|
| Pagina attiva | `App` | Si sceglie in `Header` e si mostra in `Main` |
| Ricerca confermata | `App` | Nasce nella header e cambia il contenuto del main |
| Modalità bambini (`isKids`) | `App` | Si attiva in `Header` e cambia `Main` e i colori |
| Testo in digitazione | `SearchForm` | Interessa solo il campo, fino all'invio |
| Ricerche recenti | `SearchForm`, salvate nel `localStorage` | Restano anche dopo aver ricaricato la pagina |
| Film, caricamento, errore | `MovieGallery` | Ogni galleria è indipendente dalle altre |

`Header` e `Main` non comunicano direttamente. Lo stato sta nel genitore comune: verso il basso scendono i dati come prop, verso l'alto salgono le richieste tramite funzioni ricevute come prop. È lo schema usato nella soluzione del docente; la teoria (*lifting state up*) è prevista nella prossima lezione.

## 5. Componenti

### App
Coordina la pagina: conserva pagina attiva e ricerca. Il cambio di pagina, oggi disattivato, azzera la ricerca e svuota il campo. Accende e spegne la modalità bambini, aggiungendo una classe al `body` per cambiare i colori, e contiene il link "Skip to content".

### Header
Contiene la navbar. Le voci (Home, TV Shows, Movies, Recently Added, My List) nascono da un elenco, così aggiungerne una non richiede nuova struttura. La navbar resta dentro `Header` per tenere insieme tutto ciò che sta in cima al sito. Il cambio di pagina è realizzato ma disattivato con un'unica costante: le voci hanno solo l'hover. Il pulsante KIDS attiva la modalità bambini, in cui la ricerca è nascosta.

### SearchForm
Campo di ricerca con input controllato e una lente decorativa. Con l'invio comunica il testo verso l'alto; un invio a campo vuoto riporta alle gallerie. Conserva le ultime 5 ricerche, senza doppioni, e le propone sotto il campo: si possono ripetere, chiudere con Esc e cancellare. Le frecce su e giù scorrono l'elenco.

### ActionButton
Unico componente per i pulsanti del sito. Le prop definiscono testo, icona, nome accessibile, variante, classi e azione al clic. Senza azione il pulsante reagisce al mouse ma non fa nulla: per attivarlo in futuro basta passargliela. Per i pulsanti che si accendono e si spengono riceve anche lo stato premuto.

### Main
Decide cosa mostrare:

| Situazione | Contenuto |
|---|---|
| Pagina "TV Shows", nessuna ricerca | Barra e 3 gallerie: Pirates of the Caribbean, Step Up, Fast & Furious |
| Altra pagina, nessuna ricerca (oggi non raggiungibile) | Solo la barra con il titolo |
| Ricerca attiva | Barra e galleria dei risultati |
| Modalità bambini | Titolo "Kids" e 3 caroselli: Toy Story, Shrek, Kung Fu Panda |

Gestisce anche i tasti freccia sulle locandine.

### Page
Barra con il titolo della pagina (`h1`, ricevuto come prop), il menu "Genres" e le due icone di vista, tutti finti tranne il titolo. In modalità bambini resta solo il titolo. Un solo componente serve tutte le pagine.

### MovieGallery
È una `section` che riceve come prop il titolo da mostrare e la parola da cercare su OMDb. Per aggiungere una saga basta una nuova coppia.

| Titolo mostrato | Parola cercata |
|---|---|
| Pirates of the Caribbean | `Pirates of the Caribbean` |
| Step Up | `Step Up` |
| Fast & Furious | `Furious` |

- Carica i film al montaggio del componente, richiedendo solo contenuti di tipo `movie`.
- Scarta i risultati senza locandina, ne mostra al massimo 6 e li ordina per anno, dal più vecchio.
- Gestisce tre situazioni: caricamento (sagome delle card con spinner), errore (messaggio in inglese), dati.
- Annulla la richiesta se il componente viene rimosso.
- In modalità bambini mostra un'emoji decorativa accanto al titolo e le locandine in un carosello.
- Ogni titolo diverso crea una nuova galleria, che esegue una nuova richiesta.

### MovieCard
Mostra la locandina di un film. È un vero pulsante, quindi raggiungibile da tastiera, e apre la modale. Il titolo del film è il testo alternativo dell'immagine.

### MovieCarousel
Mostra 4 locandine alla volta, fino a 6 film per riga, in un giro senza fine. Si usa il `Carousel` di React Bootstrap, senza scorrimento automatico: avanza con le frecce ai lati o con i tasti freccia. I gesti fatti nella modale non lo muovono.

### Poster
Mostra l'immagine della locandina, nella card e nella modale. Se l'indirizzo fornito da OMDb non funziona, la sostituisce con un riquadro con il titolo.

### Footer
Icone social, quattro colonne di link, "Service Code" e copyright con anno aggiornato automaticamente. Segue lo schema della header: elenchi di dati e pulsanti riutilizzati.

## 6. Configurazione e API

| Servizio | Uso | Chiave |
|---|---|---|
| OMDb | Film delle gallerie e ricerca per titolo | Chiave OMDb |
| API commenti Strive | Recensioni nella modale | Token della piattaforma |

- Indirizzi, chiavi e controllo delle risposte stanno in un unico file di configurazione, ripreso dalla soluzione del docente.
- Le chiavi stanno in `.env`, escluso dal repository. Restano comunque leggibili da chi ispeziona il sito pubblicato.
- OMDb risponde con status 200 anche senza risultati: va controllato il campo `Response`.
- I film si trovano nell'array `Search`.

### Test delle API con Postman

I test usano l'ambiente `Netflix`, con la chiave conservata nella variabile `omdbKey`.

| Prova su OMDb | Esito osservato |
|---|---|
| Ricerca `Harry Potter` | 200, JSON con l'array `Search` (titolo, anno, `imdbID`, tipo, locandina) |
| Ricerca senza risultati (`HarryPotter`) | 200, `Response: "False"`, errore `Movie not found!` |
| Variabile della chiave non riconosciuta | 401, errore `Invalid API key!` |
| Ricerca `Furious`, solo film | `totalResults` 188; i primi 6 risultati appartengono alla saga e hanno la locandina |
| Ricerca `Pirates of the Caribbean`, senza filtro sul tipo | `totalResults` 33; primi 5 film della saga, al sesto posto un videogioco: serve `type` = `movie` |
| Ricerca `Step Up`, senza filtro sul tipo | `totalResults` 51; i primi 6 risultati sono film della saga con locandina |
| Commenti: lettura, invio ed eliminazione | Non provati su Postman: lettura, invio ed eliminazione verificati dall'applicazione |

![Postman: ricerca "Harry Potter" su OMDb, con risposta 200 e array Search](img/postman-omdb-harry-potter.png)

Una ricerca senza risultati restituisce comunque status 200: oltre allo status va controllato il campo `Response`.

## 7. Elementi funzionanti e finti

| Funzionanti | Finti, con effetto hover |
|---|---|
| Logo (ritorno alla pagina principale) | Notifiche, account |
| Ricerche recenti (aggiunta extra) | Voci di pagina nella header, menu "Genres" e icone di vista |
| Ricerca e KIDS | Icone social |
| Gallerie | Link del footer |
| Modale delle recensioni | "Service Code" |

Gli elementi finti reagiscono al mouse ma non portano a nulla. L'hover esteso a tutto il sito è un'aggiunta rispetto alla traccia.

## 8. UX/UI e accessibilità

| Schermo | Locandine per riga | Modalità bambini |
|---|---|---|
| Telefono | 2 | 2 |
| Tablet | 3 | 4 |
| Desktop | 6 | 4 |

- Le locandine si ingrandiscono al passaggio del mouse e con il focus da tastiera.
- Con la preferenza di movimento ridotto la transizione è disattivata.
- Pulsanti con sole icone, menu e campi hanno un nome comprensibile.
- Caricamenti, errori e conferme sono annunciati dagli screen reader.
- Il bordo di focus resta visibile, anche sulle frecce del carosello.
- Il link "Skip to content" permette di saltare la navbar.
- Da una locandina le frecce spostano il focus: sinistra e destra nella riga, su e giù tra le righe.
- La pagina ha descrizione, titolo, favicon e `robots.txt`.

### Audit Lighthouse (4 dicembre 2026, build di anteprima)

| Prova | Prestazioni | Accessibilità | Best practice | SEO |
|---|---|---|---|---|
| Home, desktop | 99 | 100 | 100 | 100 |
| Home, mobile | 86 | 100 | 100 | 100 |
| Modale (Snapshot, controlli superati) | non valutate | 28/28 | 4/4 | 6/6 |

La categoria sperimentale "Agentic Browsing" non è stata considerata. I controlli automatici coprono solo una parte dell'accessibilità.

## 9. Scelte e alternative

| Scelta | Alternativa scartata | Motivo |
|---|---|---|
| Pagine gestite con lo stato (oggi disattivate) | React Router | Non ancora visto; ricaricando si torna a "TV Shows" |
| Menu "Genres" con il select di React Bootstrap | Componente Dropdown | Il select è già stato affrontato nel corso |
| Query string con `URLSearchParams` | Composizione manuale | È nel corso e nella soluzione del docente |
| `Carousel` di React Bootstrap in modalità bambini | Righe con 6 card piccole | Card più grandi senza rinunciare agli altri film |
| Ricerca nascosta in modalità bambini | Ricerca libera | OMDb non filtra per età |
| Un solo `ActionButton` | Un componente per ogni pulsante | Meno duplicazioni |
| Saghe nelle gallerie | Categorie per genere | OMDb cerca per titolo |

## 10. Modale delle recensioni

```
MovieCard                 stato: modale aperta o chiusa
└── MovieModal            locandina, titolo e anno
    ├── Poster
    └── CommentArea       stato: recensioni, caricamento, errore
        ├── CommentList
        │   └── SingleComment    voto, testo, "Delete"
        └── AddComment    stato: testo, voto, esito dell'invio
```

| Azione | Chi la gestisce | Risultato |
|---|---|---|
| Clic su una locandina | `MovieCard` | Si apre la modale |
| Apertura | `CommentArea` | Carica le recensioni tramite `imdbID` |
| Invio | `AddComment` | Salva la recensione e avvisa `CommentArea`, che ricarica la lista |
| "Delete" | `SingleComment` elimina e avvisa `CommentArea` | L'elenco si ricarica, compare la conferma e il focus passa al titolo delle recensioni |
| Chiusura o Esc | `MovieModal` | La modale si chiude |

- **Stato di apertura in `MovieCard`:** serve solo alla singola card, quindi non occorre portarlo più in alto.
- **Layout:** locandina a sinistra e recensioni a destra su desktop, tutto in colonna su telefono.
- **Stile:** tema scuro con accenti rosso Netflix.
- **Voto:** scelta da 1 a 5 in un menu, mostrata nella lista con stelline accompagnate da un testo accessibile.
- **Stati:** caricamento, errore, nessuna recensione, conferma di invio e di eliminazione. Le conferme compaiono sotto la locandina.
- **Scorrimento:** la modale resta dentro lo schermo; le barre di scorrimento sono nascoste.

## 11. Incrementi di sviluppo

| Incremento | Contenuto | Risultato |
|---|---|---|
| 1. Versione minima | Setup, configurazione, header essenziale, gallerie, modale con lettura, invio ed eliminazione | Il flusso principale funziona ed è provato |
| 2. Completamento | Ricerca, barra del main, footer, loader ed errori curati | Tutto il richiesto è presente |
| 3. Rifinitura | Stile della modale, animazioni, responsive, accessibilità, README | Il sito è pronto per la consegna |
| 4. Extra | Pagine della header, modalità bambini | Aggiunte personali |

### Modalità bambini (extra, realizzata)

Saghe riservate: **Toy Story, Shrek e Kung Fu Panda**. Colori blu notte, viola e giallo, locandine arrotondate, caroselli da 4 e ricerca nascosta. Premendo di nuovo KIDS si torna alla vista normale.

## 12. Flow chart e accessibilità

### Ricerca

```
Campo di ricerca (Tab)
        │ Invio
        ▼
Campo vuoto? ── sì ──► tornano le gallerie
        │ no
        ▼
Caricamento ........... annunciato dallo screen reader
        │
        ├── risultati ──► galleria dei risultati, focus ancora sul campo
        └── errore ─────► messaggio annunciato, con l'indicazione di cosa fare
```

### Recensioni

```
Locandina (Tab, Invio o clic)
        │
        ▼
Modale aperta ......... focus dentro la modale, titolo annunciato
        │
        ▼
Caricamento recensioni
        ├── errore ─────► avviso annunciato
        ├── nessuna ────► messaggio dedicato
        └── elenco
              │
              ├── Invio recensione
              │     ├── testo vuoto ──► indicazione di cosa correggere
              │     └── valido ───────► conferma annunciata, elenco aggiornato
              │
              └── "Delete" ───► recensione rimossa, esito annunciato,
                                focus sul titolo delle recensioni
```

### Tastiera

```
Locandina con il focus
        ├── ← →  ──► locandina precedente o successiva
        │            (nel carosello, ai bordi, scorre la schermata)
        ├── ↑ ↓  ──► riga sopra o sotto
        └── Invio ─► modale

Campo di ricerca
        └── ↑ ↓  ──► ricerche recenti
```

### Chiusura

```
Esc o pulsante di chiusura ──► modale chiusa ──► focus sulla locandina di partenza
```

