import { useState } from 'react'
//Components
import Navbar from './Navbar.jsx'

//Styling
import './App.css'

function App() {
  let name = "Zelda"

  return (
    <div>
      <Navbar/>
      <h1>Hello, {name}!</h1>
    </div>
  )
}

export default App
