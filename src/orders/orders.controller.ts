import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';

import { RequiresAccess } from '../auth/access-policy';
import { DatabaseService } from '../database/database.service';
import type { Order } from './order';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ORDER_FIELDS = ['productId', 'quantity'] as const;
const MAX_QUANTITY = 2_147_483_647;

type OrderInput = {
  productId: string;
  quantity: number;
};

function badRequest(): never {
  throw new BadRequestException();
}

function validateId(id: string): void {
  if (!UUID_PATTERN.test(id)) {
    badRequest();
  }
}

function validateOrder(body: unknown): OrderInput {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return badRequest();
  }

  const input = body as Record<string, unknown>;
  const keys = Object.keys(input);
  if (keys.length !== ORDER_FIELDS.length || keys.some((key) => !ORDER_FIELDS.includes(key as (typeof ORDER_FIELDS)[number]))) {
    return badRequest();
  }

  if (typeof input.productId !== 'string') {
    return badRequest();
  }
  validateId(input.productId);

  if (
    typeof input.quantity !== 'number' ||
    !Number.isInteger(input.quantity) ||
    input.quantity <= 0 ||
    input.quantity > MAX_QUANTITY
  ) {
    return badRequest();
  }

  return { productId: input.productId, quantity: input.quantity };
}

@Controller('api/orders')
export class OrdersController {
  constructor(private readonly database: DatabaseService) {}

  @Post()
  @RequiresAccess('write')
  async create(@Body() body: unknown): Promise<Order> {
    const order = validateOrder(body);
    if ((await this.database.findProduct(order.productId)) === undefined) {
      throw new NotFoundException();
    }

    return this.database.createOrder(order.productId, order.quantity);
  }

  @Get()
  @RequiresAccess('query')
  async list(): Promise<{ orders: Order[] }> {
    return { orders: await this.database.listOrders() };
  }

  @Get(':id')
  @RequiresAccess('query')
  async get(@Param('id') id: string): Promise<Order> {
    validateId(id);
    const order = await this.database.findOrder(id);
    if (order === undefined) {
      throw new NotFoundException();
    }

    return order;
  }
}
