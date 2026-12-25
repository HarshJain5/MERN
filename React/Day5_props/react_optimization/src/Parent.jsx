import React, { useCallback, useMemo, useState } from 'react'
import Child from './Child'

// const Parent = () => {
//     const [state, setState] = useState(true)
//     console.log("Parent Rerendered")
//     const handleClick = ()=>{
//         setState(!state)
//     }
//   return (
//     <>
//     <Child />
//     <button onClick={handleClick}>Click</button>
//     </>
//   )
// }

// const Parent = () => {
//     const [state, setState] = useState(true)
//     console.log("Parent Rerendered")
//     const handleClick = ()=>{
//         setState(!state)
//     }
//   return (
//     <>
//     <Child data={{age:32}}/>
//     <button onClick={handleClick}>Click</button>
//     </>
//   )
// }
// it rerenders child parent both because it is an non primitive data type refrence is different to avoid unnecessary render use useMemo()

// const Parent = () => {
//     const [state, setState] = useState(true)
//     console.log("Parent Rerendered")
//     const handleClick = ()=>{
//         setState(!state)
//     }

//     const data = useMemo(()=>{
//         return {age:32}
//     },[])
//   return (
//     <>
//     <Child data={data}/>
//     <button onClick={handleClick}>Click</button>
//     </>
//   )
// }

//2. use of useMemo()
// const Parent = () => {
//     const [state, setState] = useState(true)
//     const [cart, setCart] = useState([{price: 100},{price: 200},{price: 300}])

//     const total = cart.reduce((acc,prod)=>{
//         console.log("Executed Reduce Method")
//         return acc + prod.price;
//     },0)

//     const handleCart = ()=>{
//         const realme = {price:400}
//         setCart([...cart, realme])
//     }

//     console.log(total)

//     console.log("Parent Rerendered")
//     const handleClick = ()=>{
//         setState(!state)
//     }

//     const data = useMemo(()=>{
//         return {age:32}
//     },[])
//   return (
//     <>
//     <Child data={data}/>
//     <button onClick={handleClick}>Click</button>
//     <button onClick={handleCart}>Add Cart</button>
//     </>
//   )
// }
// to solve the problem when the cart is rendered normal state also rendered so write reduce inside useMemo()

// const Parent = () => {
//     const [state, setState] = useState(true)
//     const [cart, setCart] = useState([{price: 100},{price: 200},{price: 300}])

//     const total = useMemo(()=>{
//         return cart.reduce((acc,prod)=>{
//         console.log("Executed Reduce Method")
//         return acc + prod.price;
//     },0)
//     },[])

//     const handleCart = ()=>{
//         const realme = {price:400}
//         setCart([...cart, realme])
//     }

//     console.log(total)

//     console.log("Parent Rerendered")
//     const handleClick = ()=>{
//         setState(!state)
//     }

//     const data = useMemo(()=>{
//         return {age:32}
//     },[])
//   return (
//     <>
//     <Child data={data}/>
//     <button onClick={handleClick}>Click</button>
//     <button onClick={handleCart}>Add Cart</button>
//     </>
//   )
// }
// in this the normal state change the cart is not rendered at the time so we can pass cart state in dependecy array

// const Parent = () => {
//     const [state, setState] = useState(true)
//     const [cart, setCart] = useState([{price: 100},{price: 200},{price: 300}])

//     const total = useMemo(()=>{
//         return cart.reduce((acc,prod)=>{
//         console.log("Executed Reduce Method")
//         return acc + prod.price;
//     },0)
//     },[cart])

//     const handleCart = ()=>{
//         const realme = {price:400}
//         setCart([...cart, realme])
//     }

//     console.log(total)

//     console.log("Parent Rerendered")
//     const handleClick = ()=>{
//         setState(!state)
//     }

//     const data = useMemo(()=>{
//         return {age:32}
//     },[])
//   return (
//     <>
//     <Child data={data}/>
//     <button onClick={handleClick}>Click</button>
//     <button onClick={handleCart}>Add Cart</button>
//     </>
//   )
// }

// now useCallback()
const Parent = () => {
    const [state, setState] = useState(true)
   
    // const greet = ()=>{
    //     console.log("Hello")
    // }
    // to avoid rendering 
    // const greet = useMemo(()=>{
    //     return ()=>{
    //     console.log("Hello")
    // }
    // },[])

    // to avoid this much syntax use useCallback
    const greet = useCallback(()=>{
        console.log("Hello")
    },[])

    const handleClick = ()=>{
        setState(!state)
    }

    console.log("Parent Rerendered")
    

  return (
    <>
    <Child fun={greet}/>
    <button onClick={handleClick}>Click</button>
    </>
  )
}

export default Parent