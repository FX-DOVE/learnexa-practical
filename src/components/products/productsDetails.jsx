import React from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useState, useEffect } from 'react'
import Loader from '../loader/loader.jsx'
import { useCart } from '../../context/CartContext'

import Layout from '../../layout/layout'
function productsDetails() {
  const {id} = useParams()
  const [product, setProduct] = useState({})
  const [loading, setLoading] = useState()

const { addToCart } = useCart()

const [addedToCart, setAddedToCart] = useState(false)

  

  useEffect(() => {
    setLoading(true)
    axios.get(`https://fakestoreapi.com/products/${id}`)
    .then(res => {
      setProduct(res.data)
    })
    .catch(err => {
      console.log(err)
    })
    setLoading(false)
  
  }, [id])
 const handleAddToCart = () => {

  addToCart(product)

  setAddedToCart(true)

  setTimeout(() => setAddedToCart(false), 2000)

}
 
  console.log(product)

  return (
    <Layout>
      <>
      {
        loading ? <Loader /> : <div className='products-details-container'>

    <div className="products-details-product-container">
      <div className="product-details-image"> 
        <img src={product.image} alt="product-image" className='product-details-image' />
      </div>
      <div className="products-details-description">
        <h1 className='products-details-title'>{product.title}</h1>
        <p className='products-details-descriptions-text'>{product.description}</p>
        <p className='products-details-price'>${product.price}</p>
        <div className='products-details-button-container'>
        <button className='products-details-button' onClick={handleAddToCart}>

  {addedToCart ? 'Added to Cart!' : 'Add to Cart'}

</button>
        </div>
      </div>
    </div>


        </div>
      }
      </>
    </Layout>
      
  )
}

export default productsDetails