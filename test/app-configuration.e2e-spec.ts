jest.mock('pg', () => ({ Pool: jest.fn() }));

import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import { Pool } from 'pg';
import request from 'supertest';

import { AppModule } from '../src/app.module';
import { withAuthFixture } from './helpers/auth-fixture';

// Public, synthetic development configuration; never use ambient credentials.
const databaseUrl = 'postgresql://postgres@database.invalid:5432/backend_test';

describe('Application configuration', () => {
  let app: INestApplication | undefined;
  const query = jest.fn<Promise<{ rows: never[] }>, [statement: string]>(() => Promise.resolve({ rows: [] }));
  const end = jest.fn(() => Promise.resolve());

  beforeEach(() => {
    jest.mocked(Pool).mockImplementation(() => ({
      query,
      on: jest.fn(),
      end,
    }) as unknown as Pool);
  });

  afterEach(async () => {
    try {
      await app?.close();
    } finally {
      app = undefined;
      jest.restoreAllMocks();
      jest.resetAllMocks();
    }
  });

  it('initializes the root application with valid configuration and serves health', async () => {
    jest.replaceProperty(process, 'env', { NODE_ENV: 'test', DATABASE_URL: databaseUrl });
    const moduleRef = await withAuthFixture(Test.createTestingModule({ imports: [AppModule] })).compile();
    app = moduleRef.createNestApplication();
    await app.init();

    await request(app.getHttpServer() as Server)
      .get('/health')
      .expect(200)
      .expect({ status: 'ok' });

    expect(Pool).toHaveBeenCalledTimes(1);
    expect(Pool).toHaveBeenCalledWith({
      connectionString: databaseUrl,
      connectionTimeoutMillis: 3_000,
      query_timeout: 3_000,
    });
    await app.close();
    app = undefined;
    expect(end).toHaveBeenCalledTimes(1);
  });

  it('reports an unavailable database without revealing connection details', async () => {
    query.mockImplementation((statement: string) => {
      if (statement === 'SELECT 1') {
        return Promise.reject(new Error(`connection failed for ${databaseUrl}`));
      }

      return Promise.resolve({ rows: [] });
    });
    jest.replaceProperty(process, 'env', { NODE_ENV: 'test', DATABASE_URL: databaseUrl });
    const moduleRef = await withAuthFixture(Test.createTestingModule({ imports: [AppModule] })).compile();
    app = moduleRef.createNestApplication();
    await app.init();

    await request(app.getHttpServer() as Server)
      .get('/health')
      .expect(503)
      .expect({ status: 'unavailable' });

    expect(query).toHaveBeenCalledWith('SELECT 1');
  });

  it.each([
    ['absent', { NODE_ENV: 'test' }],
    ['empty', { NODE_ENV: 'test', DATABASE_URL: '' }],
  ])('rejects %s required database configuration before opening a pool', async (_label, environment) => {
    jest.replaceProperty(process, 'env', environment);

    await expect(withAuthFixture(Test.createTestingModule({ imports: [AppModule] })).compile())
      .rejects.toThrow('DATABASE_URL is required');
    expect(Pool).not.toHaveBeenCalled();
    expect(query).not.toHaveBeenCalled();
  });
});
