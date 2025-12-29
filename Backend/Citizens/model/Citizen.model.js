import mongoose from "mongoose";
import Jwt from "jsonwebtoken";
import bcrypt from"bcrypt"

const CitizenShcema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
    },
    address: {
        street: String,
        city: String,
        state: String,
        zipCode: String
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        match: [/^\+?[\d\s-]+$/, 'Please fill a valid phone number']
    },
    dateOfBirth: {
        type: Date
    },
    password:{
        type:String,
        required:true,
        select:false
    }
}, {
    timestamps: true
});


CitizenShcema.methods.GetToken = function(){
    const token = Jwt.sign({_id:this._id},process.env.JWT_SECRET,{expiresIn:'24h'})
    return token
}

CitizenShcema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password,this.password)
}

CitizenShcema.statics.HashPassword = async function (password) {
    return await bcrypt.hash(password,10)
}


const CitizenModel = mongoose.model("Citizen",CitizenShcema)

export default CitizenModel;