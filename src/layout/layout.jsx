import React from 'react'
import Header from '../components/header'

function Layout({children}) {
  return (
    <div>
        <div className='header'>
            <Header />
        </div>
        {children}
    </div>
  )
}

export default Layout