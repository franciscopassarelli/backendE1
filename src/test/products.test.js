import request from 'supertest'
import app from '../app.js'

describe('Products API', () => {

  test('GET /api/products should return products', async () => {

    const response = await request(app)
      .get('/api/products')

    expect(response.statusCode).toBe(200)

    expect(response.body.length).toBeGreaterThan(0)
  })
})