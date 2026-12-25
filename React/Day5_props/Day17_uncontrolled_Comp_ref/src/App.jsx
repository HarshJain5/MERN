import React, { useRef, useState } from 'react'
import { Dom } from './Dom';

const App = () => {
  const ref = useRef(10)
  const [state, setState] = useState(true)
  let a = 10;

  const handleRef = ()=>{
    ref.current = "Hello"
  }

  const handleState = ()=>{
    setState(!state)
  }

  const handleVar = ()=>{
    a = "Byee"
  }

  console.log(ref)
  console.log(a)

  return (
    <div>
      <button onClick={handleRef}>change ref</button>
      <button onClick={handleState}>change State</button>
      <button onClick={handleVar}>change Normal</button>

    <Dom />
    </div>
  )
}

export default App