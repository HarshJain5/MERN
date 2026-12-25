import { Component } from "react";

// export default class App extends Component{
//   render(){
//     return <h1>This is class based component</h1>
//   }
// }

class App extends Component{
  render(){
    const string = "Mark"
    const number = 10
    const undef = undefined
    const nu = null
    const obj = {
       name : "Harsh"
    }
    const arr = ["Apple", "Mango", "Banana"]
    // function also not suppoerted
    return <>
    <h1>This is class based component</h1>
    <h4>String: {string}</h4>
    <h4>Number: {number}</h4>
    <h4>Undefined: {undef}</h4>
    <h4>Null: {nu}</h4>
    {/* <h4>Object: {obj}</h4> //it gives error object not defined in child class */}
    <h4>Object: {obj.name}</h4>
    <h4>Array: {arr}</h4>
    </>
  }
}
export default App;
