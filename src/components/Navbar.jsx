import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
     <div className="flex items-center justify-center bg-gray-300 ">
      <div className="flex items-center justify-between w-full px-6 py-4">
        <h1>flower</h1>

        <ul className='flex gap-4 text-gray-700 font-medium'>
          <li className='text-sm md:text-lg lg:text-2xl cursor-pointer hover:text-blue-500 transition'><Link to='/'>Home</Link></li>
          <li className='text-sm md:text-lg lg:text-2xl cursor-pointer hover:text-blue-500 transition'><Link to='/about'>About</Link></li>
          <li className='text-sm md:text-lg lg:text-2xl cursor-pointer hover:text-blue-500 transition'><Link to='/contact'>Contact</Link></li>
          <li className='text-sm md:text-lg lg:text-2xl cursor-pointer hover:text-blue-500 transition'><Link to='/order'>Order</Link></li>
          <li className="text-sm md:text-lg lg:text-2xl cursor-pointer hover:text-blue-500 transition"><Link to='/service'>Service</Link></li>
        </ul>

      
         
         <div className='flex items-center border rounded-lg px-3 py-2 w-86 bg-white shadow-sm'>
          <i className="fa-solid fa-magnifying-glass text-gray-400 mr-2"></i>
          <input type='text'  placeholder='search here...' className='w-full outline-none text-sm'/>
         </div>

        <div className="flex gap-4">
          <div className="text-sm md:text-lg lg-text-2xl">
           <i className="fa-solid fa-basket-shopping "></i>
          </div>
          <button className='text-sm md:text-lg lg-text-xl rounded-lg px-5 py-1 bg-blue-400 hover:bg-blue-500 text-white shadow'>Login</button>
        </div>
      </div>

    </div>
  )
}

export default Navbar