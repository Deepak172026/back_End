import React, { useState } from 'react'

const FormHandling = () => {
    const [mydata, setMyData] = useState({ username: "", userage: "", useremail: "" })
    const [arrdata, setArrData] = useState([])
    const [editdata, setEditData] = useState(null)
    
    const handlingData = (e) => {
        const objUpdate = { ...mydata, [e.target.name]: e.target.value }
        setMyData(objUpdate)
    }
    const handlingAdd = (e) => {
        e.preventDefault()
        setArrData((p) => [...p, mydata])
        setMyData({username:"", userage:"", useremail:""})
    }
    const handlingEdit = (datas, index) => {
        setMyData(datas)
        setEditData(index)
    }
    const handlingUpdate = (e) => {
        e.preventDefault();
        setArrData((p) => [...p].map((e, i) => i == editdata ? { ...e, ...mydata } : e))
        setMyData({ username: "", userage: "", useremail: "" })
        setEditData(null)
        
    }
    const handlingDelete = (index) => {
        setArrData((p)=>[...p].filter((e,i)=>i!==index))
    }
   
  return (
    <>
          <form>
              <input type="text" name='username' placeholder='Enter the Name' onChange={handlingData} value={mydata.username}/>
               <input type="text" name='userage' placeholder='Enter the Name' onChange={handlingData} value={mydata.userage} />
              <input type="text" name='useremail' placeholder='Enter the Name' onChange={handlingData} value={mydata.useremail} />
              {editdata==null?<button  onClick={handlingAdd} >Adding</button>:<button onClick={handlingUpdate}>updating</button>}
          </form>
          {
              arrdata.map((e, i) => (
                  <div key={i}>
                      <p>{e.username}</p>
                      <p>{e.userage}</p>
                      <p>{e.useremail}</p>
                      <button onClick={()=> handlingEdit(e,i)}>Edit</button>
                      <button onClick={()=>handlingDelete(i)}>Delete</button>
                  </div>
              ))
          }
    </>
  )
}

export default FormHandling