import mongoose from "mongoose";

export const ConnectDB =  ()=>{
    try{

     mongoose.connect(process.env.MONGO_URL)
     console.log("Conected to DB")
           
    }catch(error){
        console.log(error)
    }
}