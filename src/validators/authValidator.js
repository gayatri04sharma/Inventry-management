import {z} from 'zod'

export const signupSchema = z.object({
        name : z.string().trim().min(2,"Name must be at least 2 character"),
        email: z.string().trim().email("Enter a valid email"),
        password : z.string().min(6,"Password must be 6 characters")

})

// login 
export const loginSchema = z.object({
        email:z.string().trim().email("Enter a valid email"),
        password:z.string().min(1,"password is required")

})