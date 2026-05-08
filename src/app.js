import express from 'express'
import cors from 'cors'

import productsRoutes from './routes/products.routes.js'
import cartRoutes from './routes/cart.routes.js'

import {
  swaggerUi,
  swaggerSpec,
} from './swagger/swagger.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/products', productsRoutes)

app.use('/api/cart', cartRoutes)

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
)

export default app