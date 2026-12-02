import {z} from 'zod'

export const createCategorySchema = z.object({
    name : z
          .string()
          .trim()
          .min(2)
          .max(50),

    description : z
               .string()
               .trim()
               .max(200)
               .optional()
               .default("")

})

export const updateCategorySchema = z.object({
    name:z
         .string()
         .trim()
         .min(2,"Category name atLeast 2 character")
         .max(50," Category name cannot exceed 50 characters")
         .optional(),

    description : z
              .string()
              .trim()
              .max(200,"Description cannot exceed 200 characters")
              .optional()
}).refine((data)=>data.name !== undefined || data.description !== undefined,{
    message:"At least one field is required for update",
    path:["name"]
})