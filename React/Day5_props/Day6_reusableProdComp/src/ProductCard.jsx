import React from 'react'

export default function ProductCard({data: {image, colors, title, discount}}) {
  return (
    <div className='card-container'>
      <div className='image'>
        <img src={image} alt="" />
      </div>
      <div className='colors'>{colors} colors</div>
      <div className='title'>{title}</div>
      <div className='discount'>Discount: {discount}% off auto applied</div>
    </div>
  )
}
