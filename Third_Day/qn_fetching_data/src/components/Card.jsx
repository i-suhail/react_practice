import React from 'react'
import './Card.css'
export const Card = ({userId, id, title, body}) => {
  return (
    <>
    <div className='container'>
        <div className="top">
            <div className="uid">
                <div className="uid-items head">User_Id</div>
                <div className="uid-items">{userId}</div>
            </div>
            <div className="id">
                <div className="id-items head">Id</div>
                <div className="id-items">{id}</div>
            </div>
        </div>
        <div className="middle">
            <div className="title head">Title</div>
            <div className="title-items">{title}</div>
        </div>
        <div className="bottom">
            <div className="body head">Body</div>
            <div className="body-item">{body}</div>
        </div>
    </div>
    </>
  )
}