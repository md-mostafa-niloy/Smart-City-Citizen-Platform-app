import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import SingInPage from '../pages/SingInPage'
import AdminSinginPage from '../pages/AdminSinginPage'
import PrivateRoutes from '../components/PrivateRoutes'
import AdminRoutes from '../components/AdminRoutes'
import AdminHome from '../pages/AdminHome'
import PublicRoutes from '../components/PublicRoutes'
import Email from '../pages/Email'

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={
                <PrivateRoutes>
                    <Home/>
                </PrivateRoutes>
            }/>
            <Route path='/admin' element={
                <AdminRoutes>
                    <AdminHome/>
                </AdminRoutes>
            }/>
            <Route path="/singin" element={
                <PublicRoutes>
                <SingInPage/>
                </PublicRoutes>
            }/>
            <Route path='/email' element={
                <PrivateRoutes>
                <Email/>
                </PrivateRoutes>
            }/>
            <Route path="/adminsingin" element={
                <PublicRoutes>
                <AdminSinginPage/>
                </PublicRoutes>
            }/>
        </Routes>
    )
}

export default AppRouter
