import express from"express"
import { ConnectDB } from "./db/db.js"
import AdminRouter from "./routers/admin.route.js"
import cookieParser from "cookie-parser"
import cors from 'cors'
import morgan from "morgan";
const app = express()

ConnectDB()
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
app.use(morgan("dev"))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use("/",AdminRouter)

export default app;