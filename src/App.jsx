import { useState } from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Header from './Components/Header'
import Home from './Components/Home'
import Product from './Components/Product'
import Login from './Components/Login'
import EmailSend from './Components/EmailSend'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Header></Header>

      <Routes>
           <Route path='/' element={<Home></Home>}></Route>
            <Route path='/home' element={<Home></Home>}></Route>
             <Route path='/product/*' element={<Product></Product>}></Route>
               <Route path='/login' element={<Login></Login>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
