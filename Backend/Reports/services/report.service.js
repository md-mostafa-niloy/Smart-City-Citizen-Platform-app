import mongoose from "mongoose"
import ReportModel from "../model/report.model.js"


export const createReportService = async (createID,title,description,userInfo,role)=>{

 if(!createID || !title || !description || !role){
    throw new Error("createID title and description are requried")
 }
 if(!userInfo){
   throw new Error('userinfo is missing')
 }

 const report = await ReportModel.create({
    title,
    description,
    createdBy:{
      id:createID,
      role:role,
      username:userInfo.name,
      email:userInfo.email,
    },
 })

 return report

}

export const pendingReportService = async (id)=>{

  if(!id){
    throw new Error("id is missing")
  }

  const pendingReports = await ReportModel.find({
    'createdBy.id': new mongoose.Types.ObjectId(id),
    status:"pending"
  })

  return pendingReports
}

export const progressReportService = async (id)=>{

  if(!id){
    throw new Error("id is missing")
  }

  const progressReports = await ReportModel.find({
    'createdBy.id': new mongoose.Types.ObjectId(id),
    status:"progress"
  })

  return progressReports
}
export const resolvedReportService = async (id)=>{

  if(!id){
    throw new Error("id is missing")
  }

  const resolvedReports = await ReportModel.find({
    'createdBy.id': new mongoose.Types.ObjectId(id),
    status:"resolved"
  })

  return resolvedReports
}

export const updateReportService = async (id,status)=>{

  if(!id){
    throw new Error("id is missing")
  }
  if(!status){
    throw new Error("status is missing")
  }

  const updateReport = await ReportModel.findOneAndUpdate(
    {_id:id},
    {status},
    {new:true},
  )

  return updateReport

}