import React, { useEffect, useState } from 'react'

// const Products = () => {

//     const [products, setProducts] = useState([])
//     const [loading, setLoading] = useState(true)
//     const [error, setError] = useState("")


//     useEffect(() => {
//         const fetchData = async ()=>{
//             try {
//                 const response = await fetch("https://dummyjson.com/productss")
//                 const data = await response.json()
//                 setTimeout(()=>{
//                     setProducts(data.products)
//                 },4000)
//             } catch (error) {
//                 console.log(error)
//                 setError("Something Went Wrong")
//             }
//             finally{
//                 setLoading(false)
//             }
//         }
//         fetchData()
//     },[])
//     console.log(products)

//     if(loading){
//         return <h1>Loadingg.....</h1>
//     }

//     if(error){
//         return <h1>{error}</h1>
//     }
//   return (
//     <div>Products
//     {products.map((product)=>{
//         return <div> 
//             <img src={product.thumbnail} alt="" />
//             <h1>{product.title}</h1>
//             <i>{product.price}</i>
//         </div>
//     })}
//     </div>
//   )
// }

// export default Products


const Products = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")


    useEffect(() => {
        const fetchData = async ()=>{
            try {
                const response = await fetch("https://dummyjson.com/products")
                const data = await response.json()
                    setProducts(data.products)
            } catch (error) {
                console.log(error)
                setError("Something Went Wrong")
            }
            finally{
                setLoading(false)
            }
        }
        fetchData()
    },[])
    console.log(products)

    if(loading){
        return <h1>Loadingg.....</h1>
    }

    if(error){
        return <h1>{error}</h1>
    }
  return (
    <div>Products
    {products.map((product)=>{
        return <div> 
            <img src={product.thumbnail} alt="" />
            <h1>{product.title}</h1>
            <i>{product.price}</i>
        </div>
    })}
    </div>
  )
}

export default Products