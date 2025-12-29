import 'dotenv/config'
import http from"http"
import app from "./app.js"
import { initSocket } from './socket.js'

const PORT = process.env.PORT

const server = http.createServer(app)

const io = initSocket(server)

server.listen(PORT,()=>{
    console.log(`Citizens server runing in http://localhost${PORT}`)
})