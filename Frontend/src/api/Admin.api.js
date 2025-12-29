import axios from 'axios'

export const loginAdmin = async (LoginDetails) =>{

    const response = await axios.post(`${import.meta.env.VITE_BACKEND_URl}/admin/login`,
        {
         email:LoginDetails.Email,
         password:LoginDetails.password
        },{
          withCredentials:true
        }
    )
    return response
}


export const registerAdmin = async (registerDetails) =>{

    const response = await axios.post(`${import.meta.env.VITE_BACKEND_URl}/admin/register`,
        {
         name:registerDetails.name,
         email:registerDetails.email,
         phone:registerDetails.phone,
         password:registerDetails.password,
        },{
         withCredentials:true
        }
    )
    return response
}

export const profileAdminApi = async ()=>{
    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/admin/profile`,
        {
            withCredentials:true,
        }
    )

    return  response
}

export const showAllNewAdminsApi = async ()=>{
    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URl}/admin/new-admins`,
        {
            withCredentials:true,
        }
    )
 
    return  response
}

export const verifyAdminsApi = async ({id,department})=>{
    const response = await axios.put(`${import.meta.env.VITE_BACKEND_URl}/admin/verified`,
        {
       id,
       department
        },
        {
            withCredentials:true,
        }
    )
    return  response
}