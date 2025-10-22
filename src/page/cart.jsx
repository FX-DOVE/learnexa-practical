import React from 'react'

import Layout from '../layout/layout'

import { useCart } from '../context/CartContext'

import './cart.css'


function Cart() {

  const { cartItems, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart();


  if (cartItems.length === 0) {

    return (

      <Layout>

        <div className="cart-page">

          <h1>Shopping Cart</h1>

          <div className="empty-cart">

            <p>Your cart is empty</p>

            <a href="/products" className="continue-shopping">Continue Shopping</a>

          </div>

        </div>

      </Layout>

    );

  }


  return (

    <Layout>

      <div className="cart-page">

        <h1>Shopping Cart</h1>

        <div className="cart-content">

          <div className="cart-items">

            {cartItems.map((item) => (

              <div key={item.id} className="cart-item">

                <div className="cart-item-image">

                  <img src={item.image} alt={item.title} />

                </div>

                <div className="cart-item-details">

                  <h3>{item.title}</h3>

                  <p className="cart-item-price">${item.price.toFixed(2)}</p>

                </div>

                <div className="cart-item-actions">

                  <div className="quantity-controls">

                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>

                    <span>{item.quantity}</span>

                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>

                  </div>

                  <p className="item-total">${(item.price * item.quantity).toFixed(2)}</p>

                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>

                </div>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">

              <span>Subtotal</span>

              <span>${getCartTotal().toFixed(2)}</span>

            </div>

            <div className="summary-row">

              <span>Shipping</span>

              <span>Free</span>

            </div>

            <div className="summary-row total">

              <span>Total</span>

              <span>${getCartTotal().toFixed(2)}</span>

            </div>

            <button className="checkout-btn">Proceed to Checkout</button>

            <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>

            <a href="/products" className="continue-shopping">Continue Shopping</a>

          </div>

        </div>

      </div>

    </Layout>

  )

}


export default Cart