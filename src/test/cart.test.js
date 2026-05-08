import request from 'supertest'
import app from '../app.js'

describe('Cart API', () => {

  test('POST /api/cart should add product', async () => {

    const response = await request(app)
      .post('/api/cart')
      .send({
        productId: 1
      })

    expect(response.statusCode).toBe(201)

    expect(response.body.cart.length).toBeGreaterThan(0)
  })

  test('GET /api/cart/total should return total', async () => {

    const response = await request(app)
      .get('/api/cart/total')

    expect(response.statusCode).toBe(200)

    expect(response.body.total).toBeGreaterThanOrEqual(0)
  })

})