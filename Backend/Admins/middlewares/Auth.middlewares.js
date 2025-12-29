import Jwt from "jsonwebtoken";
import BalcKListModel from "../models/BlacklistToken.Model.js";
import AdminModel from "../models/Admin.model.js";


export const AuthMiddlewares = async (req,res,next)=>{

    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(401).json({message: "Unauthorized"})
    }

    
    const isBlacklistToken = await BalcKListModel.findOne({token})
    
    if (isBlacklistToken){
        return res.status(401).json({message: "Unauthorized"})
    }
  
    
    try{
        
        const decoded = Jwt.verify(token,process.env.JWT_SECRET)
    
     const admin = await AdminModel.findById(decoded._id)

     if(!admin){
        return res.status(401).json({message:"Unauthorized"})
     }

     const adminObje =  admin.toObject()
     delete adminObje.password

     req.admin = adminObje

     next()
    }catch(error){
        return res.status(500).json({message:error.message})
    }
}