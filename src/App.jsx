import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Add from './pages/Add';
import Edit  from './pages/Edit';
import Error from './pages/Error';
import  View from './pages/View';
import { ToastContainer, toast } from 'react-toastify';

// import './App.css'

function App() {

  return (
    <>
    <ToastContainer />
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<View/>}/>
      <Route path="/add" element={<Add/>}/>
      <Route path="/edit/:id" element={<Edit/>}/>
      {/*Not found page*/}
      <Route path="*" element={<Error/>}/>
      
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App
