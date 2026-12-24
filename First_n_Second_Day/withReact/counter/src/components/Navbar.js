import React from 'react'

export const Navbar = (props) => {
  return (
    <div>
        <div className="logo">{props.logoText}</div>
        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact Us</li>
        </ul>
    </div>
  )
}
