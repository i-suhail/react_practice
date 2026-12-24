import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [showbtn, setshowbtn] = useState(false)
  const items = ["Apple", "Banana", "Grapes"];
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        {/* ***___LIST RENDERING THROUGH MAPS___*** */}
        <div>
          <h2>Fruit Items</h2>
          <ul>
            {items.map((item,index)=>(
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        {/* {showbtn && <button>This is btn when Truuuuu...</button>} */}
        {showbtn ? <button>This is btn when Truuuuu...</button>:<button>This is btn when Faalse...</button>}
        <button className="counter" onClick={() => setshowbtn(!showbtn)}>
          Toggle upper Buttom
        </button>
      </section>
    </>
  )
}

export default App;
