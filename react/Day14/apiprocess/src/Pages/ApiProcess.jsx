import React, { useEffect, useState } from 'react';

const ApiProcess = () => {
    const [showData, setShowData] = useState([])
    const [search, setSearch] = useState("")
    const [cateshow, setCateShow] = useState("")
    const process = async () => {
        try {
            const data = await fetch("https://dummyjson.com/products")
            const changeData = await data.json()
            // console.log(changeData);
            setShowData(changeData.products)  
            // console.log(showData);
            
        } catch(error){
            console.log(error);
            
        }  
    }
    useEffect(() => {
        process()
    }, [])
    
    let copy = [...showData]

    copy = copy.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()))
    
    let filt = copy.map((e, i) => e.category)
    let filtdata = [...new Set(filt)]

    if (cateshow) {
        copy = copy.filter((e)=> e.category == cateshow)
    }
    

  return (
      <>
          <input type="text" onChange={(e) => setSearch(e.target.value)} />
          <select onChange={(e)=> setCateShow(e.target.value)}>
              <option value="">Select Category</option>
              {
                  filtdata.map((e, i) => (
                      <option value={e} key={i}>{e}</option>
                      
                  ))
              }
          </select>
          
          <table>
              <thead>
                  <tr>
                      <th>Product Title</th>
                     <th>Product Price</th>
                      <th>Product Category</th>
                   </tr>
              </thead>
              <tbody>
                  {
                      copy.length == 0? "No Data Found" : copy.map((e, i) => (
                          <tr key={i}>
                              <td>{e.title}</td>
                              <td>{e.price}</td>
                              <td>{e.category }</td>
                          </tr>
                      ))
                  }
              </tbody>
          </table>
          
    </>
  );
};

export default ApiProcess;