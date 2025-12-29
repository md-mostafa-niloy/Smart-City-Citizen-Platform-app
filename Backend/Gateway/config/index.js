import "dotenv/config"

const required = ['PORT','CITIZENS_SERVER','ADMINS_SERVER','REPORTS_SERVER']
required.forEach((key)=>{
    if(!process.env[key]){
        throw new Error(`missing required env var: ${key}`)
    }
})

export const PORT = process.env.PORT
export const CITIZENS_SERVER = process.env.CITIZENS_SERVER
export const ADMINS_SERVER = process.env.ADMINS_SERVER
export const REPORTS_SERVER = process.env.REPORTS_SERVER