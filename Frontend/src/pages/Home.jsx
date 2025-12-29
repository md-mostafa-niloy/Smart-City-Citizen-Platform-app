import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { ContextForAuth } from '../context/AuthContext'
import { motion } from "framer-motion"
import { CreateReportApi, GetPendingReportsApi, GetprogressReportsApi, GetresolvedReportsApi } from '../api/Report.api'
import { allCitizenApi, GetallChatsApi, getRomeidApi, makeChatRoomApi } from '../api/Citizen.api'
import socket from '../socket/socket'

const Home = () => {

  const { User } = useContext(ContextForAuth)

  const [AddRportSection, setAddRportSection] = useState(false)

  const [ReportsDetails, setReportsDetails] = useState({
    title:"",
    description:"",
  })

  const SubmitRportHandler = async (e)=>{
    e.preventDefault()

    try{

    const response = await CreateReportApi({
      title:ReportsDetails.title,
      description:ReportsDetails.description,
      role:"Citizen"
    })
      
     setReportsDetails({
      ...ReportsDetails,title:"",description:"",
     })
      
    }catch(error){
      console.error(error)
    }
  }

  const [UserReports, setUserReports] = useState({
    Pending: [],
    Progress: [],
    Resolved: [],
  });
  
  const getUserreportPending = async () => {
    try {
      const response = await GetPendingReportsApi();
      setUserReports(prev => ({
        ...prev,
        Pending: response?.data,
      }));
    } catch (error) {
      setUserReports(p =>({
        ...p,Pending:[]
      }))
      
    }
  };
  
  const getUserreportProgress = async () => {
    try {
      const response = await GetprogressReportsApi();
      setUserReports(prev => ({
        ...prev,
        Progress: response?.data,
      }));
    } catch (error) {
      setUserReports(p =>({
        ...p,Progress:[]
      }))
      
    }
  };
  
  const getUserreportResolved = async () => {
    try {
      const response = await GetresolvedReportsApi();
      setUserReports(prev => ({
        ...prev,
        Resolved: response?.data,
      }));
    } catch (error) {
      setUserReports(p =>({
        ...p,Resolved:[]
      }))
   
    }
  };
  
 useEffect(() => {
  getUserreportResolved()
  getUserreportProgress()
   getUserreportPending()
 }, [])
 
 const [SeeOpneReport, setSeeOpneReport] = useState({
  head:"",
  Report:[]
 })

 const [AllCitizen, setAllCitizen] = useState([])

 const getAllcitizens = async ()=>{
  try{

    const response = await allCitizenApi()
     
    setAllCitizen(response.data.allCitizens)
   
  }catch(error){
    console.error(error)
  }
 }

 useEffect(() => {
getAllcitizens()
 }, [])
 


 const makeChatRoom = async(secondUser)=>{
  try{

    const response = await makeChatRoomApi({currentUser:User,secondUser:secondUser})


  }catch(error){
    console.log(error)
  }
 }

const [inChat, setinChat] = useState([])

 const chackUserChat = async()=>{
  try{

    const response = await GetallChatsApi(User._id)

  
       setinChat(response.data.chattedUserIds
       )
  }catch(error){
    console.log(error)
  }
 }

 useEffect(() => {
   chackUserChat()
 }, [])

 
 const [ChatRoomid, setChatRoomid] = useState()
 const [ChatRoomOn, setChatRoomOn] = useState(false)
 const [roomId, setroomId] = useState()

 const getRoomeid = async (secondUser)=>{
  try{

    const response = await getRomeidApi({currentUser:User._id,secondUser:secondUser._id})

    setChatRoomid(response.data)
    setroomId(response.data._id)
  }catch(error){
    console.log(error)
  }
 }

 const [messages, setMessages] = useState([]);
 const [input, setInput] = useState('');

 useEffect(() => {
     socket.emit('joinRoom', roomId);

     const handleNewMessage = ({message,userId}) => {
         setMessages((prev) => [...prev, {message,userId}]);
        
     };

     socket.on('newMessage', handleNewMessage);

     return () => {
         socket.off('newMessage', handleNewMessage);
     };
 }, [roomId]);

 const sendMessage = () => {
     if (input.trim()) {
         socket.emit('sendMessage', { roomId, message: input, userId: User._id });
         setInput('');
     }
 };
  
 
 
  return (
    <div className='h-screen w-screen bg-gray-300 flex justify-center items-center'>
      <div className='h-[90%] w-[90%] bg-sky-100 flex'>
        <Navbar />

        <div className='left h-[90%] w-[66%] bg-zinc-100 rounded-t-4xl mt-[5%]'>

          <div className=' h-25 flex justify-between items-center'>
            <span className="text-xl font-semibold ml-5">
              {new Date().toLocaleDateString("en-US", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>

            <div>
              <div className='flex mr-5 items-center gap-1'>
                <img src="/defaultuser.webp" alt="" className='h-10 w-10 rounded-full' />
                <h2 className='text-xl font-bold'>{User.name}</h2>
              </div>
            </div>
          </div>

          <div className=' h-[85%] w-[90%] mx-auto '>
            <div className='w-full h-[50%] flex flex-wrap gap-x-[6%] gap-y-[10%]'>
              <div
              onClick={() => {
                setAddRportSection(true)
                setSeeOpneReport({
                  ...SeeOpneReport,head:'',Report:[]
                })
              }}
              className=' cursor-pointer relative w-40 flex justify-center items-center h-40 bg-white shadow-2xl  rounded-full overflow-hidden'>
                <motion.div
                 initial={{top:'-70px',left:'-70px'}}
                 animate={{top:AddRportSection?"0px":"-70px",left:AddRportSection?"0px":"-70px",}}
                className='absolute bg-green-600 h-40 w-40 z-2 rounded-full top-[-70px] left-[-70px]'></motion.div>
                   <span className={`${AddRportSection?"text-white":"text-black"} z-5 text-xl font-bold`}>Add Report</span>
              </div>

              <div
              onClick={()=>{
                setAddRportSection(false)
                setSeeOpneReport({
                  ...SeeOpneReport,head:"Pending",Report:UserReports.Pending
                })
              }}
              className=' cursor-pointer relative w-40 flex justify-center items-center h-40 bg-white shadow-2xl  rounded-full overflow-hidden'>
                <motion.div
                initial={{top:'-70px',left:'-70px'}}
                animate={{top:SeeOpneReport.head === "Pending"?"0px":"-70px",left:SeeOpneReport.head === "Pending"?"0px":"-70px",}}
                className='absolute bg-sky-600 h-40 w-40 z-2 rounded-full top-[-70px] left-[-70px]'></motion.div>
                <span className=' absolute top-6 left-8 rotate-40 text-4xl font-semibold z-5 text-white '>{UserReports.Pending?.length}</span>
                <span className={`${SeeOpneReport.head === "Pending"?"text-white":"text-black"} z-5 text-xl font-bold`}>Pending Report</span>
              </div>

              <div
               onClick={()=>{
                setAddRportSection(false)
                setSeeOpneReport({
                  ...SeeOpneReport,head:"Progress",Report:UserReports.Progress
                })
              }}
              className=' cursor-pointer relative w-40 flex justify-center items-center h-40 bg-white shadow-2xl  rounded-full overflow-hidden'>
                <motion.div
                initial={{top:'-70px',left:'-70px'}}
                animate={{top:SeeOpneReport.head === "Progress"?"0px":"-70px",left:SeeOpneReport.head === "Progress"?"0px":"-70px",}}
                className='absolute bg-blue-600 h-40 w-40 z-2 rounded-full top-[-70px] left-[-70px]'></motion.div>
                <span className=' absolute top-6 left-8 rotate-40 text-4xl font-semibold z-5 text-white '>{UserReports.Progress?.length}</span>
                <span className={`${SeeOpneReport.head === "Progress"?"text-white":"text-black"} z-5 text-xl font-bold`}>Progress Report</span>
              </div>

              <div 
               onClick={()=>{
                setAddRportSection(false)
                setSeeOpneReport({
                  ...SeeOpneReport,head:"Resolved",Report:UserReports.Resolved
                })
              }}
              className=' cursor-pointer relative w-40 flex justify-center items-center h-40 bg-white shadow-2xl  rounded-full overflow-hidden'>
                <motion.div
                initial={{top:'-70px',left:'-70px'}}
                animate={{top:SeeOpneReport.head === "Resolved"?"0px":"-70px",left:SeeOpneReport.head === "Resolved"?"0px":"-70px",}}
                className='absolute  bg-green-600 h-40 w-40 z-2 rounded-full top-[-70px] left-[-70px]'></motion.div>
                <span className=' absolute top-6 left-8 rotate-40 text-4xl font-semibold z-5 text-white '>{UserReports.Resolved?.length}</span>
                <span className={`${SeeOpneReport.head === "Resolved"?"text-white":"text-black"} z-5 text-xl font-bold`}>Resolved Report</span>
              </div>
            </div>

          </div>

        </div>


        <div className='relative right h-[90%] w-[26%]  mt-[5%]'>
          <div className='h-15  w-full border-b-4 border-gray-300 flex justify-center items-center'>
            <span className='text-xl font-bold text-gray-500'>Message</span>
          </div>
          <div className="message">
            <ul>
              {Array.isArray(AllCitizen) && AllCitizen.map((citizen)=>(
                <li key={citizen._id} className=' ml-8 flex items-center gap-5 mt-5 py-2 border-b-1 '>
                <img src="/defaultuser.webp" alt="" className='h-10 w-10 rounded-full bg-gray-200' />
                <div className='w-[70%]'>
                  <div className='font-bold  '>{citizen.name}</div>
                  <div className='text-xs'>hey i am using smart city app</div>
                </div>
                {inChat.includes(citizen._id) ?(
                  <button
                  onClick={()=>{
                    setChatRoomOn(true)
                    getRoomeid(citizen)}}
                  className=' group overflow-hidden  hover:border-2  relative h-10 w-35 bg-white cursor-pointer rounded-3xl  mt-4 mr-2 font-bold text-lg'>
                <span
                  className='z-2 absolute top-1.5 left-1.5 text-black group-hover:text-white text-xl'>
                  Chat
                </span>
                <div className='bg-blue-600 h-50 w-35 rounded-full absolute top-15 group-hover:top-[-75px] left-0  transition-all duration-500'></div>

              </button>
                  ):(
                    <button
                    onClick={()=>makeChatRoom(citizen)}
                    className=' group overflow-hidden  hover:border-2  relative h-10 w-35 bg-white cursor-pointer rounded-3xl  mt-4 mr-2 font-bold text-lg'>
                  <span
                    className='z-2 absolute top-1.5 left-1.5 text-black group-hover:text-white text-xl'>
                    Message
                  </span>
                  <div className='bg-blue-600 h-50 w-35 rounded-full absolute top-15 group-hover:top-[-75px] left-0  transition-all duration-500'></div>
  
                </button>
                  )}
              </li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={AddRportSection ? { scale: 1, opacity: 1, display: "block" } : { scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ display: AddRportSection ? "block" : "none" }}
            className='z-10 absolute text-black top-0 left-0 h-full w-full bg-white rounded-t-3xl'>
            <button
              className="flex items-center gap-2 mt-4  text-black px-3 py-1 rounded transition"
              onClick={() => setAddRportSection(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <h3 className=' font-bold mt-10 ml-30 text-2xl '>Add Report</h3>
            <form onSubmit={SubmitRportHandler} >

              <input
              value={ReportsDetails.title}
              onChange={(e)=>{
                setReportsDetails({
                  ...ReportsDetails,title:(e.target.value)
                })
              
              }}
              type="text" placeholder='Title' className='h-10 w-[80%] bg-gray-200 rounded-2xl mt-10 ml-9 outline-none px-5' />

              <textarea
              value={ReportsDetails.description}
                 onChange={(e)=>{
                  setReportsDetails({
                    ...ReportsDetails,description:(e.target.value)
                  })
                
                }}
              placeholder='Description' className=' outline-none resize-none bg-gray-200 rounded-2xl p-2  mt-2 ml-9 w-[80%] h-40'></textarea>

              <button
                onClick={() => {
                  setAddRportSection(false)
                }}
                type='submit' className=' group overflow-hidden  hover:border-2 ml-17 relative h-12 w-60 bg-black cursor-pointer rounded-3xl  mt-7 font-bold text-lg'>
                <span
                  className='z-2 absolute top-2 left-22 text-white'>
                  Submit
                </span>
                <div className='bg-blue-600 h-50 w-60 rounded-full absolute top-15 group-hover:top-[-75px] left-0  transition-all duration-300'></div>

              </button>

            </form>
          </motion.div>

          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={SeeOpneReport.head.length >0 ? { scale: 1, opacity: 1, display: "block" } : { scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ display: SeeOpneReport.head.length >0 ? "block" : "none" }}
            className='z-10 absolute text-black top-0 left-0 h-full w-full bg-white rounded-t-3xl'>
            <button
              className="flex items-center gap-2 mt-4  text-black px-3 py-1 rounded transition"
              onClick={() => {
                setSeeOpneReport({
                  ...SeeOpneReport,head:'',Report:[]
                })
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <h3 className=' font-bold mt-10 ml-30 text-2xl '>{SeeOpneReport.head}</h3>
            <div className='h-[79%] w-full mt-5'>
              <ul>
                {SeeOpneReport.Report?.length>0?(
                SeeOpneReport.Report.map((report)=>(
                  <li key={report._id} className='h-fit w-[98%] mx-auto mt-1.5 shadow bg-white p-2 border-1 border-gray-300'>
                  <span className='font-bold text-xl'>{report.title}</span>
                  <p className='p-1 font-semibold'>{report.description}</p>
                </li>
                ))
              ):(
                <p className='text-4xl text-gray-400 font-semibold ml-4 pt-30'>No {SeeOpneReport.head} Reports</p>
              )}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={ChatRoomOn ? { scale: 1, opacity: 1, display: "block" } : { scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ display: ChatRoomOn ? "block" : "none" }}
            className='z-10 absolute text-black top-0 left-0 h-full w-full bg-white rounded-t-3xl'>
            <button
              className="flex items-center gap-2 mt-4  text-black px-3 py-1 rounded transition"
              onClick={() => {
                setChatRoomOn(false)
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <h4>{ChatRoomid?.users?.map((user)=>(
              <span className={`w-full text-center h-10 ml-10 font-semibold text-xl ${User._id=== user._id?"hidden":""}`} key={user._id}>{user.name}</span>
            ))}</h4>
            <div className='h-[79%] w-full mt-5'>
              <ul className='h-[92%] w-[95%]  mx-auto rounded-t-3xl bg-gray-200 overflow-y-scroll [scrollbar-width:none]'>
              {messages.map((msg, idx) => (
                    <li key={idx}
                    className={` rounded-2xl mx-4 mb-2  ${msg.userId === User._id?"text-end":"text-start" }`}>
                     <span className='bg-white py-1 px-4 rounded-2xl mt-2'>{msg.message}</span>
                      </li>
                ))}
              </ul>
              <div className='flex justify-center items-center m-6 gap-4'>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message"
                className='bg-gray-200 w-60 h-10 px-2 rounded-2xl ml-1 '
                />
            <button
                    onClick={sendMessage}
                    className=' group overflow-hidden  hover:border-2  relative h-10 w-18 bg-white cursor-pointer rounded-3xl  mr-2 font-bold text-lg'>
                  <span
                    className='z-2 absolute top-1.5 left-1.5 text-black group-hover:text-white text-xl'>
                    Send
                  </span>
                  <div className='bg-blue-600 h-40 w-18 rounded-full absolute top-15 group-hover:top-[-75px] left-0  transition-all duration-500'></div>
  
                </button>
                      </div>
            </div>
          </motion.div>


        </div>

      </div>
    </div>
  )
}

export default Home
