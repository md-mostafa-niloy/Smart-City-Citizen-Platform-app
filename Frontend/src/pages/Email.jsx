import React, { useContext } from 'react'
import Navbar from '../components/Navbar'
import 'remixicon/fonts/remixicon.css'
import { ContextForAuth } from '../context/AuthContext'

const Email = () => {

  const {User} = useContext(ContextForAuth)
  return (
    <div className='h-screen w-screen bg-gray-300 flex justify-center items-center'>
     <div className='h-[90%] w-[90%] bg-sky-100 flex'>
      <Navbar/>

      <div className='left h-[90%] w-[50%] bg-gray-200 rounded-t-4xl mt-[5%]'>

         <div className='ml-[5%] h-25 flex items-center'>
           <div>
            <div className='flex mr-5  items-center gap-1'>
              <img src="/defaultuser.webp" alt="" className='h-10 w-10 rounded-full' />
              <div>
              <h2 className='text-xl font-bold'>{User.name}</h2>
              <h3 className='text-xs font-medium'>{User.email}</h3>
              </div>
            </div>
           </div>
         </div>

         <div className='h-[85%] w-[90%] bg-white mx-auto rounded-t-4xl'>
         <div className=' h-[90%] w-[99%] mx-auto overflow-y-scroll [scrollbar-width:none]'>
          <ul className='mt-5 ml-5 '>
            <li className='flex items-center gap-2'>
              <img src="" alt="" className='rounded-full h-10 w-10 bg-gray-400' />
              <div className='w-[75%] h-15  '>
                <div className='font-bold'>Username</div>
                <p className='truncate h-10 w-[98%]'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sed minima voluptatum fugiat aspernatur repudiandae cupiditate cumque inventore aut nobis quis itaque obcaecati consequatur est temporibus esse ullam, unde molestiae ipsum.</p>
              </div>
         <span className='font-semibold'>Date time</span>
            </li>
          </ul>
         </div>
         <div className=' w-full h-[10%] flex justify-center items-center gap-4'>
          <input type="text" className='h-10 w-[80%] px-5 bg-gray-200 rounded-2xl outline-none' />
          <button type='submit' className=' group overflow-hidden  hover:border-2 border-white relative h-10 w-[12%] bg-white cursor-pointer rounded-3xl font-bold text-lg'>      
        <span
        className='z-2 absolute top-1 left-2 group-hover:text-white'>
        <i class="ri-send-plane-line">Send</i>
        </span>
       <div className='bg-black h-50 w-90 rounded-full absolute top-15 group-hover:top-[-75px] left-[-10px]  transition-all duration-300'></div>
      
       </button>
         </div>
         </div>
      </div>

      <div className='right h-[90%] w-[46%]  mt-[5%]'>
        <div className='h-15  w-full border-b-4 border-gray-300 flex justify-center items-center'>
          <span className='text-xl font-bold text-gray-500'>Message</span>
        </div>
        <div className="message flex justify-center items-center h-[90%]">
          <div className='text-5xl font-extrabold text-gray-400'>Nothing to show</div>
        </div>

      </div>
     
     </div>
    </div>
  )
}

export default Email
