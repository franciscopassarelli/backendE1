import express from 'express'

import {
  getCart,
  addToCart,
  removeFromCart,
  getTotal,
} from '../controllers/cart.controller.js'

const router = express.Router()

router.get('/', getCart)

router.post('/', addToCart)

router.delete('/:id', removeFromCart)

router.get('/total', getTotal)

export default router