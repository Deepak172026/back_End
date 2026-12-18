import { useState } from "react"

const State = () => {

    const [increment, setIncrement] = useState(0);
     const [show, setShow] =useState(false)

    const incrementHandling = () =>{
            setIncrement((p)=> p+1)
    }
    const decrementHandling = () =>{
           setIncrement((p)=> p-1)
    }
    const reset = () =>{
        setIncrement(0)
    }

    const hideHandling = () =>{
        setShow((p)=> !p)
    }

    
   
   

    
    



  return (
    <>

    <h1> Value: {increment}</h1>
    
    <div className=" flex   gap-10">
        <button onClick={incrementHandling} className="bg-blue-500 p-2  rounded-2xl">Increment</button>
    <button className="bg-red-500 p-2  rounded-2xl" onClick={decrementHandling}>Decrement</button>
    <button className="bg-green-500 p-2  rounded-2xl" onClick={reset}>Reset</button>
    </div>
    


    <div>

   
        <button onClick={hideHandling} className="bg-blue-500 p-2 rounded-2xl">{show ? "Hide": "Show"} </button>
        {

            show && (
                     <h1>Password</h1>
            )
        }
        

    </div>
    </>
  )
}

export default State
