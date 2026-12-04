import { Component } from 'react'
import Carousel from 'react-bootstrap/Carousel'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import MovieCard from './MovieCard.jsx'

// Quante locandine mostra ogni schermata del carosello
const CARDS_PER_SLIDE = 4

// Divide i film in schermate da 4. Arrivati in fondo si ricomincia dal primo film,
// finché una schermata non riparte dall'inizio: così il giro non ha buchi
const buildSlides = (movies) => {
  if (movies.length <= CARDS_PER_SLIDE) return [movies]

  const slides = []
  let start = 0

  do {
    slides.push(Array.from({ length: CARDS_PER_SLIDE }, (_, i) => movies[(start + i) % movies.length]))
    start = (start + CARDS_PER_SLIDE) % movies.length
  } while (start !== 0)

  return slides
}

// Carosello di locandine che si ripete all'infinito. Scorre con le frecce ai lati
// o con i tasti freccia sinistra e destra.
// Prop:
// - movies: film da mostrare
// - title: titolo della riga, usato per dare un nome alle frecce
class MovieCarousel extends Component {
  handleKeyDown = (e) => {
    const carousel = e.currentTarget
    // I tasti premuti nella modale arrivano fin qui, ma non devono muovere il carosello
    if (!carousel.contains(e.target)) return
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return

    const forward = e.key === 'ArrowRight'
    const cards = Array.from(carousel.querySelectorAll('.carousel-item.active .movie-card'))
    const position = cards.indexOf(e.target)

    // Tra una locandina e l'altra della stessa schermata ci pensa Main
    if (position !== -1 && position !== (forward ? cards.length - 1 : 0)) return

    const control = carousel.querySelector(forward ? '.carousel-control-next' : '.carousel-control-prev')
    if (!control) return // una sola schermata: non c'è niente da scorrere

    e.preventDefault()
    e.stopPropagation()

    // Se si partiva da una locandina, a scorrimento finito il focus va sulla successiva
    if (position !== -1) {
      this.pendingFocus = { carousel, forward }
    }
    control.click()
  }

  handleSlid = (index) => {
    if (!this.pendingFocus) return

    const { carousel, forward } = this.pendingFocus
    this.pendingFocus = null
    const cards = carousel.querySelectorAll(`[data-slide="${index}"] .movie-card`)
    cards[forward ? 0 : cards.length - 1]?.focus()
  }

  render() {
    const slides = buildSlides(this.props.movies)

    return (
      // keyboard e touch di React Bootstrap spenti: i gesti fatti nella modale non devono
      // muovere il carosello. I tasti freccia sono gestiti da handleKeyDown
      <Carousel
        interval={null}
        indicators={false}
        controls={slides.length > 1}
        keyboard={false}
        touch={false}
        onKeyDown={this.handleKeyDown}
        onSlid={this.handleSlid}
        prevLabel={`Previous ${this.props.title} movies`}
        nextLabel={`Next ${this.props.title} movies`}
        className="movie-carousel"
      >
        {slides.map((slide, index) => (
          <Carousel.Item key={index} data-slide={index}>
            <Row xs={2} md={4} className="gallery-row">
              {slide.map((movie) => (
                <Col key={movie.imdbID}>
                  <MovieCard movie={movie} />
                </Col>
              ))}
            </Row>
          </Carousel.Item>
        ))}
      </Carousel>
    )
  }
}

export default MovieCarousel
