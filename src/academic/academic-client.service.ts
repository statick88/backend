import { Injectable } from '@nestjs/common';
import { ClientRequest, request } from 'node:http';
import { isDeepStrictEqual, TextDecoder } from 'node:util';

const DEADLINE_MS = 2000;
const CONFIGURATION = {
  baseline: 'smallest_synthetic_product_uuid',
  design_version: 'academic-count-v1',
  prototype: 'highest_synthetic_order_record_count',
  tie_break: 'canonical_uuid_ascending',
  trained: false,
  validation: 'synthetic-snapshot-v1',
} as const;

export interface AcademicClientOptions {
  readonly targetUrl: string;
  readonly onAttempt: () => void;
}

interface Product {
  id: string;
  name: string;
  category: string;
}

interface Order {
  id: string;
  product_id: string;
  quantity: number;
}

interface Distribution {
  id: string;
  order_id: string;
  status: 'pending' | 'in_transit' | 'delivered';
}

export interface AcademicSnapshot {
  products: Product[];
  orders: Order[];
  distributions: Distribution[];
}

interface AcademicMethod {
  status: 'candidate' | 'abstain';
  product_id: string | null;
  order_record_count: number | null;
  reason: string;
}

export interface AcademicRecord {
  configuration: typeof CONFIGURATION;
  input: AcademicSnapshot;
  prototype: AcademicMethod;
  baseline: AcademicMethod;
}

export type AcademicOutcome =
  | { status: 'ok' | 'abstain'; record: AcademicRecord }
  | { status: 'invalid_input' | 'timeout' | 'unavailable' | 'invalid_response' };

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function exactKeys(value: Record<string, unknown>, expected: readonly string[]): boolean {
  return Object.keys(value).length === expected.length
    && expected.every((key) => Object.hasOwn(value, key));
}

function canonicalUuid(value: string): string {
  return value.replaceAll('urn:', '').replaceAll('uuid:', '')
    .replace(/^[{}]+|[{}]+$/g, '').replaceAll('-', '').toLowerCase();
}

function isUuid(value: unknown): value is string {
  return typeof value === 'string' && /^[0-9a-f]{32}$/.test(canonicalUuid(value));
}

function isText(value: unknown, limit: number): value is string {
  return typeof value === 'string' && [...value].length <= limit
    && value.replace(/^ +| +$/g, '').length > 0;
}

function isProduct(value: unknown): value is Product {
  return isObject(value) && exactKeys(value, ['id', 'name', 'category'])
    && isUuid(value.id) && isText(value.name, 160) && isText(value.category, 80);
}

function isOrder(value: unknown): value is Order {
  return isObject(value) && exactKeys(value, ['id', 'product_id', 'quantity'])
    && isUuid(value.id) && isUuid(value.product_id)
    && typeof value.quantity === 'number' && Number.isInteger(value.quantity)
    && value.quantity >= 1 && value.quantity <= 2147483647;
}

function isDistribution(value: unknown): value is Distribution {
  return isObject(value) && exactKeys(value, ['id', 'order_id', 'status'])
    && isUuid(value.id) && isUuid(value.order_id)
    && (value.status === 'pending' || value.status === 'in_transit' || value.status === 'delivered');
}

function isSnapshot(value: unknown): value is AcademicSnapshot {
  if (!isObject(value) || !exactKeys(value, ['products', 'orders', 'distributions'])
    || !Array.isArray(value.products) || !Array.isArray(value.orders) || !Array.isArray(value.distributions)) {
    return false;
  }
  const products: unknown[] = value.products;
  const orders: unknown[] = value.orders;
  const distributions: unknown[] = value.distributions;
  if (!products.every(isProduct) || !orders.every(isOrder) || !distributions.every(isDistribution)) {
    return false;
  }
  const productIds = new Set(products.map((product) => canonicalUuid(product.id)));
  const orderIds = new Set(orders.map((order) => canonicalUuid(order.id)));
  const distributionIds = new Set(distributions.map((distribution) => canonicalUuid(distribution.id)));
  return productIds.size === products.length && orderIds.size === orders.length
    && distributionIds.size === distributions.length
    && orders.every((order) => productIds.has(canonicalUuid(order.product_id)))
    && distributions.every((distribution) => orderIds.has(canonicalUuid(distribution.order_id)));
}

