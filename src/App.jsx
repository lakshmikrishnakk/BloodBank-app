import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavigationBar from './components/NavigationBar'
import AddDonar from './components/AddDonar'
import ViewAllDonar from './components/ViewAllDonar'
import Home from './components/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='ad' element={<AddDonar/>}/>
      <Route path='vi' element={<ViewAllDonar/>}/>
     </Routes>
     </BrowserRouter>
      
     
    </>
  )
}

export default App
