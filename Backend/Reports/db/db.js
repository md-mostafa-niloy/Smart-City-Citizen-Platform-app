import mongoose from "mongoose";


export const ConnectDB = async ()=>{
    try{

        await mongoose.connect(process.env.MONGO_URL)
        console.log("Connect to DB ")
    }catch(error){
        console.log(error)
    }
}