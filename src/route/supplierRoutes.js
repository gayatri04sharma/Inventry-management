import express from 'express'
import { authorizeRole } from '../middleware/roleMiddleware.js'
import { createSupplier, deleteSupplier, getAllSupplier, getSupplierById, updateSupplier } from '../controllers/supplierController.js'
import {protect} from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(protect)

// both admin and staff can access
router.get('/',authorizeRole('admin','staff'),getAllSupplier)
router.get('/:id',authorizeRole('admin','staff'),getSupplierById)

// only admin can access
router.post('/',authorizeRole('admin'),createSupplier)

router.put('/:id',authorizeRole('admin'),updateSupplier)
 
router.delete('/:id',authorizeRole('admin'),deleteSupplier)

export default router