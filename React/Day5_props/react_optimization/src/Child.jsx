import React, { memo } from 'react'

// const Child = memo(() => {
//     console.log("Child Rerendered")
//   return (
//     <div>Child</div>
//   )
// })

// export default Child

// const Child = () => {
//     console.log("Child Rerendered")
//   return (
//     <div>Child</div>
//   )
// }

// const Child = ({data:{age}}) => {
//     console.log("Child Rerendered")
//   return (
//     <div>Child: {age}</div>
//   )
// }

//useCallback
const Child = ({fun}) => {
    fun()
    console.log("Child Rerendered")
  return (
    <>
    <div>Child</div>
    </>
  )
}
export default memo(Child)