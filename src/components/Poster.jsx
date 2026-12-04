import { Component } from 'react'

// Locandina di un film. Alcuni indirizzi forniti da OMDb non funzionano più:
// in quel caso mostra un riquadro con il titolo al posto dell'immagine rotta.
// Prop:
// - src: indirizzo dell'immagine
// - title: titolo del film
// - decorative: true se il titolo è già scritto accanto e l'immagine non va letta
// - className: classi aggiuntive
class Poster extends Component {
  state = {
    hasError: false,
  }

  handleError = () => {
    this.setState({ hasError: true })
  }

  render() {
    const { src, title, decorative, className = '' } = this.props

    if (this.state.hasError) {
      return (
        <span
          className={`poster poster-fallback ${className}`}
          role={decorative ? undefined : 'img'}
          aria-label={decorative ? undefined : title}
          aria-hidden={decorative ? true : undefined}
        >
          <i className="bi bi-film" aria-hidden="true"></i>
          <span>{title}</span>
        </span>
      )
    }

    return <img src={src} alt={decorative ? '' : title} className={`poster ${className}`} onError={this.handleError} />
  }
}

export default Poster
