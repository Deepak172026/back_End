import React from 'react'
import NavBar from './Components/NavBar'
import Home from './Pages/Home'
import Student from './Pages/Student'
import About from './Pages/About'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <>
       <NavBar/>
       <Routes >
           <Route path='/' element={<Home/>} />
           <Route path='/student'  element={<Student/>}/>
           <Route  path='/about'  element={<About/>}/>
       </Routes>
    </>
  )
}

export default App
