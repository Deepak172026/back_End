import React, { useState } from 'react';

const Dashboard = () => {
    const [showData, setShowData] = useState({})
    const getdata = () => {
        const data = JSON.parse(localStorage.getItem("isData"))
        setShowData(data)
    }

  return (
      <>
          <p>{showData.name}</p>
          <p>{showData.email}</p>
          <button onClick={getdata}>show your details</button>
      
    </>
  );
};

export default Dashboard;