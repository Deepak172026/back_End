import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Products from '../Pages/Products'
import ProductList from '../Pages/ProductList'
import Home from '../Pages/Home'

const AppRouter = () => {
  return (
    <Routes>
        <Route path='/'  element ={<Home/>}  />
        <Route path='/product'  element ={<Products/>}/>
        <Route path='/product/productlist'  element ={<ProductList/>}/>
    </Routes>
  )
}

export default AppRouter
