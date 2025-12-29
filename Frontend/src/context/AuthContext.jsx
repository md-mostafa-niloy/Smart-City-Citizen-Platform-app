import React, { createContext, useEffect, useState } from 'react'
import { profilecitzenApi } from '../api/Citizen.api'

export const ContextForAuth = createContext(null)

const AuthContext = ({children}) => {


  const [User, setUser] = useState(null)

  const [loading, setloading] = useState(true)

  const getAuth = async ()=>{ 
    try{
  
      const response = await profilecitzenApi()
      setUser(response.data)
      
    }catch(error){
      setUser(null)
    }finally{
      setloading(false)
    }
    
  }

  useEffect(() => {
    getAuth()
  }, [])
  

  return (
    <ContextForAuth.Provider value={{User,setUser,loading}}>
      {children}
    </ContextForAuth.Provider>
  )
}

export default AuthContext
