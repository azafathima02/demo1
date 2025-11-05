import { useState } from 'react'
import './App.css'
import Login from './pages/login'
import Register from './pages/Register'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
function App() {
  

  return (
    <>
    <Routes>
      <Route path="/" element ={<Login/>}/>
      <Route path="/register" element ={<Register/>}/>
    </Routes>
    </>
  )
}

export default App
