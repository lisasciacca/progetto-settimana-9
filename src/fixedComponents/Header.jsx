import { Component } from 'react'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import ActionButton from '../components/ActionButton.jsx'
import SearchForm from '../components/SearchForm.jsx'

// Elenco delle pagine: da qui vengono generate le voci della navbar
const PAGES = ['Home', 'TV Shows', 'Movies', 'Recently Added', 'My List']

// Clic sulle voci disabilitato: mettere true per riattivare il cambio pagina
const PAGE_LINKS_ENABLED = false

// Intestazione fissa del sito: logo, voci di pagina, ricerca e bottoni.
// Prop:
// - currentPage: nome della pagina mostrata, usato per evidenziare la voce attiva
// - onChangePage: funzione di App da chiamare quando si sceglie un'altra pagina
// - searchKey: key del campo di ricerca, cambia quando va svuotato
// - onSearch: funzione di App da chiamare quando si conferma una ricerca
class Header extends Component {
  handlePageClick = (e, page) => {
    e.preventDefault() // il link non deve cambiare indirizzo
    if (PAGE_LINKS_ENABLED) this.props.onChangePage(page)
  }

  render() {
    return (
      <header>
        <Navbar expand="lg" data-bs-theme="dark" className="site-navbar">
          <Container fluid className="px-4">
            <Navbar.Brand href="/" className="brand">
              NETFLIX
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar" />
            <Navbar.Collapse id="main-navbar">
              <Nav className="me-auto">
                {/* aria-current indica agli screen reader qual è la pagina attiva */}
                {PAGES.map((page) => (
                  <Nav.Link
                    key={page}
                    href="#"
                    active={page === this.props.currentPage}
                    aria-current={page === this.props.currentPage ? 'page' : undefined}
                    onClick={(e) => this.handlePageClick(e, page)}
                  >
                    {page}
                  </Nav.Link>
                ))}
              </Nav>
              <SearchForm key={this.props.searchKey} onSearch={this.props.onSearch} />
              <div className="d-flex align-items-center">
                {/* Per ora KIDS, notifiche e account sono finti: hanno solo l'hover */}
                <ActionButton text="KIDS" />
                <ActionButton icon="bi-bell-fill" label="Notifications" />
                <ActionButton icon="bi-person-fill" label="Account" />
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>
    )
  }
}

export default Header
