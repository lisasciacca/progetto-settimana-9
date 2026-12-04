import { Component } from 'react'
import MovieModal from './MovieModal.jsx'
import Poster from './Poster.jsx'

// Locandina di un film. È un bottone, così si raggiunge anche con la tastiera:
// il clic apre la modale con le recensioni.
// Prop:
// - movie: oggetto del film restituito da OMDb
class MovieCard extends Component {
  state = {
    isOpen: false, // modale aperta o chiusa
  }

  openModal = () => {
    this.setState({ isOpen: true })
  }

  closeModal = () => {
    this.setState({ isOpen: false })
  }

  render() {
    const { Poster: src, Title } = this.props.movie

    return (
      <>
        <button type="button" className="movie-card" onClick={this.openModal}>
          <Poster src={src} title={Title} />
        </button>
        <MovieModal movie={this.props.movie} show={this.state.isOpen} onHide={this.closeModal} />
      </>
    )
  }
}

export default MovieCard
