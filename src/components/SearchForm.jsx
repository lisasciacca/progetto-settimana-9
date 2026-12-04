import { Component } from 'react'
import Form from 'react-bootstrap/Form'

// Campo di ricerca controllato: il testo digitato vive nello stato del componente.
class SearchForm extends Component {
  state = {
    text: '',
  }

  handleChange = (e) => {
    this.setState({ text: e.target.value })
  }

  handleSubmit = (e) => {
    e.preventDefault() // evita il ricaricamento della pagina premendo Invio
  }

  render() {
    return (
      <Form role="search" className="search-form me-lg-2 my-2 my-lg-0" onSubmit={this.handleSubmit}>
        <Form.Label htmlFor="search-movie" visuallyHidden>
          Cerca un film per titolo
        </Form.Label>
        <Form.Control
          id="search-movie"
          type="search"
          size="sm"
          placeholder="Cerca un film..."
          value={this.state.text}
          onChange={this.handleChange}
        />
      </Form>
    )
  }
}

export default SearchForm
