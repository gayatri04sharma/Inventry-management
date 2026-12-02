import Category from "../models/categoryModel.js"
import  { createCategorySchema, updateCategorySchema } from "../validators/categoryValidator.js"

// create category

export const createCategory = async(req,res)=>{
    try {
        const validation = createCategorySchema.safeParse(req.body)
          
        if(!validation.success){
            return res.status(400).json({
                success:false,
                message:"validation failed",
                errors: validation.error.flatten().fieldErrors,
            })
        }

        const {name , description} = validation.data

        const existingCategory = await Category.findOne({
           name: { $regex: `^${name}$`, $options: "i" },
        })

        if(existingCategory){
            return res.status(409).json({
                sucess:false,
                message:"Category already exist"
            })
        }

        const category = await Category.create({name, description})

        return res.status(200).json({
            success:true,
            message:"category created successfully",
            category,
        })

        
    } catch (error) {
        console.error("Create Category Error", error)
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
        
    }
}
// Get all category

export const getAllCategories = async (req,res)=>{
    try {
        const categories = await Category.find().sort({createdAt:-1})

        return res.status(200).json({
            success:true,
            count :categories.length,
            categories,
        })
        
    } catch (error) {
        console.error("Get categoris error",error)
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}

//get single category 

export const getCategoryById  = async(req,res)=>{
    try {
        const {id} = req.params
        if(!/^[a-f\d]{24}$/i.test(id)){
            return res.status(400).json({
                success:false,
                message:"Invalid category ID"
            })
            
        }
        const category = await Category.findById(id)
        if(!category){
            return res.status(404).json({
                success:false,
                message:"Category not found"
            })
        }

        return res.status(200).json({
            success:true,
            category,
            
        })
    } catch (error) {
        console.error("get category Error",error)
        return res.status(500).json({
            success:true,
            message:"Internal server error "
        })
        
    }
}

//update category 

export const updateCategory = async(req,res)=>{
    try {
        const validation = updateCategorySchema.safeParse(req.body)

        if(!validation.success){
            return res.status(400).json({
                success:false,
                message:"validation failed",
                error:validation.error.flatten().fieldErrors
            })
        }

        const {id} = req.params
        
        if(!/^[a-f\d]{24}$/i.test(id)){
            return res.status(400).json({
                success: false,
                message:"invalid Category Id "
            })
        }
        const updateData = validation.data
         if(updateData.name){
            const existingCategory = await Category.findOneAndReplace({
                name:{$regex:`^{updateData.name}$`,$options:"i"},
                _id:{$ne:id},
            })
         
         if(existingCategory){
            return res.status(409).json({
                success:false,
                message:'Category already exist'
            })
         }
         }
         const category = await Category.findByIdAndUpdate(
            id,
            updateData,
            {
                new:true,
                runValidator:true,
            }
         )
         console.log("category :>",category)
         if(!category){
            return res.status(404).json({
                success:false,
                message:'Category not found'
            })
         }
         return res.status(200).json({
            success:true,
            message:"Category Updated"

         })
        
    } catch (error) {
        console.error("Update category Error",{
            name:error.name,
            message:error.message,
            code:error.code,
            stack :error.stack
        })
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
        
    }
}

//Delete category 
export const deleteCategory = async(req,res)=>{
    try {
        const {id} = req.params
   if(!/^[a-f\d]{24}$/i.test(id)){
    return res.status(409).json({
        success:false,
        message:"Invalid category ID"
    })
   }
   const category = await Category.findByIdAndDelete(id)

   if(!category){
    return res.status(404).json({
        success:false,
        message:"Category not Found"
    })
   }
        
   return res.status(200).json({
    success:true,
    message:"Category deleted SuccessFully"
   })
    } catch (error) {
        console.error("Delete Category Error",error.message)
            return res.status(500).json({
                success:false,
                message:"Internal Server Error"
            })
        }
        
    }
