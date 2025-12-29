import mongoose from "mongoose";

const blacklistSchema = new mongoose.Schema({
    token: {
      type:String,
      required: true,
      unique: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 86400, 
    },
  });

const BalcKListModel = mongoose.model("BlackListToken",blacklistSchema)
export default BalcKListModel;