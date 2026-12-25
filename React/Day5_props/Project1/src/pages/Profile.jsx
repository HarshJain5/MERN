import React from 'react'
import { Navigate } from 'react-router-dom'

const Profile = () => {
    const isLoggedIn = false

    if(!isLoggedIn){
        return <Navigate to={'/login'}/>
    }
  return (
    <div>Profile</div>
  )
}

export default Profile