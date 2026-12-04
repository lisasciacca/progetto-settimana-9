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

// Carosello di locandine che si ripete all'infinito. Scorre solo con le frecce.
// Prop:
// - movies: film da mostrare
// - title: titolo della riga, usato per dare un nome alle frecce
class MovieCarousel extends Component {
  render() {
    const slides = buildSlides(this.props.movies)

    return (
      // keyboard e touch spenti: i gesti fatti nella modale non devono muovere il carosello
      <Carousel
        interval={null}
        indicators={false}
        controls={slides.length > 1}
        keyboard={false}
        touch={false}
        prevLabel={`Previous ${this.props.title} movies`}
        nextLabel={`Next ${this.props.title} movies`}
        className="movie-carousel"
      >
        {slides.map((slide, index) => (
          <Carousel.Item key={index}>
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
