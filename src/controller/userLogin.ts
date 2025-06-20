import { Request,Response } from "express";
import bcrypt from 'bcrypt'
import { User } from "../model/user";
import jwt from 'jsonwebtoken'

export default async function Login(req:Request,res:Response):Promise<any>{
    const{password,email}=req.body

    const user=await User.findOne({
        email:email
    })

    if(!user){
        return res.status(404).json({Error:"Email or password incorrect"})
    }

    const existUser= await bcrypt.compare(password,user.password)
    if(!existUser){
        return res.status(400).json({Error:"Email or password incorrect"})
    }

    // creating tokens
      const token=jwt.sign(
        {
          id:user.id,
          name:user.name,
          email:user.email
    
        },
          process.env.JWT_KEY as string,
        {
          expiresIn:'2day'
        }
      )

    res.status(200).json({Message:'Login successfully',token})

}