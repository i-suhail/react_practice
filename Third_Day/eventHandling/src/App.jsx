import {useState } from 'react'
import './App.css'

function App() {
  
  // const [name, setName] = useState("Furqan")
  const [form, setForm] = useState({})
  // const [form, setForm] = useState({name:"",email:""})
  const handleOver = () => {(
    alert('I have been Hovered by Mouse...')
  )}

  const handleClick = () => {
    alert('The Button has been clicked by the user...')
  }

  // const handleChange = (e) => {
  //   setName(e.target.value)
  // }
  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  return (
    <>
    <div className="main">
      <div className="box" onMouseOver={handleOver}>I am a red BOX...</div>
      <button onClick={handleClick}>Click Me</button>
      <input type="text" name="name" value={form.name?form.name:""} onChange={handleChange} />
      <input type="email" name="email" value={form.email?form.email:""} onChange={handleChange} />
    </div>
    </>
  )
}

export default App
