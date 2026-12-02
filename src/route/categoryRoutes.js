import express from 'express'
import { authorizeRole } from '../middleware/roleMiddleware.js'
import { protect } from '../middleware/authMiddleware.js'
import { createCategory, deleteCategory, getAllCategories, getCategoryById, updateCategory } from '../controllers/categoryController.js'

const router = express.Router()

// All category Routes require authenication

router.use(protect)

// Admin + staff both can access
router.get('/',authorizeRole("admin","staff"),getAllCategories)
router.get('/:id',authorizeRole("admin" , "staff"),getCategoryById)

//Only Admin can Access
router.post('/',authorizeRole("admin"),createCategory)
router.put('/:id',authorizeRole("admin"),updateCategory)
router.delete('/:id',authorizeRole("admin"),deleteCategory)

export default router
