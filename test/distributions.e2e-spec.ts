import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import { authorizedRequest as request, withAuthFixture } from './helpers/auth-fixture';

import { AppModule } from '../src/app.module';
import { DatabaseService } from '../src/database/database.service';
import type { Distribution, DistributionStatus } from '../src/distributions/distribution';
import type { Order } from '../src/orders/order';

describe('Distribution endpoints', () => {
  let app: INestApplication;
  const orders = new Map<string, Order>();
  const distributions = new Map<string, Distribution>();
  let nextId = 0;
  const orderId = '00000000-0000-4000-8000-000000000001';
  const database = {
    isReady: jest.fn<Promise<boolean>, []>(),
    listOrders: jest.fn((): Promise<Order[]> => Promise.resolve([...orders.values()])),
    findOrder: jest.fn((id: string): Promise<Order | undefined> => Promise.resolve(orders.get(id))),
    createDistribution: jest.fn((requestedOrderId: string): Promise<Distribution> => {
      nextId += 1;
      const distribution = {
        id: `10000000-0000-4000-8000-${nextId.toString().padStart(12, '0')}`,
        orderId: requestedOrderId,
        status: 'pending' as const,
      };
      distributions.set(distribution.id, distribution);
      return Promise.resolve(distribution);
    }),
    listDistributions: jest.fn((): Promise<Distribution[]> => Promise.resolve([...distributions.values()])),
    findDistribution: jest.fn((id: string): Promise<Distribution | undefined> => Promise.resolve(distributions.get(id))),
    updateDistribution: jest.fn((id: string, status: DistributionStatus): Promise<Distribution | undefined> => {
      const distribution = distributions.get(id);
      if (distribution === undefined) {
        return Promise.resolve(undefined);
      }

      const updated = { ...distribution, status };
      distributions.set(id, updated);
      return Promise.resolve(updated);
    }),
  };

  beforeAll(async () => {
    database.isReady.mockResolvedValue(true);
    const moduleRef = await withAuthFixture(Test.createTestingModule({ imports: [AppModule] }))
      .overrideProvider(DatabaseService)
      .useValue(database)
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  beforeEach(() => {
    orders.clear();
    distributions.clear();
    nextId = 0;
    orders.set(orderId, { id: orderId, productId: '00000000-0000-4000-8000-000000000002', quantity: 2 });
    jest.clearAllMocks();
    database.isReady.mockResolvedValue(true);
  });

  afterAll(async () => {
    await app.close();
  });

  async function snapshotCollections() {
    const server = app.getHttpServer() as Server;
    const ordersResponse = await request(server).get('/api/orders').expect(200);
    const distributionsResponse = await request(server).get('/api/distributions').expect(200);
    const orderBody = ordersResponse.body as { orders: Order[] };
    const distributionBody = distributionsResponse.body as { distributions: Distribution[] };

    return {
      orders: orderBody.orders,
      orderCount: orderBody.orders.length,
      distributions: distributionBody.distributions,
      distributionCount: distributionBody.distributions.length,
    };
  }

  it('creates a pending distribution for an existing order and lists and gets it', async () => {
    const server = app.getHttpServer() as Server;
    const before = await snapshotCollections();
    expect(before.orderCount).toBe(1);
    expect(before.distributionCount).toBe(0);

    await request(server)
      .post('/api/distributions')
      .send({ orderId })
      .expect(201)
      .expect({ id: '10000000-0000-4000-8000-000000000001', orderId, status: 'pending' });

    await request(server)
      .get('/api/distributions')
      .expect(200)
      .expect({ distributions: [{ id: '10000000-0000-4000-8000-000000000001', orderId, status: 'pending' }] });
    await request(server)
      .get('/api/distributions/10000000-0000-4000-8000-000000000001')
      .expect(200)
      .expect({ id: '10000000-0000-4000-8000-000000000001', orderId, status: 'pending' });

    expect(await snapshotCollections()).toEqual({
      ...before,
      distributions: [{ id: '10000000-0000-4000-8000-000000000001', orderId, status: 'pending' }],
      distributionCount: before.distributionCount + 1,
    });
  });

  it('allows only forward status transitions', async () => {
    const server = app.getHttpServer() as Server;
    await request(server).post('/api/distributions').send({ orderId }).expect(201);
    const distributionId = '10000000-0000-4000-8000-000000000001';
    const path = `/api/distributions/${distributionId}`;

    await request(server).patch(path).send({ status: 'delivered' }).expect(400);
    await request(server).patch(path).send({ status: 'in_transit' }).expect(200).expect({ id: distributionId, orderId, status: 'in_transit' });
    await request(server).patch(path).send({ status: 'delivered' }).expect(200).expect({ id: distributionId, orderId, status: 'delivered' });

    await request(server).patch(path).send({ status: 'delivered' }).expect(400);
    await request(server).patch(path).send({ status: 'in_transit' }).expect(400);
    await request(server).patch(path).send({ status: 'pending' }).expect(400);
  });

  it('returns 400 when a guarded update loses a concurrent transition race', async () => {
    const server = app.getHttpServer() as Server;
    const distributionId = '10000000-0000-4000-8000-000000000001';
    await request(server).post('/api/distributions').send({ orderId }).expect(201);

    database.updateDistribution.mockImplementationOnce((id: string, status: DistributionStatus): Promise<Distribution | undefined> => {
      const distribution = distributions.get(id);
      if (distribution !== undefined) {
        distributions.set(id, { ...distribution, status });
      }
      return Promise.resolve(undefined);
    });

    await request(server).patch(`/api/distributions/${distributionId}`).send({ status: 'in_transit' }).expect(400);
    expect(database.findDistribution).toHaveBeenCalledTimes(2);
    expect(distributions.get(distributionId)?.status).toBe('in_transit');
  });

  it('rejects malformed, missing, unsupported, and invalid input without persisting distributions', async () => {
    const server = app.getHttpServer() as Server;

    // Keep existing data present so rejected requests cannot silently clear it.
    await request(server).post('/api/distributions').send({ orderId }).expect(201);
    const before = await snapshotCollections();
    expect(before.orderCount).toBe(1);
    expect(before.distributionCount).toBe(1);
    const badRequest = { message: 'Bad Request', statusCode: 400 };

    for (const body of [{}, { orderId, status: 'pending' }, { orderId: 'not-a-uuid' }, { orderId: 1 }]) {
      await request(server).post('/api/distributions').send(body).expect(400).expect(badRequest);
      expect(await snapshotCollections()).toEqual(before);
    }
    await request(server).post('/api/distributions').set('Content-Type', 'application/json').send('{').expect(400);
    expect(await snapshotCollections()).toEqual(before);

    const path = '/api/distributions/10000000-0000-4000-8000-000000000001';
    for (const body of [{}, { status: 'pending', orderId }, { status: 'lost' }, { status: 1 }]) {
      await request(server).patch(path).send(body).expect(400).expect(badRequest);
      expect(await snapshotCollections()).toEqual(before);
    }
    await request(server).get('/api/distributions/not-a-uuid').expect(400).expect(badRequest);
    expect(await snapshotCollections()).toEqual(before);
    await request(server).patch('/api/distributions/not-a-uuid').send({ status: 'in_transit' }).expect(400).expect(badRequest);
    expect(await snapshotCollections()).toEqual(before);
    await request(server).patch(path).set('Content-Type', 'application/json').send('{').expect(400);
    expect(await snapshotCollections()).toEqual(before);

    // Rejections must not consume the next externally observable identifier.
    await request(server).post('/api/distributions').send({ orderId }).expect(201)
      .expect({ id: '10000000-0000-4000-8000-000000000002', orderId, status: 'pending' });
  });

  it('returns 404 for absent orders and distributions', async () => {
    const server = app.getHttpServer() as Server;
    const absentId = '00000000-0000-4000-8000-000000000000';

    await request(server).post('/api/distributions').send({ orderId }).expect(201);
    const before = await snapshotCollections();
    expect(before.orderCount).toBe(1);
    expect(before.distributionCount).toBe(1);
    const notFound = { message: 'Not Found', statusCode: 404 };

    await request(server).post('/api/distributions').send({ orderId: absentId }).expect(404).expect(notFound);
    expect(await snapshotCollections()).toEqual(before);
    await request(server).get(`/api/distributions/${absentId}`).expect(404).expect(notFound);
    expect(await snapshotCollections()).toEqual(before);
    await request(server).patch(`/api/distributions/${absentId}`).send({ status: 'in_transit' }).expect(404).expect(notFound);
    expect(await snapshotCollections()).toEqual(before);

    await request(server).post('/api/distributions').send({ orderId }).expect(201)
      .expect({ id: '10000000-0000-4000-8000-000000000002', orderId, status: 'pending' });
  });

  it('does not expose deletion or unsupported distribution fields', async () => {
    const server = app.getHttpServer() as Server;

    await request(server).delete('/api/distributions/10000000-0000-4000-8000-000000000001').expect(404);
    await request(server).post('/api/distributions').send({ orderId, carrier: 'Carrier' }).expect(400);
  });
});
