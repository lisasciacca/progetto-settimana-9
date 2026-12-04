# NETFLIX - Clone in React

Questa repository contiene il codice sorgente di un **clone di Netflix** realizzato in React come progetto settimanale per il corso di sviluppo web di Epicode. L'obiettivo è mostrare gallerie di film tramite l'API di OMDb, con ricerca e recensioni.

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-8.4.1-646CFF?style=flat-square&logo=vite&logoColor=white) ![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-2.10.10-41E0FD?style=flat-square&logo=reactbootstrap&logoColor=black) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![Bootstrap Icons](https://img.shields.io/badge/Bootstrap_Icons-1.13.1-7952B3?style=flat-square&logo=bootstrap&logoColor=white)

---

> 🟡 **Stato del progetto:** setup completato, funzionalità in sviluppo. Questo file viene aggiornato a mano a mano che il progetto viene realizzato.

## 📑 Indice

- [Tecnologie Utilizzate](#-tecnologie-utilizzate)
- [Come Eseguire il Progetto Locale](#-come-eseguire-il-progetto-locale)
- [Struttura del progetto](#-struttura-del-progetto)
- [Convenzioni di codice](#-convenzioni-di-codice)
- [FAQ](#-faq)
- [Risoluzione dei problemi](#-risoluzione-dei-problemi)
- [Aggiornamenti](#-aggiornamenti)
- [Realizzato da](#-realizzato-da)

---

## 🛠️ Tecnologie Utilizzate

- **React 19.3.1**: costruzione dell'interfaccia con class component.
- **Vite 8.4.1**: server di sviluppo e build del progetto.
- **React Bootstrap 2.10.10**: componenti Bootstrap pronti per React.
- **Bootstrap 5.3.9**: foglio di stile, griglia e classi di utilità.
- **Bootstrap Icons 1.13.1**: icone, collegate da CDN in `index.html`.
- **oxlint**: controllo del codice, incluso nel template di Vite.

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
│   ├── img/                   immagini usate nei documenti
│   ├── piano-di-lavoro.md     roadmap, criteri di accettazione e checklist
│   └── progetto-del-sito.md   architettura e scelte di progettazione
├── src/
│   ├── components/            componenti riutilizzabili e di contenuto
│   ├── fixedComponents/       struttura fissa del sito
│   ├── styles/
│   │   └── index.css          stile globale
│   ├── App.jsx                componente principale
│   ├── config.js              URL, chiave e token delle API
│   └── main.jsx               punto di ingresso dell'applicazione
├── .env.example               modello delle variabili d'ambiente
├── index.html                 pagina HTML di partenza
├── package.json               dipendenze e comandi
├── vite.config.js             configurazione di Vite
└── README.md                  documentazione del progetto
```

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

---

## 🔧 Risoluzione dei problemi

| Problema | Soluzione |
| :--- | :--- |
| `npm run dev` segnala una versione di Node non supportata | Aggiornare Node.js alla 20.19 o successiva (nella linea 22, almeno 22.12) |
| Il comando `vite` non viene riconosciuto | Eseguire `npm install` nella cartella del progetto |
| Le modifiche al file `.env` non hanno effetto | Fermare e riavviare `npm run dev` |

---

## 🔄 Aggiornamenti

| Versione | Descrizione |
| :--- | :--- |
| **ver. 0.1.0** | Boilerplate |

---

## 👥 Realizzato da

| Persona | Ruolo |
| :--- | :--- |
| [Lisa Irene Sciacca](https://github.com/lisasciacca) | README, progettazione, sviluppo |
