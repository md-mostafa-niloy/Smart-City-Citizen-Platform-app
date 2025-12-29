import mongoose from "mongoose";


const reportSchema = new mongoose.Schema({
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    createdBy: {
      id:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
      },
      role:{
        type:String,
        enum:['Citizen','Admin'],
        required:true,
      },
      username:{
        type:String,
        required:true,
      },
      email:{
        type:String,
        required:true,
      }
    },
    status: {
      type: String,
      enum: ['pending', 'progress', 'resolved'],
      default: 'pending',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    }
  },{timestamps:true});


const ReportModel = mongoose.model("report",reportSchema)

export default ReportModel;
  