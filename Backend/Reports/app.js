import express from 'express'
import cors from "cors"
import morgan from 'morgan'
import { ConnectDB } from './db/db.js'
import ReportRouter from './routers/report.route.js'
import cookieParser from 'cookie-parser'
const app = express()

ConnectDB()

app.use(cors({
    origin:'http://localhost:5173',
    credentials:true,
}))
app.use(morgan("dev"))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.use("/",ReportRouter)

export default app