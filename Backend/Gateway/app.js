import "dotenv/config"
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import express from 'express'
import { PORT } from "./config/index.js"
import { logger } from "./middlewares/logger.js"
import proxyRouter from "./routers/proxy.route.js"
import { errorHandler } from "./middlewares/errorHandler.js"
import morgan from "morgan";
const app = express()

app.use(helmet())
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true,
}))
app.use(morgan("dev"))
app.use(rateLimit({window:1*60*1000,max:100}))

app.use(logger)

app.use("/",proxyRouter)

app.get("/health",(_,res)=>res.send("Gateway is healthy"))

app.use(errorHandler)

app.listen(PORT,()=>{
    console.log(`Gatway server runing in http://localhost:${PORT}`)
})