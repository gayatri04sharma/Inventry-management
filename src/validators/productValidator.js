import { optional, z } from "zod"

export const createProductSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "product name atLeast 2 characters")
        .max(50, "prodcuct name can not exceed 50 characters"),

    sku: z
        .string()
        .trim()
        .min(3, "SKU atLeast 3 characters")
        .max(30, "SKU cannot exceed 30 characters"),

    description: z
        .string()
        .trim()
        .max(500, "Description cannot exceed 500 charcters")
        .optional()
        .default(""),

    categoryId: z
        .string()
        .min(1),

    costPrice: z
        .number()
        .min(0, "cost price can not be negative"),

    sellingPrice: z
        .number()
        .min(0, "selling price can not be negative"),

    reorderLevel: z
        .number()
        .int()
        .min(0, "Record level can not be negative")

})


// update product validator 

export const updateProductSchema = z.object({
    name: z.string().trim().min(2).max(100).optional(),
    sku: z.string().trim().min(3).max(30).optional(),
    description: z.string().trim().max(500).optional(),
    categoryId: z.string().min(1).optional(),
    costPrice: z.number().min(0).optional(),
    sellingPrice: z.number().min(0).optional(),
    reorderLevel: z.number().int().min(0).optional(),
    isActive: z.boolean().optional(),
})
    .refine((data) => Object.keys(data).length > 0,
        {

            message: "At least one field is required for update "

        }
    )