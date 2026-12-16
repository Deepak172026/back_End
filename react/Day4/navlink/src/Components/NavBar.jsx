import { Link } from "react-router-dom"

const NavBar = () => {
  return (
    <>
       <div className="bg-blue-500 p-3 flex  gap-10 justify-center  items-center">
          <Link className="bg-white p-2 rounded-2xl flex justify-center items-center" to={"/"} >Home</Link>
          <Link className="bg-white p-2 rounded-2xl flex justify-center items-center" to={"/student"}>Student Detials</Link>
          <Link className="bg-white p-2 rounded-2xl flex justify-center items-center" to={"/about"}>About</Link>

       </div> 
    </>
  )
}

export default NavBar
