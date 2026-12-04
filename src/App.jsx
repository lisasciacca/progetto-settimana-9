import { Component } from 'react'
import Footer from './fixedComponents/Footer.jsx'
import Header from './fixedComponents/Header.jsx'
import Main from './fixedComponents/Main.jsx'

class App extends Component {
  state = {
    page: 'TV Shows',
    query: '', // testo cercato: se è vuoto si vede la pagina normale
    searchKey: 0, // cambiandolo, il campo di ricerca si rimonta vuoto
  }

  // Passata alla header come prop: la header la chiama al clic su una voce
  changePage = (page) => {
    // Cambiando pagina la ricerca si chiude e il campo si svuota
    this.setState((state) => ({ page, query: '', searchKey: state.searchKey + 1 }))
  }

  // Passata alla header, che la consegna al campo di ricerca
  handleSearch = (query) => {
    this.setState({ query })
  }

  render() {
    return (
      <>
        {/* Visibile solo con il focus da tastiera: salta la navbar */}
        <a href="#main-content" className="visually-hidden-focusable d-block bg-white text-dark text-center p-2">
          Skip to content
        </a>
        <Header
          currentPage={this.state.page}
          searchKey={this.state.searchKey}
          onChangePage={this.changePage}
          onSearch={this.handleSearch}
        />
        <Main page={this.state.page} query={this.state.query} />
        <Footer />
      </>
    )
  }
}

export default App
