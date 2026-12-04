import { Component } from 'react'
import Col from 'react-bootstrap/Col'
import Modal from 'react-bootstrap/Modal'
import Row from 'react-bootstrap/Row'
import CommentArea from './CommentArea.jsx'

// Finestra di un film: locandina, titolo, anno e recensioni.
// React Bootstrap la chiude con Esc e riporta il focus sulla locandina.
// Prop:
// - movie: oggetto del film restituito da OMDb
// - show: true quando la finestra è aperta
// - onHide: funzione da chiamare per chiuderla
class MovieModal extends Component {
  render() {
    const { Poster, Title, Year, imdbID } = this.props.movie
    const titleId = `modal-title-${imdbID}`

    return (
      <Modal
        show={this.props.show}
        onHide={this.props.onHide}
        size="lg"
        centered
        data-bs-theme="dark"
        aria-labelledby={titleId}
      >
        <Modal.Header closeButton className="movie-modal-header">
          <Modal.Title id={titleId}>{Title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Su desktop locandina a sinistra e recensioni a destra, su telefono in colonna */}
          <Row className="g-4">
            <Col md={4} className="text-center">
              <img src={Poster} alt="" className="img-fluid movie-modal-poster" />
              <p className="text-secondary mt-2 mb-0">{Year}</p>
            </Col>
            <Col md={8}>
              <h3 className="h5">Reviews</h3>
              <CommentArea elementId={imdbID} />
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
    )
  }
}

export default MovieModal
