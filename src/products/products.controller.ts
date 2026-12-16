import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';

import { RequiresAccess } from '../auth/access-policy';
import { DatabaseService } from '../database/database.service';
import type { Product, ProductChanges } from './product';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PRODUCT_FIELDS = ['name', 'category'] as const;

type ProductField = (typeof PRODUCT_FIELDS)[number];
type ProductInput = Record<ProductField, string>;

function badRequest(): never {
  throw new BadRequestException();
}

function validateId(id: string): void {
  if (!UUID_PATTERN.test(id)) {
    badRequest();
  }
}

function validateObject(body: unknown): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return badRequest();
  }

  return body as Record<string, unknown>;
}

function validateFields(body: Record<string, unknown>, required: readonly ProductField[]): ProductChanges {
  const keys = Object.keys(body);
  if (keys.length === 0 || keys.some((key) => !PRODUCT_FIELDS.includes(key as ProductField))) {
    return badRequest();
  }

  if (required.some((field) => !(field in body))) {
    return badRequest();
  }

  const changes: ProductChanges = {};
  for (const field of PRODUCT_FIELDS) {
    const value = body[field];
    if (value === undefined) {
      continue;
    }

    if (typeof value !== 'string') {
      return badRequest();
    }

    const trimmed = value.trim();
    const codePointLength = Array.from(trimmed).length;
    const maximumLength = field === 'name' ? 160 : 80;
    if (codePointLength === 0 || codePointLength > maximumLength) {
      return badRequest();
    }

    changes[field] = trimmed;
  }

  return changes;
}

@Controller('api/products')
export class ProductsController {
  constructor(private readonly database: DatabaseService) {}

  @Post()
  @RequiresAccess('write')
  async create(@Body() body: unknown): Promise<Product> {
    const changes = validateFields(validateObject(body), PRODUCT_FIELDS) as ProductInput;
    return this.database.createProduct(changes.name, changes.category);
  }

  @Get()
  @RequiresAccess('query')
  async list(): Promise<{ products: Product[] }> {
    return { products: await this.database.listProducts() };
  }

  @Get(':id')
  @RequiresAccess('query')
  async get(@Param('id') id: string): Promise<Product> {
    validateId(id);
    const product = await this.database.findProduct(id);
    if (product === undefined) {
      throw new NotFoundException();
    }

    return product;
  }

  @Patch(':id')
  @RequiresAccess('write')
  async update(@Param('id') id: string, @Body() body: unknown): Promise<Product> {
    validateId(id);
    const changes = validateFields(validateObject(body), []);
    const product = await this.database.updateProduct(id, changes);
    if (product === undefined) {
      throw new NotFoundException();
    }

    return product;
  }
}
