import { useState } from 'react'
import {Navbar} from './components/Navbar.jsx'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const handleAdd = () => {
    setTodos([...todos,{todo,isCompleted:false}])
    setTodo("")
  }
  const handleChange =(e)=>{
    setTodo(e.target.value)
  }
  return (
    <>
      <Navbar/>
      <div className="container w-7/8 min-h-[85vh] mx-auto my-5 p-5 bg-violet-200 rounded-xl">
        <div className="addTodo">
          <h2 className='text-lg font-bold'>Add a ToDo</h2>
          <input onChange={handleChange} value={todo} className='my-1 p-1 w-1/2 bg-white outline-0' type="text"/>
          <button onClick={handleAdd} className='bg-violet-800 hover:bg-violet-950 rounded-md mx-6 p-2 py-1 text-white font-bold'>Add</button>
        </div>
        <h2 className='text-lg font-bold'>Your ToDo</h2>
        <div className="todos">
          {todos.map(item=>{
            return <div key={todo} className="todo flex justify-between">
                <div className={item.isCompleted?"":"line-through"}>{item.todo}</div>
                <div className="buttons flex">
                  <button className='bg-violet-800 hover:bg-violet-950 rounded-md mx-1 p-2 py-1 text-white font-bold' onClick={handleEdit}>Edit</button>
                  <button className='bg-violet-800 hover:bg-violet-950 rounded-md mx-1 p-2 py-1 text-white font-bold' onClick={handleDelete}>Delete</button>
                </div>
              </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
