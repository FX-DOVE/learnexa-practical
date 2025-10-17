import React from 'react'
import { useNavigate } from 'react-router-dom'
import './hero.css'

function hero() {
    const redirect = useNavigate()
  return (
    <div className='hero'>
        <div className='hero-content'>
            <h1>Welcome to our store</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
            <button onClick={() => redirect('/products')}>Shop Now</button>
        </div>
    </div>
  )
}

export default hero