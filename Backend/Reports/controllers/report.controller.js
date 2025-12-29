import { validationResult } from "express-validator"
import Jwt from "jsonwebtoken";
import { createReportService, pendingReportService, progressReportService, resolvedReportService, updateReportService } from "../services/report.service.js";
import ReportModel from "../model/report.model.js";
import axios from "axios"

export const CreateReportController = async (req, res, next) => {

    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({error:errors.array()})
    }

    try{

        const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
        

        if(!token){
            return res.status(401).json({message:'Unauthorized'})
        }

        const decoded = await Jwt.verify(token,process.env.JWT_SECRET)
        const createID = decoded._id

        const {title,description,role}= req.body

        let userInfo = {}

        if(role === 'Citizen'){
            const response = await axios.get(`${(process.env.GATEWAT_SERVER)}/citizen/get-citizen/${createID}`)
            userInfo = response.data
        }else if(role === 'Admin'){
            const response = await axios.get(`${(process.env.GATEWAT_SERVER)}/admin/get-admin/${createID}`)
            userInfo = response.data
        }

        const report = await createReportService(createID,title,description,userInfo,role)

        res.status(200).json(report)


    }catch(error){
        return res.status(500).json({message:error.message})
    }


}

export const GetAllReportsController = async (req,res,next) =>{
    try{

        const reports = await ReportModel.find()

        const grouped = {
            pending:[],
            progress:[],
            resolved:[],
        }

        for(const report of reports){
            if(report.status === 'pending') grouped.pending.push(report);
            else if (report.status === 'progress') grouped.progress.push(report)
            else if (report.status ===  'resolved') grouped.resolved.push(report)
        }

        res.status(200).json(grouped)

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

export const GetPendingReportsController = async (req,res,next)=>{
    try{

        const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
        

        if(!token){
            return res.status(401).json({message:'Unauthorized'})
        }

        const decoded = await Jwt.verify(token,process.env.JWT_SECRET)
        const id = decoded._id

        const pendingReports = await pendingReportService(id)

        if(!pendingReports){
           return res.status(200).json({message:"you don't have any pending reports"})
        }
        res.status(200).json(pendingReports)

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

export const GetprogressReportsController = async (req,res,next)=>{
    try{

        const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
        

        if(!token){
            return res.status(401).json({message:'Unauthorized'})
        }

        const decoded = await Jwt.verify(token,process.env.JWT_SECRET)
        const id = decoded._id

        const progressReports = await progressReportService(id)

        res.status(200).json(progressReports)

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

export const GetresolvedReportsController = async (req,res,next)=>{
    try{

        const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
        

        if(!token){
            return res.status(401).json({message:'Unauthorized'})
        }

        const decoded = await Jwt.verify(token,process.env.JWT_SECRET)
        const id = decoded._id

        const resolvedReports = await resolvedReportService(id)

        res.status(200).json(resolvedReports)

    }catch(error){
        return res.status(500).json({message:error.message})
    }
}

export const updateReportsStatusController = async (req,res,next)=>{
   
    const {id} = req.params
    
    const {status} = req.body

    if(!['pending','progress','resolved'].includes(status)){
        return res.status(400).json({message:"invalid status value"})
    }

    try{

        const updateReport = await updateReportService(id,status)
        
        res.status(200).json(updateReport)

    }catch(error){
        return res.status(500).json({message:error.message})
    }
 

}