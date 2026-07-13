import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavigationBar from './components/NavigationBar'
import AddDonar from './components/AddDonar'
import ViewAllDonar from './components/ViewAllDonar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddDonar/>
      <ViewAllDonar/>
      
     
    </>
  )
}

export default App
