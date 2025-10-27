import React from 'react'

import './header.css'

import { useNavigate } from 'react-router-dom'

import { useCart } from '../context/CartContext'


function header() {

    const redirect = useNavigate()

    const { getCartItemsCount } = useCart()


    function handleRedirect(){

        redirect('/')

    }


    function handleCartClick(){

        redirect('/cart')

    }

  return (

    <div className='header'>

       <div className='logo' onClick={handleRedirect}>SHOPLOGO</div>

       <div className='menu'>

        <ul>

            <li> <a href="http:/"> Home</a></li>

            <li> <a href="http:/products"> products</a></li>

            <li> <a href="http:/about">About</a></li>

        </ul>

       </div>

       <div className='cart-profile'>

        <div className='cart' onClick={handleCartClick}>

          Cart ({getCartItemsCount()})

        </div>

        <div className='profile'>o</div>

       </div>

    </div>

  )

}


export default header