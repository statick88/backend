import { BadRequestException } from '@nestjs/common';

import type { DatabaseService } from '../src/database/database.service';
import { ProductsController } from '../src/products/products.controller';

describe('ProductsController unit rules', () => {
  const id = '11111111-1111-4111-8111-111111111111';
  const product = { id, name: 'Product', category: 'Category' };
  let database: {
    createProduct: jest.Mock;
    updateProduct: jest.Mock;
    findProduct: jest.Mock;
    listProducts: jest.Mock;
  };
  let controller: ProductsController;

  beforeEach(() => {
    database = {
      createProduct: jest.fn(),
      updateProduct: jest.fn(),
      findProduct: jest.fn(),
      listProducts: jest.fn(),
    };
    controller = new ProductsController(database as unknown as DatabaseService);
  });

  it('trims fields and accepts the exact character limits before delegating creation', async () => {
    const name = '🧪'.repeat(160);
    const category = 'c'.repeat(80);
    const expected = { id, name, category };
    database.createProduct.mockResolvedValue(expected);

    await expect(controller.create({ name: ` ${name} `, category: ` ${category} ` })).resolves.toEqual(expected);
    expect(database.createProduct).toHaveBeenCalledTimes(1);
    expect(database.createProduct).toHaveBeenCalledWith(name, category);
  });

  it('trims a partial update without introducing omitted fields', async () => {
    database.updateProduct.mockResolvedValue(product);

    await expect(controller.update(id, { name: ' Product ' })).resolves.toEqual(product);
    expect(database.updateProduct).toHaveBeenCalledTimes(1);
    expect(database.updateProduct).toHaveBeenCalledWith(id, { name: 'Product' });
    expect(database.createProduct).not.toHaveBeenCalled();
  });

  const invalidInputs: unknown[] = [
    null,
    [],
    'product',
    {},
    { name: 'Product' },
    { name: 'Product', category: 'Category', price: 1 },
    { name: 1, category: 'Category' },
    { name: 'Product', category: false },
    { name: ' ', category: 'Category' },
    { name: 'Product', category: ' ' },
    { name: 'x'.repeat(161), category: 'Category' },
    { name: 'Product', category: 'c'.repeat(81) },
  ];

  it.each(invalidInputs.map((body) => ({ body })))('rejects invalid creation input %# before any database call', async ({ body }) => {
    await expect(controller.create(body)).rejects.toThrow(BadRequestException);
    for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
  });

  it.each([{}, { sku: 'not-supported' }])('rejects empty or unsupported updates %# without persistence', async (body) => {
    await expect(controller.update(id, body)).rejects.toThrow(BadRequestException);
    for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
  });

  it('rejects a malformed resource UUID before lookup', async () => {
    await expect(controller.get('not-a-uuid')).rejects.toThrow(BadRequestException);
    for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
  });
});
