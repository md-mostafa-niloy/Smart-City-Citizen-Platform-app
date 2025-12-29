import morgan from "morgan";
import cors from 'cors'
import express from "express";
import CitizenRouter from "./routers/Citizen.route.js";
import cookieParser from "cookie-parser";
import { ConnectDB } from "./db/db.js";

ConnectDB()
const app = express()
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
app.use(morgan("dev"))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use("/",CitizenRouter)


export default app;