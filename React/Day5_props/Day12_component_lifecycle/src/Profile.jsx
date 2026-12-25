// import React from 'react'

// export const Profile = () => {
//   return (
//     <div>Profile</div>
//   )
// }


import React, { Component } from 'react'

export default class Profile extends Component {
    
    constructor(){
        super()
        this.state = {
            count:0
        }
    }

    componentDidMount(){
        console.log("Profile component Mounted")
    }

    componentDidUpdate(){
        console.log("Profile component updated")
    }

    componentWillUnmount(){
        console.log("Profile component Unmounted")
    }
  render() {

    const handleIncrement = ()=>{
        this.setState({
            count:this.state.count + 1
        })
    }
    return (
      <div>
        <h1>This is profile page</h1>
        <h1>Count: {this.state.count}</h1>
        <button onClick={handleIncrement}>Increment</button>
      </div>

    )
  }
}
