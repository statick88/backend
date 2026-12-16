import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import { authorizedRequest as request, withAuthFixture } from './helpers/auth-fixture';

import { AppModule } from '../src/app.module';
import { DatabaseService } from '../src/database/database.service';
import type { Order } from '../src/orders/order';
import type { Product } from '../src/products/product';

describe('Order endpoints', () => {
  let app: INestApplication;
  const products = new Map<string, Product>();
  const orders = new Map<string, Order>();
  let nextId = 0;
  const productId = '00000000-0000-4000-8000-000000000001';
  const database = {
    isReady: jest.fn<Promise<boolean>, []>(),
    findProduct: jest.fn((id: string): Promise<Product | undefined> => Promise.resolve(products.get(id))),
    createOrder: jest.fn((requestedProductId: string, quantity: number): Promise<Order> => {
      nextId += 1;
      const order = { id: `00000000-0000-4000-8000-${nextId.toString().padStart(12, '0')}`, productId: requestedProductId, quantity };
      orders.set(order.id, order);
      return Promise.resolve(order);
    }),
    listOrders: jest.fn((): Promise<Order[]> => Promise.resolve([...orders.values()])),
    findOrder: jest.fn((id: string): Promise<Order | undefined> => Promise.resolve(orders.get(id))),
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
    products.clear();
    orders.clear();
    nextId = 0;
    products.set(productId, { id: productId, name: 'Notebook', category: 'Stationery' });
    jest.clearAllMocks();
    database.isReady.mockResolvedValue(true);
  });

  afterAll(async () => {
    await app.close();
  });

  it('creates an order with a server-generated UUID for an existing product', async () => {
    const server = app.getHttpServer() as Server;

    await request(server)
      .post('/api/orders')
      .send({ productId, quantity: 2 })
      .expect(201)
      .expect({ id: '00000000-0000-4000-8000-000000000001', productId, quantity: 2 });

    expect(database.createOrder).toHaveBeenCalledWith(productId, 2);
  });

  it('lists and gets persisted orders', async () => {
    const server = app.getHttpServer() as Server;
    await request(server).post('/api/orders').send({ productId, quantity: 2 }).expect(201);

    await request(server)
      .get('/api/orders')
      .expect(200)
      .expect({ orders: [{ id: '00000000-0000-4000-8000-000000000001', productId, quantity: 2 }] });
    await request(server)
      .get('/api/orders/00000000-0000-4000-8000-000000000001')
      .expect(200)
      .expect({ id: '00000000-0000-4000-8000-000000000001', productId, quantity: 2 });
  });

  it('rejects malformed, missing, unsupported, and invalid order bodies without persisting orders', async () => {
    const server = app.getHttpServer() as Server;

    for (const body of [
      {},
      { productId },
      { quantity: 1 },
      { productId, quantity: 1, status: 'new' },
      { productId: 'not-a-uuid', quantity: 1 },
      { productId: 1, quantity: 1 },
      { productId, quantity: 0 },
      { productId, quantity: -1 },
      { productId, quantity: 1.5 },
      { productId, quantity: 2_147_483_648 },
      { productId, quantity: '1' },
    ]) {
      await request(server).post('/api/orders').send(body).expect(400);
    }
    await request(server).post('/api/orders').set('Content-Type', 'application/json').send('{').expect(400);

    expect(orders.size).toBe(0);
  });

  it('returns 404 for an unknown product without persisting an order', async () => {
    const server = app.getHttpServer() as Server;

    await request(server).post('/api/orders').send({ productId: '00000000-0000-4000-8000-000000000000', quantity: 1 }).expect(404);

    expect(orders.size).toBe(0);
  });

  it('returns 400 for a non-UUID order identifier and 404 for an unknown order', async () => {
    const server = app.getHttpServer() as Server;

    await request(server).get('/api/orders/not-a-uuid').expect(400);
    await request(server).get('/api/orders/00000000-0000-4000-8000-000000000000').expect(404);
  });

  it('does not expose update or delete operations', async () => {
    const server = app.getHttpServer() as Server;

    await request(server).patch('/api/orders/00000000-0000-4000-8000-000000000000').send({ quantity: 2 }).expect(404);
    await request(server).delete('/api/orders/00000000-0000-4000-8000-000000000000').expect(404);
  });
});
