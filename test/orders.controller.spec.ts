import { BadRequestException, NotFoundException } from '@nestjs/common';

import type { DatabaseService } from '../src/database/database.service';
import { OrdersController } from '../src/orders/orders.controller';

describe('OrdersController unit rules', () => {
  const id = '11111111-1111-4111-8111-111111111111';
  const productId = '22222222-2222-4222-8222-222222222222';
  let database: {
    findProduct: jest.Mock;
    createOrder: jest.Mock;
    findOrder: jest.Mock;
    listOrders: jest.Mock;
  };
  let controller: OrdersController;

  beforeEach(() => {
    database = {
      findProduct: jest.fn(),
      createOrder: jest.fn(),
      findOrder: jest.fn(),
      listOrders: jest.fn(),
    };
    controller = new OrdersController(database as unknown as DatabaseService);
  });

  it.each([1, 2_147_483_647])('accepts the quantity boundary %i for an existing product', async (quantity) => {
    const order = { id, productId, quantity };
    database.findProduct.mockResolvedValue({ id: productId, name: 'Product', category: 'Category' });
    database.createOrder.mockResolvedValue(order);

    await expect(controller.create({ productId, quantity })).resolves.toEqual(order);
    expect(database.findProduct).toHaveBeenCalledTimes(1);
    expect(database.findProduct).toHaveBeenCalledWith(productId);
    expect(database.createOrder).toHaveBeenCalledTimes(1);
    expect(database.createOrder).toHaveBeenCalledWith(productId, quantity);
  });

  const invalidInputs: unknown[] = [
    null,
    [],
    {},
    { productId },
    { productId, quantity: 1, status: 'pending' },
    { productId: 'not-a-uuid', quantity: 1 },
    { productId: 1, quantity: 1 },
    ...[-1, 0, 1.5, 2_147_483_648, '2'].map((quantity) => ({ productId, quantity })),
  ];

  it.each(invalidInputs.map((body) => ({ body })))('rejects invalid order input %# before lookup or persistence', async ({ body }) => {
    await expect(controller.create(body)).rejects.toThrow(BadRequestException);
    for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
  });

  it('does not create an order when its valid product UUID is absent', async () => {
    database.findProduct.mockResolvedValue(undefined);

    await expect(controller.create({ productId, quantity: 1 })).rejects.toThrow(NotFoundException);
    expect(database.findProduct).toHaveBeenCalledTimes(1);
    expect(database.findProduct).toHaveBeenCalledWith(productId);
    expect(database.createOrder).not.toHaveBeenCalled();
    expect(database.findOrder).not.toHaveBeenCalled();
    expect(database.listOrders).not.toHaveBeenCalled();
  });

  it('rejects a malformed order UUID before lookup', async () => {
    await expect(controller.get('not-a-uuid')).rejects.toThrow(BadRequestException);
    for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
  });
});
