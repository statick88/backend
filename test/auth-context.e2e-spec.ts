import { type CallHandler, type ExecutionContext, type INestApplication, type NestInterceptor } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import type { Observable } from 'rxjs';
import request from 'supertest';

import { AppModule } from '../src/app.module';
import { GoogleTokenVerifier } from '../src/auth/google-token.verifier';
import { DatabaseService } from '../src/database/database.service';
import { adminAuthorization, collaboratorAuthorization, createVerifierFixture, withAuthFixture } from './helpers/auth-fixture';

class ProjectionProbe implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const projection = context.switchToHttp().getRequest<{ authContext?: { capabilities: readonly string[] } }>().authContext;
    const frozen = projection !== undefined && Object.isFrozen(projection) && Object.isFrozen(projection.capabilities);
    context.switchToHttp().getResponse<{ setHeader(name: string, value: string): void }>()
      .setHeader('x-test-projection-frozen', String(frozen));
    return next.handle();
  }
}

describe('Authenticated capability context through actual AppModule', () => {
  let app: INestApplication;
  let server: Server;
  const verifier = createVerifierFixture();
  const database = {
    isReady: jest.fn(), listProducts: jest.fn(), findProduct: jest.fn(),
    createProduct: jest.fn(), updateProduct: jest.fn(), listOrders: jest.fn(),
    findOrder: jest.fn(), createOrder: jest.fn(), listDistributions: jest.fn(),
    findDistribution: jest.fn(), createDistribution: jest.fn(), updateDistribution: jest.fn(),
  };

  beforeAll(async () => {
    const moduleRef = await withAuthFixture(Test.createTestingModule({ imports: [AppModule] }))
      .overrideProvider(GoogleTokenVerifier).useValue(verifier)
      .overrideProvider(DatabaseService).useValue(database).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalInterceptors(new ProjectionProbe());
    await app.init();
    server = app.getHttpServer() as Server;
  });
  beforeEach(() => jest.clearAllMocks());
  afterEach(() => {
    for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
  });
  afterAll(async () => { await app.close(); });

  it.each([
    [adminAuthorization, ['query', 'write']],
    [collaboratorAuthorization, ['query']],
  ])('returns exact immutable server capabilities for %s without a DB call', async (authorization, capabilities) => {
    await request(server).get('/api/auth/context').set('Authorization', authorization)
      .expect(200).expect({ capabilities }).expect('Cache-Control', 'no-store')
      .expect('x-test-projection-frozen', 'true');
    expect(verifier.verify).toHaveBeenCalledTimes(1);
    expect(verifier.verify).toHaveBeenCalledWith(authorization.slice('Bearer '.length));
  });

  it.each([
    ['missing', undefined, 0],
    ['wrong scheme', 'Basic synthetic', 0],
    ['invalid identity', 'Bearer synthetic-invalid', 1],
  ])('rejects %s with the existing sanitized envelope', async (_label, authorization, calls) => {
    let operation = request(server).get('/api/auth/context');
    if (authorization) operation = operation.set('Authorization', authorization);
    await operation.expect(401).expect({ message: 'Unauthorized', statusCode: 401 });
    expect(verifier.verify).toHaveBeenCalledTimes(calls);
  });

  it('rejects a verified but unlisted subject without exposing identity or configuration', async () => {
    await request(server).get('/api/auth/context').set('Authorization', 'Bearer synthetic-unlisted')
      .expect(403).expect({ message: 'Forbidden', statusCode: 403 });
    expect(verifier.verify).toHaveBeenCalledTimes(1);
  });

  it('ignores client-owned role and capability fields', async () => {
    await request(server).get('/api/auth/context').set('Authorization', collaboratorAuthorization)
      .set('x-role', 'admin').set('x-capabilities', 'write')
      .query({ role: 'admin', capabilities: 'write' })
      .send({ role: 'admin', capabilities: ['write'] })
      .expect(200).expect({ capabilities: ['query'] }).expect('Cache-Control', 'no-store');
    expect(verifier.verify).toHaveBeenCalledTimes(1);
  });

  it('does not retain a previous response or a concurrent principal', async () => {
    const first = await request(server).get('/api/auth/context').set('Authorization', collaboratorAuthorization).expect(200);
    (first.body as { capabilities: string[] }).capabilities.push('write');
    verifier.verify.mockClear();
    const roles = Array.from({ length: 12 }, (_value, index) => index % 2 === 0);
    const results = await Promise.all(roles.map((admin) => request(server).get('/api/auth/context')
      .set('Authorization', admin ? adminAuthorization : collaboratorAuthorization).expect(200)));
    results.forEach((response, index) => {
      expect(response.body).toStrictEqual({ capabilities: roles[index] ? ['query', 'write'] : ['query'] });
      expect(response.headers['cache-control']).toBe('no-store');
      expect(response.headers['x-test-projection-frozen']).toBe('true');
    });
    expect(verifier.verify).toHaveBeenCalledTimes(roles.length);
  });
});
