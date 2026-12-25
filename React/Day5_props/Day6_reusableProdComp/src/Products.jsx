import React from 'react'
import Product from './ProductCard'

export default function Products() {
  const product1 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/399844/01/sv01/fnd/IND/fmt/png/Court-Shatter-Low-Sneakers",
    colors: 3,
    title: "Court Shatter Low Sneakers",
    discount: 20
  }

  const product2 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/314288/01/sv01/fnd/IND/fmt/png/PUMA-Glidepacer-Pro-Lightweight-Running-Shoes",
    colors: 3,
    title: "PUMA Glidepacer Pro Running Shoes",
    discount: 20
  }

  const product3 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/395205/01/sv01/fnd/IND/fmt/png/Caven-2.0-Sneakers",
    colors: 4,
    title: "Caven 2.0 Sneakers",
    discount: 25
  }

  const product4 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/384640/01/sv01/fnd/IND/fmt/png/Smashic-Sneakers",
    colors: 3,
    title: "Smashic Sneakers",
    discount: 30
  }

  const product5 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/390984/01/sv01/fnd/IND/fmt/png/PUMA-Court-Classic-Sneakers",
    colors: 2,
    title: "Court Classic Sneakers",
    discount: 20
  }

  const product6 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/392320/01/sv01/fnd/IND/fmt/png/PUMA-Club-II-Era-Sneakers",
    colors: 3,
    title: "PUMA Club II Era Sneakers",
    discount: 15
  }

  const product7 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/395205/02/sv01/fnd/IND/fmt/png/Caven-2.0-Sneakers",
    colors: 4,
    title: "Caven 2.0 White Sneakers",
    discount: 25
  }

  const product8 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/379437/01/sv01/fnd/IND/fmt/png/PUMA-Smash-3.0-Sneakers",
    colors: 2,
    title: "PUMA Smash 3.0 Sneakers",
    discount: 20
  }

  const product9 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/392290/01/sv01/fnd/IND/fmt/png/PUMA-Rebound-Joy-Low-Sneakers",
    colors: 3,
    title: "PUMA Rebound Joy Low Sneakers",
    discount: 30
  }

  const product10 = {
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/399068/01/sv01/fnd/IND/fmt/png/PUMA-Caven-2.0-VT-Sneakers",
    colors: 2,
    title: "PUMA Caven 2.0 VT Sneakers",
    discount: 25
  }

  return (
    <div className='products'>
      <Product data={product1} />
      <Product data={product2} />
      <Product data={product3} />
      <Product data={product4} />
      <Product data={product5} />
      <Product data={product6} />
      <Product data={product7} />
      <Product data={product8} />
      <Product data={product9} />
      <Product data={product10} />
    </div>
  )
}