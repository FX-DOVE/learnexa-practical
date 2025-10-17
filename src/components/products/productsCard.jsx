import React from 'react'
import './productsCard.css'
import {Link, useNavigate} from 'react-router-dom'
function productsCard({image, title, price, id }) {
    const Link = useNavigate()
function handleClick(){
    Link(`/products/${id}`)
}

  return (
    <div className='products-container' onClick={handleClick}>
        <div className='products-card-image'>
            <img src={image} alt="product-image" className='products-card-image' />
        </div>
        <div className='products-card-description'> 
            <h3 className='products-card-title'>{title}</h3>
            <p className='products-card-price'>${price}</p>
        </div>

       
    </div>
  )
}

export default productsCard