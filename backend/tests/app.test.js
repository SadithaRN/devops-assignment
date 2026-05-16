const request = require('supertest');

jest.mock('mongoose', () => ({
  connect: jest.fn().mockResolvedValue({}),
  connection: { on: jest.fn() },
  Schema: jest.fn().mockReturnValue({
    pre: jest.fn(),
    post: jest.fn()
  }),
  model: jest.fn().mockReturnValue({
    find: jest.fn(),
    save: jest.fn()
  })
}));

const app = require('../index');

describe('Health Check', () => {
  it('should return OK', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });
});