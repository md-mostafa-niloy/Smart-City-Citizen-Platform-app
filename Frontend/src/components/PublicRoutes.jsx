import React, { useContext } from 'react'
import { AdminContextForAuth } from '../context/AdminAuthContex'
import { ContextForAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

const PublicRoutes = ({children}) => {

    const { Admin, setAdmin } = useContext(AdminContextForAuth)
    const { User, setUser } = useContext(ContextForAuth)

    if(Admin) return <Navigate to={'/admin'}/>
    if(User)  return <Navigate to={'/'}/>

    return children

}

export default PublicRoutes
