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

// Contenuto principale del sito: titolo della pagina e, in "TV Shows", le gallerie.
// Prop:
// - page: nome della pagina da mostrare
class Main extends Component {
  render() {
    return (
      <Container as="main" fluid className="p-4">
        <Page title={this.props.page} />
        {this.props.page === 'TV Shows' &&
          SAGAS.map((saga) => <MovieGallery key={saga.query} title={saga.title} query={saga.query} />)}
      </Container>
    )
  }
}

export default Main
