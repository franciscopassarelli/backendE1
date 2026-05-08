import express from 'express'
import { getProducts } from '../controllers/products.controller.js'

const router = express.Router()

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     responses:
 *       200:
 *         description: List of products
 */

router.get('/', getProducts)

export default router