import { Component } from 'react'
import Alert from 'react-bootstrap/Alert'
import Spinner from 'react-bootstrap/Spinner'
import { authHeaders, COMMENTS_URL } from '../config.js'
import CommentList from './CommentList.jsx'

// Traduce l'errore in un messaggio che spiega il problema e cosa fare
const errorMessage = (error) => {
  if (error.name === 'TypeError') return 'Connection failed. Check your network and reopen the movie.'
  if (error.message === 'HTTP 401') return 'Access denied. Check the API token in the .env file.'
  return 'Unable to load reviews. Reopen the movie in a moment.'
}

// Area delle recensioni: le scarica quando si apre la modale.
// Prop:
// - elementId: imdbID del film
class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: true,
    error: '',
  }

  componentDidMount() {
    this.controller = new AbortController()
    this.loadComments()
  }

  componentWillUnmount() {
    this.controller.abort() // chiudendo la modale la richiesta viene annullata
  }

  loadComments = async () => {
    try {
      const response = await fetch(`${COMMENTS_URL}${this.props.elementId}`, {
        headers: authHeaders(),
        signal: this.controller.signal,
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const comments = await response.json()
      this.setState({ comments, isLoading: false })
    } catch (error) {
      if (error.name === 'AbortError') return

      console.error(error)
      this.setState({ error: errorMessage(error), isLoading: false })
    }
  }

  render() {
    const { comments, isLoading, error } = this.state

    if (isLoading) {
      return (
        <div className="text-center py-3">
          <Spinner animation="border" variant="light" role="status">
            <span className="visually-hidden">Loading reviews</span>
          </Spinner>
        </div>
      )
    }

    if (error) return <Alert variant="danger">{error}</Alert>

    return <CommentList comments={comments} />
  }
}

export default CommentArea
