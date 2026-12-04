import { Component } from 'react'
import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Row from 'react-bootstrap/Row'
import ActionButton from '../components/ActionButton.jsx'

// Icone social: label è il nome letto dagli screen reader
const SOCIALS = [
  { label: 'Facebook', icon: 'bi-facebook' },
  { label: 'Instagram', icon: 'bi-instagram' },
  { label: 'Twitter', icon: 'bi-twitter' },
  { label: 'YouTube', icon: 'bi-youtube' },
]

// Ogni elenco è una colonna di link
const LINK_COLUMNS = [
  ['Audio and Subtitles', 'Media Center', 'Privacy', 'Contact us'],
  ['Audio Description', 'Investor Relations', 'Legal Notices'],
  ['Help Center', 'Jobs', 'Cookie Preferences'],
  ['Gift Cards', 'Terms of Use', 'Corporate Information'],
]

// Piè di pagina fisso del sito. Icone, link e bottone sono finti: hanno solo l'hover.
class Footer extends Component {
  render() {
    return (
      <footer data-bs-theme="dark" className="site-footer py-5">
        <Container>
          <div className="footer-socials d-flex mb-3">
            {SOCIALS.map((social) => (
              <ActionButton
                key={social.label}
                label={social.label}
                icon={social.icon}
                className="footer-link footer-social text-decoration-none px-2 me-1"
              />
            ))}
          </div>

          <Row xs={2} md={4}>
            {LINK_COLUMNS.map((links) => (
              <Col key={links[0]}>
                <Nav className="flex-column">
                  {links.map((link) => (
                    <Nav.Link key={link} href="#" className="footer-link px-0" onClick={(e) => e.preventDefault()}>
                      {link}
                    </Nav.Link>
                  ))}
                </Nav>
              </Col>
            ))}
          </Row>

          <ActionButton text="Service Code" variant="outline-secondary" className="service-code rounded-0 my-3" />

          <p className="small text-body-secondary mb-0">&copy; 1997-{new Date().getFullYear()} Netflix, Inc.</p>
        </Container>
      </footer>
    )
  }
}

export default Footer
