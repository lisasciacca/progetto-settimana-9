import { Component } from 'react'

// Contenuto di una pagina: lo stesso componente serve tutte le voci della header.
class Page extends Component {
  render() {
    return <h1 className="mb-4">{this.props.title}</h1>
  }
}

export default Page
