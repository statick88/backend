import { Controller, Get, HttpCode, Inject, Post, Body, type INestApplication } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import request from 'supertest';

import { AppController } from '../src/app.controller';
import { AccessGuard } from '../src/auth/access.guard';
import { PublicHealth, RequiresAccess } from '../src/auth/access-policy';
import { AUTH_CONFIG } from '../src/auth/auth.config';
import { GoogleTokenVerifier } from '../src/auth/google-token.verifier';
import { DatabaseService } from '../src/database/database.service';
import { adminAuthorization, collaboratorAuthorization, authFixtureConfig, createVerifierFixture } from './helpers/auth-fixture';

interface RecordFixture { id: number; name: string }
let records: RecordFixture[] = [];
let nextId = 1;
const write = jest.fn((name: string) => {
  const record = { id: ++nextId, name };
  records.push(record);
  return record;
});
const unknownHandler = jest.fn();

@Controller('auth-fixture')
class FixtureController {
  constructor(@Inject('WRITE_FIXTURE') private readonly create: typeof write) {}

  @Get('records')
  @RequiresAccess('query')
  list() { return { records }; }

  @Post('records')
  @RequiresAccess('write')
  createRecord(@Body() body: { name: string }) { return this.create(body.name); }

  @Post('query')
  @HttpCode(200)
  @RequiresAccess('query')
  query() { return { records }; }

  @Get('unknown')
  unknown() { unknownHandler(); return {}; }

  @Get('health')
  @PublicHealth()
  notThePublicHealth() { return {}; }
}

describe('Real ingress guard over HTTP (synthetic identity, not Google login)', () => {
  let app: INestApplication;
  let server: Server;
  const verifier = createVerifierFixture();
  const database = { isReady: jest.fn<Promise<boolean>, []>() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AppController, FixtureController],
      providers: [
        { provide: DatabaseService, useValue: database },
        { provide: AUTH_CONFIG, useValue: authFixtureConfig },
        { provide: GoogleTokenVerifier, useValue: verifier },
        { provide: 'WRITE_FIXTURE', useValue: write },
        { provide: APP_GUARD, useClass: AccessGuard },
      ],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
    server = app.getHttpServer() as Server;
  });

  beforeEach(() => {
    records = [{ id: 1, name: 'seed' }];
    nextId = 1;
    jest.clearAllMocks();
    database.isReady.mockResolvedValue(true);
  });

  afterAll(async () => { await app.close(); });

  async function snapshot() {
    const response = await request(server).get('/auth-fixture/records').set('Authorization', adminAuthorization).expect(200);
    return response.body as { records: RecordFixture[] };
  }

  it.each([
    ['ready', true, 200, { status: 'ok' }],
    ['unavailable', false, 503, { status: 'unavailable' }],
  ])('keeps anonymous health %s and status-only', async (_label, ready, status, body) => {
    database.isReady.mockResolvedValue(ready);
    await request(server).get('/health').expect(status).expect(body);
    expect(verifier.verify).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  });

  it.each([adminAuthorization, collaboratorAuthorization])('allows an authorized account to query with %s', async (authorization) => {
    await request(server).get('/auth-fixture/records').set('Authorization', authorization)
      .expect(200).expect({ records: [{ id: 1, name: 'seed' }] });
    expect(write).not.toHaveBeenCalled();
  });

  it('uses semantic query permission for POST rather than classifying by HTTP verb', async () => {
    await request(server).post('/auth-fixture/query').set('Authorization', collaboratorAuthorization)
      .expect(200).expect({ records: [{ id: 1, name: 'seed' }] });
    expect(write).not.toHaveBeenCalled();
  });

  it('allows an administrator to write with the existing response contract', async () => {
    await request(server).post('/auth-fixture/records').set('Authorization', adminAuthorization)
      .send({ name: 'new' }).expect(201).expect({ id: 2, name: 'new' });
    await request(server).get('/auth-fixture/records').set('Authorization', collaboratorAuthorization)
      .expect(200).expect({ records: [{ id: 1, name: 'seed' }, { id: 2, name: 'new' }] });
    expect(write).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['missing', undefined, 401],
    ['wrong scheme', 'Basic synthetic', 401],
    ['invalid Google identity', 'Bearer synthetic-invalid', 401],
    ['unlisted Google subject', 'Bearer synthetic-unlisted', 403],
    ['collaborator with forged client role', collaboratorAuthorization, 403],
  ])('rejects %s before mutation, without private details or counter changes', async (_label, authorization, status) => {
    const before = await snapshot();
    verifier.verify.mockClear();
    let operation = request(server).post('/auth-fixture/records').set('x-role', 'admin');
    if (authorization) operation = operation.set('Authorization', authorization);
    await operation.send({ name: 'rejected', role: 'admin' }).expect(status)
      .expect({ message: status === 401 ? 'Unauthorized' : 'Forbidden', statusCode: status });
    expect(write).not.toHaveBeenCalled();
    expect(await snapshot()).toStrictEqual(before);
    // Publicly observed IDs prove that a rejected call did not consume a counter.
    await request(server).post('/auth-fixture/records').set('Authorization', adminAuthorization)
      .send({ name: 'next' }).expect(201).expect({ id: 2, name: 'next' });
  });

  it('denies an unknown handler policy even for an authorized administrator', async () => {
    await request(server).get('/auth-fixture/unknown').set('Authorization', adminAuthorization)
      .expect(403).expect({ message: 'Forbidden', statusCode: 403 });
    expect(unknownHandler).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  });

  it('does not make a different route public merely because it has a health marker', async () => {
    await request(server).get('/auth-fixture/health')
      .expect(401).expect({ message: 'Unauthorized', statusCode: 401 });
    expect(verifier.verify).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  });
});
