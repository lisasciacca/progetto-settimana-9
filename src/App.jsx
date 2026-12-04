import { Component } from 'react'
import Container from 'react-bootstrap/Container'
import Page from './components/Page.jsx'
import Header from './fixedComponents/Header.jsx'

class App extends Component {
  state = {
    page: 'TV Shows',
  }

  // Passata alla header come prop: la header la chiama al clic su una voce
  changePage = (page) => {
    this.setState({ page })
  }

  render() {
    return (
      <>
        <Header currentPage={this.state.page} onChangePage={this.changePage} />
        <Container as="main" fluid className="p-4">
          <Page title={this.state.page} />
        </Container>
      </>
    )
  }
}

export default App
