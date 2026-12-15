import React from 'react'

const CardsPages = ({p}) => {
  return (
    <>
    <div>
        {
            p.map((e)=>(
               <div key={e.id}>
                <img src={e.image} alt="" />
                <h1>{e.name}</h1>
                 
               </div>

            ))
        }
    </div>
    
    </>
  )
}

export default CardsPages
