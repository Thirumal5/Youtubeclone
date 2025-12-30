import React, { useState } from 'react'
import Navbar from './Component/Navbar/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Video from './pages/Video/Video'

export default function App() {
    const[sidebar,Setsidebar]=useState(true)
  return (
    <>
      <Navbar Setsidebar={Setsidebar} />
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar}/>} />
        <Route path='/video/:categoryId/:videoId' element={<Video />} />
      </Routes>
    </>
  )
}
