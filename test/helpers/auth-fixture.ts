import type { TestingModuleBuilder } from '@nestjs/testing';
import type { Server } from 'node:http';
import request from 'supertest';

import { AUTH_CONFIG, resolveAuthConfig } from '../../src/auth/auth.config';
import { GoogleTokenVerifier } from '../../src/auth/google-token.verifier';

export const authFixtureConfig = resolveAuthConfig({
  GOOGLE_CLIENT_ID: 'synthetic-client.apps.googleusercontent.com',
  AUTH_AUTHORIZED_ACCOUNTS: JSON.stringify({
    'synthetic-admin': 'admin',
    'synthetic-collaborator': 'collaborator',
  }),
});
export const adminAuthorization = 'Bearer synthetic-admin';
export const collaboratorAuthorization = 'Bearer synthetic-collaborator';

export function createVerifierFixture() {
  return {
    verify: jest.fn((token: string): Promise<string> => {
      if (['synthetic-admin', 'synthetic-collaborator', 'synthetic-unlisted'].includes(token)) {
        return Promise.resolve(token);
      }
      return Promise.reject(new Error('SYNTHETIC_PRIVATE_AUTH_DETAILS'));
    }),
  };
}

export function withAuthFixture(builder: TestingModuleBuilder): TestingModuleBuilder {
  return builder.overrideProvider(AUTH_CONFIG).useValue(authFixtureConfig)
    .overrideProvider(GoogleTokenVerifier).useValue(createVerifierFixture());
}

export function authorizedRequest(server: Server) {
  return request.agent(server).set('Authorization', adminAuthorization);
}
