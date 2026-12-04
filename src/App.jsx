import { Component } from 'react'
import Container from 'react-bootstrap/Container'
import Header from './fixedComponents/Header.jsx'

class App extends Component {
  render() {
    return (
      <>
        <Header />
        <Container as="main" fluid className="p-4">
          <h1>TV Shows</h1>
        </Container>
      </>
    )
  }
}

export default App
