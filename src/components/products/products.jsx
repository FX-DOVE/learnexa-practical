import React from 'react'
import './products.css'
import axios from 'axios'
import ProductsCard from './productsCard'

import { useEffect, useState } from 'react'

function products() {
    const [products, setProducts] = useState([])

    useEffect(() => {
        axios.get('https://fakestoreapi.com/products')
         .then(res => {
          setProducts(res.data)
          
         })
         .catch(err => {
            console.log(err)
         })
    }, [])
  return (
    <div>

<div className='products-page-header'></div>

<div className='products-page-container'>
        {products.map((product, id) => (
           <ProductsCard 
           image={product.image}
           title={product.title}
           price={product.price}
           key={id}
           id={parseInt(id) + 1}
           />
        ))}



    </div>
    </div>
  )
}

export default products