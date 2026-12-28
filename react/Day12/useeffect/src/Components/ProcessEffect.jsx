import React, { useEffect, useState } from 'react';

const ProcessEffect = () => {
    const [count, setCount] = useState(0)


    const handlingIncrement = () => {
        setCount((p)=> p+1)
    }
    
    useEffect(() => {
          console.log(count);
          
      },[count])

  return (
      <>
          <p>count:{ count}</p>
          <button onClick={handlingIncrement}>increment</button>
          

      
    </>
  );
};

export default ProcessEffect;