const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../src/app');
const Producto = require('../src/models/producto');

jest.mock('../src/models/producto');

describe('Demostración sencilla con Jest', () => {
  const secret = 'clave_secreta_prueba';
  let token;

  beforeAll(() => {
    process.env.JWT_SECRET = secret;
    token = jwt.sign({ id: '12345', rol: 'admin' }, secret);
  });

  test('Bloquea el acceso a /api/producto sin token (401)', async () => {
    const res = await request(app).get('/api/productos');
    expect(res.statusCode).toBe(401);
  });

  test('Permite consultar /api/producto con token válido (200)', async () => {
    Producto.find.mockReturnValue({
      populate: jest.fn().mockResolvedValue([{ nombre: 'Café', precio: 50 }]),
    });

    const res = await request(app)
      .get('/api/productos')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });
});