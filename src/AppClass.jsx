import React, { Component } from "react"

export default class AppClass extends Component {
    constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }
  render() {
    return (
      <>
        <h1>Mon App de Compteur</h1>
        <h3>Compteur { this.state.count }</h3>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>Incrémenter</button>
        <button onClick={() => this.setState({ count: this.state.count - 1 })}>Décrementer</button>
      </>
    )
  }
}