import React, { useState } from 'react'

function ShowHidePass() {
    const [show, setShow] = useState(false)

    const handleClick = ()=>{
        setShow(!show)
    }
  return (
    <div>
        <input type={show ? "text" : "password"} />
        <button onClick={handleClick}>{show ? <i class="fa-solid fa-eye-slash"></i> : <i class="fa-solid fa-eye"></i>}</button>
    </div>
  )
}

export default ShowHidePass