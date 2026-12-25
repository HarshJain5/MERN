import React, { useEffect } from 'react'
import axios from 'axios'

export const Axios = () => {
    // useEffect(()=>{
    //     const fetchData = async ()=>{
    //         try {
    //             const data = await axios.get("https://dummyjson.com/products")
    //             console.log(data)
    //         } catch (error) {
    //             console.log(error)
    //         }
    //     }
    //     fetchData()
    // })

    // post using fetch
    // useEffect(() => {
    //     const fetchData = async () => {
    //         try {
    //             const response = await fetch('https://dummyjson.com/auth/login', {
    //                 method: 'POST',
    //                 headers: { 'Content-Type': 'application/json' },
    //                 body: JSON.stringify({
    //                     username: 'emilys',
    //                     password: 'emilyspass',
    //                 }),
    //                 credentials: 'include' // Include cookies (e.g., accessToken) in the request
    //             })
    //         } catch (error) {
    //             console.log(error)
    //             setError("Something Went Wrong")
    //         }
    //         finally {
    //             setLoading(false)
    //         }
    //     }
    //     fetchData()
    // }, [])


    const user = {
        username: 'emilys',
        password: 'emilyspass'
    }
    useEffect(()=>{
        const fetchData = async ()=>{
            try {
                const data = await axios.post("https://dummyjson.com/auth/login",user)
                console.log(data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchData()
    })

    return (
        <div>Axios</div>
    )
}
