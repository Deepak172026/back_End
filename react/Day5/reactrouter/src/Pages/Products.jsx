import React from 'react'
import { useNavigate } from 'react-router-dom'

const Products = () => {

    const nav = useNavigate()
  return (
    <>
    <div className="bg-amber-200 h-182 flex flex-col justify-center items-center gap-10">
        <div>
            <h1>Welcome to Products</h1>
        </div>
        <div>
            <button className="bg-blue-400 p-3 rounded-2xl text-center" onClick={(()=> nav("/product/productlist"))}>click to go ProductList</button>
        </div>
    </div>
    </>
  )
}

export default Products
