// This file exists only in the check image, never the normal runtime image.
require('reflect-metadata');
const { Test } = require('@nestjs/testing');
const { AppModule } = require('../../dist/app.module');
const { AUTH_CONFIG } = require('../../dist/auth/auth.config');
const { GoogleTokenVerifier } = require('../../dist/auth/google-token.verifier');
const { resolvePort } = require('../../dist/config/port');

async function start() {
  const identities = new Set(['synthetic-admin', 'synthetic-collaborator', 'synthetic-unlisted']);
  const verifier = {
    verify(token) {
      return identities.has(token)
        ? Promise.resolve(token)
        : Promise.reject(new Error('Invalid synthetic test credential'));
    },
  };
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(GoogleTokenVerifier).useValue(verifier).compile();
  const config = moduleRef.get(AUTH_CONFIG);
  if (config.audience !== 'synthetic-client.apps.googleusercontent.com' ||
      config.accounts.size !== 2 ||
      config.accounts.get('synthetic-admin') !== 'admin' ||
      config.accounts.get('synthetic-collaborator') !== 'collaborator') {
    throw new Error('Synthetic smoke configuration is required');
  }

  const app = moduleRef.createNestApplication();
  await app.listen(resolvePort(process.env.PORT));
  const stop = () => { void app.close().then(() => process.exit(0), () => process.exit(1)); };
  process.once('SIGTERM', stop);
  process.once('SIGINT', stop);
}

start().catch(() => {
  console.error('Auth smoke bootstrap failed');
  process.exitCode = 1;
});
