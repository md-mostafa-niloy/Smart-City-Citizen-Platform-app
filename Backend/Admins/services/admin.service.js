import AdminModel from "../models/Admin.model.js"

export const CreatAdmin = async ({email,password,name,phone,role,department})=>{

    if(!email||!password||!name||!phone){
        throw new Error("email password name and phone number is required")
    }

    const admin  = await AdminModel.create({
        name,
        email,
        phone,
        password,
        role,
        department
    })

    return admin
}