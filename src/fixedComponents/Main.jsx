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

// Contenuto principale del sito: titolo della pagina e gallerie di film.
// Prop:
// - page: nome della pagina da mostrare
// - query: testo cercato; se presente, i risultati sostituiscono le righe
class Main extends Component {
  render() {
    const { page, query } = this.props

    return (
      // tabIndex -1: il link "Skip to content" può portare qui il focus
      <Container as="main" id="main-content" tabIndex={-1} fluid className="p-4">
        <Page title={page} />
        {/* La key rimonta la galleria a ogni nuova ricerca, così rifà la fetch */}
        {query ? (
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
