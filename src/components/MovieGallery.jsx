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
  if (error.name === 'TypeError') return 'Connection failed. Check your network and reload the page.'
  if (error.message === 'HTTP 401') return 'OMDb denied access. Check the API key in the .env file.'
  if (error.message === 'Movie not found!') return 'No movies found. Try another title.'
  if (error.message === 'Too many results.') return 'Too many results. Type a more specific title.'
  return 'Unable to load movies. Reload the page in a moment.'
}

// Quante locandine mostra una riga: serve anche per le sagome del caricamento
const CARDS_PER_ROW = 6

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
        .slice(0, CARDS_PER_ROW)
        .sort((a, b) => a.Year.localeCompare(b.Year))

      this.setState({ movies, isLoading: false })
    } catch (error) {
      // AbortError: la richiesta è stata annullata di proposito, non è un errore
      if (error.name === 'AbortError') return

      console.error(error)
      this.setState({ error: errorMessage(error), isLoading: false })
    }
  }

  // Testo letto dagli screen reader; in caso di errore parla già l'avviso
  statusMessage() {
    const { isLoading, error, movies } = this.state

    if (isLoading) return `Loading ${this.props.title}`
    if (error) return ''
    return `${this.props.title}: ${movies.length} ${movies.length === 1 ? 'movie' : 'movies'} loaded`
  }

  render() {
    return (
      <section className="mb-4">
        <h2 className="h5 mb-4">{this.props.title}</h2>

        {/* Sempre presente: cambiando il testo viene annunciata anche la fine del caricamento */}
        <p className="visually-hidden" role="status">
          {this.statusMessage()}
        </p>

        {/* L'errore resta dentro la sua riga: le altre gallerie continuano a funzionare */}
        {this.state.error && (
          <Alert variant="danger">
            {this.props.title}: {this.state.error}
          </Alert>
        )}

        <Row xs={2} md={3} lg={6} className="gallery-row">
          {/* Durante il caricamento le sagome occupano il posto delle locandine */}
          {this.state.isLoading &&
            Array.from({ length: CARDS_PER_ROW }, (_, index) => (
              <Col key={index} aria-hidden="true">
                <div className="card-skeleton">
                  <Spinner animation="border" variant="light" />
                </div>
              </Col>
            ))}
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
