import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import type { Server } from 'node:http';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { DatabaseService } from '../src/database/database.service';
import { withAuthFixture } from './helpers/auth-fixture';

describe('Health endpoint', () => {
  let app: INestApplication;
  const database = { isReady: jest.fn<Promise<boolean>, []>() };

  beforeAll(async () => {
    const moduleRef = await withAuthFixture(Test.createTestingModule({
      imports: [AppModule],
    }))
      .overrideProvider(DatabaseService)
      .useValue(database)
      .compile();

    database.isReady.mockResolvedValue(true);
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns the service health status when PostgreSQL is ready', async () => {
    const server = app.getHttpServer() as Server;

    await request(server)
      .get('/health')
      .expect(200)
      .expect({ status: 'ok' });
  });

  it('reports PostgreSQL unavailability without connection details', async () => {
    database.isReady.mockResolvedValue(false);
    const server = app.getHttpServer() as Server;

    await request(server)
      .get('/health')
      .expect(503)
      .expect({ status: 'unavailable' });
  });
});
