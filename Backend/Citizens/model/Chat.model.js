import mongoose from 'mongoose'


const ChatSchema = new mongoose.Schema({
  users:[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Citizen'
    },
  ]
})

const chatModel = mongoose.model("chat",ChatSchema)
export default chatModel