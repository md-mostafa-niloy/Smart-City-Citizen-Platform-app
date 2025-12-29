import { validationResult } from 'express-validator'
import AdminModel from '../models/Admin.model.js'
import { CreatAdmin } from "../services/admin.service.js"
import BalcKListModel from '../models/BlacklistToken.Model.js'

export const adminRegisterController = async (req,res,next) => {

    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array() })
    }

    try {

        const { name, email, password, phone, role, department } = req.body

        const AlreadyRegistrd = await AdminModel.findOne({ email })

        if (AlreadyRegistrd) {
            return res.status(400).json({ message: "Already Registred try to login" })
        }

        const hashPassword = await AdminModel.hashPassword(password)
       
       
        const admin = await CreatAdmin(
            {
                name,
                email,
                password:hashPassword,
                phone,
                role,
                department
            }
        )

        const token = await admin.GetToken()

        const adminObj = admin.toObject()
        delete adminObj.password

        res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict"
        })

        res.status(201).json(adminObj)

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export const adminLoginController = async (req,res,next) =>{

    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({error:errors.array()})
    }

    const {email,password} = req.body;

    const admin = await AdminModel.findOne({email}).select("+password")

    if(!admin){
       return res.status(400).json({message:"email or password is wrong"})
    }
    
    const rightpass = await admin.comparePassword (password)
    
    if(!rightpass){
        return res.status(400).json({message:"email or password is wrong"})
    }

    const token = await admin.GetToken()

    const adminObj = admin.toObject()
    delete adminObj.password

    res.cookie("token",token,{
        httpOnly:true,
        secure:true,
        sameSite:"strict"
    })

    res.status(200).json({admin:adminObj})

}

export const adminProfilecontroller = async (req,res,next)=>{
 return res.status(200).json(req.admin)
}

export const adminLogoutController = async (req,res,next)=>{
    try{
  const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(401).json({message:"Anuthorized"})
    }
    
        await BalcKListModel.create({token})

        res.clearCookie("token")
       
        res.status(200).json({message:"Log out"})

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

export const GetAdminController = async (req,res,next)=>{
    try{

        const {id} = req.params

       const admin = await AdminModel.findById(id)

       if(!admin){
        return req.status(400).json({message:'admin not found'})
       }

       const adminObj = admin.toObject()
       delete adminObj.password

       res.status(200).json(adminObj)

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

export const NewAdminController = async (req,res,next)=>{
    try{

     const newadmins = await AdminModel.find({
        role:"officer"
     })
   
     res.status(200).json(newadmins)

    }catch(error){
        res.status(500).json({message:error.message})
    }
}

export const verifiedAdminController = async (req,res,next)=>{
    try{

        const {id,department} = req.body

        if(!["transport", "health", "sanitation", "electricity", "general"].includes(department)){
            return res.status(400).json({message:"invalid department"})
        }

        if(!id){
            return res.status(400).json({message:'user id missing'})
        }
          
        const verified = await AdminModel.findOneAndUpdate(
            {_id:id},
            {role:'verified',department:department},
            {new:true},
        )

        res.status(200).json(verified)
        
    }catch(error){
        res.status(error).json({message:error.message})
    }
}