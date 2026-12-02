import mongoose from 'mongoose'
import { string } from 'zod'

const purchaseItemSchema =  new mongoose.Schema({
   productId:{
     type : mongoose.Types.ObjectId,
     ref : "product",
     required : true
   },
   quantity:{
    type:Number,
    required:true,
    min:1
   },
   unitCost:{
    type:Number,
    required:true,
    min:0
   },
   totalPrice:{
    type:Number,
    required:true,
    min:0
   },
},
{_id:false}
)

// purchase Schema 

const purchaseSchema = new mongoose.Schema({
    supplierId:{
        type:mongoose.Types.ObjectId,
        ref : "supplier",
        required : true

    },
    invoiceNumber: {
        type:string,
        required:true,
        trim:true,
        default :""
    },
    items:{
        type : [purchaseItemSchema],
        required:true,
        validation:(items)=>items.length>0,
        message:"purchase must contain at least one item"
    },
    totalAmount : {
        type:Number,
        required:true,
        min:0
    },
    purchaseDate :{
        type:Date,
        default :Date.now
    },
    notes:{
        type:string,
        trim:true,
        default:""
    },
    status:{
        type:string,
        enum : ["received", "cancelled"],
        default : 'received'
    },
    createdBy:{
        type:mongoose.Types.ObjectId,
        ref:User,
        required:true
    }
},{
    timestamps:true
})

   const Purchase = mongoose.model("Purchase",purchaseSchema)
    
   export default Purchase