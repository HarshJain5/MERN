import React from 'react'

function KeyProp() {
    const fruits = ["Apple", "Mango", "Banana"]
  return (
    <div>
        <ul>
            {fruits.map((fruit,index)=>{
                return <li key={index}>{fruit}</li>
            })}
        </ul>
    </div>
  )
}

export default KeyProp