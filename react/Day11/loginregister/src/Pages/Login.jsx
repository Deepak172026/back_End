import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const Login = () => {
    const navigate = useNavigate()
    const [userData, setUserData] = useState({ useremail: "", userpassword: "" })
    

    const handlingChange = (e) => {
        const objData = { ...userData, [e.target.name]: e.target.value }
        setUserData(objData)
    }
    const handlingSubmit = (e) => {
        e.preventDefault();
        const data = JSON.parse(localStorage.getItem("newdb"));
        const finding = data.find((e) => e.email == userData.useremail && e.password == userData.userpassword)
        if (!finding) {
            alert("please check the password or email incorrect")
            return;
        }
        localStorage.setItem("isData", JSON.stringify(finding))
        navigate("/dashboard")
        

    }


  return (
    <>
          <form onSubmit={handlingSubmit}>
               <input type="text" name='useremail' placeholder='Enter the Email' onChange={handlingChange} value={userData.useremail}  />
              <input type="text" name='userpassword' placeholder='Enter the Password' onChange={handlingChange} value={userData.userpassword} />
              <input type="submit" value={"Login"} />
      </form>
    </>
  );
};

export default Login;