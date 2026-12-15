jest.mock('pg', () => ({ Pool: jest.fn() }));

import { ConsoleLogger, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import type { Server } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { Pool } from 'pg';
import request from 'supertest';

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
  status: number;
  body: unknown;
  constructorUsesSyntheticConfig: boolean;
  queryDelta: number;
  endCalls: number;
}

function isChildResult(value: unknown): value is ChildResult {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const result = value as Record<string, unknown>;
  if (result.completed !== true || typeof result.status !== 'number' || typeof result.constructorUsesSyntheticConfig !== 'boolean'
    || typeof result.queryDelta !== 'number' || typeof result.endCalls !== 'number') {
    return false;
  }

  return 'body' in result;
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
      const query = jest.fn<Promise<{ rows: never[] }>, [statement: string]>(() => Promise.resolve({ rows: [] }));
      const end = jest.fn(() => Promise.resolve());
      jest.mocked(Pool).mockImplementation(() => ({
        query,
        on: jest.fn(),
        end,
      }) as unknown as Pool);

      const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
      const app: INestApplication = moduleRef.createNestApplication({ logger: new ConsoleLogger() });
      await app.init();

      const poolOptions = jest.mocked(Pool).mock.calls[0]?.[0];
      const queryCountBeforeRequest = query.mock.calls.length;
      query.mockRejectedValueOnce(new Error(`driver rejected ${CANARY_URI} user=${CANARY_USER} password=${CANARY_PASSWORD}`));
      const response = await (async () => {
        try {
          return await request(app.getHttpServer() as Server).get('/api/products');
        } finally {
          await app.close();
        }
      })();

      const responseBody: unknown = response.body as unknown;
      const candidate: unknown = {
        completed: true,
        status: response.status,
        body: responseBody,
        constructorUsesSyntheticConfig: poolOptions?.connectionString === SYNTHETIC_DATABASE_URL,
        queryDelta: query.mock.calls.length - queryCountBeforeRequest,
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

        const bodySerialized = JSON.stringify(result.body);
        const bodyIsSerialized = typeof bodySerialized === 'string';
        const body = result.body;
        const genericEnvelope = typeof body === 'object' && body !== null
          && 'message' in body && body.message === 'Internal server error'
          && 'statusCode' in body && body.statusCode === 500;
        const observation = {
          status: result.status,
          genericEnvelope,
          syntheticConfig: result.constructorUsesSyntheticConfig,
          queryDelta: result.queryDelta,
          endCalls: result.endCalls,
          bodyIsSerialized,
          httpBodyContainsCanary: bodyIsSerialized && containsCanary(bodySerialized),
          stdoutContainsCanary: containsCanary(stdout),
          stderrContainsCanary: containsCanary(stderr),
        };

        expect(observation).toEqual({
          status: 500,
          genericEnvelope: true,
          syntheticConfig: true,
          queryDelta: 1,
          endCalls: 1,
          bodyIsSerialized: true,
          httpBodyContainsCanary: false,
          stdoutContainsCanary: false,
          stderrContainsCanary: false,
        });
      } finally {
        rmSync(scratch, { recursive: true, force: true });
      }
    }, 30_000);
  });
}
