import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import axios from 'axios'
import { Link } from 'react-router-dom'

const Men = () => {
  const[products, setProducts] = useState([])
  const[loading, setLoading] = useState(true)

  useEffect(() => {
        const fetchData = async ()=>{
            try {
                const res = await axios.get("https://dummyjson.com/products/category/mens-shirts")
                setProducts(res.data.products)
                console.log(res)
            } catch (error) {
                console.log(error)
            }
            finally{
                setLoading(false)
            }
        }
        fetchData()
    },[])


  return (
  <div className="page-container">
    <h1 className="page-title">Mens</h1>
    {loading ? (
      <p>Loading...</p>
    ) : (
      <div className="flex">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`${product.id}`}
            className="product-card-link"
          >
            <ProductCard data={product} />
          </Link>
        ))}
      </div>
    )}
  </div>
)
}

export default Men