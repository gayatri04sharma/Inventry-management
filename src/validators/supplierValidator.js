import {z} from "zod"

const addressSchema = z.object({
    street:z.string().trim().max(100).default(""),
    city:z.string().trim().max(50).default(""),
    state:z.string().trim().max(50).default(""),
    pincode:z.string().trim().max(10).default(""),
    country:z.string().trim().max(30).default("india")
})

// creating supplier 

export const createSupplierSchema = z.object({
    name:z.string().trim().min(2).max(100),
    companyName:z.string().trim().min(2).max(100),
    contactPerson:z.string().trim().max(100).optional().default(""),
    phone:z.string().trim().regex(/^\+?[0-9]{10,15}$/, "Enter a valid phone number").optional(),
    email:z.union([z.string().trim().email("enter a valid email").max(100),
          z.literal()
    ]).optional().default(""),
    address:addressSchema.optional().default({})
})

// update supplier schema 

export const updateSupplierSchema = z.object({
    name:z.string().trim().min(2).max(100).optional(),
    companyName:z.string().trim().min(2).max(100).optional(),
    contactPerson : z.string().trim().regex(/^\+?[0-9]{10,15}$/, "Enter a valid phone number").optional(),
    email: z.union([z.string().trim().email("enter a valid email").max(100),
           z.literal()
    ]).optional(),
    address: addressSchema.optional(),
    isActive:z.boolean().optional()

}).refine((data)=>Object.keys(data).length>0,
{
    message:"At least one field is required for update "
}
)