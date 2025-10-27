import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'

import './index.css'

import App from './App.jsx'

import About from './page/about.jsx'

import Erropage  from './page/erropage.jsx'

import Products from './page/products.jsx'

import ProductsDetails from './components/products/productsDetails.jsx'

import Cart from './page/cart.jsx'

import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { CartProvider } from './context/CartContext.jsx'


createRoot(document.getElementById('root')).render(

  <StrictMode>

    <CartProvider>

      <BrowserRouter>

        <Routes>

          <Route path="/" element={<App />} />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<Erropage />} />

          <Route path="/products" element={<Products />} />

          <Route path="/products/:id" element={<ProductsDetails />} />

          <Route path="/cart" element={<Cart />} />

        </Routes>

      </BrowserRouter>

    </CartProvider>

  </StrictMode>,

)