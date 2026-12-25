// import { Component } from "react";

// export default class Child extends Component{
//     render(){
//         return(<div>
//             <h1>This is Child Compomnent</h1>
//             <h1>{this.props.data}</h1>
//         </div>
//         )
//     }
// }


const Child = (props)=>{
    console.log(props)
    return (
        <h1>{props.data}</h1>
    )
}

export default Child