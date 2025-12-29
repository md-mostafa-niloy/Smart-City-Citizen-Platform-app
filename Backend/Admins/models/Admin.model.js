import Jwt from "jsonwebtoken";
import bcrypt from "bcrypt"
import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please fill a valid email address"]
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"],
        match: [/^\+?[\d\s-]+$/, "Please fill a valid phone number"]
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ["superadmin", "officer", "verified"],
        default: "officer"
    },
    department: {
        type: String,
        enum: ["transport", "health", "sanitation", "electricity", "general"],
        default: "general"
    },
    lastLogin: {
        type: Date
    }
}, {
    timestamps: true
});

adminSchema.methods.GetToken = async function () {
    const token = Jwt.sign({_id:this._id},process.env.JWT_SECRET,{expiresIn:'24h'})
    return token
}

adminSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password,this.password)
}

adminSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password,10)
}

const AdminModel = mongoose.model("Admin",adminSchema)
export default AdminModel;