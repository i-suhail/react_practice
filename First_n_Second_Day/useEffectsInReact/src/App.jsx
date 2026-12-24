import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { Navbar } from './components/Navbar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [color, setcolor] = useState(0)
  
  // Runs only on every Render
  useEffect(() => {
    alert("Assalamu Alikaum wa Rahmatullahi wa Barakatuhu...")
  })
  
  // Runs only on First Render
  useEffect(() => {
    alert("Assalamu Alikaum")
  }, [])
  
  // Runs when certain values changed
  useEffect(() => {
    alert("The Count has been Changed...")
    setcolor(color + 1)
  }, [count])
  
  // Runs when certain values changed
  useEffect(() => {
    alert("The Color has been Changed...")
  }, [color])
  return (
    <>
      <Navbar color={"Skyblue" + " green"}/>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
        </div>
        <button className="counter" onClick={() => setCount((count) => count + 1)}>
          Count is {count}
        </button>
      </section>
      
    </>
  )
}

export default App
