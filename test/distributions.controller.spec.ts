import { BadRequestException } from '@nestjs/common';

import type { DatabaseService } from '../src/database/database.service';
import type { DistributionStatus } from '../src/distributions/distribution';
import { DistributionsController } from '../src/distributions/distributions.controller';

describe('DistributionsController unit rules', () => {
  const id = '11111111-1111-4111-8111-111111111111';
  const orderId = '22222222-2222-4222-8222-222222222222';
  let database: {
    findOrder: jest.Mock;
    createDistribution: jest.Mock;
    findDistribution: jest.Mock;
    updateDistribution: jest.Mock;
    listDistributions: jest.Mock;
  };
  let controller: DistributionsController;

  beforeEach(() => {
    database = {
      findOrder: jest.fn(),
      createDistribution: jest.fn(),
      findDistribution: jest.fn(),
      updateDistribution: jest.fn(),
      listDistributions: jest.fn(),
    };
    controller = new DistributionsController(database as unknown as DatabaseService);
  });

  it('delegates creation for an existing order and returns the pending result', async () => {
    const distribution = { id, orderId, status: 'pending' };
    database.findOrder.mockResolvedValue({ id: orderId, productId: id, quantity: 1 });
    database.createDistribution.mockResolvedValue(distribution);

    await expect(controller.create({ orderId })).resolves.toEqual(distribution);
    expect(database.findOrder).toHaveBeenCalledWith(orderId);
    expect(database.createDistribution).toHaveBeenCalledTimes(1);
    expect(database.createDistribution).toHaveBeenCalledWith(orderId);
  });

  it.each<[DistributionStatus, DistributionStatus]>([
    ['pending', 'in_transit'],
    ['in_transit', 'delivered'],
  ])('allows the forward transition %s → %s', async (current, next) => {
    const updated = { id, orderId, status: next };
    database.findDistribution.mockResolvedValue({ id, orderId, status: current });
    database.updateDistribution.mockResolvedValue(updated);

    await expect(controller.update(id, { status: next })).resolves.toEqual(updated);
    expect(database.findDistribution).toHaveBeenCalledTimes(1);
    expect(database.findDistribution).toHaveBeenCalledWith(id);
    expect(database.updateDistribution).toHaveBeenCalledTimes(1);
    expect(database.updateDistribution).toHaveBeenCalledWith(id, next);
  });

  it.each<[DistributionStatus, DistributionStatus]>([
    ['pending', 'pending'],
    ['pending', 'delivered'],
    ['in_transit', 'pending'],
    ['in_transit', 'in_transit'],
    ['delivered', 'pending'],
    ['delivered', 'in_transit'],
    ['delivered', 'delivered'],
  ])('rejects the non-forward transition %s → %s without updating', async (current, next) => {
    database.findDistribution.mockResolvedValue({ id, orderId, status: current });

    await expect(controller.update(id, { status: next })).rejects.toThrow(BadRequestException);
    expect(database.findDistribution).toHaveBeenCalledTimes(1);
    expect(database.findDistribution).toHaveBeenCalledWith(id);
    expect(database.updateDistribution).not.toHaveBeenCalled();
    expect(database.createDistribution).not.toHaveBeenCalled();
    expect(database.findOrder).not.toHaveBeenCalled();
    expect(database.listDistributions).not.toHaveBeenCalled();
  });

  const invalidInputs: unknown[] = [null, [], {}, { orderId: 'not-a-uuid' }, { orderId, status: 'pending' }];
  it.each(invalidInputs.map((body) => ({ body })))('rejects invalid creation input %# before lookup or persistence', async ({ body }) => {
    await expect(controller.create(body)).rejects.toThrow(BadRequestException);
    for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
  });

  it.each([{}, { status: 'unknown' }, { status: 'in_transit', carrier: 'unsupported' }])(
    'rejects invalid update fields %# before reading or writing a distribution',
    async (body) => {
      await expect(controller.update(id, body)).rejects.toThrow(BadRequestException);
      for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
    },
  );

  it('rejects a malformed distribution UUID before lookup', async () => {
    await expect(controller.get('not-a-uuid')).rejects.toThrow(BadRequestException);
    for (const method of Object.values(database)) expect(method).not.toHaveBeenCalled();
  });
});
