import mongoose from 'mongoose'

const supplierSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim: true
    },
    companyName:{
        type:String,
        required:true,
        trim:true
    },
    contactPerson:{
        type:String,
        trim :true,
        default:"",
    },
    phone:{
        type:String,
        trim:true,
        required:true
    },
    email:{
        type:String,
        trim:true,
        lowercase:true,
        default :""
    },
    address:{
        street:{
            type:String,
            trim:true,
            default:""
        },
        city:{
            type:String,
            trim:true,
            default:""
        },
        state:{
            type:String,
            trim:true,
            default:""
        },
        pincode:{
            type:String,
            trim:true,
            default:""
        },
        country:{
            type:String,
            trim:true,
            default:"india"
        },
    },
    isActive:{
        type:Boolean,
        default:true
    }
},
 {
    timestamps:true
 }
)
 const Supplier = mongoose.model("Supplier",supplierSchema)

 export default Supplier