
import { NextFunction, Request, Response } from 'express';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { User } from '../model/user';

export default async function Register (req:Request,res:Response,next:NextFunction):Promise<any> {
  const{name,email,phone,password}=req.body

  const hash=await bcrypt.hash(password,12) // hashing password
  // checking wether the user exists
  const existUser=await User.findOne({
    email:email
  })

  if(existUser){  
    return res.status(200).json('User esisting in Db')
  }

  const user=await User.create({   // creating new user in db
    name,
    email,
    phone,
    password:hash
  })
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

  res.status(201).json({Message:"Signup successfuly",token:token})


}