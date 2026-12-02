import mongoose from 'mongoose'
import { string } from 'zod'

const stockMovementSchema = new mongoose.Schema({
    productId :{
        type:mongoose.Schema.Types.ObjectId,
        ref:product,
        required:true
    },
    type:{
        type:string,
        enum:['In','Out','Adjustment'],
        required:true
    },
    quantity:{
        type:Number,
        required:true,
        min:1
    },
    referenceId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
    },
    referenceType:{
        type:string,
        enum:['purchase','sale','adjustment'],
        required:true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref :User,
        required:true
    }
},
{
    timestamps:true
}
)

 const StockMovement=  mongoose.model("StockMovement",stockMovementSchema)

 export default StockMovement
