import Jwt from "jsonwebtoken";
import CitizenModel from "../model/Citizen.model.js";
import BalcKListModel from "../model/blacklistToken.model.js";



export const AuthMiddleware = async (req,res,next) => {
    
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
    
    if(!token){
        return res.status(401).json({message:'Unauthorized'})
    }

    const blacklistToken = await BalcKListModel.findOne({token:token})
     
    if(blacklistToken){
        return res.status(401).json({message:'Unauthorized'})
    }

    try{

        const decoded = await Jwt.verify(token,process.env.JWT_SECRET)

        const Citizen = await CitizenModel.findById(decoded._id)
        
        if(!Citizen){
            return res.status(401).json({message:'Unauthorized'})
        }
         
        const CitizenObj = Citizen.toObject()
        delete CitizenObj.password

        req.Citizen = CitizenObj
        
          return next()
    }catch(error){
        res.status(500).json({message:error.message})
    }
}