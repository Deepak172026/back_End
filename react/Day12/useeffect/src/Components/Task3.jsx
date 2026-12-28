import React, { useEffect, useState } from 'react';

const Task3 = () => {
    const [timer, setTimer] = useState(0);
    useEffect(() => {
       const timeManagement =  setInterval(() => {
            setTimer((p) => p + 1)
       }, 1000);
        return () => {
            clearInterval(timeManagement)
        }
    },[])
  return (
    <>
          <p>Second: {timer}</p>
    </>
  );
};

export default Task3;