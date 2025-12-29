export const logger = (req,_,next) =>{
    console.log(`[${new Date().toISOString()}] ➜ ${req.method} ${req.originalUrl}`)
    next()
}