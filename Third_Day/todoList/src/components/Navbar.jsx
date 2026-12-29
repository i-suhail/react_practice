import React from 'react'
export const Navbar = () => {
  return (
    <nav className='flex justify-between bg-violet-700 text-white py-2'>
        <div className="logo">
            <span className='cursor-pointer font-bold text-xl mx-8'>uTasks</span>
        </div>
        <ul className='flex gap-5 mx-9'>
            <li className='w-15 cursor-pointer hover:font-bold transition-all duration-200'>Home</li>
            <li className='w-25 cursor-pointer hover:font-bold transition-all duration-200'>Your Task</li>
        </ul>
    </nav>
  )
}
