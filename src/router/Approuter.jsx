import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from '../pages/Homepage'
import Main from '../core/Main'
import AboutusPage from '../pages/AboutusPage'

export default function Approuter() {
  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route element={<Main/>}>
            <Route path="/" element={<Homepage/>}/>
            <Route path="/about-us" element={<AboutusPage/>}/>

        </Route>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

 
  
  