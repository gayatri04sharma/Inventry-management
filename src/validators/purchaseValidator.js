import {z} from 'zod'

const purchaseItemSchema = z.object({
    productId:z.string().min(1,"At least 1 product ID"),
    quantity : z.number().int("Quantity must be integer").min(1),
    unitCost:z.number().min(0,"Unit cost can not be negative")
})


// create purchase Schema 
export const createPurchaseSchema = z.object({
    supplierId :z.string().min(1,"At least 1 Supplier id"),
    invoiceNumber : z.string().trim().max('50',"Don't cross the 50 charcater limit"),
    items : z.array(purchaseItemSchema).min(1,"Purchase must contain at least 1 item"),
    purchaseDate: z.coerce.date().optional(),
    notes: z.string().max(500,"Notes can not excced 50 character").default("").optional()
})