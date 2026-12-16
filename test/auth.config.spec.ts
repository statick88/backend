import { Test } from '@nestjs/testing';

import { AppModule } from '../src/app.module';
import { resolveAuthConfig } from '../src/auth/auth.config';
import { DatabaseService } from '../src/database/database.service';

const errorMessage = 'Authentication configuration is required and must be valid';
const audience = 'synthetic-client.apps.googleusercontent.com';
const accounts = JSON.stringify({ 'synthetic-admin': 'admin', 'synthetic-reader': 'collaborator' });
const valid = { GOOGLE_CLIENT_ID: audience, AUTH_AUTHORIZED_ACCOUNTS: accounts };

describe('Server-owned authentication configuration', () => {
  it('loads an explicit audience and subject-to-role map without changing the input', () => {
    const environment = { ...valid };
    const config = resolveAuthConfig(environment);
    expect(config.audience).toBe(audience);
    expect([...config.accounts]).toStrictEqual([
      ['synthetic-admin', 'admin'],
      ['synthetic-reader', 'collaborator'],
    ]);
    expect(environment).toStrictEqual(valid);
  });

  it.each([
    ['absent audience', { ...valid, GOOGLE_CLIENT_ID: undefined }],
    ['empty audience', { ...valid, GOOGLE_CLIENT_ID: '' }],
    ['blank audience', { ...valid, GOOGLE_CLIENT_ID: '  ' }],
    ['padded audience', { ...valid, GOOGLE_CLIENT_ID: ' audience ' }],
    ['absent accounts', { GOOGLE_CLIENT_ID: audience }],
    ['empty accounts', { ...valid, AUTH_AUTHORIZED_ACCOUNTS: '' }],
    ['invalid JSON', { ...valid, AUTH_AUTHORIZED_ACCOUNTS: 'SYNTHETIC_PRIVATE_CONFIG' }],
    ['null accounts', { ...valid, AUTH_AUTHORIZED_ACCOUNTS: 'null' }],
    ['array accounts', { ...valid, AUTH_AUTHORIZED_ACCOUNTS: '[]' }],
    ['empty map', { ...valid, AUTH_AUTHORIZED_ACCOUNTS: '{}' }],
    ['blank subject', { ...valid, AUTH_AUTHORIZED_ACCOUNTS: '{" ":"admin"}' }],
    ['padded subject', { ...valid, AUTH_AUTHORIZED_ACCOUNTS: '{" sub":"admin"}' }],
    ['unknown role', { ...valid, AUTH_AUTHORIZED_ACCOUNTS: '{"sub":"owner"}' }],
    ['non-string role', { ...valid, AUTH_AUTHORIZED_ACCOUNTS: '{"sub":true}' }],
  ])('rejects %s without retaining configuration details', (_name, environment) => {
    expect(() => resolveAuthConfig(environment)).toThrow(errorMessage);
    try {
      resolveAuthConfig(environment);
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
      expect((error as Error).message).toBe(errorMessage);
      expect((error as Error & { cause?: unknown }).cause).toBeUndefined();
    }
  });
});

describe('Actual root-module mandatory auth configuration', () => {
  afterEach(() => jest.restoreAllMocks());

  it.each([
    ['absent audience', { AUTH_AUTHORIZED_ACCOUNTS: accounts }],
    ['malformed accounts', { GOOGLE_CLIENT_ID: audience, AUTH_AUTHORIZED_ACCOUNTS: 'SYNTHETIC_PRIVATE_CONFIG' }],
  ])('fails startup with %s before an application can serve health', async (_name, environment) => {
    jest.replaceProperty(process, 'env', { NODE_ENV: 'test', ...environment });
    await expect(Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(DatabaseService).useValue({ isReady: () => Promise.resolve(true) }).compile())
      .rejects.toThrow(errorMessage);
  });
});
