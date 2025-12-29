import React, { useContext } from 'react'
import { AdminContextForAuth } from '../context/AdminAuthContex'
import { Navigate } from 'react-router-dom'

const AdminRoutes = ({children}) => {
    const {Admin,setAdmin,loading} = useContext(AdminContextForAuth)

    if(loading){
     return <div>loding....</div>
    }

  

   return Admin?children:<Navigate to={"/singin"}/>
}

export default AdminRoutes
