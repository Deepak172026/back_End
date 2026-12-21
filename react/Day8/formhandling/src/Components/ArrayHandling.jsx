import React, { use, useState } from 'react'

const ArrayHandling = () => {

    const [data, setData] =  useState("")
    const [showData, setShowData]  = useState([])
    const [editData, setEditData] = useState(null)

    const dataHadling = () =>{

        setShowData((p) => [...p,data])
        setData("")

    }
   
    const editHandling = (datas, index) =>{
        setEditData(index)
        setData(datas)
    }

    const handlingUpdate = () =>{
        setShowData((p)=>[...p].map((e,i)=> i==editData?data:e))
        setData("")
        setEditData(null)


    }
    const handlingDelete = (index) =>{

      setShowData((p)=> p.filter((e,i)=> i!==index))
    }
    



    
  return (
    <>

    <input type="text"  value={data} onChange={((e) => setData(e.target.value))} />
    {
        editData==null?<button onClick={dataHadling}>Add</button>: <button onClick={handlingUpdate}>update</button>
    }
    {
        showData.map((e,i)=>(
           <ul key={i} >
            <div >
                <li >{e}</li>
                 <button onClick={(()=>editHandling(e,i))}>Edit</button>
                <button  onClick={(()=>handlingDelete(i))} >Delete</button>
               

            </div>
           </ul>
        ))
    }
    
    </>
  )
}

export default ArrayHandling
