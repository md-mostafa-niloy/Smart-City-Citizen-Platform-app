import "dotenv/config"
import http from 'http'
import app from './app.js'

const PORT = process.env.PORT

const server = http.createServer(app)



server.listen(PORT,()=>{
    console.log(`Report server is runing http://localhost:${PORT}`)
})