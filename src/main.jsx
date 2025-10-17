import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import About from './page/about.jsx'
import Erropage  from './page/erropage.jsx'
import Products from './page/products.jsx'
import ProductsDetails from './components/products/productsDetails.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
       <Routes>
       <Route path="/" element={<App />} />
       <Route path="/about" element={<About />} />
       <Route path="*" element={<Erropage />} />
       <Route path="/products" element={<Products />} />
       <Route path="/products/:id" element={<ProductsDetails />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
