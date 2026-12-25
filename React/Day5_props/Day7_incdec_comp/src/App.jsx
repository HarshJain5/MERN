
import React, { Component } from 'react'
// import Parent from './Parent'


export default class App extends Component {
  constructor() {
    super()
    this.state = {
      count: 0
    }
  }
  render() {

    let count = 0

    let handleIncrement = () => {
      count = count + 1
      this.setState({
        count: this.state.count + 1
      })
    }
    let handleDecrement = () => {
      if (this.state.count > 0) {
        this.setState({
          count: this.state.count - 1
        })
      }
    }
    let handleReset = () => {
      this.setState({
        count: 0
      })
    }
    return (
      <div>
        <h1>Normal Variable:{count}</h1>
        <h1>State Variable:{this.state.count}</h1>
        <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    )
  }
}
  

