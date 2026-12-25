//  import { Component } from "react"



 
// export default class Parent extends Component{
//     render(){
//         const message = "Hello from parent component"
//         return(
//             <Child data= {message} age = {21} /> 
//         )
//     }
// }

import Child from "./Child"
const Parent = ()=>{
    return (
        <Child data = {'This is react'}/>
    )
}

export default Parent