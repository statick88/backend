jest.mock('pg', () => ({ Pool: jest.fn() }));

import { Pool } from 'pg';

import { DatabaseService } from '../src/database/database.service';

describe('DatabaseService readiness', () => {
  const databaseUrl = 'postgresql://postgres@database.invalid:5432/backend_test';

  function replaceEnvironment(value: string | undefined): void {
    jest.replaceProperty(
      process,
      'env',
      value === undefined ? { NODE_ENV: 'test' } : { NODE_ENV: 'test', DATABASE_URL: value },
    );
  }

  afterEach(() => {
    jest.restoreAllMocks();
    jest.resetAllMocks();
  });

  it('reports unavailable when schema initialization fails despite a working SELECT 1 query', async () => {
    replaceEnvironment(databaseUrl);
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
    replaceEnvironment(databaseUrl);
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
    replaceEnvironment(databaseUrl);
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

  it.each([
    ['undefined', undefined, 'DATABASE_URL is required'],
    ['empty', '', 'DATABASE_URL is required'],
    ['mysql', 'mysql://database.invalid:3306/backend_test', 'DATABASE_URL must use the postgresql protocol'],
  ])('rejects %s configuration before opening or querying a pool', (_label, value, message) => {
    replaceEnvironment(value);
    const query = jest.fn();
    jest.mocked(Pool).mockImplementation(() => ({ query, on: jest.fn(), end: jest.fn() }) as unknown as Pool);

    expect(() => new DatabaseService()).toThrow(new Error(message));
    expect(Pool).not.toHaveBeenCalled();
    expect(query).not.toHaveBeenCalled();
  });

  it('reports unavailable when the readiness probe rejects after successful schema initialization', async () => {
    replaceEnvironment(databaseUrl);
    const query = jest.fn((statement: string): Promise<{ rows: never[] }> => {
      if (statement === 'SELECT 1') {
        return Promise.reject(new Error('readiness probe failed'));
      }

      return Promise.resolve({ rows: [] });
    });
    const end = jest.fn(() => Promise.resolve());
    const pool = { query, on: jest.fn(), end };
    jest.mocked(Pool).mockImplementation(() => pool as unknown as Pool);
    const database = new DatabaseService();

    await expect(database.isReady()).resolves.toBe(false);

    const statements = query.mock.calls.map(([statement]) => statement);
    expect(statements.some((statement) => statement.includes('CREATE TABLE'))).toBe(true);
    expect(statements).toContain('SELECT 1');
    expect(statements.some((statement) => /^\s*(INSERT|UPDATE)\b/.test(statement))).toBe(false);
    await database.onModuleDestroy();
    expect(end).toHaveBeenCalledTimes(1);
  });

  it('rejects product creation when schema initialization fails before an INSERT', async () => {
    replaceEnvironment(databaseUrl);
    const query = jest.fn((statement: string): Promise<{ rows: never[] }> => {
      if (statement.includes('CREATE TABLE')) {
        return Promise.reject(new Error('schema initialization failed'));
      }

      return Promise.resolve({ rows: [] });
    });
    const end = jest.fn(() => Promise.resolve());
    const pool = { query, on: jest.fn(), end };
    jest.mocked(Pool).mockImplementation(() => pool as unknown as Pool);
    const database = new DatabaseService();

    await expect(database.createProduct('Notebook', 'Stationery')).rejects.toThrow(
      new Error('schema initialization failed'),
    );

    const statements = query.mock.calls.map(([statement]) => statement);
    expect(statements.some((statement) => statement.includes('CREATE TABLE'))).toBe(true);
    expect(statements.some((statement) => /^\s*INSERT\b/.test(statement))).toBe(false);
    await database.onModuleDestroy();
    expect(end).toHaveBeenCalledTimes(1);
  });
});
