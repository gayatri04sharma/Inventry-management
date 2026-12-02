import { loginSchema, signupSchema } from "../validators/authValidator.js"
import User from '../models/usermodel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const signup =  async(req,res)=>{

   try {
    
     const validation = signupSchema.safeParse(req.body)
     
    if(!validation.success){
        return res.status(400).json({
            success:false,
            message:'Validation Failed',
            error : validation.error.issues.map((issues)=>issues.message)
        })
    }
    const { name , email, password} = validation.data

    // checking exixting user 
    const existingUser = await User.findOne({email})

    if(existingUser){
        return res.status(200).json({
            success:false,
            message:'user already registered'
        })
    }
    // password hashing
    const hashPassword = await bcrypt.hash(password,10)

    // create user 
    const user =  await User.create({
        name , 
        email,
        password:hashPassword,
        role : 'staff'
    })
    // Remove password from response 
    const {password:_,...userData} = user.toObject()
     return res.status(200).json({
        success: true,
        message:"User registered successfully",
        user : userData
     })
   } catch (error) {
    // duplicate email race condidtion 
    if(error.code=== 11000){
        return res.status(409).json({
            success: false,
            message: "Email already Registered"
        })
    }
    console.error("signup Error", error)
    return res.status(500).json({
        success:false,
        message:"Internal Server error"
    })
    
   }
}


// login 
export const login = async(req,res)=>{
    try{
        const validation = loginSchema.safeParse(req.body)

        if(!validation.success){
            return res.status(400).json({
                success:false,
                message:"validation failed",
                errors:validation.error.issues.map((issue)=>issue.message)
            })
        }

        // destructing
        const {email , password}  = validation.data
        // find user 

        const user = await User.findOne({email})

        if(!user){
            return res.status(401).json({
                success:false,
                message:'Invalid Email or password'
            })
        }

        // compare password
        const isPasswordValid = await bcrypt.compare(
            password , user.password
        )
        if(!isPasswordValid){
            return res.status(401).json({
                success:false,
                message: "Invalid email or password"
            })
        }
        // generate JWT 
        const token = jwt.sign({userId : user._id, role:user.role},process.env.JWT_SECRET,{ expiresIn:process.env.JWT_EXPIRES_IN ||"1d"})
    // console.log("Generated token parts length", token.split(".").length)
        // send response 
        return res.status(200).json({
            success:true,
            message:"Login Successful",
            token : token,
            user :{
                id: user._id,
                name: user.name,
                email : user.email,
                role : user.role
            }
        })
    }catch(error){
        console.error("Login Error", error)

        return res.status(500).json({
            success: false,
            message:"Internal Server Error"
        })

    }
}

// get me 

export const getMe = async(req,res)=>{
    try{
    
        const user = await User.findById(req.user.userId)
        .select("-password")
        if(!user){
            return res.status(401).json({
                success: false,
                message: "User not Found",
                
            })
        }

        return res.status(200).json({
            success: true,
            message:"User profile fetch sucessfully",
            user: user,
        })
    }catch(error){
        console.error("Get me Error", error.message)
        return res.status(500).json({
            success:false,
            message:"Internal Server Error "
        })

    }
}
