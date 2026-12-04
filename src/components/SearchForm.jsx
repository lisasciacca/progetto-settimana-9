import { Component } from 'react'
import Form from 'react-bootstrap/Form'

const STORAGE_KEY = 'recentSearches'
const MAX_SEARCHES = 5

// Legge le ricerche salvate; se il dato manca o non è leggibile parte da un elenco vuoto
const loadHistory = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// Campo di ricerca controllato, con l'elenco delle ricerche recenti salvate nel browser.
// Prop:
// - onSearch: funzione da chiamare con il testo confermato
class SearchForm extends Component {
  state = {
    text: '',
    history: loadHistory(),
    isOpen: false, // elenco delle ricerche recenti visibile o no
  }

  // Mette la ricerca in cima all'elenco, senza doppioni, e conserva le ultime 5
  saveSearch = (query) => {
    const others = this.state.history.filter((item) => item.toLowerCase() !== query.toLowerCase())
    const history = [query, ...others].slice(0, MAX_SEARCHES)

    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
    this.setState({ history })
  }

  // Avvia la ricerca: con il testo vuoto tornano le righe e non si salva nulla
  search = (text) => {
    const query = text.trim()
    if (query) this.saveSearch(query)

    this.setState({ text: query, isOpen: false })
    this.props.onSearch(query)
  }

  openHistory = () => {
    this.setState({ isOpen: true })
  }

  // Riporta il focus sul campo e poi chiude l'elenco, che altrimenti si riaprirebbe
  focusInputAndClose = () => {
    document.getElementById('search-movie').focus()
    this.setState({ isOpen: false })
  }

  handleChange = (e) => {
    this.setState({ text: e.target.value, isOpen: true })
  }

  handleSubmit = (e) => {
    e.preventDefault() // evita il ricaricamento della pagina premendo Invio
    this.search(this.state.text)
  }

  handleSelect = (query) => {
    this.focusInputAndClose()
    this.search(query)
  }

  handleClear = () => {
    localStorage.removeItem(STORAGE_KEY)
    this.setState({ history: [] })
    this.focusInputAndClose()
  }

  // Frecce su e giù: spostano il focus tra il campo e le ricerche recenti
  moveInHistory = (e) => {
    if (this.state.history.length === 0) return
    e.preventDefault()

    if (!this.state.isOpen) {
      this.openHistory()
      return
    }

    const items = [
      document.getElementById('search-movie'),
      ...e.currentTarget.querySelectorAll('.recent-item'),
    ]
    const step = e.key === 'ArrowDown' ? 1 : -1
    items[items.indexOf(e.target) + step]?.focus()
  }

  handleKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      this.moveInHistory(e)
      return
    }

    if (e.key === 'Escape' && this.state.isOpen) {
      e.preventDefault() // il primo Esc chiude l'elenco senza cancellare il testo
      this.focusInputAndClose()
    }
  }

  // Chiude l'elenco solo quando il focus esce da tutta la ricerca
  handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      this.setState({ isOpen: false })
    }
  }

  render() {
    const { text, history, isOpen } = this.state

    return (
      <Form role="search" className="search-form me-lg-2 my-2 my-lg-0" onSubmit={this.handleSubmit}>
        <Form.Label htmlFor="search-movie" visuallyHidden>
          Search a movie by title
        </Form.Label>
        <div className="position-relative" onBlur={this.handleBlur} onKeyDown={this.handleKeyDown}>
          <Form.Control
            id="search-movie"
            type="search"
            size="sm"
            className="search-input"
            placeholder="Search a movie..."
            autoComplete="off"
            value={text}
            onChange={this.handleChange}
            onFocus={this.openHistory}
            onClick={this.openHistory}
          />
          {/* Lente solo decorativa: la ricerca si conferma con Invio */}
          <i className="bi bi-search search-icon" aria-hidden="true"></i>

          {isOpen && history.length > 0 && (
            // preventDefault sul mouse: il campo non perde il focus prima del clic
            <div className="recent-searches" onMouseDown={(e) => e.preventDefault()}>
              <p className="recent-title" id="recent-title">
                Recent searches
              </p>
              <ul className="list-unstyled mb-0" aria-labelledby="recent-title">
                {history.map((item) => (
                  <li key={item}>
                    <button type="button" className="recent-item" onClick={() => this.handleSelect(item)}>
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className="recent-item recent-clear" onClick={this.handleClear}>
                Clear history
              </button>
            </div>
          )}
        </div>
      </Form>
    )
  }
}

export default SearchForm
