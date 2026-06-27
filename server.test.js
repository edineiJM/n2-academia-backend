const request = require('supertest');
const app = require('./server');

describe('Testes da API de Membros', () => {
  it('Deve retornar status 200 ao listar membros', async () => {
    const res = await request(app).get('/membros');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
  });
});