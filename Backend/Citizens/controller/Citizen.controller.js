import { validationResult } from "express-validator"
import CitizenModel from "../model/Citizen.model.js";
import { CreateCitizen } from "../services/CreateCitizen.service.js";
import BalcKListModel from "../model/blacklistToken.model.js";
import chatModel from "../model/Chat.model.js";

export const CitizenRegisterController = async (req,res,next)=>{

    const errors = validationResult(req)

    if(!errors.isEmpty()){
       return res.status(400).json({error:errors.array()})
    }
        try{

            const {name,email,password,phone,dateOfBirth,address} = req.body;
            
            const Alreadyregister = await CitizenModel.findOne({email})
            
            if(Alreadyregister){
                return res.status(400).json({message:'Citizen is already registed'})
            }

            const HashPassword = await CitizenModel.HashPassword(password)
            
            const Citizen = await CreateCitizen(
                {
                    name,
                    email,
                    password:HashPassword,
                    phone,
                    dateOfBirth,
                    address
                }
            ) 
            
            const token = await Citizen.GetToken()

            const CitizenObje = await Citizen.toObject()
            delete CitizenObje.password

            res.cookie("token",token,{
                httpOnly:true,
                secure:true,
                sameSite:"strict"
            })

            res.status(201).json({Citizen:CitizenObje})

        }catch(error){
          return res.status(500).json({message:error.message})
        }
}

export const CitizenLoginController = async (req,res,next)=>{

    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({error:errors.array()})
    }

    try{

        const {email,password} = req.body;

        const  Citizen =  await CitizenModel.findOne({email}).select("+password")

        if(!Citizen){
            return res.status(400).json({message:"email or password is wrong"})
        }
         
         const rightPassword = await Citizen.comparePassword(password)
         

        if(!rightPassword){
           return res.status(400).json({message:"email or password is wrong"})
        }
        
        const token = await Citizen.GetToken()

        const CitizenObj = await Citizen.toObject()
        delete CitizenObj.password

         
        res.cookie('token',token,{
            httpOnly:true,
            secure:true,
            sameSite:'strict'
        })

         res.status(200).json(CitizenObj)

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

export const CitizenProfilecontroller = async (req,res,next)=>{
    return res.status(200).json(req.Citizen)
}

export const CitizenLogoutController = async (req,res,next)=>{
    try{

        const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];

        await BalcKListModel.create({token})

        res.clearCookie("token")
        res.status(200).json({message:"logout"})

    }catch(error){
        res.status(500).json({message:error.message})
    }
}

export const GetCitizenController = async (req,res,next)=>{
    try{

        const {id} = req.params
       const citizen = await CitizenModel.findById({_id:id})
      
       if(!citizen){
        return req.status(400).json({message:'citizen not found'})
       }

       const citizenObj = citizen.toObject()
       delete citizenObj.password

       res.status(200).json(citizenObj)

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

export const GetAllCitizenController = async (req,res,next)=>{
    try{
    
        const allCitizens = await CitizenModel.find()

        res.status(200).json({allCitizens})

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

export const MakeChatController = async (req,res,next)=>{
    try{

        const {currentUser,secondUser} = req.body

        const chat = await chatModel.create({
            users: [currentUser._id, secondUser._id]
        });

      
        const populatedChat = await chatModel.findById(chat._id).populate('users');

        res.status(200).json(populatedChat);
    }catch(error){
        console.log(error.message)
        res.status(500).json({message:error.message})
    }

}

export const getAllChatController = async (req,res,next)=>{
    try{

    const {id} = req.params

    const chats = await chatModel.find({ users: id }).populate("users");

    const otherUserIds = new Set();

    chats.forEach(chat => {
        chat.users.forEach(user => {
            if (user._id.toString() !== id) {
                otherUserIds.add(user._id.toString());
            }
        });
    });

    res.status(200).json({
        chattedUserIds: Array.from(otherUserIds)
    });


    }catch(error){
        res.status(500).json({message:error.message})
    }
}


export const getChatRoomIdController = async(req,res,next)=>{
    try{
        
        const {currentUser,secondUser} = req.params

        const roomId = await chatModel.findOne({
            users:[currentUser,secondUser]
        })

        const populatedChat = await chatModel.findById(roomId._id).populate('users');

        res.status(200).json(populatedChat)
    }catch(error){
        res.status(500).json({message:error.message})
    }
}