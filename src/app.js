import express from 'express'
import cors from 'cors'
import authRoutes from './route/authRoutes.js'
import CategoryRoutes from './route/categoryRoutes.js'
import productRoutes from './route/productRoutes.js'
import Supplier from './route/supplierRoutes.js'

const app = express()

// middleware
app.use(cors())
app.use(express.json())

// test api
app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:'Stock Flow is runing'
    })
})
// Authenciate api 
app.use('/api/auth',authRoutes)
app.use('/api/categories',CategoryRoutes)

// product routes
app.use('/api/products',productRoutes)

// supplier routes
app.use('/api/supplier',Supplier)

export default app