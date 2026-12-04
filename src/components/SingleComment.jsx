import { Component } from 'react'
import ListGroup from 'react-bootstrap/ListGroup'

// Una recensione: voto in stelle e testo. L'autore non viene mostrato.
// Prop:
// - comment: oggetto con comment (testo) e rate (voto da 1 a 5)
class SingleComment extends Component {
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
        <p className="mb-0">{comment}</p>
      </ListGroup.Item>
    )
  }
}

export default SingleComment
