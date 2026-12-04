import { Component } from 'react'
import Header from './fixedComponents/Header.jsx'
import Main from './fixedComponents/Main.jsx'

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
        <Main page={this.state.page} />
      </>
    )
  }
}

export default App
