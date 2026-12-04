import { Component } from 'react'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import { checkOmdb, omdbUrl } from '../config.js'
import MovieCard from './MovieCard.jsx'

// Una riga di film: al montaggio li scarica da OMDb e mostra fino a 6 locandine.
// Prop:
// - title: titolo della riga
// - query: testo da cercare su OMDb
class MovieGallery extends Component {
  state = {
    movies: [],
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

      if (!response.ok) throw new Error(`Errore HTTP ${response.status}`)

      const data = checkOmdb(await response.json())
      // I film senza locandina hanno Poster uguale a 'N/A': li scartiamo.
      // I primi 6 rimasti vengono poi ordinati per anno, dal più vecchio
      const movies = data.Search.filter((movie) => movie.Poster !== 'N/A')
        .slice(0, 6)
        .sort((a, b) => a.Year.localeCompare(b.Year))

      this.setState({ movies })
    } catch (error) {
      // AbortError: la richiesta è stata annullata di proposito, non è un errore
      if (error.name !== 'AbortError') console.error(error)
    }
  }

  render() {
    return (
      <section className="mb-4">
        <h2 className="h5">{this.props.title}</h2>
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
