import React, { useContext, useState } from 'react'
import { useNavigate } from "react-router";
import { motion } from 'framer-motion'
import 'remixicon/fonts/remixicon.css'
import { loginAdmin, registerAdmin } from '../api/Admin.api';
import { AdminContextForAuth } from '../context/AdminAuthContex';

const AdminSinginPage = () => {

  const [isLogin, setisLogin] = useState(true)

  const [showpassword, setshowpassword] = useState(false)
  const [Error, setError] = useState("")
  const [LoginDetails, setLoginDetails] = useState({
    Email: '',
    password: ""
  })

  const navigate = useNavigate()

  const {Admin,setAdmin} = useContext(AdminContextForAuth)

  const HandelSubmit = async (e) => {
    e.preventDefault()
    try {
      
      const response = await loginAdmin(LoginDetails)
      
      setAdmin(response.data)
      setLoginDetails({
        ...LoginDetails,
        Email: "",
        password: "",
      })
      navigate('/admin')
    } catch (error) {
      setAdmin(null)
      setError(error.response.data.message)
      setTimeout(() => {
        setError("")
      }, 4000);
    }

  }

  const [registerDetails, setregisterDetails] = useState({
    name:'',
    email:"",
    password:"",
    phone:"",
  })

  const HandelRegister = async (e)=>{
         e.preventDefault()
        
         try{
 
           const response = await registerAdmin(registerDetails)  
           
           setAdmin(response.data)
           setregisterDetails({
             ...registerDetails,
             name: '',
             email: '',
             password: '',
             phone: '',
           });
           navigate('/admin')
         }catch(error){
          setAdmin(response.data)
           setError(error.response.data.message)
           setTimeout(() => {
             setError("")
           }, 4000);
         }
       }
 
  return (
    <div className='h-screen w-screen  bg-gradient-to-t from-[#f7e7bc] to-[#6badf8] flex justify-center items-center'>
      <div className=' relative bg-[#0d242c]/50  h-[90%] w-[90%]  rounded-4xl flex'>

        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isLogin ? 1 : 0, scale: isLogin ? 1 : 0.8 }}
          transition={{ duration: 1 }}
          className='left w-2/1  h-[100%] text-white'>
          <h1 className="font-bold text-4xl mt-20 ml-16">Hello Sir/Madam</h1>
          <p className="ml-16 mt-2 text-lg text-gray-300">Kindly enter your account details to proceed</p>


          <form className='ml-15' onSubmit={HandelSubmit}>
            <div className=' mt-10 flex-col flex'>
              <label>Email</label>
              <input
                value={LoginDetails.Email}
                onChange={(e) => setLoginDetails({ ...LoginDetails, Email: e.target.value })}
                type="email"
                className='mt-2 h-10 w-90 bg-zinc-200 text-black px-5 rounded-3xl' />
            </div>

            <div className=' mt-5 flex-col flex relative'>
              <label>Password</label>
              <input
                value={LoginDetails.password}
                onChange={(e) => setLoginDetails({ ...LoginDetails, password: e.target.value })}
                type={`${showpassword ? "text" : "password"}`}
                className='mt-2 h-10 w-90 bg-zinc-200 text-black px-5 rounded-3xl' />

              <i
                onClick={() => {
                  setshowpassword(!showpassword)
                }}
                class={` ${showpassword ? "ri-eye-off-line" : "ri-eye-line"} absolute top-9 invert text-2xl  left-82 cursor-pointer`}></i>

            </div>

            <h3 className='mt-2 text-sm font-semibold  flex justify-between w-88  cursor-pointer'>
              <span
                onClick={() => {
                  navigate('/singin')
                }}
                className='text-gray-400 hover:text-white '>Log in as Citizen</span>
              <span className='text-gray-400 hover:text-blue-700'
                onClick={() => setisLogin(false)}
              >Register</span></h3>

            <button type='submit' className=' group overflow-hidden  hover:border-2 relative h-12 w-90 bg-black cursor-pointer rounded-3xl  mt-7 font-bold text-lg'>
              <span
                className='z-2 absolute top-2 left-35'>
                Sing In
              </span>
              <div className='bg-blue-600 h-50 w-90 rounded-full absolute top-15 group-hover:top-[-75px] left-0  transition-all duration-300'></div>

            </button>
            {Error && <h5 className='text-sx text-red-500 w-90 text-center'>{Error}</h5>}
          </form>

        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLogin ? 0 : 1, scale: isLogin ? 0.8 : 1 }}
          transition={{ duration: 1 }}
          className='right w-2/1 h-[100%] text-white flex flex-col items-end'>
          <h1 className='font-bold text-4xl mt-20 mr-15'>Create Accounnt</h1>
          <p className='mr-15 mt-2'>Enter your details here</p>

          <form onSubmit={HandelRegister} className='mr-15'>
        <div className=' mt-2 flex-col flex'>
        <label className='flex justify-between'><span>Name</span><span>Email</span></label>
        <div>
       <input
       value={registerDetails.name}
       onChange={(e)=>
        setregisterDetails({
          ...registerDetails,name:e.target.value
       })
       } 
       type="text" 
       className='mt-2 h-10 w-60 bg-zinc-200 text-black px-5 rounded-3xl' />

       <input 
        value={registerDetails.email}
        onChange={(e)=>
         setregisterDetails({
           ...registerDetails,email:e.target.value
        })
        } 
       type="email" 
       className='mt-2 h-10 w-60 ml-2 bg-zinc-200 text-black px-5 rounded-3xl' />
       </div>
       </div>

        <div className=' mt-2 flex-col flex'>
        <label className='flex justify-between'><span>Phone no</span><span>Password</span></label>
        <div className=' relative'>
       <input
        value={registerDetails.phone}
        onChange={(e)=>
         setregisterDetails({
           ...registerDetails,phone:e.target.value
        })
        } 
       type="tel" 
       className='mt-2 h-10 w-60 bg-zinc-200 text-black px-5 rounded-3xl' />
       <input
        value={registerDetails.password}
        onChange={(e)=>
         setregisterDetails({
           ...registerDetails,password:e.target.value
        })
        } 
        type={`${showpassword?"text":"password"}`}
       className='mt-2 h-10 w-60 ml-2 bg-zinc-200 text-black px-5 rounded-3xl' />
       <i 
      onClick={()=>{
        setshowpassword(!showpassword)
       }}
      class={` ${showpassword?"ri-eye-off-line":"ri-eye-line"} absolute top-3 invert text-2xl  right-2 cursor-pointer`}></i>
       </div>
       </div>
            <h3 className='mt-2 text-sm font-semibold  text-end w-117  cursor-pointer'><span className='text-gray-400 hover:text-blue-700'
              onClick={() => setisLogin(true)}
            >Log in</span></h3>

            <button type='submit' className=' group overflow-hidden  hover:border-2 relative h-12 w-100 ml-12 bg-black  rounded-3xl  mt-3 font-bold text-lg'>
              <span className='z-2 absolute top-2 left-42'>
                Sing up
              </span>
              <div className='bg-green-600 h-50 w-100 rounded-full absolute top-15 group-hover:top-[-75px] left-0  transition-all duration-300'></div>

            </button>

          </form>
        </motion.div>

        <motion.div
          className='  z-5 inverted-radius h-[85%] w-[50%] bg-white absolute top-14  flex justify-center items-center flex-col'
          initial={{ right: 10 }}
          animate={{ rotateY: isLogin ? 0 : 180, ...(isLogin ? { right: 10 } : { left: 10 }), }}
          transition={{ duration: 0.5 }}
        >  <motion.div
          animate={{ rotateY: isLogin ? 0 : 180 }}
          transition={{ duration: 0 }}
        >
            <h3 className='mt-10 font-bold text-4xl'>A Smart City</h3>
            <h4 className='font-semibold text-xl'>Citizens Platform</h4>
          </motion.div>
          <div className={`relative w-94 h-94 overflow-visible mt-10  flex items-center justify-center ${isLogin ? "" : "ml-70"}`}>
            <motion.div className=' absolute top-0 mr-170 w-65'
              animate={{ rotateY: isLogin ? 0 : 180, opacity: isLogin ? "0" : "" }}
              transition={{ delay: 0.3, duration: 0 }}
              style={{
                display: isLogin ? "none" : "block"
              }}
            >Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sequi, officiis nobis? Temporibus rerum voluptatibus similique placeat molestias possimus aliquid qui. Ratione itaque quae at repellendus sequi consequuntur sit optio, ex, corporis possimus pariatur commodi harum, molestiae officia aspernatur placeat fugit.</motion.div>
            <motion.div className='h-90 w-90 absolute bg-black/100 blur-2xl right-[-35px]  top-5 rounded-full'
              style={{
                right: isLogin ? "-35px" : "35px",
                borderRadius: "63% 37% 37% 63% / 44% 37% 63% 54%",
              }}
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
            ></motion.div>
            <motion.div
              className="absolute w-[100%] h-[100%] blob-shape overflow-hidden "
              style={{
                borderRadius: "63% 37% 37% 63% / 44% 37% 63% 54%",
              }}
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <motion.img
                src="/smartcity.webp"
                alt="profile"
                className="z-10 object-cover object-right  h-full scale-110 w-full "
                animate={{
                  rotate: [0, -360],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </motion.div>
          </div>


        </motion.div>


      </div>
    </div>
  )
}

export default AdminSinginPage
