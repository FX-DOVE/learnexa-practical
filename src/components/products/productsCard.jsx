import React, { useState } from 'react'

import './productsCard.css'

import {Link, useNavigate} from 'react-router-dom'

import { useCart } from '../../context/CartContext'


function productsCard({image, title, price, id }) {

    const navigate = useNavigate()

    const { addToCart } = useCart()

    const [addedToCart, setAddedToCart] = useState(false)


function handleClick(){

    navigate(`/products/${id}`)

}


const handleAddToCart = (e) => {

    e.stopPropagation()

    addToCart({ id, image, title, price })

    setAddedToCart(true)

    setTimeout(() => setAddedToCart(false), 2000)

}


  return (

    <div className='products-container'>

        <div className='products-card-image' onClick={handleClick}>

            <img src={image} alt="product-image" className='products-card-image' />

        </div>

        <div className='products-card-description'>

            <h3 className='products-card-title' onClick={handleClick}>{title}</h3>

            <p className='products-card-price'>${price}</p>

            <button className='add-to-cart-btn' onClick={handleAddToCart}>

                {addedToCart ? 'Added!' : 'Add to Cart'}

            </button>

        </div>

    </div>

  )

}


export default productsCard