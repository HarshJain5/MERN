import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

const ViewMore = () => {
    const [product, setProducts] = useState({})
     const[loading, setLoading] = useState(true)
    const {id} = useParams()
    console.log(id)

    useEffect(() => {
        const fetchData = async ()=>{
            try {
                const res = await axios.get(`https://dummyjson.com/products/${id}`)
                setProducts(res.data)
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
  <div className="view-more">
    {product.thumbnail && <img src={product.thumbnail} alt={product.title || ""} />}
    <div>
      <div className="view-more-meta">ID: {id} {product.brand ? `• ${product.brand}` : ""}</div>
      <h1 className="view-more-title">{product.title}</h1>
      {product.price && <div className="view-more-price">${product.price}</div>}
      {product.discountPercentage && (
        <div className="view-more-discount">
          Discount: {product.discountPercentage}% off auto applied
        </div>
      )}
      {product.description && <p className="view-more-desc">{product.description}</p>}
    </div>
  </div>
)
}

export default ViewMore