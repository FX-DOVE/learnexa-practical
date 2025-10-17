import React from 'react'
import Layout from './layout/layout'
import Hero from './components/hero/hero'
import Products  from './components/products/products'



function App() {
  return (
    <Layout>
      <div> <Hero /> </div>
      <div> <Products /> </div>
    </Layout>
  )
}

export default App