import React, { useEffect, useState } from 'react'

const Login = () => {
    const [count, setCount] = useState(0)
    const [state, setState] = useState(true)
    

    useEffect(()=>{
        return ()=>{
            console.log("Executed Return Function")
        }
    })
    const handleIncrement=()=>{
        setCount(count+1)
    }
    
    const handleChange= () => {
        setState(!state)
    }
  return (
    <div>
        <h1>This is login page</h1>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleChange}>State</button>

    </div>
  )
}

export default Login