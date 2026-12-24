import React from 'react'
import { useEffect } from 'react'
export const Navbar = ({color}) => {

    // Runs when certain values changed
    useEffect(() => {
        alert("The Color has been Changed...")
        // Runs when certain component gets unmounted or removed using dynamically/conditional redering maybe If_Else...
        // return (() => {
        //     alert("The component is unmounted...")
        // })
    }, [color])
    
    return (
        <div>Hi I'm The Navbar Of {color} color...heehehe</div>
    )
}
