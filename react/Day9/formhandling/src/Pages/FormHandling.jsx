import React, { use, useState } from 'react'

const FormHandling = () => {
    const [mydata, setMyData] = useState({username:"", userage:"", useremail:""})
    const [arrdata, setArrData] = useState([])
    const [editdata, setEditData] = useState(null)
    const handlingChange = (e) =>{
               
          const objectData = {...mydata,[e.target.name]: e.target.value}
          setMyData(objectData)
          
          
    }


    const handlingSubmit = (e) =>{
    e.preventDefault()
        setArrData((p)=> [...p,mydata])
        setMyData({username:"",userage:"", useremail:""})
        alert("Successfully Submitted")
    }

    const handlingEdit = (datas, items) =>{
  
        setMyData(datas)
        setEditData(items)
    }
    const handlingUpdate = (e) =>{
        e.preventDefault();
        setArrData((p)=> [...p].map((e,i)=>i==editdata?{...e,...mydata} : e))
        alert("Updated Sccesssfully")
        setMyData({username:"",userage:"", useremail:""})
        setEditData(null)
    }
    const handlingDelte = (index) =>{
        setArrData((p)=> [...p].filter((e,i)=> i!==index))
        alert("Deleted Successfully")
    }


  return (
    <>

    <form onSubmit={editdata==null?handlingSubmit: handlingUpdate}>
        <input type="text" name='username' placeholder='Enter the name' onChange={handlingChange} value={mydata.username}/>
        <input type="text" name='userage' placeholder='Enter the age' onChange={handlingChange}  value={mydata.userage}/>
        <input type="text" name='useremail' placeholder='Enter the email' onChange={handlingChange} value={mydata.useremail} />
        <input type="submit" value={editdata==null?"Adding":"Update"} />
    </form>
    <div>
        {
            arrdata.length==0?<p>Data Not Found</p> : arrdata.map((e,i)=>(
            <div key={i}>
                <p>{e.username}</p>
                <p>{e.userage}</p>
                <p>{e.useremail}</p>
                <button onClick={()=> handlingEdit(e,i)}>Edit</button>
                <button onClick={()=> handlingDelte(i)}>Delete</button>
            </div>
        ))
        
        }
    </div>
    
    
    </>
  )
}

export default FormHandling
