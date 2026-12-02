
import mongoose from 'mongoose'

// create supplierController 
import Supplier from '../models/supplierModel.js'
import { createSupplierSchema, updateSupplierSchema } from "../validators/supplierValidator.js"

export const createSupplier = async(req,res)=>{
    try {
        const validation = createSupplierSchema.safeParse(req.body)
        if(!validation.success){
            return res.status(400).json({
                success:false,
                message:"Invalid validation",
                errors:validation.error.issues.map((issue)=>({
                 field:issue.path.join("."),
                 message:issue.message
                }))
            })
        }
        const supplierData = validation.data

        const supplier = await Supplier.create(supplierData)

        return res.status(200).json({
            success:true,
            message:"Supplier created Successfully !",
            supplier
        })
    } catch (error) {
        console.error("Create supplier Error",error)

        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
        
    }
}


// get all supplier 

export const getAllSupplier = async(req,res)=>{
    try {
        const supplier = await Supplier.find()
          .sort({createdAt : -1})
      
          return res.status(200).json({
            success:true,
             count : supplier.length,
             supplier,
          })

    } catch (error) {
        console.error("Get All supplier Error",error)
         return res.status(500).json({
            success:false,
            message:"Internal Server Error "
         })
        
    }
}

// get supplier by Id 

export const getSupplierById = async(req,res)=>{
    try {
         const {id} = req.params

         //check valid id object in mongodbID

         if(!mongoose.Types.ObjectId.isValid(id)){
            return res.staus(400).json({
                success:false,
                message:"Invalid supplier ID"
            })
         }
         const supplier = await Supplier.findById(id)

         if(!supplier){
            return res.status(404).json({
                success:false,
                message:"Supplier not found"
            })
         }
         return res.status(200).json({
            success:true,
            supplier,
         })
    } catch (error) {
        console.error("supplier ID error",error)
         return res.status(500).json({
            success:false,
            message:"Internal Server Error"
         })
        
    }
}

//update supplier 

export const updateSupplier = async(req,res)=>{
    try {
        const {id} = req.params

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.staus(400).json({
                success:false,
                message:"invalid Update ID"
            })
        }
         
        const validation = updateSupplierSchema.safeParse(req.body)
        if(!validation.success){
            return res.status(400).json({
                success:false,
                message:"validation Error",
                error:validation.error.issues.map((issue)=>({
                    field:issue.path.join("."),
                    message:issue.message
                }))
            })
        }
        const updateData = validation.data

        const supplier = await Supplier.findById(id)
        if(!supplier){
            return res.status(404).json({
                success:false,
                message:"supplier not found"
            })
        }
        if(!supplier.isActive){
            return res.status(400).json({
                success:false,
                message:"only Inactive supplier can update"
            })
        }

        Object.assign(supplier,updateData)
        await supplier.save()

        return res.status(200).json({
            success:true,
            message:"Supplier updated successfully",
            supplier,
        })
    } catch (error) {
        console.error("Update supplier error", error)
         return res.status(500).json({
            success:false,
            message:"Internal Server Error "
         })
        
    }
}

// delete supplier 

export const deleteSupplier = async(req,res)=>{
    try{
        const {id} = req.params

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid Supplier ID"
            })
        }
        const supplier = await Supplier.findById(id)

        if(!supplier){
            return res.status(404).json({
                success:false,
                message:"Supplier not found"
            })
        }
        if(!supplier.isActive){
            return res.status(400).json({
                success:false,
                message:"supplier is already deactived"
            })
        }
        supplier.isActive = false;
        await supplier.save()

        return res.status(200).json({
            success:true,
            message:"Supplier successfully Deactived",
            supplier
        })

    }catch(error){
        console.error("Supplier Deleted error :",error)
         return res.status(500).json({
            succcess:false,
            message:"Internal Server Error"
         })

    }
}