jest.mock('pg', () => ({ Pool: jest.fn() }));

import { Pool } from 'pg';

import { DatabaseService } from '../src/database/database.service';

describe('DatabaseService readiness', () => {
  const originalDatabaseUrl = process.env.DATABASE_URL;

  afterEach(() => {
    if (originalDatabaseUrl === undefined) {
      delete process.env.DATABASE_URL;
    } else {
      process.env.DATABASE_URL = originalDatabaseUrl;
    }
    jest.resetAllMocks();
  });

  it('reports unavailable when schema initialization fails despite a working SELECT 1 query', async () => {
    process.env.DATABASE_URL = 'postgresql://postgres@localhost:5432/backend';
    const query = jest.fn((statement: string): Promise<{ rows: never[] }> => {
      if (statement.includes('CREATE TABLE')) {
        return Promise.reject(new Error('schema initialization failed'));
      }

      return Promise.resolve({ rows: [] });
    });
    const pool = { query, on: jest.fn(), end: jest.fn(() => Promise.resolve()) };
    jest.mocked(Pool).mockImplementation(() => pool as unknown as Pool);
    const database = new DatabaseService();

    await database.onModuleInit();

    await expect(database.isReady()).resolves.toBe(false);
  });

  it('reports unavailable when distribution schema initialization fails', async () => {
    process.env.DATABASE_URL = 'postgresql://postgres@localhost:5432/backend';
    const query = jest.fn((statement: string): Promise<{ rows: never[] }> => {
      if (statement.includes('CREATE TABLE IF NOT EXISTS distributions')) {
        return Promise.reject(new Error('distribution schema initialization failed'));
      }

      return Promise.resolve({ rows: [] });
    });
    const pool = { query, on: jest.fn(), end: jest.fn(() => Promise.resolve()) };
    jest.mocked(Pool).mockImplementation(() => pool as unknown as Pool);
    const database = new DatabaseService();

    await database.onModuleInit();

    await expect(database.isReady()).resolves.toBe(false);
  });

  it('reports unavailable when order schema initialization fails', async () => {
    process.env.DATABASE_URL = 'postgresql://postgres@localhost:5432/backend';
    const query = jest.fn((statement: string): Promise<{ rows: never[] }> => {
      if (statement.includes('CREATE TABLE IF NOT EXISTS orders')) {
        return Promise.reject(new Error('order schema initialization failed'));
      }

      return Promise.resolve({ rows: [] });
    });
    const pool = { query, on: jest.fn(), end: jest.fn(() => Promise.resolve()) };
    jest.mocked(Pool).mockImplementation(() => pool as unknown as Pool);
    const database = new DatabaseService();

    await database.onModuleInit();

    await expect(database.isReady()).resolves.toBe(false);
  });
});
