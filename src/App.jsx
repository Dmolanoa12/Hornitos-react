import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Promociones from './components/promociones.jsx'

 



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Promociones/>
    
    </>
  )
}

export default App
