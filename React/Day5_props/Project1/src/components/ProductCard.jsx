import React from 'react'

export default function ProductCard({data: {thumbnail, brand, title, price, discountPercentage}}) {
  return (
    <div className='card-container'>
      <div className='image'>
        <img src={thumbnail} alt="" />
      </div>
      <div className='colors'>{brand}</div>
      <div className='title'>{title}</div>
      <div>{price}</div>
      <div className='discount'>Discount: {discountPercentage}% off auto applied</div>
    </div>
  )
}
