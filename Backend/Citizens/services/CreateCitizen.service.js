import mongoose from "mongoose"
import CitizenModel from "../model/Citizen.model.js"

export const CreateCitizen = async ({
    name,
    email,
    password,
    phone,
    dateOfBirth,
    address
})=>{
 
    if(!name||!email||!password){
        throw new Error("all fildes are rquired")
    }

    const Citizen = await CitizenModel.create({
        name,
        email,
        password,
        phone,
        dateOfBirth,
        address
    })

    return Citizen
}

