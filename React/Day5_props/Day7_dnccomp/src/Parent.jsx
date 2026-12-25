// // import React from 'react'
// // import Child from './Child'

// // const Parent = () => {
// //   return (
// //     <Child name="Mark" >
// //         <h1>This is the child component</h1>
// //         <b>This is bold text</b>
// //     </Child>
// //   )
// // }

// // export default Parent


import React from 'react'
import Child from './Child'

const Parent = () => {
  return (
    <>
    <Child name={"Mark"} age = {"25"}> </Child>
    <Child />
    </>
  )
}

export default Parent