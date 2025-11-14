import React from 'react'
import { Fragment } from 'react'
import { Route, Routes } from 'react-router-dom'
import Productlist from './pages/productlist/Productlist'
import Productdetailes from './pages/productlist/cartlist/Productdetailes/Productdetailes'
import Cardlist from './pages/productlist/cartlist/Cardlist'

const App = () => {
  return (
    <Fragment>
      <Routes>
        <Route path='/products' element={<Productlist />} />
        <Route path='/product-detailes/:id' element={<Productdetailes />} />
        <Route path='/cart' element={<Cardlist />} />
      </Routes>
    </Fragment>
  )
}

export default App
