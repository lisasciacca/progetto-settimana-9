import { Component } from 'react'
import Alert from 'react-bootstrap/Alert'
import Col from 'react-bootstrap/Col'
import Modal from 'react-bootstrap/Modal'
import Row from 'react-bootstrap/Row'
import CommentArea from './CommentArea.jsx'
import Poster from './Poster.jsx'

// Finestra di un film: locandina, titolo, anno e recensioni.
// React Bootstrap la chiude con Esc e riporta il focus sulla locandina.
// Prop:
// - movie: oggetto del film restituito da OMDb
// - show: true quando la finestra è aperta
// - onHide: funzione da chiamare per chiuderla
class MovieModal extends Component {
  state = {
    message: '', // conferma mostrata sotto la locandina
  }

  showMessage = (message) => {
    this.setState({ message })
  }

  handleHide = () => {
    this.setState({ message: '' }) // alla riapertura il messaggio non c'è più
    this.props.onHide()
  }

  render() {
    const { Poster: src, Title, Year, imdbID } = this.props.movie
    const titleId = `modal-title-${imdbID}`

    return (
      <Modal
        show={this.props.show}
        onHide={this.handleHide}
        size="lg"
        centered
        scrollable // la finestra resta nello schermo: scorre solo il contenuto
        data-bs-theme="dark"
        aria-labelledby={titleId}
      >
        <Modal.Header closeButton className="movie-modal-header">
          <Modal.Title as="h2" id={titleId} className="h4">
            {Title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Su desktop locandina a sinistra e recensioni a destra, su telefono in colonna */}
          <Row className="g-4">
            <Col md={4} className="text-center">
              <Poster src={src} title={Title} decorative className="img-fluid movie-modal-poster" />
              <p className="text-body-secondary mt-2 mb-0">{Year}</p>
              {this.state.message && (
                <Alert variant="success" className="mt-3 mb-0 text-start">
                  {this.state.message}
                </Alert>
              )}
            </Col>
            <Col md={8}>
              {/* tabIndex -1: il titolo può ricevere il focus dopo un'eliminazione */}
              <h3 id={`reviews-title-${imdbID}`} tabIndex={-1} className="h5">
                Reviews
              </h3>
              <CommentArea elementId={imdbID} onMessage={this.showMessage} />
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
    )
  }
}

export default MovieModal
