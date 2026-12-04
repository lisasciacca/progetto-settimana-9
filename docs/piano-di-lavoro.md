# Netflix in React: piano di lavoro

**Roadmap, criteri di accettazione e checklist**

Progetto settimanale Epicode. Applicazione React che riproduce l'interfaccia di Netflix e legge i film da The Open Movie Database (OMDb).

## Come usare questo documento

- Una casella si spunta solo dopo aver verificato il criterio.
- Si usano Vite, React Bootstrap e le tecniche viste nel corso; ogni deviazione va segnalata prima di adottarla.
- Nei criteri, la freccia (→) separa l'azione dal risultato atteso.
- Metodo di lavoro: tutto su `main`, commit convenzionali piccoli e frequenti (in inglese, dopo quello del boilerplate), tag SemVer a ogni tappa, changelog nella tabella Aggiornamenti del README.
- Ogni fase con codice si chiude con le checklist di test e revisione.

## Priorità

| Livello | Cosa comprende | Quando |
|---|---|---|
| **Richiesto** | Criteri con etichetta **[Traccia]** | Per primi |
| **Qualità** | Criteri senza etichetta o **[Traccia: facoltativo]** | Subito dopo |
| **Extra** | Aggiunte personali | Solo a progetto completo |

Se il tempo stringe: passi **5, 9, 12, 14, 17, 20 e 21**, limitandosi ai criteri richiesti.

## Incrementi di sviluppo

La roadmap raccoglie tutti i passi; lo sviluppo procede per incrementi.

- [ ] **1. Versione minima:** setup, header essenziale, gallerie e modale con le recensioni.
- [ ] **2. Completamento:** ricerca, barra del main, footer, loader ed errori.
- [ ] **3. Rifinitura:** stile, animazioni, responsive, accessibilità e README.
- [ ] **4. Extra:** pagine della header e modalità bambini.

## Roadmap

| N. | Passo | Fase | Livello |
|---|---|---|---|
| 1 | Analisi del materiale e delle richieste | Analisi | Qualità |
| 2 | Layout mobile first | Analisi | Qualità |
| 3 | Componenti e funzionalità principali | Analisi | Qualità |
| 4 | Architettura del sito | Analisi | Qualità |
| 5 | API e scelta delle 3 saghe | Analisi | Richiesto |
| 6 | Test su Postman | Analisi | Qualità |
| 7 | Accessibilità nel flow chart | Analisi | Qualità |
| 8 | Creazione repository | Setup | Qualità |
| 9 | Scaffolding e pulizia del boilerplate | Setup | Richiesto |
| 10 | Creazione README | Setup | Qualità |
| 11 | Commit del boilerplate | Setup | Qualità |
| 12 | Componenti fissi | Struttura | Richiesto |
| 13 | Componenti con prop e logica sul README | Struttura | Qualità |
| 14 | Main e fetch | Dati e fetch | Richiesto |
| 15 | Gestione degli errori | Dati e fetch | Qualità |
| 16 | Chiarezza dei messaggi di errore | Dati e fetch | Qualità |
| 17 | Modale e funzioni correlate | Modale | Richiesto |
| 18 | Analisi della modale | Modale | Qualità |
| 19 | Stile e layout della modale | Modale | Qualità |
| 20 | Animazioni delle card | UX/UI | Richiesto |
| 21 | Analisi UX/UI e media query | UX/UI | Richiesto |
| 22 | Miglioramento UX/UI | UX/UI | Qualità |
| 23 | Audit di accessibilità | Accessibilità | Qualità |
| 24 | Miglioramento accessibilità | Accessibilità | Qualità |
| 25 | Aggiornamento README | Rilascio | Qualità |
| 26 | Messaggi di errore più curati | Extra | Extra |
| 27 | Valutazione degli extra | Extra | Extra |
| 28 | Modalità bambini | Extra | Extra |

Il livello della tabella indica la priorità del passo; le etichette distinguono i singoli criteri.

---

## Fase 1: Analisi

### 1. Analisi del materiale e delle richieste
> Prima di tutto vanno chiariti i requisiti, distinguendo ciò che è richiesto.

- [x] Ogni requisito è classificato come Traccia o Extra.
- [x] I punti ambigui sono chiariti prima di iniziare lo sviluppo.

