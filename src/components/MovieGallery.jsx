import { Component } from 'react'
import Alert from 'react-bootstrap/Alert'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import Spinner from 'react-bootstrap/Spinner'
import { checkOmdb, omdbUrl } from '../config.js'
import MovieCard from './MovieCard.jsx'

// Traduce l'errore in un messaggio che spiega il problema e cosa fare
const errorMessage = (error) => {
  // fetch lancia un TypeError quando la richiesta non parte, per esempio senza rete
  if (error.name === 'TypeError') return 'Connessione non riuscita. Controlla la rete e ricarica la pagina.'
  if (error.message === 'HTTP 401') return 'Accesso a OMDb rifiutato. Controlla la chiave nel file .env.'
  if (error.message === 'Movie not found!') return 'Nessun film trovato. Prova con un altro titolo.'
  if (error.message === 'Too many results.') return 'Troppi risultati. Scrivi un titolo più preciso.'
  return 'Impossibile caricare i film. Ricarica la pagina tra poco.'
}

// Una riga di film: al montaggio li scarica da OMDb e mostra fino a 6 locandine.
// Prop:
// - title: titolo della riga
// - query: testo da cercare su OMDb
class MovieGallery extends Component {
  state = {
    movies: [],
    isLoading: true,
    error: '',
  }

  componentDidMount() {
    this.controller = new AbortController() // serve ad annullare la richiesta
    this.loadMovies()
  }

  componentWillUnmount() {
    this.controller.abort()
  }

  loadMovies = async () => {
    try {
      const url = omdbUrl({ s: this.props.query, type: 'movie' })
      const response = await fetch(url, { signal: this.controller.signal })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const data = checkOmdb(await response.json())
      // I film senza locandina hanno Poster uguale a 'N/A': li scartiamo.
      // I primi 6 rimasti vengono poi ordinati per anno, dal più vecchio
      const movies = data.Search.filter((movie) => movie.Poster !== 'N/A')
        .slice(0, 6)
        .sort((a, b) => a.Year.localeCompare(b.Year))

      this.setState({ movies, isLoading: false })
    } catch (error) {
      // AbortError: la richiesta è stata annullata di proposito, non è un errore
      if (error.name === 'AbortError') return

      console.error(error)
      this.setState({ error: errorMessage(error), isLoading: false })
    }
  }

  render() {
    return (
      <section className="mb-4">
        <h2 className="h5">{this.props.title}</h2>

        {this.state.isLoading && (
          <div className="text-center py-4">
            <Spinner animation="border" variant="danger" role="status">
              <span className="visually-hidden">Caricamento di {this.props.title}</span>
            </Spinner>
          </div>
        )}

        {/* L'errore resta dentro la sua riga: le altre gallerie continuano a funzionare */}
        {this.state.error && (
          <Alert variant="danger">
            {this.props.title}: {this.state.error}
          </Alert>
        )}

        <Row xs={2} md={3} lg={6} className="g-2">
          {this.state.movies.map((movie) => (
            <Col key={movie.imdbID}>
              <MovieCard movie={movie} />
            </Col>
          ))}
        </Row>
      </section>
    )
  }
}

export default MovieGallery
