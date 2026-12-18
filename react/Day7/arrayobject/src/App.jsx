import React, { useState } from 'react'

const App = () => {

  const [add, setAdd] = useState( [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1499,
    category: "Electronics",
    image: "https://picsum.photos/300/200?random=1",
    description: "High-quality wireless headphones with clear sound."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2499,
    category: "Electronics",
    image: "https://picsum.photos/300/200?random=2",
    description: "Smart watch with fitness tracking and notifications."
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 1999,
    category: "Fashion",
    image: "https://picsum.photos/300/200?random=3",
    description: "Comfortable shoes for running and daily activities."
  },
  {
    id: 4,
    name: "Travel Backpack",
    price: 1299,
    category: "Accessories",
    image: "https://picsum.photos/300/200?random=4",
    description: "Spacious backpack for travel and everyday use."
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 999,
    category: "Electronics",
    image: "https://picsum.photos/300/200?random=5",
    description: "Portable speaker with powerful sound."
  },
  {
    id: 6,
    name: "Men's T-Shirt",
    price: 599,
    category: "Clothing",
    image: "https://picsum.photos/300/200?random=6",
    description: "Stylish cotton t-shirt for everyday wear."
  },
  {
    id: 7,
    name: "Sunglasses",
    price: 799,
    category: "Accessories",
    image: "https://picsum.photos/300/200?random=7",
    description: "Modern sunglasses with UV protection."
  },
  {
    id: 8,
    name: "Laptop",
    price: 45999,
    category: "Electronics",
    image: "https://picsum.photos/300/200?random=8",
    description: "Powerful laptop for work and entertainment."
  },
  {
    id: 9,
    name: "Leather Wallet",
    price: 499,
    category: "Accessories",
    image: "https://picsum.photos/300/200?random=9",
    description: "Premium wallet with multiple card slots."
  },
  {
    id: 10,
    name: "Digital Camera",
    price: 15999,
    category: "Electronics",
    image: "https://picsum.photos/300/200?random=10",
    description: "Digital camera for capturing high-quality photos."
  }
])
   

const addData = () =>{
  setAdd((p)=>[...p, {
  id: 11,
  name: "Gaming Mouse",
  price: 899,
  category: "Electronics",
  image: "https://picsum.photos/300/200?random=11",
  description: "High-performance gaming mouse with RGB lighting."
}])
}


const deleteData = (userid) =>{
    setAdd((p) =>p.filter((e)=>e.id!==userid) )
}




  return (
    <>

    {
      add.map((e)=>(
        <div key={e.id}>
              <img src={e.image} alt="" className='w-60'/>
              <p>{e.name}</p>
              <p>{e.category}</p>
             <button onClick={()=> deleteData(e.id)}>Delete</button>
        </div>
      ))
    }
     <button onClick={addData}>Add</button>
    
    </>
  )
}

export default App
