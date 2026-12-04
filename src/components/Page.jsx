import { Component } from 'react'
import Form from 'react-bootstrap/Form'
import ActionButton from './ActionButton.jsx'

const GENRES = ['Comedy', 'Drama', 'Thriller']

// Barra in testa alla pagina: titolo, menu dei generi e icone di vista.
// Menu e icone sono solo grafici: non filtrano e non riordinano i film.
// Prop:
// - title: titolo della pagina
// - hideTools: true per mostrare solo il titolo (modalità bambini)
class Page extends Component {
  render() {
    return (
      <div className="d-flex align-items-center flex-wrap gap-3 mb-4">
        <h1 className="mb-0">{this.props.title}</h1>
        {!this.props.hideTools && (
          <>
            <Form.Select aria-label="Genres" size="sm" data-bs-theme="dark" className="genres-select rounded-0">
              <option>Genres</option>
              {GENRES.map((genre) => (
                <option key={genre}>{genre}</option>
              ))}
            </Form.Select>
            <div className="d-flex ms-auto">
              <ActionButton icon="bi-grid-fill" label="Grid view" />
              <ActionButton icon="bi-grid-3x3-gap-fill" label="Compact grid view" />
            </div>
          </>
        )}
      </div>
    )
  }
}

export default Page
