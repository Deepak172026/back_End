import React, { useEffect, useState } from 'react';

const Task2 = () => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log(count);
        
    })
    const handlingAdd = () => {
        setCount((p)=>p+1)
    }
    
  return (
      <>
          <p>WithOut Dependence:{count}</p>
          <button onClick={handlingAdd}>Add</button>
      
    </>
  );
};

export default Task2;