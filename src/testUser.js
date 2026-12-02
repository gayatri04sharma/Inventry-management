import User from './models/usermodel.js'
import dotenv from 'dotenv'
import mongoose from 'mongoose'

const result = dotenv.config({
  path: new URL("../.env", import.meta.url)
});

console.log("Dotenv loaded:", !result.error);
console.log("MongoDB URI exists:", Boolean(process.env.MONGO_URI));

const testUser = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)

        const user = await User.create({
            name:"StockFlow Admin",
            email:"Admin@123",
            password:'12345678',
            role:'admin'
        })
        console.log("user created Successfully",user)
    } catch (error) {
        console.log("Error :", error.message)
    }finally{
        await mongoose.disconnect()
    }
}

testUser()