import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import request from 'supertest';

import { AppModule } from '../src/app.module';

describe('Approved indicators (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('returns an empty collection until an approved catalog exists', async () => {
    const server = app.getHttpServer() as Server;

    await request(server)
      .get('/api/analytics/approved-indicators?area=SUPPLY_AND_DISTRIBUTION')
      .expect(200)
      .expect({ indicators: [] });
  });
});
