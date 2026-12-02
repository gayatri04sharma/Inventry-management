import express from "express"
import { protect } from "../middleware/authMiddleware.js"
import { authorizeRole } from "../middleware/roleMiddleware.js"
import { createProduct, deleteProduct, getAllProduct, getProductById, updateProduct } from "../controllers/productController.js"

const router = express.Router()

router.use(protect)

// admin and staff both can access
router.get('/',authorizeRole('admin','staff'),getAllProduct)

router.get('/:id',authorizeRole('admin','staff'),getProductById)

// only admin can access
 
router.post('/',authorizeRole('admin'),createProduct)

router.put('/:id',authorizeRole('admin'),updateProduct)

router.delete('/:id',authorizeRole('admin'),deleteProduct)

export default router
