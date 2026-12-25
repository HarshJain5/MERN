// import React from 'react'

// const Child = (props) => {
//     return (
//         <div>
//             <h1>{props.name}</h1>
//             {/* it will give you both */}
//             {/* {props.children}  */}
//             {/* it will give you first child */}
//             {/* {props.children[0]}  */}
//             {/* it will give you second child */}
//             {props.children[1]}
//         </div>
//     )
// }

// export default Child

import React from 'react'

const Child = ({name = "Guest",age = "N/A"}) => {
    console.log(name,age)
    return (
        <div>
           <h1>{name}</h1>
           <h1>{age}</h1>
        </div>
    )
}

export default Child