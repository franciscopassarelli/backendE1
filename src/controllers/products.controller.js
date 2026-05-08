import { products } from '../data/store.js'

export const getProducts = (req, res) => {
  res.json(products)
}