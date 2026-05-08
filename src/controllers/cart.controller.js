import { cart, products } from '../data/store.js'

export const getCart = (req, res) => {
  res.json(cart)
}

export const addToCart = (req, res) => {
  const { productId } = req.body

  const product = products.find(
    product => product.id === productId
  )

  if (!product) {
    return res.status(404).json({
      message: 'Prducto no encontrado',
    })
  }

  cart.push(product)

  res.status(201).json({
    message: 'Producto agregado al carrito',
    cart,
  })
}

export const removeFromCart = (req, res) => {
  const { id } = req.params

  const productIndex = cart.findIndex(
    product => product.id === Number(id)
  )

  if (productIndex === -1) {
    return res.status(404).json({
      message: 'Producto no encontrado en el carrito',
    })
  }

  cart.splice(productIndex, 1)

  res.json({
    message: 'Producto eliminado del carrito',
    cart,
  })
}

export const getTotal = (req, res) => {
  const total = cart.reduce(
    (acc, product) => acc + product.price,
    0
  )

  res.json({ total })
}