### 2. Layout mobile first
> Si parte dallo schermo del telefono per poi adattare il layout a quelli più grandi.

- [ ] Il wireframe parte dallo schermo piccolo e definisce anche tablet e desktop.
- [ ] Sono presenti navbar, intestazione "TV Shows", gallerie, modale e footer.

### 3. Componenti e funzionalità principali
> Suddividere l'interfaccia in componenti aiuta a dividere il lavoro in piccole tappe.

- [x] Ogni area del wireframe ha un componente con una responsabilità precisa.

### 4. Architettura del sito
> Uno schema di componenti e dati chiarisce dove vivono stato e fetch.

- [x] L'albero dei componenti mostra gerarchia, prop e stato.
- [x] Il percorso dei dati di ricerca e commenti è completo.

### 5. API e scelta delle 3 saghe
> Tre saghe diverse offrono varietà alle tre righe della home.

- [x] La registrazione a OMDb è completata e la chiave funziona. [Traccia]
- [x] È chiaro che i film si trovano nell'array `Search` della risposta. [Traccia]
- [ ] Ognuna delle 3 saghe scelte restituisce almeno 6 risultati con locandina.

### 6. Test su Postman
> Le API vanno provate prima di scrivere codice.

- [x] Una ricerca valida su OMDb restituisce `Search`.
- [ ] Una ricerca senza risultati restituisce status 200 con `Response: "False"` ed `Error`.
- [ ] GET, POST e DELETE sui commenti funzionano con un `imdbID` e il token Strive.
- [ ] La collezione esportata non contiene chiave né token.

### 7. Accessibilità nel flow chart
> Tastiera e screen reader entrano nel progetto già in fase di analisi.

- [x] Il flow chart indica focus, uso da tastiera e messaggi annunciati per ricerca, modale e recensioni.


---

## Fase 2: Setup

### 8. Creazione repository
> Un repository ordinato permette di tracciare ogni avanzamento.

- [x] Il repository su GitHub ha il branch `main`.
- [x] `.env` è escluso tramite `.gitignore`.

### 9. Scaffolding e pulizia del boilerplate
> L'obiettivo è ottenere una base di partenza pulita.

- [x] La nuova app React, creata con Vite e con React Bootstrap, parte senza errori e senza contenuti di esempio. [Traccia]
- [x] `src` contiene `fixedComponents`, `components`, `styles` e un unico file di configurazione per URL, chiave e token.
- [x] `.env.example` elenca `VITE_OMDB_KEY` e `VITE_API_TOKEN` senza valori.

### 10. Creazione README
> Chi visita il repository deve capire subito cos'è il progetto e come avviarlo.

- [x] Il README spiega come installare, configurare `.env` e avviare l'app.

### 11. Commit del boilerplate
- [x] Commit `chore: setup del boilerplate`
- [x] Tag `v0.1.0`
- [x] Prima voce del changelog


---

## Fase 3: Struttura

### 12. Componenti fissi
> L'interfaccia deve richiamare quella di Netflix.

- [x] `fixedComponents` contiene la struttura principale del sito: `Header`, `Main` (con le section al suo interno) e `Footer`.
- [x] Caricamento della home → navbar con logo, link, ricerca, "KIDS", campanella e account. [Traccia]
- [x] Clic sul logo → ritorno alla pagina principale. [Traccia]
- [ ] L'intestazione mostra "TV Shows", il menu "Genres" e le due icone di vista, solo grafici. [Traccia]
- [ ] Il footer contiene icone social, link in colonne, "Service Code" e copyright. [Traccia]
- [ ] In tutto il sito link e pulsanti finti hanno l'effetto hover, ma non portano a nulla. [Extra]
- [ ] Link e pulsanti con sole icone hanno focus visibile e un nome comprensibile.
- [x] La pagina usa elementi semantici (`header`, `nav`, `main`, `footer`).

### 13. Componenti con prop e logica sul README
> Con componenti riutilizzabili si evita di duplicare codice.

- [x] `components` contiene le parti che cambiano in base a prop o stato, come pagine, gallerie, card e modale.
- [ ] Clic su una voce della header → pagina con il titolo corrispondente, creata dallo stesso class component tramite la prop `title`. [Extra] Realizzato e poi disattivato: per ora il clic non ha effetto.
- [x] Titolo e query diversi → lo stesso componente galleria mostra contenuti diversi.
- [ ] Il README riporta prop e responsabilità dei componenti riutilizzabili.

