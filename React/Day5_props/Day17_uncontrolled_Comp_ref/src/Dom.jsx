import React, { useRef } from 'react'

export const Dom = () => {
    const userRef = useRef("")
    const passRef = useRef("")

    const handleSubmit = (e)=>{
        e.preventDefault()
        console.log(userRef.current.value)
        console.log(passRef.current.value)
    }
    console.log("   ")
  return (
    <div>Dom
        <form onSubmit={handleSubmit}>
            <input ref={userRef} type="text" placeholder='username'/><br />
            <br />
            <input ref={passRef} type="password" placeholder='password'/><br />
            <br />
            <button type="submit">Login</button>
        </form>
    </div>

  )
}