function isAcademicMethod(
  value: unknown,
  input: AcademicSnapshot,
  method: 'prototype' | 'baseline',
): value is AcademicMethod {
  if (!isObject(value) || !exactKeys(value, ['status', 'product_id', 'order_record_count', 'reason'])) {
    return false;
  }
  if (input.orders.length === 0) {
    return value.status === 'abstain' && value.product_id === null
      && value.order_record_count === null && value.reason === 'no_order_records';
  }
  const productId = value.product_id;
  const count = value.order_record_count;
  return value.status === 'candidate' && isUuid(productId)
    && input.products.some((product) => canonicalUuid(product.id) === canonicalUuid(productId))
    && typeof count === 'number' && Number.isInteger(count)
    && count >= 0 && count <= input.orders.length
    && value.reason === CONFIGURATION[method];
}

function isAcademicRecord(value: unknown, sentInput: unknown): value is AcademicRecord {
  if (!isObject(value) || !exactKeys(value, ['configuration', 'input', 'prototype', 'baseline'])
    || !isDeepStrictEqual(value.configuration, CONFIGURATION)
    || !isSnapshot(value.input) || !isDeepStrictEqual(value.input, sentInput)) {
    return false;
  }
  return isAcademicMethod(value.prototype, value.input, 'prototype')
    && isAcademicMethod(value.baseline, value.input, 'baseline');
}

@Injectable()
export class AcademicClientService {
  private readonly targetUrl: string;
  private readonly onAttempt: () => void;

  constructor(options: AcademicClientOptions) {
    try {
      const target = new URL(options.targetUrl);
      if (target.protocol !== 'http:' || target.pathname !== '/academic/prototype'
        || target.username !== '' || target.password !== '' || target.search !== '' || target.hash !== '') {
        throw new Error('Invalid academic harness target');
      }
      this.targetUrl = target.href;
    } catch {
      throw new Error('Invalid academic harness target');
    }
    this.onAttempt = options.onAttempt;
  }

  evaluate(input: unknown): Promise<AcademicOutcome> {
    const deadline = performance.now() + DEADLINE_MS;
    let body: string | undefined;
    try {
      body = JSON.stringify(input);
    } catch {
      return Promise.resolve({ status: 'invalid_input' });
    }
    if (body === undefined) {
      return Promise.resolve({ status: 'invalid_input' });
    }
    const encoded = body;
    if (performance.now() >= deadline) {
      return Promise.resolve({ status: 'timeout' });
    }
    return new Promise<AcademicOutcome>((resolve) => {
      let settled = false;
      let outgoing: ClientRequest | undefined;
      const timer = setTimeout(() => {
        finish({ status: 'timeout' });
        outgoing?.destroy();
      }, Math.max(0, deadline - performance.now()));
      const finish = (outcome: AcademicOutcome): void => {
        if (settled) {
          return;
        }
        settled = true;
        clearTimeout(timer);
        resolve(performance.now() >= deadline ? { status: 'timeout' } : outcome);
      };
      try {
        outgoing = request(this.targetUrl, {
          method: 'POST',
          agent: false,
          headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(encoded) },
        }, (response) => {
          response.on('error', () => { finish({ status: 'unavailable' }); });
          response.on('aborted', () => { finish({ status: 'unavailable' }); });
          const httpStatus = response.statusCode ?? 0;
          if (httpStatus !== 200) {
            const outcomeStatus = httpStatus === 422 ? 'invalid_input'
              : httpStatus >= 500 && httpStatus <= 599 ? 'unavailable' : 'invalid_response';
            finish({ status: outcomeStatus });
            response.destroy();
            return;
          }
          const chunks: Buffer[] = [];
          response.on('data', (chunk: Buffer) => { chunks.push(chunk); });
          response.on('end', () => {
            if (settled) {
              return;
            }
            try {
              const data: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)));
              const sentInput: unknown = JSON.parse(encoded);
              if (!isAcademicRecord(data, sentInput)) {
                finish({ status: 'invalid_response' });
                return;
              }
              finish({ status: data.prototype.status === 'abstain' ? 'abstain' : 'ok', record: data });
            } catch {
              finish({ status: 'invalid_response' });
            }
          });
        });
        outgoing.on('error', () => { finish({ status: 'unavailable' }); });
        this.onAttempt();
        outgoing.end(encoded);
      } catch {
        finish({ status: 'unavailable' });
        outgoing?.destroy();
      }
    });
  }
}
