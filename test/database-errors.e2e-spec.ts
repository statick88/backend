jest.mock('pg', () => ({ Pool: jest.fn() }));

import { ConsoleLogger, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import type { Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { isDeepStrictEqual } from 'node:util';
import { Pool } from 'pg';
import { authorizedRequest as request, withAuthFixture } from './helpers/auth-fixture';

import { AppModule } from '../src/app.module';

const CHILD_FLAG = 'ISSUE_52_DATABASE_ERROR_CHILD';
const MARKER = '__ISSUE_52_DATABASE_ERROR_RESULT__';
const CANARY_URI = 'postgresql://issue52_canary_user:issue52_canary_password@database.invalid:5432/issue52_canary';
const CANARY_USER = 'issue52_canary_user';
const CANARY_PASSWORD = 'issue52_canary_password';
const SYNTHETIC_DATABASE_URL = CANARY_URI;
const CHILD_TIMEOUT_MS = 20_000;
const CHILD_MAX_BUFFER = 1_024 * 1_024;

interface ChildResult {
  completed: true;
  successStatus: number;
  successBodyExact: boolean;
  successQueryDelta: number;
  failureStatus: number;
  failureEnvelopeExact: boolean;
  failureQueryDelta: number;
  constructorUsesSyntheticConfig: boolean;
  endCalls: number;
  successBodyContainsCanary: boolean;
  failureBodyContainsCanary: boolean;
}

function isChildResult(value: unknown): value is ChildResult {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const result = value as Record<string, unknown>;
  return result.completed === true
    && typeof result.successStatus === 'number'
    && typeof result.successBodyExact === 'boolean'
    && typeof result.successQueryDelta === 'number'
    && typeof result.failureStatus === 'number'
    && typeof result.failureEnvelopeExact === 'boolean'
    && typeof result.failureQueryDelta === 'number'
    && typeof result.constructorUsesSyntheticConfig === 'boolean'
    && typeof result.endCalls === 'number'
    && typeof result.successBodyContainsCanary === 'boolean'
    && typeof result.failureBodyContainsCanary === 'boolean';
}

function parseChildResult(stdout: string): ChildResult | undefined {
  for (const line of stdout.split('\n')) {
    const markerOffset = line.indexOf(MARKER);
    if (markerOffset === -1) {
      continue;
    }

    try {
      const parsed: unknown = JSON.parse(line.slice(markerOffset + MARKER.length));
      if (isChildResult(parsed)) {
        return parsed;
      }
    } catch {
      return undefined;
    }
  }

  return undefined;
}

function containsCanary(value: string): boolean {
  return [CANARY_URI, CANARY_USER, CANARY_PASSWORD].some((canary) => value.includes(canary));
}

if (process.env[CHILD_FLAG] === '1') {
  describe('Database error child probe', () => {
    it('captures the public product-query failure boundary', async () => {
      const fixture = {
        id: '52000000-0000-4000-8000-000000000001',
        name: 'Issue 52 fixture',
        category: 'Adapter evidence',
      };
      const query = jest.fn<Promise<{ rows: typeof fixture[] }>, [statement: string]>(() => Promise.resolve({ rows: [fixture] }));
      const end = jest.fn(() => Promise.resolve());
      jest.mocked(Pool).mockImplementation(() => ({
        query,
        on: jest.fn(),
        end,
      }) as unknown as Pool);

      const moduleRef = await withAuthFixture(Test.createTestingModule({ imports: [AppModule] })).compile();
      const app: INestApplication = moduleRef.createNestApplication({ logger: new ConsoleLogger() });
      await app.init();

      const poolOptions = jest.mocked(Pool).mock.calls[0]?.[0];
      const observations = await (async () => {
        const queryCountBeforeSuccess = query.mock.calls.length;

        try {
          const successResponse = await request(app.getHttpServer() as Server).get('/api/products');
          const successBodyExact = isDeepStrictEqual(successResponse.body, { products: [fixture] });
          const successQueryDelta = query.mock.calls.length - queryCountBeforeSuccess;
          const serializedSuccessBody = JSON.stringify(successResponse.body);
          const successBodyContainsCanary = typeof serializedSuccessBody === 'string' && containsCanary(serializedSuccessBody);

          const inputError = new Error(`driver rejected ${CANARY_URI} user=${CANARY_USER} password=${CANARY_PASSWORD}`);
          query.mockRejectedValueOnce(inputError);
          const queryCountBeforeFailure = query.mock.calls.length;
          const failureResponse = await request(app.getHttpServer() as Server).get('/api/products');
          const failureBody: unknown = failureResponse.body as unknown;
          const failureEnvelopeExact = isDeepStrictEqual(failureBody, { statusCode: 500, message: 'Internal server error' });
          const failureQueryDelta = query.mock.calls.length - queryCountBeforeFailure;
          const serializedFailureBody = JSON.stringify(failureBody);
          const failureBodyContainsCanary = typeof serializedFailureBody === 'string' && containsCanary(serializedFailureBody);

          return {
            successStatus: successResponse.status,
            successBodyExact,
            successQueryDelta,
            failureStatus: failureResponse.status,
            failureEnvelopeExact,
            failureQueryDelta,
            successBodyContainsCanary,
            failureBodyContainsCanary,
          };
        } finally {
          await app.close();
        }
      })();

      const candidate: unknown = {
        completed: true,
        ...observations,
        constructorUsesSyntheticConfig: poolOptions?.connectionString === SYNTHETIC_DATABASE_URL,
        endCalls: end.mock.calls.length,
      };
      if (!isChildResult(candidate)) {
        throw new Error('Child probe did not receive the expected HTTP error envelope');
      }

      const result = candidate;
      process.stdout.write(`${MARKER}${JSON.stringify(result)}\n`);
    });
  });
} else {
  describe('Database error boundary characterization', () => {
    it('contains synthetic driver credentials across the bounded GET /api/products response and framework output', () => {
      const scratch = mkdtempSync(join(tmpdir(), 'issue-52-database-errors-'));
      const childHome = join(scratch, 'home');
      const childTemp = join(scratch, 'tmp');
      const childCache = join(scratch, 'cache');
      mkdirSync(childHome);
      mkdirSync(childTemp);
      mkdirSync(childCache);

      try {
        const requireFromTest = createRequire(__filename);
        const jestCli = requireFromTest.resolve('jest/bin/jest');
        const child = spawnSync(process.execPath, [jestCli, '--runInBand', '--runTestsByPath', __filename], {
          cwd: process.cwd(),
          encoding: 'utf8',
          timeout: CHILD_TIMEOUT_MS,
          maxBuffer: CHILD_MAX_BUFFER,
          env: {
            HOME: childHome,
            TMPDIR: childTemp,
            XDG_CACHE_HOME: childCache,
            PATH: '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin',
            NODE_ENV: 'test',
            DATABASE_URL: SYNTHETIC_DATABASE_URL,
            [CHILD_FLAG]: '1',
          },
        });
        const stdout = child.stdout ?? '';
        const stderr = child.stderr ?? '';
        const result = parseChildResult(stdout);
        const spawnError = child.error;
        const timedOut = spawnError !== undefined && 'code' in spawnError && spawnError.code === 'ETIMEDOUT';
        const childCompleted = {
          exitedSuccessfully: child.status === 0,
          spawnedWithoutError: spawnError === undefined,
          timedOut,
          markerPresent: result !== undefined,
        };

        expect(childCompleted).toEqual({
          exitedSuccessfully: true,
          spawnedWithoutError: true,
          timedOut: false,
          markerPresent: true,
        });
        if (!childCompleted.exitedSuccessfully || !childCompleted.spawnedWithoutError || childCompleted.timedOut || result === undefined) {
          return;
        }

        const observation = {
          successStatus: result.successStatus,
          successBodyExact: result.successBodyExact,
          successQueryDelta: result.successQueryDelta,
          failureStatus: result.failureStatus,
          failureEnvelopeExact: result.failureEnvelopeExact,
          failureQueryDelta: result.failureQueryDelta,
          syntheticConfig: result.constructorUsesSyntheticConfig,
          endCalls: result.endCalls,
          successBodyContainsCanary: result.successBodyContainsCanary,
          failureBodyContainsCanary: result.failureBodyContainsCanary,
          stdoutContainsCanary: containsCanary(stdout),
          stderrContainsCanary: containsCanary(stderr),
          safeDiagnosticPresent: stderr.includes('Database query failed'),
        };

        expect(observation).toEqual({
          successStatus: 200,
          successBodyExact: true,
          successQueryDelta: 1,
          failureStatus: 500,
          failureEnvelopeExact: true,
          failureQueryDelta: 1,
          syntheticConfig: true,
          endCalls: 1,
          successBodyContainsCanary: false,
          failureBodyContainsCanary: false,
          stdoutContainsCanary: false,
          stderrContainsCanary: false,
          safeDiagnosticPresent: true,
        });
      } finally {
        rmSync(scratch, { recursive: true, force: true });
      }
    }, 30_000);
  });
}
