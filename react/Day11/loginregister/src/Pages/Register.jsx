import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const Register = () => {
    const navigate = useNavigate()
    const [userData, setUserData] = useState({ username: "", useremail: "", userpassword: "" })
    

    const handlingChange = (e) => {
        const objData = { ...userData, [e.target.name]: e.target.value }
        setUserData(objData)
    }
    const handlingSubmit = (e) => {
        e.preventDefault();
        const getdata = JSON.parse(localStorage.getItem("newdb")) || []
        const obj = { id: Date.now(), name: userData.username, email: userData.useremail, password: userData.userpassword }
        getdata.push(obj)
        localStorage.setItem("newdb", JSON.stringify(getdata))
        alert("Register Successfuly")
        
        navigate("/login")

    }


  return (
    <>
          <form onSubmit={handlingSubmit}>
              <input type="text" name='username' placeholder='Enter the Name' onChange={handlingChange} value={userData.username} />
               <input type="text" name='useremail' placeholder='Enter the Email' onChange={handlingChange} value={userData.useremail}  />
              <input type="text" name='userpassword' placeholder='Enter the Password' onChange={handlingChange} value={userData.userpassword} />
              <input type="submit" value={"Register"} />
      </form>
    </>
  );
};

export default Register;