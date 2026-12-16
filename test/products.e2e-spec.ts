import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import { authorizedRequest as request, withAuthFixture } from './helpers/auth-fixture';

import { AppModule } from '../src/app.module';
import { DatabaseService } from '../src/database/database.service';
import type { Product } from '../src/products/product';

describe('Product endpoints', () => {
  let app: INestApplication;
  const products = new Map<string, Product>();
  let nextId = 0;
  const database = {
    isReady: jest.fn<Promise<boolean>, []>(),
    createProduct: jest.fn((name: string, category: string): Promise<Product> => {
      nextId += 1;
      const product = { id: `00000000-0000-4000-8000-${nextId.toString().padStart(12, '0')}`, name, category };
      products.set(product.id, product);
      return Promise.resolve(product);
    }),
    listProducts: jest.fn((): Promise<Product[]> => Promise.resolve([...products.values()])),
    findProduct: jest.fn((id: string): Promise<Product | undefined> => Promise.resolve(products.get(id))),
    updateProduct: jest.fn((id: string, changes: Partial<Pick<Product, 'name' | 'category'>>): Promise<Product | undefined> => {
      const product = products.get(id);
      if (product === undefined) {
        return Promise.resolve(undefined);
      }

      const updated = { ...product, ...changes };
      products.set(id, updated);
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
    products.clear();
    nextId = 0;
    jest.clearAllMocks();
    database.isReady.mockResolvedValue(true);
  });

  afterAll(async () => {
    await app.close();
  });

  const badRequest = { message: 'Bad Request', statusCode: 400 };

  async function seedCatalog() {
    const server = app.getHttpServer() as Server;
    await request(server).post('/api/products').send({ name: 'Notebook', category: 'Stationery' }).expect(201);
    const response = await request(server).get('/api/products').expect(200);
    const catalog = response.body as { products: Product[] };
    expect(catalog.products).toHaveLength(1);
    return catalog;
  }

  async function expectCatalogUnchanged(catalog: { products: Product[] }) {
    await request(app.getHttpServer() as Server).get('/api/products').expect(200).expect(catalog);
  }

  it('creates a product with a server-generated UUID and persists trimmed supported fields', async () => {
    const server = app.getHttpServer() as Server;

    await request(server)
      .post('/api/products')
      .send({ name: '  Notebook  ', category: '  Stationery  ' })
      .expect(201)
      .expect({ id: '00000000-0000-4000-8000-000000000001', name: 'Notebook', category: 'Stationery' });

    expect(database.createProduct).toHaveBeenCalledWith('Notebook', 'Stationery');
    expect(products.get('00000000-0000-4000-8000-000000000001')).toEqual({
      id: '00000000-0000-4000-8000-000000000001',
      name: 'Notebook',
      category: 'Stationery',
    });
  });

  it('lists persisted products in the products envelope', async () => {
    const server = app.getHttpServer() as Server;
    await request(server).post('/api/products').send({ name: 'Notebook', category: 'Stationery' }).expect(201);

    await request(server)
      .get('/api/products')
      .expect(200)
      .expect({ products: [{ id: '00000000-0000-4000-8000-000000000001', name: 'Notebook', category: 'Stationery' }] });
  });

  it('gets a persisted product by UUID', async () => {
    const server = app.getHttpServer() as Server;
    await request(server).post('/api/products').send({ name: 'Notebook', category: 'Stationery' }).expect(201);

    await request(server)
      .get('/api/products/00000000-0000-4000-8000-000000000001')
      .expect(200)
      .expect({ id: '00000000-0000-4000-8000-000000000001', name: 'Notebook', category: 'Stationery' });
  });

  it('updates one or both supported fields while preserving the immutable identifier', async () => {
    const server = app.getHttpServer() as Server;
    await request(server).post('/api/products').send({ name: 'Notebook', category: 'Stationery' }).expect(201);

    await request(server)
      .patch('/api/products/00000000-0000-4000-8000-000000000001')
      .send({ name: '  Journal  ', category: '  Paper goods  ' })
      .expect(200)
      .expect({ id: '00000000-0000-4000-8000-000000000001', name: 'Journal', category: 'Paper goods' });
  });

  it('rejects invalid JSON with the default 400 error envelope', async () => {
    const server = app.getHttpServer() as Server;
    const before = await seedCatalog();

    await request(server)
      .post('/api/products')
      .set('Content-Type', 'application/json')
      .send('{')
      .expect(400)
      .expect((response) => {
        expect(response.text).toContain('"statusCode":400');
      });
    await expectCatalogUnchanged(before);
  });

  it('rejects unsupported fields without persisting a product', async () => {
    const server = app.getHttpServer() as Server;

    const before = await seedCatalog();
    await request(server).post('/api/products').send({ name: 'Notebook', category: 'Stationery', price: 10 }).expect(400).expect(badRequest);
    await expectCatalogUnchanged(before);
  });

  it('rejects missing, blank, non-string, and oversized required field values without persisting a product', async () => {
    const server = app.getHttpServer() as Server;
    const before = await seedCatalog();

    for (const body of [
      { category: 'Stationery' },
      { name: ' ', category: 'Stationery' },
      { name: 1, category: 'Stationery' },
      { name: 'a'.repeat(161), category: 'Stationery' },
      { name: 'Notebook' },
      { name: 'Notebook', category: ' ' },
      { name: 'Notebook', category: 1 },
      { name: 'Notebook', category: 'a'.repeat(81) },
    ]) {
      await request(server).post('/api/products').send(body).expect(400).expect(badRequest);
      await expectCatalogUnchanged(before);
    }

    await request(server).post('/api/products').send({ name: 'Journal', category: 'Stationery' }).expect(201)
      .expect({ id: '00000000-0000-4000-8000-000000000002', name: 'Journal', category: 'Stationery' });
  });

  it('uses Unicode code-point limits for category values', async () => {
    const server = app.getHttpServer() as Server;
    const validCategory = '😀'.repeat(80);

    await request(server).post('/api/products').send({ name: 'Notebook', category: validCategory }).expect(201);
    await request(server).post('/api/products').send({ name: 'Notebook', category: '😀'.repeat(81) }).expect(400);
    expect(products.size).toBe(1);
  });

  it('uses Unicode code-point limits for product names', async () => {
    const server = app.getHttpServer() as Server;
    const validName = '😀'.repeat(160);

    await request(server).post('/api/products').send({ name: validName, category: 'Stationery' }).expect(201);
    await request(server).post('/api/products').send({ name: '😀'.repeat(161), category: 'Stationery' }).expect(400);
    expect(products.size).toBe(1);
  });

  it('rejects a non-UUID identifier without changing a product', async () => {
    const server = app.getHttpServer() as Server;

    const before = await seedCatalog();
    await request(server).patch('/api/products/not-a-uuid').send({ name: 'Journal' }).expect(400).expect(badRequest);
    await expectCatalogUnchanged(before);
  });

  it('requires PATCH to contain at least one supported field and rejects unsupported or invalid updates', async () => {
    const server = app.getHttpServer() as Server;
    const before = await seedCatalog();

    for (const body of [{}, { id: '00000000-0000-4000-8000-000000000001' }, { stock: 1 }, { name: ' ' }, { category: 'a'.repeat(81) }, { name: 'Journal', category: ' ' }]) {
      await request(server).patch('/api/products/00000000-0000-4000-8000-000000000001').send(body).expect(400).expect(badRequest);
      await expectCatalogUnchanged(before);
    }

    expect(products.get('00000000-0000-4000-8000-000000000001')).toEqual({
      id: '00000000-0000-4000-8000-000000000001',
      name: 'Notebook',
      category: 'Stationery',
    });
  });

  it('returns 404 for an absent product', async () => {
    const server = app.getHttpServer() as Server;

    const before = await seedCatalog();
    const notFound = { message: 'Not Found', statusCode: 404 };
    await request(server).get('/api/products/00000000-0000-4000-8000-000000000000').expect(404).expect(notFound);
    await expectCatalogUnchanged(before);
    await request(server).patch('/api/products/00000000-0000-4000-8000-000000000000').send({ name: 'Journal' }).expect(404).expect(notFound);
    await expectCatalogUnchanged(before);
  });

  it('does not expose a delete operation', async () => {
    const server = app.getHttpServer() as Server;

    await request(server).delete('/api/products/00000000-0000-4000-8000-000000000000').expect(404);
  });
});
