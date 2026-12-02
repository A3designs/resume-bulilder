
import { Route, Routes } from 'react-router-dom'

import './App.css'
import Header from './Components/Header'
import Allresume from './Pages/Allresume'
import Downloads from './Pages/Downloads'
import Home from './Pages/Home'
import Resumeform from './Pages/Resumeform'
import Resumesteps from './Pages/Resumesteps'
import View from './Pages/View'
import Pnf from './Pages/Pnf'
import { ToastContainer } from 'react-toastify'
function App() {
  

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/steps' element={<Resumesteps/>}/>
        <Route path='/form' element={<Resumeform/>}/>
        <Route path='/view/:id' element={<View/>}/>
        <Route path='/all-resumes' element={<Allresume/>}/>
        <Route path='/downloads' element={<Downloads/>}/>
        {/*  redirect to pnf according to invalid url */}
        <Route path='/*' element={<Pnf/>}/>
      </Routes>
      {/* Alert design */}
      <ToastContainer position="top-right" autoClose={3000} theme='colored'/>
    </>
  )
}

export default App
