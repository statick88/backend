import { ConsoleLogger } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { createServer, Server } from 'node:http';

import { AcademicClientService, AcademicOutcome } from '../src/academic/academic-client.service';

const CANARY = 'ACADEMIC_SYNTHETIC_PRIVATE_VALUE';
const P1 = '00000000-0000-4000-8000-000000000001';
const P2 = '00000000-0000-4000-8000-000000000002';

function snapshot() {
  return {
    products: [
      { id: P1, name: 'Synthetic product', category: 'Synthetic' },
      { id: P2, name: 'Synthetic product', category: 'Synthetic' },
    ],
    orders: [{ id: '00000000-0000-4000-8000-000000000003', product_id: P1, quantity: 1 }],
    distributions: [{
      id: '00000000-0000-4000-8000-000000000004',
      order_id: '00000000-0000-4000-8000-000000000003',
      status: 'pending',
    }],
  };
}

function record(input: unknown = snapshot()) {
  return {
    configuration: {
      baseline: 'smallest_synthetic_product_uuid',
      design_version: 'academic-count-v1',
      prototype: 'highest_synthetic_order_record_count',
      tie_break: 'canonical_uuid_ascending',
      trained: false,
      validation: 'synthetic-snapshot-v1',
    },
    input,
    prototype: {
      status: 'candidate',
      product_id: P1,
      order_record_count: 1,
      reason: 'highest_synthetic_order_record_count',
    },
    baseline: {
      status: 'candidate',
      product_id: P1,
      order_record_count: 1,
      reason: 'smallest_synthetic_product_uuid',
    },
  };
}

const emptyInput = { ...snapshot(), orders: [], distributions: [] };
const abstention = {
  status: 'abstain',
  product_id: null,
  order_record_count: null,
  reason: 'no_order_records',
};
const emptyRecord = { ...record(emptyInput), prototype: abstention, baseline: abstention };
const original = record();
const secondInput = {
  ...snapshot(),
  orders: snapshot().orders.map((order) => ({ ...order, product_id: P2 })),
};
const secondRecord = {
  ...record(secondInput),
  prototype: { ...original.prototype, product_id: P2 },
  baseline: { ...original.baseline, order_record_count: 0 },
};
const tieInput = {
  ...snapshot(),
  products: [...snapshot().products].reverse(),
  orders: [
    ...snapshot().orders,
    { id: '00000000-0000-4000-8000-000000000005', product_id: P2, quantity: 1 },
  ],
};
const canaryInput = {
  ...snapshot(),
  products: snapshot().products.map((product) => ({ ...product, name: CANARY })),
};

interface Scenario {
  name: string;
  outcome: AcademicOutcome['status'];
  status?: number;
  response?: unknown;
  raw?: string;
  input?: unknown;
  expectedRecord?: unknown;
  fault?: 'refused' | 'delayed' | 'redirect';
  payloadTarget?: boolean;
}

const scenarios: Scenario[] = [
  { name: 'returns the complete validated academic record', outcome: 'ok', response: original, expectedRecord: original },
  {
    name: 'returns validated abstention without inventing a candidate',
    outcome: 'abstain',
    input: emptyInput,
    response: emptyRecord,
    expectedRecord: emptyRecord,
  },
  {
    name: 'accepts the published zero-count baseline without copying the prototype count',
    outcome: 'ok',
    input: secondInput,
    response: secondRecord,
    expectedRecord: secondRecord,
  },
  {
    name: 'preserves the producer tie-break fixture and input row order',
    outcome: 'ok',
    input: tieInput,
    response: record(tieInput),
    expectedRecord: record(tieInput),
  },
  {
    name: 'returns valid synthetic input canaries without logging them',
    outcome: 'ok',
    input: canaryInput,
    response: record(canaryInput),
    expectedRecord: record(canaryInput),
  },
  {
    name: 'maps 422 without reflecting remote validation values',
    outcome: 'invalid_input',
    status: 422,
    response: { errors: [CANARY], trace: CANARY },
  },
  {
    name: 'rejects malformed 200 JSON without reflecting the parse error',
    outcome: 'invalid_response',
    raw: CANARY + '{not-json',
  },
  {
    name: 'rejects an incomplete 200 record',
    outcome: 'invalid_response',
    response: { configuration: original.configuration, input: original.input, prototype: original.prototype },
  },
  {
    name: 'rejects unexpected successful HTTP status',
    outcome: 'invalid_response',
    status: 201,
    response: original,
  },
  {
    name: 'maps 500 without a partial record or remote values',
    outcome: 'unavailable',
    status: 500,
    response: { errors: [CANARY], record: original, trace: CANARY },
  },
  { name: 'observes one client attempt when the connection is refused', outcome: 'unavailable', fault: 'refused' },
  { name: 'enforces an absolute 2000ms deadline', outcome: 'timeout', fault: 'delayed', response: original },
  { name: 'does not follow a redirect', outcome: 'invalid_response', fault: 'redirect' },
  {
    name: 'rejects a claim of training',
    outcome: 'invalid_response',
    response: { ...original, configuration: { ...original.configuration, trained: true } },
  },
  {
    name: 'rejects input that differs from the sent snapshot',
    outcome: 'invalid_response',
    response: { ...original, input: emptyInput },
  },
];

