import React, { useState } from 'react'

export const Carousal = () => {
  const [index,setIndex] = useState(0)
  const images = ["https://hips.hearstapps.com/mtg-prod/65cda2378e5c0b0008ccf12b/2019-bmw-m2-competition-front-three-quarter-in-motion-19.jpg?w=768&width=768&q=75&format=webp",
    "https://img.autocarpro.in/autocarpro/2dfb6b1b-84db-4a4c-a94d-93e2865b4795_BMW-i5-LWB.png","https://static0.carbuzzimages.com/wordpress/wp-content/uploads/2024/11/bmw-m3-1987-1280-592aae2c31481afc6966f75534e296a4c9.jpg?q=49&fit=contain&w=750&h=422&dpr=2"
  ]

  const handleIncrement = ()=>{
    if(index >= images.length - 1){
      setIndex(0)
    }
    else{
      setIndex(index + 1)
    }
  }
  const handleDecrement = ()=>{
    if(index <= 0){
      setIndex(images.length - 1)
    }
    else{
      setIndex(index - 1)
    }
  }
  return (
    <>
    <div className="container">
      <div className="images" style={{
        transform:`translateX(-${index}00%)`
      }}>
        {images.map((image)=>{
          return <img src={image} alt="" />
        })}
      </div>
      <div className="buttons">
        {images.map((image,ind)=>{
          return <button onClick={()=>{
            setIndex(ind)
          }}></button>
        })}
      </div>
    </div>
    </>
  )
}

















