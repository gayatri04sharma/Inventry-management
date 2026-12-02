import express from 'express'
import { protect } from '../middleware/authMiddleware.js'
import {login, signup, getMe} from '../controllers/authController.js'
import { authorizeRole } from '../middleware/roleMiddleware.js'

const router = express.Router()

router.post('/signup',signup)

router.post('/login',login)

router.get('/me',protect,getMe)

router.get('/profile',protect,(req,res)=>{
    return res.status(200).json({
        success:true,
        message:'Protected routed accesed successfully',
        user:req.user
    })
})
  // only Admin can access
router.get("/admin-check",protect,authorizeRole("admin"),(req,res)=>{
    return res.status(200).json({
        success:true,
        message:"Welcome Admin! Access granted",
        user : req.user,
    })
})

// both admin and staff can access
router.get("/dashboard-check",protect,authorizeRole("admin","staff"),(req,res)=>{
    return res.status(200).json({
        success:true,
        message:"Dashboard Access denied",
        user : req.user
    })
})

export default router