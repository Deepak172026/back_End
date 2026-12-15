import React from 'react'
import productsdata from '../js/productsdata';

const ProductList = () => {
    const datas = productsdata
    console.log(datas);
    
  return (
    <>
    <div className='bg-amber-300 flex gap-3 h-60 p-3 '>
      {
      datas.map((e)=>(
        <div key={e.id} className='bg-white  flex flex-col p-2  w-70 gap-3 '>
               
                <h3>{e.id}</h3>
              
              
                <h4>{e.name}</h4>
              
               
                <h5>{e.price}</h5>
              
         
                <p>{e.rating}</p>
                <button className='bg-orange-400 p-2 rounded-2xl w-20 text-center justify-center items-center'>Buy Now</button>
          
        </div>
      ))
    }

    </div>

    
   
    </>
  )
}

export default ProductList
