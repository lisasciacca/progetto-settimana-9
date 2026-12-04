# NETFLIX - Clone in React

This repository contains the source code of a **Netflix clone** built in React as a weekly project for the Epicode web development course. The goal is to display movie galleries through the OMDb API, with search, reviews and a mode dedicated to kids.

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-8.4.1-646CFF?style=flat-square&logo=vite&logoColor=white) ![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-2.10.10-41E0FD?style=flat-square&logo=reactbootstrap&logoColor=black) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![Bootstrap Icons](https://img.shields.io/badge/Bootstrap_Icons-1.13.1-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![OMDb API](https://img.shields.io/badge/OMDb-API-F5C518?style=flat-square) ![Strive API](https://img.shields.io/badge/Strive-Comments_API-E50914?style=flat-square)

![Home with the navbar and the movie rows](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/home-desktop.png)

---

<div align="center">

[Italiano](README.md) | **English**

</div>

> 🟢 **Project status:** completed, version **1.0.0**. All required features are implemented, with some additions described in [Extras and Details](#-extras-and-details).

📄 **Documents (available in Italian only):** [Work plan](docs/piano-di-lavoro.md) · [Site design](docs/progetto-del-sito.md)

## 📑 Contents

- [Previews](#%EF%B8%8F-previews)
- [Features](#-features)
- [Accessibility](#-accessibility)
- [Technologies Used](#%EF%B8%8F-technologies-used)
- [Running the Project Locally](#-running-the-project-locally)
- [Project Structure](#-project-structure)
- [Extras and Details](#-extras-and-details)
- [Code Conventions](#-code-conventions)
- [FAQ](#-faq)
- [Troubleshooting](#-troubleshooting)
- [Changelog](#-changelog)
- [Workflow](#%EF%B8%8F-workflow)
- [Made by](#-made-by)

---

## 🖼️ Previews

| Search | Movie modal |
| :---: | :---: |
| ![Search results for a title](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/ricerca-desktop.png) | ![Modal with poster, year and reviews of a movie](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/modale-desktop.png) |
| **Kids mode** | **Mobile** |
| ![Kids mode with the Toy Story carousel](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/kids-desktop.png) | ![Home on a phone screen with two posters per row](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-9/main/docs/img/home-mobile.png) |

---

## ✨ Features

- **Header**: logo that leads back to the main page, search field, page links and KIDS, notifications and account buttons (KIDS turns on kids mode; links, notifications and account have no action for now).
- **Page bar**: title, **Genres** menu and two view icons, visual only; in kids mode only the title remains.
- **Saga galleries**: three rows (Pirates of the Caribbean, Step Up, Fast & Furious), each with its own `fetch` to OMDb on mount, cancelled with `AbortController` on unmount.
- **Loading and errors**: each row shows its own loading state and, if something goes wrong, a message, without blocking the others.
- **Search by title**: after pressing Enter the results replace the rows; with an empty field the rows come back.
- **Movie modal**: clicking a poster opens title, year, poster and reviews; it closes with **×** or Esc.
- **Reviews**: loaded when the modal opens, sent with text and a rating from 1 to 5, and deleted; after every change the list reloads.
- **Kids mode**: the **KIDS** button changes the colours, hides the search and shows the Toy Story, Shrek and Kung Fu Panda rows; pressing it again restores the normal view.
- **Kids carousel**: each row holds up to 6 movies and shows 4 at a time; the side arrows scroll in an endless loop.
- **Arrow key navigation**: from a poster, **← →** move to the previous or next one and **↑ ↓** to the row above or below; in the carousel **← →** also scroll the slides; in recent searches **↑ ↓** move through the list.
- **Footer**: social icons, link columns, "Service Code" and copyright with the current year; icons, links and button have no action.
- **Responsive layout**: 2, 3 or 6 posters per row on phone, tablet and desktop; 2 or 4 in kids mode.
- **Card animation**: the poster grows on mouse hover and on keyboard focus.
- **Accessibility**: the site also works with the keyboard and assistive technologies; see the [Accessibility](#-accessibility) section.
- **Basic SEO**: page description, title, favicon and `robots.txt`.

---

## 🫶 Accessibility

- **Keyboard**: **Skip to content** link to jump past the navbar, every control reachable with Tab, arrow keys across posters, rows, carousel and recent searches, Esc to close the modal and recent searches, visible focus.
- **Screen readers**: semantic elements, titles as alternative text for posters, field labels, names for icon-only buttons, "TV Shows" marked as the active page with `aria-current`, loading, errors and confirmations announced.
- **Focus management**: closing the modal returns to the poster; after deleting a review the focus moves to the "Reviews" heading.
- **Forms**: the review field is marked as invalid and linked to the message when the text is missing.
- **Sight and motion**: higher contrast secondary text, rating also readable as text, less animation for those who ask for it.

### Checks

Besides manual keyboard testing, a **Lighthouse** audit was run on the preview build:

| Test | Accessibility |
| :--- | :---: |
| Home, desktop | 100 |
| Home, mobile | 100 |
| Movie modal (Snapshot) | 28 of 28 checks passed |

### Limitations

- Automated checks only cover part of the possible issues; no screen reader or axe tests are documented.
- Buttons and links without an action can be reached with Tab but do nothing.

---

## 🛠️ Technologies Used

- **React 19.3.1**: user interface built with class components.
- **Vite 8.4.1**: development server and project build.
- **React Bootstrap 2.10.10**: ready-made Bootstrap components for React.
- **Bootstrap 5.3.9**: stylesheet, grid and utility classes.
- **Bootstrap Icons 1.13.1**: icons, loaded from CDN in `index.html`.
- **oxlint**: code linting, included in the Vite template.
- **OMDb API**: source of movie data and posters.
- **Strive comments API**: reading, sending and deleting reviews, with a token.
- **localStorage**: saves recent searches in the browser.

---

## 🚀 Running the Project Locally

**Node.js** 20.19 or later is required (on the 22 line, at least 22.12).

1. **Clone the repository**:
   ```bash
   git clone https://github.com/lisasciacca/progetto-settimana-9
   cd progetto-settimana-9
   ```

2. **Install the dependencies**:
   ```bash
   npm install
   ```

3. **Set up the keys**: copy `.env.example` into a new `.env` file and fill in the two fields.

   | Variable | Content |
   | :--- | :--- |
   | `VITE_OMDB_KEY` | OMDb API key |
   | `VITE_API_TOKEN` | Strive API token for comments |

4. **Start the application**:
   ```bash
   npm run dev
   ```
   Open the address shown in the terminal in your browser.

Other available commands: `npm run build` (production build), `npm run preview` (build preview) and `npm run lint` (code check).

---

## 📁 Project Structure

```text
.
├── docs/
│   ├── img/                   previews and images used in the documents
│   ├── piano-di-lavoro.md     roadmap, acceptance criteria and checklists
│   └── progetto-del-sito.md   architecture and design choices
├── public/                    files copied as they are into the build
│   ├── favicon.svg            browser tab icon
│   └── robots.txt             instructions for search engines
├── src/
│   ├── components/            reusable and content components
│   │   ├── ActionButton.jsx   button with text or icon
│   │   ├── AddComment.jsx     form to write a review
│   │   ├── CommentArea.jsx    loads the reviews of a movie
│   │   ├── CommentList.jsx    list of reviews
│   │   ├── MovieCard.jsx      movie card that opens the modal
│   │   ├── MovieCarousel.jsx  poster carousel for kids mode
│   │   ├── MovieGallery.jsx   movie row with fetch, loading and errors
│   │   ├── MovieModal.jsx     window with details and reviews
│   │   ├── Page.jsx           bar with title, Genres menu and view icons
│   │   ├── Poster.jsx         poster with fallback box
│   │   ├── SearchForm.jsx     search and recent searches
│   │   └── SingleComment.jsx  single review with deletion
│   ├── fixedComponents/       fixed structure of the site
│   │   ├── Footer.jsx         footer
│   │   ├── Header.jsx         header with navbar
│   │   └── Main.jsx           main content and galleries
│   ├── styles/
│   │   └── index.css          global style
│   ├── App.jsx                main component
│   ├── config.js              API URLs, key and token
│   └── main.jsx               application entry point
├── .env.example               environment variables template
├── index.html                 starting HTML page
├── package.json               dependencies and scripts
├── vite.config.js             Vite configuration
├── README.md                  project documentation (Italian)
└── README.en.md               project documentation (English)
```

---

## 💿 Extras and Details

Additions beyond the assignment, with the reason for each choice. **Planned** means it was already part of the design; **added along the way** means it came up during development.

- **Page navigation** (planned, currently **disabled**, a decision made along the way): it is already built, with the same `Page` component for every page and the function to switch pages passed as a prop. Clicking the links is disabled; it can be turned back on with `PAGE_LINKS_ENABLED` in `Header.jsx`. Handled by js.
- **Hover on links without an action** (planned): the site reacts to the mouse even where there is no feature yet. Handled by css.
- **Kids mode** (planned): brighter colours, larger rounded posters and emojis next to the titles, for a screen that is easy to use. Handled by js and css.
- **Endless carousel** (added along the way): shows 4 large posters without giving up the other movies; it only moves with the arrows, never automatically. Handled by js and css.
- **Search hidden for kids** (added along the way): OMDb does not filter by age, so a free search could show unsuitable movies. Handled by js.
- **Card skeletons with spinner** (added along the way): they take up the space of the posters, so the page does not jump and loading is clear. Handled by js and css.
- **Movies sorted by year** (added along the way): each row starts from the earliest release, so the saga reads in release order. Handled by js.
- **12px gap between cards** (added along the way): posters are better separated. Handled by css.
- **Light shadow on cards** (added along the way): on dark posters the hover effect was hard to see against the black background. Handled by css.
- **Magnifying glass in the search field** (added along the way): the field is recognised at once; it is decorative only. Handled by html and css.
- **Recent searches** (added along the way): the last 5 searches can be repeated without retyping, and the list can be cleared or closed with Esc. Handled by js and css.
- **Aligned field and history** (added along the way): same width and a small gap, so they read as a single tidy element. Handled by css.
- **Box for missing posters** (added along the way): some addresses returned by OMDb do not work; a box with the title appears instead of a broken image. Handled by js and css.
- **Confirmation below the poster** (added along the way): the message stays visible on the left without making the reviews column longer. Handled by js.
- **Modal without visible scrollbars** (added along the way): cleaner look; the content still scrolls with wheel, touch or keyboard. Handled by css.
- **Error messages in English** (changed along the way): the plan had them in Italian, then consistency with the interface was preferred. Handled by js.
- **Skip to content** (added along the way): from the keyboard you reach the movies without going through the whole navbar. Handled by html and css.
- **Arrow key navigation** (added along the way): browsing posters from the keyboard is quicker than pressing Tab for every card; Tab still works. Handled by js and css.
- **Basic SEO** (added along the way): description, clearer title, favicon and `robots.txt`. Handled by html.

---

## 📝 Code Conventions

- **Class components** for React components.
- **PascalCase** for components and classes, **camelCase** for variables, functions and methods.
- **UPPER_SNAKE_CASE** for configuration constants, such as `COMMENTS_URL`.
- **`config.js`** is the only place where URLs, key and token are read.
- **Comments** in Italian.
- **Conventional commits** (for example `chore:`, `feat:`, `fix:`) on the `main` branch.

---

## ❓ FAQ

**Why is the `.env` file not in the repository?**
It contains a personal key and token, so it is excluded through `.gitignore`. The template to fill in is `.env.example`.

**Why do the variables start with `VITE_`?**
Vite only exposes environment variables with this prefix to the application code.

**Where are recent searches saved?**
In the browser's `localStorage`: they remain after reloading the page, but only in that browser. **Clear history** removes them.

**Why is there no search in kids mode?**
OMDb results are not filtered by age, so only the chosen sagas are offered.

**How do I scroll the carousel?**
With the arrows at the sides of each row, by clicking them or reaching them with Tab and pressing Enter. The **← →** keys work too. At the end it starts over.

**How do I get around with the keyboard?**
**Tab** moves from one element to the next. Once on a poster, the arrow keys move the focus between movies and rows; **Enter** opens the modal and **Esc** closes it.

**Does the search start while typing?**
No, it is confirmed with Enter, so only one request per search is sent to OMDb.

**Why do I see a box with the title instead of a poster?**
The image provided by OMDb is no longer available. The movie can be opened like the others.

---

## 🔧 Troubleshooting

| Problem | Solution |
| :--- | :--- |
| `npm run dev` reports an unsupported Node version | Update Node.js to 20.19 or later (on the 22 line, at least 22.12) |
| The `vite` command is not recognised | Run `npm install` in the project folder |
| Changes to the `.env` file have no effect | Stop and restart `npm run dev` |
| "OMDb denied access" appears | Check `VITE_OMDB_KEY` in `.env` and restart `npm run dev` |
| "Access denied" appears in the reviews | Check `VITE_API_TOKEN` in `.env` and restart `npm run dev` |
| The page stays blank in development | Reload with **Ctrl+F5**; if that is not enough, restart with `npm run dev -- --force` |

---

## 🔄 Changelog

| Version | Description |
| :--- | :--- |
| **ver. 0.1.0** | Boilerplate |
| **ver. 0.2.0** | **Header:** navbar, search field, buttons and page switching |
| **ver. 0.3.0** | **Galleries:** movie rows from OMDb sorted by year, loader, errors and card animation |
| **ver. 0.4.0** | **Search and modal:** recent searches, reading, sending and deleting reviews, box for missing posters; navbar links disabled |
| **ver. 0.5.0** | **Footer:** social icons, link columns, "Service Code" and copyright |
| **ver. 0.6.0** | **Page bar:** Genres menu and view icons |
| └─ **ver. 0.6.1** | Announcement and focus after deleting a review; documents aligned |
| **ver. 0.7.0** | **Basic SEO:** description, title, favicon and `robots.txt` |
| └─ **ver. 0.7.1** | **Accessibility:** contrast, "Skip to content", loading announcements and form fields |
| **ver. 0.8.0** | **Kids mode:** new colours, dedicated sagas and endless carousels |
| └─ **ver. 0.8.1** | Kids card size and hover effect no longer clipped |
| **ver. 0.9.0** | **Keyboard:** arrow keys across posters, rows, carousel and recent searches |
| **ver. 1.0.0** | **Final release:** README with previews and updated documents |

---

## 🗂️ Workflow

The project was developed in an **iterative and incremental** way.

- **Design first**: analysis of the assignment, choice of components and sagas, OMDb tests with Postman.
- **Small increments**: the assignment requirements first, then refinements and extras.
- **Course techniques**: class components, state and props; exceptions were evaluated before adopting them.
- **Git**: work on `main`, conventional commits in English (except the boilerplate one) and a tag for each stage up to `1.0.0`.
- **Checks**: build, lint, browser tests and Lighthouse audit.

### 📄 Project documents

These documents are **available in Italian only**.

- [Work plan](docs/piano-di-lavoro.md): roadmap, acceptance criteria and checklists.
- [Site design](docs/progetto-del-sito.md): architecture, components and design choices.

---

## 👥 Made by

| Person | Role |
| :--- | :--- |
| [Lisa Irene Sciacca](https://github.com/lisasciacca) | README, design, development |
