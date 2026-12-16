import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';

import { RequiresAccess } from '../auth/access-policy';
import { DatabaseService } from '../database/database.service';
import { DISTRIBUTION_STATUSES, type Distribution, type DistributionStatus } from './distribution';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CREATE_FIELDS = ['orderId'] as const;
const UPDATE_FIELDS = ['status'] as const;

type CreateDistributionInput = {
  orderId: string;
};

type UpdateDistributionInput = {
  status: DistributionStatus;
};

function badRequest(): never {
  throw new BadRequestException();
}

function validateId(id: string): void {
  if (!UUID_PATTERN.test(id)) {
    badRequest();
  }
}

function validateFields(body: unknown, fields: readonly string[]): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return badRequest();
  }

  const input = body as Record<string, unknown>;
  const keys = Object.keys(input);
  if (keys.length !== fields.length || keys.some((key) => !fields.includes(key))) {
    return badRequest();
  }

  return input;
}

function validateCreate(body: unknown): CreateDistributionInput {
  const input = validateFields(body, CREATE_FIELDS);
  if (typeof input.orderId !== 'string') {
    return badRequest();
  }
  validateId(input.orderId);

  return { orderId: input.orderId };
}

function validateUpdate(body: unknown): UpdateDistributionInput {
  const input = validateFields(body, UPDATE_FIELDS);
  if (typeof input.status !== 'string' || !DISTRIBUTION_STATUSES.includes(input.status as DistributionStatus)) {
    return badRequest();
  }

  return { status: input.status as DistributionStatus };
}

function isForwardTransition(current: DistributionStatus, next: DistributionStatus): boolean {
  return (current === 'pending' && next === 'in_transit') || (current === 'in_transit' && next === 'delivered');
}

@Controller('api/distributions')
export class DistributionsController {
  constructor(private readonly database: DatabaseService) {}

  @Post()
  @RequiresAccess('write')
  async create(@Body() body: unknown): Promise<Distribution> {
    const input = validateCreate(body);
    if ((await this.database.findOrder(input.orderId)) === undefined) {
      throw new NotFoundException();
    }

    return this.database.createDistribution(input.orderId);
  }

  @Get()
  @RequiresAccess('query')
  async list(): Promise<{ distributions: Distribution[] }> {
    return { distributions: await this.database.listDistributions() };
  }

  @Get(':id')
  @RequiresAccess('query')
  async get(@Param('id') id: string): Promise<Distribution> {
    validateId(id);
    const distribution = await this.database.findDistribution(id);
    if (distribution === undefined) {
      throw new NotFoundException();
    }

    return distribution;
  }

  @Patch(':id')
  @RequiresAccess('write')
  async update(@Param('id') id: string, @Body() body: unknown): Promise<Distribution> {
    validateId(id);
    const input = validateUpdate(body);
    const distribution = await this.database.findDistribution(id);
    if (distribution === undefined) {
      throw new NotFoundException();
    }
    if (!isForwardTransition(distribution.status, input.status)) {
      badRequest();
    }

    const updated = await this.database.updateDistribution(id, input.status);
    if (updated !== undefined) {
      return updated;
    }
    if ((await this.database.findDistribution(id)) === undefined) {
      throw new NotFoundException();
    }

    return badRequest();
  }
}