async function listen(server: Server): Promise<number> {
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      server.removeListener('error', reject);
      resolve();
    });
  });
  const address = server.address();
  if (address === null || typeof address === 'string') {
    throw new Error('Owned HTTP harness did not expose a numeric address');
  }
  return address.port;
}

async function close(server: Server): Promise<void> {
  server.closeAllConnections();
  if (server.listening) {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }
}

async function runScenario(scenario: Scenario): Promise<void> {
  const received: { method: string | undefined; path: string | undefined; body: unknown }[] = [];
  const timers: ReturnType<typeof setTimeout>[] = [];
  const attempts: number[] = [];
  const server: Server = createServer((request, response) => {
    const chunks: Buffer[] = [];
    request.on('data', (chunk: Buffer) => { chunks.push(chunk); });
    request.on('end', () => {
      let body: unknown;
      try {
        body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;
      } catch {
        body = null;
      }
      received.push({ method: request.method, path: request.url, body });
      response.setHeader('Content-Type', 'application/json');
      if (request.url === '/redirected') {
        response.end(JSON.stringify(original));
        return;
      }
      if (scenario.fault === 'redirect') {
        const address = server.address();
        if (address === null || typeof address === 'string') {
          throw new Error('Owned redirect harness address missing');
        }
        response.writeHead(302, { Location: 'http://127.0.0.1:' + address.port + '/redirected' });
        response.end(CANARY);
        return;
      }
      response.statusCode = scenario.status ?? 200;
      const content = scenario.raw ?? JSON.stringify(scenario.response ?? {});
      if (scenario.fault === 'delayed') {
        response.write(' ');
        timers.push(setInterval(() => { response.write(' '); }, 100));
        timers.push(setTimeout(() => { response.end(content); }, 3500));
      } else {
        response.end(content);
      }
    });
  });

  const port = await listen(server);
  const targetUrl = 'http://127.0.0.1:' + port + '/academic/prototype';
  if (scenario.fault === 'refused') {
    await close(server);
  }
  const input: unknown = scenario.payloadTarget
    ? { ...snapshot(), url: 'http://127.0.0.1:' + port + '/payload-target' }
    : scenario.input ?? snapshot();
  const before = structuredClone(input);
  let moduleRef: TestingModule | undefined;
  try {
    moduleRef = await Test.createTestingModule({
      providers: [{
        provide: AcademicClientService,
        useFactory: () => new AcademicClientService({
          targetUrl,
          onAttempt: () => { attempts.push(1); },
        }),
      }],
    }).setLogger(new ConsoleLogger()).compile();
    const start = performance.now();
    const result = await moduleRef.get(AcademicClientService).evaluate(input);
    const elapsed = performance.now() - start;
    const expected = scenario.expectedRecord === undefined
      ? { status: scenario.outcome }
      : { status: scenario.outcome, record: scenario.expectedRecord };
    expect(result).toStrictEqual(expected);
    expect(attempts).toEqual([1]);
    expect(input).toEqual(before);
    if (scenario.fault !== 'refused') {
      expect(received).toEqual([{ method: 'POST', path: '/academic/prototype', body: input }]);
    }
    if (scenario.fault === 'delayed') {
      expect(elapsed).toBeGreaterThanOrEqual(1900);
      expect(elapsed).toBeLessThan(3000);
    }
  } finally {
    for (const timer of timers) {
      clearTimeout(timer);
    }
    await moduleRef?.close();
    await close(server);
  }
}

describe('Academic client C2 fundamental/configuration safety', () => {
  for (const scenario of scenarios) {
    it(scenario.name, async () => {
      await runScenario(scenario);
    }, 10000);
  }
});
