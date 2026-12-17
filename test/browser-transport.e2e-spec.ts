import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import request from 'supertest';

import { AppModule } from '../src/app.module';
import { GoogleTokenVerifier } from '../src/auth/google-token.verifier';
import { resolveBrowserOrigins } from '../src/config/browser-origins';
import { DatabaseService } from '../src/database/database.service';
import { configureBrowserTransport } from '../src/http/browser-transport';
import { adminAuthorization, createVerifierFixture, withAuthFixture } from './helpers/auth-fixture';

describe('Shared browser transport setup through actual HTTP', () => {
  let app: INestApplication;
  let disabled: INestApplication;
  let server: Server;
  const origin = 'https://ui.example.test';
  const verifier = createVerifierFixture();
  const database = {
    isReady: jest.fn<Promise<boolean>, []>(),
    listProducts: jest.fn(), findProduct: jest.fn(), createProduct: jest.fn(),
    updateProduct: jest.fn(), listOrders: jest.fn(), findOrder: jest.fn(),
    createOrder: jest.fn(), listDistributions: jest.fn(), findDistribution: jest.fn(),
    createDistribution: jest.fn(), updateDistribution: jest.fn(),
  };
  async function create(origins: readonly string[]) {
    const moduleRef = await withAuthFixture(Test.createTestingModule({ imports: [AppModule] }))
      .overrideProvider(GoogleTokenVerifier).useValue(verifier)
      .overrideProvider(DatabaseService).useValue(database).compile();
    const application = moduleRef.createNestApplication();
    configureBrowserTransport(application, origins);
    await application.init();
    return application;
  }
  function noBusinessEffects() {
    for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
  }
  function preflight(value: string, method = 'GET', headers = 'Authorization,Content-Type') {
    return request(server).options('/api/auth/context').set('Origin', value)
      .set('Access-Control-Request-Method', method).set('Access-Control-Request-Headers', headers);
  }
  beforeAll(async () => {
    app = await create(resolveBrowserOrigins({ BROWSER_ALLOWED_ORIGINS: JSON.stringify([origin]) }));
    disabled = await create(resolveBrowserOrigins({}));
    server = app.getHttpServer() as Server;
  });
  beforeEach(() => {
    jest.clearAllMocks();
    database.isReady.mockResolvedValue(true);
  });
  afterAll(async () => { await app.close(); await disabled.close(); });

  it('negotiates exact-origin preflight without admission, cookies or application effects', async () => {
    const response = await preflight(origin).expect(204).expect('');
    expect(response.headers['access-control-allow-origin']).toBe(origin);
    expect(response.headers.vary.split(/,\s*/)).toContain('Origin');
    expect(response.headers['access-control-allow-methods'].split(',')).toStrictEqual(['GET', 'POST', 'PATCH']);
    expect(response.headers['access-control-allow-headers'].toLowerCase().split(',')).toStrictEqual(['authorization', 'content-type']);
    expect(response.headers['access-control-allow-credentials']).toBeUndefined();
    expect(verifier.verify).not.toHaveBeenCalled();
    noBusinessEffects();
  });

  it.each([
    'http://ui.example.test', 'https://ui.example.test:444',
    'https://ui.example.test.evil.test', 'https://preview.ui.example.test', 'null',
  ])('gives no browser origin grant to %s', async (value) => {
    const response = await preflight(value);
    expect(response.headers['access-control-allow-origin']).toBeUndefined();
    expect(response.headers['access-control-allow-credentials']).toBeUndefined();
    expect(response.text).toBe('');
    expect(verifier.verify).not.toHaveBeenCalled();
    noBusinessEffects();
  });

  it('does not grant an unsupported preflight method', async () => {
    const response = await preflight(origin, 'DELETE').expect(204).expect('');
    expect(response.headers['access-control-allow-methods'].split(',')).not.toContain('DELETE');
    expect(verifier.verify).not.toHaveBeenCalled();
    noBusinessEffects();
  });

  it('does not reflect an unsupported requested header into a grant', async () => {
    const response = await preflight(origin, 'GET', 'X-Role').expect(204).expect('');
    expect(response.headers['access-control-allow-headers'].toLowerCase()).not.toContain('x-role');
    expect(verifier.verify).not.toHaveBeenCalled();
    noBusinessEffects();
  });

  it.each([
    [undefined, 401, 'Unauthorized', 0],
    ['Bearer synthetic-invalid', 401, 'Unauthorized', 1],
    ['Bearer synthetic-unlisted', 403, 'Forbidden', 1],
  ])('keeps allowed-origin denial %s readable without an admission bypass', async (authorization, status, message, calls) => {
    let operation = request(server).get('/api/auth/context').set('Origin', origin);
    if (authorization) operation = operation.set('Authorization', authorization);
    await operation.expect(status).expect({ message, statusCode: status })
      .expect('Access-Control-Allow-Origin', origin);
    expect(verifier.verify).toHaveBeenCalledTimes(calls);
    noBusinessEffects();
  });

  it('preserves the authenticated response and omits cookie grants', async () => {
    const response = await request(server).get('/api/auth/context').set('Origin', origin)
      .set('Authorization', adminAuthorization).expect(200)
      .expect({ capabilities: ['query', 'write'] }).expect('Cache-Control', 'no-store');
    expect(response.headers['access-control-allow-origin']).toBe(origin);
    expect(response.headers['access-control-allow-credentials']).toBeUndefined();
    expect(verifier.verify).toHaveBeenCalledTimes(1);
    noBusinessEffects();
  });

  it('leaves originless authentication unchanged', async () => {
    await request(server).get('/api/auth/context').expect(401).expect({ message: 'Unauthorized', statusCode: 401 });
    const response = await request(server).get('/api/auth/context').set('Authorization', adminAuthorization)
      .expect(200).expect({ capabilities: ['query', 'write'] });
    expect(response.headers['access-control-allow-origin']).toBeUndefined();
    expect(verifier.verify).toHaveBeenCalledTimes(1);
    noBusinessEffects();
  });

  it('disables browser grants when the optional configuration is absent', async () => {
    const response = await request(disabled.getHttpServer() as Server).get('/api/auth/context')
      .set('Origin', origin).set('Authorization', adminAuthorization).expect(200);
    expect(response.headers['access-control-allow-origin']).toBeUndefined();
    expect(verifier.verify).toHaveBeenCalledTimes(1);
    noBusinessEffects();
  });

  it.each([[true, 200, { status: 'ok' }], [false, 503, { status: 'unavailable' }]])(
    'preserves anonymous minimal health when ready=%s', async (ready, status, body) => {
      database.isReady.mockResolvedValue(ready);
      await request(server).get('/health').set('Origin', origin).expect(status).expect(body)
        .expect('Access-Control-Allow-Origin', origin);
      expect(verifier.verify).not.toHaveBeenCalled();
      expect(database.isReady).toHaveBeenCalledTimes(1);
      for (const [name, method] of Object.entries(database)) {
        if (name !== 'isReady') expect(method).not.toHaveBeenCalled();
      }
    },
  );
});
