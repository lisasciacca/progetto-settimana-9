import { Component } from 'react'

// Locandina di un film. È un bottone, così si raggiunge anche con la tastiera:
// il clic aprirà la modale con le recensioni.
// Prop:
// - movie: oggetto del film restituito da OMDb
class MovieCard extends Component {
  render() {
    const { Poster, Title } = this.props.movie

    return (
      <button type="button" className="movie-card">
        <img src={Poster} alt={Title} />
      </button>
    )
  }
}

export default MovieCard
