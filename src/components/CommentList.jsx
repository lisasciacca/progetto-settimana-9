import { Component } from 'react'
import ListGroup from 'react-bootstrap/ListGroup'
import SingleComment from './SingleComment.jsx'

// Elenco delle recensioni di un film.
// Prop:
// - comments: array delle recensioni restituite dall'API
// - onChange: funzione da chiamare dopo un'eliminazione
class CommentList extends Component {
  render() {
    if (this.props.comments.length === 0) {
      return <p className="text-body-secondary">No reviews yet.</p>
    }

    return (
      <ListGroup variant="flush" className="comment-list">
        {this.props.comments.map((comment) => (
          <SingleComment key={comment._id} comment={comment} onChange={this.props.onChange} />
        ))}
      </ListGroup>
    )
  }
}

export default CommentList
