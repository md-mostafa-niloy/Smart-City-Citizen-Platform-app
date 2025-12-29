import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthContext from './context/AuthContext.jsx'
import AdminAuthContext from './context/AdminAuthContex.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContext>
    <AdminAuthContext>
    <App />
    </AdminAuthContext>
    </AuthContext>
  </StrictMode>,
)
