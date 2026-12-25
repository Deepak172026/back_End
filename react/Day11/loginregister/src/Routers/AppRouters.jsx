
import { Route, Routes } from "react-router-dom";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Dashboard from "../Pages/Dashboard";

const AppRouters = () => {
  return (
      <>
          <Routes>
              
              <Route path="/" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard/>} />
          </Routes>
      
    </>
  );
};

export default AppRouters;