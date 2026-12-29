import { useState, useEffect } from 'react'
import './App.css'
import {Card} from './components/Card.jsx'

function App() {
  // const jsonData = ["https://jsonplaceholder.typicode.com/posts"]
  const [data, setdata] = useState([])

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res)=>res.json())
    .then((result)=>setdata(result));
  }, [])
  return (
      <div className="main">
        <div className="CARD-GRIDS">
          {data.map((item)=>(
            <Card 
              key={item.id}
              userId={item.userId}
              id={item.id}
              title={item.title}
              body={item.body}
            />
          ))}
        </div>
      </div>
  )
}

export default App
