import { testDb } from '../test-utils';

describe('User integration tests', () => {
  beforeAll(async () => {
    await testDb.connect();
  });

  afterAll(async () => {
    await testDb.disconnect();
  });

  it('should create a user', async () => {
    const result = await testDb.query('INSERT INTO users (name) VALUES ($1) RETURNING *', ['Test']);
    expect(result.rows[0].name).toBe('Test');
  });
});
