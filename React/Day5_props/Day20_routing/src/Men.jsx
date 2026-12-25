import React from 'react'
import { useFetch } from './custom_hooks/hooks/useFetch'

export const Men = () => {
    const {loading, error, data} = useFetch("https://dummyjson.com/products")
    console.log(data)

    if(loading){
        return <h1>Loading.....</h1>
    }

    if(error){
        return <h1>Something went wrong.....</h1>
    }
    
  return (
    <>
    {data.products.map(product=>{
        return <h1>{product.title}</h1>
    })}
    </>
  )
}
