export const testDb = {
  connect: async () => {},
  disconnect: async () => {},
  query: async (sql: string, params?: any[]) => ({ rows: [{ name: 'Test' }] }),
};
