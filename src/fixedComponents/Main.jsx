import { Component } from 'react'
import Container from 'react-bootstrap/Container'
import MovieGallery from '../components/MovieGallery.jsx'
import Page from '../components/Page.jsx'

// Le righe della home: title è il testo mostrato, query è la ricerca inviata a OMDb
const SAGAS = [
  { title: 'Pirates of the Caribbean', query: 'Pirates of the Caribbean' },
  { title: 'Step Up', query: 'Step Up' },
  { title: 'Fast & Furious', query: 'Furious' },
]

// Le righe della modalità bambini, con un'emoji decorativa
const KIDS_SAGAS = [
  { title: 'Toy Story', query: 'Toy Story', icon: '🤠' },
  { title: 'Shrek', query: 'Shrek', icon: '🧅' },
  { title: 'Kung Fu Panda', query: 'Kung Fu Panda', icon: '🐼' },
]

// Le locandine di una riga raggiungibili ora: nel carosello solo quelle della schermata visibile
const visibleCards = (section) => {
  const area = section.querySelector('.carousel-item.active') ?? section
  return Array.from(area.querySelectorAll('.movie-card'))
}

// Contenuto principale del sito: titolo della pagina e gallerie di film.
// Prop:
// - page: nome della pagina da mostrare
// - query: testo cercato; se presente, i risultati sostituiscono le righe
// - isKids: true in modalità bambini
class Main extends Component {
  // Frecce da tastiera sulle locandine: sinistra e destra nella riga, su e giù tra le righe
  handleArrowKeys = (e) => {
    // Gli eventi nati nella modale arrivano fin qui, ma non partono da una locandina
    if (!e.target.classList.contains('movie-card')) return
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return

    const rows = Array.from(e.currentTarget.querySelectorAll('section'))
      .map(visibleCards)
      .filter((cards) => cards.length > 0)
    const rowIndex = rows.findIndex((cards) => cards.includes(e.target))
    if (rowIndex === -1) return

    const row = rows[rowIndex]
    const column = row.indexOf(e.target)
    const sameColumn = (cards) => cards?.[Math.min(column, cards.length - 1)]
    const targets = {
      ArrowLeft: row[column - 1],
      ArrowRight: row[column + 1],
      ArrowUp: sameColumn(rows[rowIndex - 1]),
      ArrowDown: sameColumn(rows[rowIndex + 1]),
    }
    const next = targets[e.key]
    if (!next) return // ai bordi la freccia continua a scorrere la pagina

    e.preventDefault()
    next.focus()
  }

  render() {
    const { page, query, isKids } = this.props

    return (
      // tabIndex -1: il link "Skip to content" può portare qui il focus
      <Container
        as="main"
        id="main-content"
        tabIndex={-1}
        fluid
        className="p-4"
        onKeyDown={this.handleArrowKeys}
      >
        <Page title={isKids ? 'Kids' : page} hideTools={isKids} />
        {isKids ? (
          KIDS_SAGAS.map((saga) => (
            <MovieGallery key={saga.query} title={saga.title} query={saga.query} icon={saga.icon} carousel />
          ))
        ) : query ? (
          // La key rimonta la galleria a ogni nuova ricerca, così rifà la fetch
          <MovieGallery key={`search-${query}`} title={`Results for "${query}"`} query={query} />
        ) : (
          page === 'TV Shows' &&
          SAGAS.map((saga) => <MovieGallery key={saga.query} title={saga.title} query={saga.query} />)
        )}
      </Container>
    )
  }
}

export default Main
