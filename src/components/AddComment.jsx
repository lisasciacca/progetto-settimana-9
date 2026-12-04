import { Component } from 'react'
import Alert from 'react-bootstrap/Alert'
import Button from 'react-bootstrap/Button'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Row from 'react-bootstrap/Row'
import { authHeaders, COMMENTS_URL } from '../config.js'

const EMPTY_TEXT_ERROR = 'Write something before sending your review.'

// Modulo per scrivere una recensione.
// Prop:
// - elementId: imdbID del film
// - onChange: funzione da chiamare dopo l'invio, per ricaricare l'elenco
// - onMessage: funzione per mostrare la conferma di invio (testo vuoto per toglierla)
class AddComment extends Component {
  state = {
    text: '',
    rate: '5',
    isSending: false,
    error: '',
  }

  handleTextChange = (e) => {
    this.setState({ text: e.target.value, error: '' })
    this.props.onMessage('')
  }

  handleRateChange = (e) => {
    this.setState({ rate: e.target.value })
  }

  handleSubmit = async (e) => {
    e.preventDefault()
    const comment = this.state.text.trim()

    if (!comment) {
      this.setState({ error: EMPTY_TEXT_ERROR })
      return
    }

    this.setState({ isSending: true, error: '' })
    this.props.onMessage('')

    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: { ...authHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment, rate: Number(this.state.rate), elementId: this.props.elementId }),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      this.setState({ text: '', rate: '5', isSending: false })
      this.props.onMessage('Review sent.')
      this.props.onChange()
    } catch (error) {
      console.error(error)
      // Il testo resta nel campo, così non va riscritto
      this.setState({ isSending: false, error: 'Unable to send the review. Try again in a moment.' })
    }
  }

  render() {
    const { text, rate, isSending, error } = this.state
    const id = this.props.elementId
    const errorId = `review-error-${id}`
    // Il campo è da correggere solo se manca il testo, non se fallisce l'invio
    const isTextMissing = error === EMPTY_TEXT_ERROR

    return (
      <Form onSubmit={this.handleSubmit} className="mt-3">
        <Form.Group className="mb-2" controlId={`review-text-${id}`}>
          <Form.Label>Your review</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            required
            value={text}
            onChange={this.handleTextChange}
            aria-invalid={isTextMissing || undefined}
            aria-describedby={isTextMissing ? errorId : undefined}
          />
        </Form.Group>

        {/* Voto e bottone sulla stessa riga, per risparmiare altezza */}
        <Row className="g-2 align-items-end">
          <Col>
            <Form.Group controlId={`review-rate-${id}`}>
              <Form.Label>Rating</Form.Label>
              <Form.Select value={rate} onChange={this.handleRateChange}>
                {['1', '2', '3', '4', '5'].map((value) => (
                  <option key={value} value={value}>
                    {value} out of 5
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col xs="auto">
            <Button type="submit" variant="danger" disabled={isSending}>
              {isSending ? 'Sending...' : 'Send review'}
            </Button>
          </Col>
        </Row>
        {error && (
          <Alert id={errorId} variant="danger" className="mt-2 mb-0">
            {error}
          </Alert>
        )}
      </Form>
    )
  }
}

export default AddComment
