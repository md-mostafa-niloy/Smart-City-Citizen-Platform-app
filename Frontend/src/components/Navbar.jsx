import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import 'remixicon/fonts/remixicon.css'

const Navbar = () => {

  const location = useLocation()

  return (
    <div className='h-full w-[8%] min-w-25 flex flex-col  gap-3 items-center'>

      <div className="relative group">
        <Link 
          to="/"
          className={`text-gray-400 p-2 mt-70 der-1 text-3xl flex justify-center items-center rounded-full ${location.pathname === '/' ? 'bg-black text-white' : ''}`}
        >
          <i className="ri-home-9-line"></i>
        </Link>
        <span className="absolute left-full mt-15 ml-2 top-[75%] -translate-y-1/2 bg-black text-white text-xs px-2 py-1 rounded hidden group-hover:block">
          Home
        </span>
      </div>


    </div>
  )
}

export default Navbar
