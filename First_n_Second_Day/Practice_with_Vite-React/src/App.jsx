import { useState } from 'react'
import './App.css'
import { Navbar } from './components/Navbar.jsx'
import { Footer } from './components/Footer.jsx'
import { Card } from './components/Card.jsx'

function App() {
  return (
    <>
      <Navbar/>
      <div className="body-content">
        <Card title="Card 1" desc="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eveniet dolorem illo hic magnam inventore obcaecati iure, qui mollitia earum? Aspernatur nobis exercitationem eius dolore sint voluptate accusamus ad sequi dolor?"/>
        <Card title="Card 2" desc="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eveniet dolorem illo hic magnam inventore obcaecati iure, qui mollitia earum? Aspernatur nobis exercitationem eius dolore sint voluptate accusamus ad sequi dolor?"/>
        <Card title="Card 3" desc="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eveniet dolorem illo hic magnam inventore obcaecati iure, qui mollitia earum? Aspernatur nobis exercitationem eius dolore sint voluptate accusamus ad sequi dolor?"/>
      </div>
      
      <Footer/>
    </>
  )
}
export default App
