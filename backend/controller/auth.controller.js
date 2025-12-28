import User from '../model/user.model.js'
import bcrypt from 'bcryptjs'
import genToken from '../utils/token.js'

export const signup = async(req,res) =>{
    try{
        const {firstName,lastName,userName,email,password} = req.body
        const exitEmail = await User.findOne({email})

        if( exitEmail){
            return res.status(400).json({message:"equal already exists !"})
        }

        const exitUserName = await User.findOne({userName})
        if(exitUserName){
            return res.status(400).json({message:"username already exits !" })
        }

        if(password.length<8){
            return res.status(400).json({message:"passowrd at list 8 digits !"})

        }

        const hassedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            firstName,
            lastName,
            userName,
            email,
            password:hassedPassword

        })
        const token = await genToken(user._id)
        res.cookie("token", token,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            sameSite: "strict",
            secure: process.env.NODE_ENVIRONMENT==="production" //and ...you can use [..secure:true..] if you use for production.....

        })
        return res.status(201).json(user)

    }catch(error){
        return res.status(500).json({message: "kaushalerror"})
    }
}
export const login = async(req,res) =>{
    try{
        const {email,password} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"user does not exits"})
        }
        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({message:"incorrect password"})
        }
        let token = await genToken(user._id)
        res.cookie("token",token,{
            httpOnly: true,
            maxAge: 7*24*60*60*1000,
            sameSite: "Strict",
            secure:process.env.NODE_ENVIRONMENT === "production"

        })
        return res.status(201).json(user)

    }catch(error){
        console.log(error);
        return res.status(500).json({message:"login error"})



    }
}
export const logout = async(req,res) =>{
    try{
        res.clearCookie("token")
        return res.status(200).json({message:"logout successfully"})

    }catch(error){
        console.log(error);
        return res.status(500).json({message:"logout error"})


    }
}