**Chiusura fase:**

- [ ] [Checklist di test](#checklist-di-test)
- [ ] [Checklist di revisione](#checklist-di-revisione)

---

## Fase 4: Dati e fetch

### 14. Main e fetch
> Qui prendono vita le gallerie e la ricerca per titolo.

- [x] Montaggio di una galleria → fetch da OMDb. [Traccia]
- [x] La home mostra 3 righe, una per saga, ciascuna con la propria galleria. [Traccia]
- [x] Titolo nella ricerca e Invio → risultati di una fetch globale per titolo. [Traccia]
- [ ] Campo svuotato e confermato → ritorno delle gallerie. [Traccia]
- [x] Smontaggio del componente → annullamento della fetch in corso.
- [x] Il campo di ricerca ha un'etichetta e ogni locandina ha il titolo come testo alternativo.

### 15. Gestione degli errori
> Quando qualcosa va storto, deve essere evidente.

- [x] Fetch in corso → loader. [Traccia: facoltativo]
- [ ] Risposta HTTP non valida → messaggio di errore. [Traccia: facoltativo]
- [x] Risposta con `Response: "False"` → messaggio comprensibile, con l'app ancora usabile.
- [ ] Errore in una galleria → le altre restano visibili.
- [ ] Caricamenti ed errori sono annunciati dagli screen reader.

### 16. Chiarezza dei messaggi di errore
> Un buon messaggio indica anche come proseguire.

- [x] Ogni messaggio di errore spiega in inglese, come il resto dell'interfaccia, il problema e il passo successivo.

**Chiusura fase:**

- [ ] [Checklist di test](#checklist-di-test)
- [ ] [Checklist di revisione](#checklist-di-revisione)

---

## Fase 5: Modale

### 17. Modale e funzioni correlate
> Dalla modale si gestiscono le recensioni di ogni film.

- [x] Clic su una locandina → modale con titolo e recensioni del film. [Traccia]
- [x] Invio di testo e voto da 1 a 5 → conferma e nuova recensione, senza ricaricare la pagina. [Traccia]
- [x] Clic su "Delete" → la recensione scompare dalla lista. [Traccia]
- [x] Dopo l'eliminazione l'esito è annunciato e il focus passa al titolo delle recensioni.
- [x] Invio con testo vuoto → nessuna richiesta e indicazione di cosa correggere.
- [ ] Token non valido o errore di rete sui commenti → avviso.
- [ ] Chiusura e apertura di un altro film → nessun dato del film precedente.
- [x] Tab e Invio su una locandina → apertura della modale.
- [x] Esc → chiusura della modale e focus di nuovo sulla locandina.
- [ ] I campi del modulo hanno un'etichetta e la conferma di invio è annunciata.

### 18. Analisi della modale
> Una prova su schermi diversi fa emergere ciò che si può semplificare.

- [x] La modale è provata a 360 px e su desktop, annotando i problemi per priorità (alta, media o bassa).

### 19. Stile e layout della modale
> Leggibilità e coerenza con il resto del sito guidano lo stile.

- [x] La modale ha un tema scuro con accenti rosso Netflix.
- [ ] Locandina a sinistra e recensioni a destra su desktop; tutto in colonna su telefono.
- [x] Il voto è mostrato con stelline accompagnate da un testo accessibile.
- [ ] Senza recensioni compare un messaggio dedicato.
- [ ] Anche con molte recensioni, tutti i contenuti sono raggiungibili su schermo piccolo.

**Chiusura fase:**

- [ ] [Checklist di test](#checklist-di-test)
- [ ] [Checklist di revisione](#checklist-di-revisione)

---

## Fase 6: UX/UI

### 20. Animazioni delle card
> Il film selezionato deve risaltare a colpo d'occhio.

- [x] Mouse su una locandina → effetto hover come nel video. [Traccia]
- [x] Focus da tastiera su una locandina → evidenza equivalente all'hover.
- [ ] Con la preferenza di movimento ridotto le animazioni sono disattivate o minime.

### 21. Analisi UX/UI e media query
> La navigazione deve risultare comoda su qualsiasi dispositivo.

- [ ] Su desktop ogni riga mostra 6 locandine; su schermi più piccoli il numero si riduce. [Traccia]
- [x] A 360 px non c'è scorrimento orizzontale della pagina.

### 22. Miglioramento UX/UI
> È il momento di rifinire i dettagli e uniformare l'interfaccia.

- [ ] Tutti i problemi di UX/UI ad alta priorità sono risolti.
- [ ] Elementi, ordine e posizioni corrispondono allo screenshot di riferimento.

**Chiusura fase:**

- [ ] [Checklist di test](#checklist-di-test)
- [ ] [Checklist di revisione](#checklist-di-revisione)

---

## Fase 7: Accessibilità

### 23. Audit di accessibilità
- [x] Percorso completo solo da tastiera (ricerca, modale, invio, eliminazione)
- [ ] Audit Lighthouse e axe
- [ ] Prova con uno screen reader
- [ ] Controllo dei contrasti
- [ ] Problemi annotati per priorità

### 24. Miglioramento accessibilità
> Ogni funzione deve restare utilizzabile con le tecnologie assistive.

- [x] Il punteggio di accessibilità Lighthouse della home è almeno 90.
- [ ] La scansione axe di home e modale non rileva problemi critici o seri.
- [x] Il percorso completo funziona senza mouse, con il focus sempre visibile.

**Chiusura fase:**

- [ ] [Checklist di test](#checklist-di-test)
- [ ] [Checklist di revisione](#checklist-di-revisione)

---

## Fase 8: Rilascio

### 25. Aggiornamento README
- [ ] Descrizione, tecnologie, avvio e configurazione aggiornati
- [ ] Anteprime aggiunte
- [ ] Changelog allineato ai tag


---

## Fase 9: Extra

### 26. Messaggi di errore più curati
> Anche un errore può diventare piacevole da leggere.

- [ ] I messaggi di errore hanno un tocco grafico che non ne riduce la chiarezza.

### 27. Valutazione degli extra
> Il tempo rimasto determina quali aggiunte realizzare.

- [ ] Con i requisiti richiesti completati, ogni extra (modalità bambini, pulsanti funzionanti, hover aggiuntivi) è confermato o scartato.
- [ ] Gli extra che cambiano il comportamento chiesto dalla traccia (pulsanti finti, hover del footer) sono documentati come aggiunte personali.

### 28. Modalità bambini
> Una schermata semplice e colorata aiuta i più piccoli a trovare un film.

- [x] Attivazione di "KIDS" → meno card, più colori e icone o emoji semplici.
- [x] Disattivazione della modalità bambini → ritorno alla vista normale.
- [x] La pagina kids mostra le gallerie di Toy Story, Shrek e Kung Fu Panda.

**Chiusura fase:**

- [ ] [Checklist di test](#checklist-di-test)
- [ ] [Checklist di revisione](#checklist-di-revisione)

---

### Aggiunte nate in corso d'opera

- [x] Durante il caricamento ogni riga mostra le sagome delle card con uno spinner.
- [x] I film di ogni riga sono ordinati per anno, dal più vecchio.
- [x] Le ricerche recenti (fino a 5) si possono ripetere, chiudere con Esc e cancellare.
- [x] In modalità bambini ogni riga è un carosello senza fine con 4 locandine visibili.
- [x] I tasti freccia spostano il focus tra locandine, righe e ricerche recenti.
- [x] Il link "Skip to content" salta la navbar.
- [x] La pagina ha descrizione, titolo, favicon e `robots.txt`.
- [ ] Una locandina che non si carica è sostituita da un riquadro con il titolo.

---

## Checklist di test

- [ ] Criteri della fase verificati
- [ ] Prove dei casi normali e di errore (nessun risultato, rete assente, token non valido), dove applicabili
- [ ] Bug annotati e corretti

## Checklist di revisione

- [ ] Lint senza errori
- [ ] Nessun codice morto o `console.log`
- [ ] Nomi chiari, nessuna duplicazione evitabile
- [ ] Nessun segreto nel repository

---

## Definition of Done

Un passo è concluso quando:

- [ ] i suoi criteri o la sua checklist sono spuntati;
- [ ] non ci sono errori in console;
- [ ] il risultato è responsive;
- [ ] è utilizzabile da tastiera;
- [ ] il commit convenzionale è fatto e pubblicato su `main`;
- [ ] README e changelog sono aggiornati, se serve.

Per i passi senza interfaccia valgono solo i punti applicabili.
