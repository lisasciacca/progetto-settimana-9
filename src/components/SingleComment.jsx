import { Component } from 'react'
import Button from 'react-bootstrap/Button'
import ListGroup from 'react-bootstrap/ListGroup'
import { authHeaders, COMMENTS_URL } from '../config.js'

// Una recensione: voto in stelle, testo e bottone per eliminarla. L'autore non viene mostrato.
// Prop:
// - comment: oggetto con _id, comment (testo) e rate (voto da 1 a 5)
// - onChange: funzione da chiamare dopo l'eliminazione, per ricaricare l'elenco
class SingleComment extends Component {
  state = {
    isDeleting: false,
    error: '',
  }

  handleDelete = async () => {
    this.setState({ isDeleting: true, error: '' })

    try {
      const response = await fetch(`${COMMENTS_URL}${this.props.comment._id}`, {
        method: 'DELETE',
        headers: authHeaders(),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      this.props.onChange()
    } catch (error) {
      console.error(error)
      this.setState({ isDeleting: false, error: 'Unable to delete this review.' })
    }
  }

  render() {
    const { comment, rate } = this.props.comment

    return (
      <ListGroup.Item className="px-0">
        {/* Le stelle sono decorative: il voto per gli screen reader è nel testo nascosto */}
        <div className="comment-stars" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((star) => (
            <i key={star} className={`bi ${star <= Number(rate) ? 'bi-star-fill' : 'bi-star'}`}></i>
          ))}
        </div>
        <span className="visually-hidden">Rating: {rate} out of 5.</span>
        <p className="mb-1">{comment}</p>
        <Button
          type="button"
          variant="outline-light"
          size="sm"
          disabled={this.state.isDeleting}
          aria-label={`Delete review: ${comment}`}
          onClick={this.handleDelete}
        >
          {this.state.isDeleting ? 'Deleting...' : 'Delete'}
        </Button>
        {this.state.error && (
          <p className="text-danger small mt-1 mb-0" role="alert">
            {this.state.error}
          </p>
        )}
      </ListGroup.Item>
    )
  }
}

export default SingleComment
