import React, { useRef } from 'react'
import axios from 'axios'
import { useState } from 'react'


export const Dom = () => {
    const userRef = useRef("")
    const passRef = useRef("")
    const [user, setUser] = useState("")
    const [loading, setLoading] = useState(false)


    const handleSubmit = async(e)=>{
        setLoading(true)
        e.preventDefault()
        console.log(userRef.current.value)
        console.log(passRef.current.value)

        const userData = {
            username: userRef.current.value,
            password: passRef.current.value
        }

        try {
            const response = await axios.post("https://dummyjson.com/auth/login",userData)
            console.log(response)
            setUser(response.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }
    console.log("Re - Rendered")
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input ref={userRef} type="text" placeholder='username'/><br />
            <br />
            <input ref={passRef} type="password" placeholder='password'/><br />
            <br />
            <button disabled={loading} type="submit">Login</button>
            <p>FirstName: {user.firstName}</p>
            <p>LastName: {user.lastName}</p>
            <p>Gender: {user.gender}</p>

        </form>
    </div>

  )
}
