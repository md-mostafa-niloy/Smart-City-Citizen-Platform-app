import axios from 'axios'

export const loginCitizen = async (LoginDetails) =>{

    const response = await axios.post(`${import.meta.env.VITE_BACKEND_URl}/citizen/login`,
        {
         email:LoginDetails.Email,
         password:LoginDetails.password
        },{
            withCredentials:true
        }
    )
    return response
}

export const registerCitizen = async (registerDetails) =>{

    const response = await axios.post(`${import.meta.env.VITE_BACKEND_URl}/citizen/register`,
        {
         name:registerDetails.name,
         email:registerDetails.email,
         phone:registerDetails.phone,
         password:registerDetails.password,
         address:registerDetails.address
        },{
            withCredentials:true
        }
    )
    return response
}

export const profilecitzenApi = async ()=>{
    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/citizen/profile`,
        {
            withCredentials:true,
        }
    )

    return  response
}

export const allCitizenApi = async()=>{
    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/citizen/all-citizens`,
        {
            withCredentials:true,
        }
    )

    return  response
}

export const makeChatRoomApi = async ({currentUser,secondUser})=>{
    const response = await axios.post(`${import.meta.env.VITE_BACKEND_URl}/citizen/make-chat`,
        {
        currentUser,
        secondUser
        }
    )

    return  response
}

export const GetallChatsApi = async (id)=>{
    
    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/citizen/get-all-chats/${id}`,
        {
        id
        }
    )

    return  response
}

export const getRomeidApi = async ({currentUser,secondUser})=>{
    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/citizen/get-chat-room-id/${currentUser}/${secondUser}`)

    return  response
}