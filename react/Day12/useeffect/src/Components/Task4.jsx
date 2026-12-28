import React, { useEffect, useState } from 'react';

const Task4 = () => {

    
    useEffect(() => {
        const timer = setTimeout(() => {
            console.log('wait for 3 second');
        }, 3000);
        return () => {
            clearTimeout(timer)
        }
        
    })
  return (
    <>
      <p>See the Output wait 3 second in console</p>
    </>
  );
};

export default Task4;