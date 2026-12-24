import React from 'react'
import './Card.css'

export const Card = (props) => {
  return (
    <div className='main-box'>
        <div className="heading">{props.title}</div>
        <div className="pic"><img src=".././assets/hero.png" alt="" /></div>
        <div className="content">{props.desc}</div>
    </div>
  )
}
