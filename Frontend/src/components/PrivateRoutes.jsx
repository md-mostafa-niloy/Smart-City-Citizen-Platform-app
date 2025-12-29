import React, { useContext } from 'react'
import { ContextForAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

const PrivateRoutes = ({children}) => {

   const {User,setUser,loading} = useContext(ContextForAuth)

   if(loading){
    return <div>loding....</div>
   }

  return User?children:<Navigate to={"/singin"}/>
}

export default PrivateRoutes
