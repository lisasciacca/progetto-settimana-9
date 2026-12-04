import { Component } from 'react'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import ActionButton from '../components/ActionButton.jsx'
import SearchForm from '../components/SearchForm.jsx'

const PAGES = ['Home', 'TV Shows', 'Movies', 'Recently Added', 'My List']

class Header extends Component {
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
                {PAGES.map((page) => (
                  <Nav.Link key={page} href="#" onClick={(e) => e.preventDefault()}>
                    {page}
                  </Nav.Link>
                ))}
              </Nav>
              <SearchForm />
              <div className="d-flex align-items-center">
                <ActionButton text="KIDS" />
                <ActionButton icon="bi-bell-fill" label="Notifiche" />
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
