const request = require('supertest');
const { app, startServer, stopServer } = require('../server');

describe('Server Tests', () => {
  beforeAll(async () => {
    await new Promise((resolve) => {
      startServer(resolve);
    });
  }, 10000);

  afterAll(async () => {
    stopServer();
  });

  test('GET /health should return ok status', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });

  test('GET / should return server message', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.text).toBe('Server is running!');
  });

  test('GET /api/users should return users array', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/users should create new user', async () => {
    const newUser = { name: 'Test User' };
    const response = await request(app)
      .post('/api/users')
      .send(newUser);
    expect(response.status).toBe(201);
    expect(response.body.name).toBe('Test User');
  });

  test('GET /api/users/:id should return user by id', async () => {
    const response = await request(app).get('/api/users/1');
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
  });

  test('GET /api/users/:id should return 404 for non-existent user', async () => {
    const response = await request(app).get('/api/users/999');
    expect(response.status).toBe(404);
  });
});