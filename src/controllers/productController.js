import mongoose from 'mongoose'
import { createProductSchema, updateProductSchema } from "../validators/productValidator.js"
import Category from '../models/categoryModel.js'
import Product from '../models/productModel.js'
import { success } from "zod"

  // create product
export const createProduct = async(req,res)=>{
    try {
        const validation =  createProductSchema.safeParse(req.body)
        if(!validation.success){
            return res.status(400).json({
                success:false,
                message:'validation failed',
                error : validation.error.issues.map((issue)=>({
                    field:issue.path.join("."),
                    message:issue.message,
                }))
            })
        }
        const {name,sku,description,categoryId,costPrice,sellingPrice,reorderLevel} = validation.data

        if(!mongoose.Types.ObjectId.isValid(categoryId)){
            return res.status(400).json({
                success:false,
                message:"Invalid category ID"
            })
        }

        // check whether category and isactive exist 
         const category = await Category.findOne({
            _id:categoryId,
            isActive : true,
         })
         if(!category){
            return res.status(404).json({
                success:false,
                message:"category not found or inactive"
            })
         }
         // check duplicate sku 
         const existingProduct = await Product.findOne({
            sku : sku.toUpperCase()
         })
         
         if(existingProduct){
            return  res.status(409).json({
                success:false,
                message:"Product sku already exist "
            })
         }
         const product = await Product.create({
            name,
            sku,
            description,
            categoryId,
            costPrice,
            sellingPrice,
            reorderLevel,
         })
          return res.status(200).json({
            success:true,
            message:'Product created SuccessFully',
            product,
          })
        
    } catch (error) {
        console.error("Create product error",error)

        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"product Sku already exist"
            })
        }
        
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
        
    }
}

// get all product 
export const getAllProduct = async (req,res)=>{
    try {
        const product = await Product.findOne()
             .populate("categoryId","name")
             .sort({createdAt: -1})

             return res.status(200).json({
                success:true,
                count: product.length,
                product,
             })
        
    } catch (error) {
        console.error("get all product error",error)

        return res.status(500).json({
            success:false,
            message:"internal server Error "
        })
        
    }
}

// get product by ID 
export  const getProductById = async (req,res)=>{
    try {
        const {id} = req.params

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid Id"
            })
        }
        const product = await Product.findById(id)
                       .populate("categoryId","name")

            if(!product){
                return res.status(404).json({
                    success:false,
                    message:"product not found"
                })
            }           

            return res.status(200).json({
                success:true,
                product,
            })
        
    } catch (error) {
        console.error("get product by id error", error)
         return res.status(500).json({
            success:false,
            message:"Internal Server Error "
         })
        
    }

}

// update product 

export const updateProduct = async(req,res)=>{
     try {
        const {id} = req.params

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success:false,
                message:"invalid Id"
            })
        }

        const validation = updateProductSchema.safeParse(req.body)
        if(!validation.success){
            return res.status(400).json({
                success:false,
                message:"validation failed",
                error : validation.error.issues.map((issue)=>({
                 field : issue.path.join("."),
                 message : issue.message,
                }))
            })
        }
        const updateData = validation.data

        const product = await Product.findById(id)
        console.log("product details :", product)

        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found "
            })
        }
        // check duplicate sku excluding current product 
         if(updateData.sku){
            const existingProduct = await Product.findOne({
                sku:updateData.sku.toUpperCase(),
                _id :{$ne:id}
            })
            if(existingProduct){
               return res.status(409).json({
                success:false,
                message:"product sku already exist"
               })
            }
         }
         console.log("before category validation")
        if(updateData.categoryId !== undefined){
            console.log("inside category validation ")
           
        
        const category = await Category.findOne({
            _id:updateData.categoryId,
            isActive:true
        })
        console.log("category details = >", category)
        

        if(!category){
            return res.status(404).json({
                success:false,
                message:"Category not found"
            })
        }
    }

        
        Object.assign(product,updateData)
         await product.save()

         return res.status(200).json({
            success:true,
            message:"Product updated successfully",
            product,
         })

     } catch (error) {
        console.error("Update product Error",error)
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"product sku already exist"
            })
        }
        return res.status(500).json({
            success:false,
            message:"Internal server Error"
        })
        
     }
}

// delete Product 

export const deleteProduct = async(req,res)=>{
    try {
        const {id} = req.params

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid Id"
            })
        }

        const product = await Product.findById(id)

        if(!product){
            return res.status(404).json({
                success:false,
                message:"Delete Product not found"
            })
        }
        await Product.findByIdAndUpdate(id,{isActive:false})

        return res.status(200).json({
            success:true,
            message:"Product deactivated successfully"
        })
    } catch (error) {
        console.error("Deleted product error",error)
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
        
    }

}