import React, { createContext, useEffect, useState } from 'react'
import { profileAdminApi } from '../api/Admin.api'


export const AdminContextForAuth = createContext(null)

const AdminAuthContext = ({children}) => {


  const [Admin, setAdmin] = useState(null)

  const [loading, setloading] = useState(true)

  const getAuth = async ()=>{ 
    try{
  
      const response = await profileAdminApi()
      setAdmin(response.data)
      
    }catch(error){
      setAdmin(null)
    }finally{
      setloading(false)
    }
    
  }

  useEffect(() => {
    getAuth()
  }, [])
  

  return (
    <AdminContextForAuth.Provider value={{Admin,setAdmin,loading}}>
      {children}
    </AdminContextForAuth.Provider>
  )
}

export default AdminAuthContext