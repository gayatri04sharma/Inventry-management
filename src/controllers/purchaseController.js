import mongoose from 'mongoose'
import { createPurchaseSchema } from '../validators/purchaseValidator'

export const createPurchase = async()=>{
   try {
     
    //validtion 
    const validation = createPurchaseSchema.safeParse(req.body)
    if(!validation.success){
        return res.status(400).json({
            success:false,
            message:"validation failed",
           field : validation.error.issues.map((issue)=>({
            field: issue.path.join('.'),
            message:issue.message
           }))
        })
    }

    const {supplierId, invoiceNumber, items, purchaseDate,notes} = validation.data
    if(!mongoose.Types.ObjectId .isValid(supplierId)){
        return res.status(400).json({
            success:false,
            message:"invalid supplier ID",
        })
    }
    for (const item of items){
        if(!mongoose.Types.ObjectId.isValid(item.productId)){
            return res.status(400).json({
                success:false,
                message:"invalid product ID"
            })
        }
    }
    const productIds =  items.map((item)=>item.productId)
     if (new Set(productIds).size!==productIds.length){
        return res.status(400).json({
            success:false,
            message:"Duplicate Product are not allowed in one purchase"
        })
     }
    const session = await mongoose.startSession()
     
    try {
        let createdPurchase

        await session.withTransaction(async()=>{
            const supplier  = await Supplier.findOne({
                _id:supplierId,
                isActive :true,
            }).session(session)

            if(!supplier){
                const error = new Error ("Supplier not found or inactive")
                error.statusCode = 404;
                throw error
            }
            let totalAmount = 0
            const purchaseItem = []

            for(const item of items){
                const product = await findOne({
                    _id:item.productId,
                    isActive : true,
                }).session(session)
                if(!product){
                    const error = new Error(
                        `product not found or inactive ${item.productId}`
                    );
                    error.statusCode = 404;
                    throw error;
                }
            }
        })
        
    } catch (error) {
        
    }
   } catch (error) {
    
   }
}