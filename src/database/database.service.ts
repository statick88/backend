import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Pool } from 'pg';

import { resolveDatabaseUrl } from '../config/database';
import type { Distribution, DistributionStatus } from '../distributions/distribution';
import type { Order } from '../orders/order';
import type { Product, ProductChanges } from '../products/product';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly pool = new Pool({
    connectionString: resolveDatabaseUrl(process.env.DATABASE_URL),
    connectionTimeoutMillis: 3_000,
    query_timeout: 3_000,
  });
  private schemaInitialization: Promise<void> | undefined;

  constructor() {
    this.pool.on('error', () => undefined);
  }

  async onModuleInit(): Promise<void> {
    try {
      await this.initializeSchema();
    } catch {
      // Keep the health endpoint available to report database readiness.
    }
  }

  async isReady(): Promise<boolean> {
    try {
      await this.initializeSchema();
      await this.pool.query('SELECT 1');
      return true;
    } catch {
      return false;
    }
  }

  async createProduct(name: string, category: string): Promise<Product> {
    await this.initializeSchema();
    const result = await this.pool.query<Product>(
      'INSERT INTO products (id, name, category) VALUES ($1, $2, $3) RETURNING id, name, category',
      [randomUUID(), name, category],
    );
    return result.rows[0];
  }

  async listProducts(): Promise<Product[]> {
    await this.initializeSchema();
    const result = await this.pool.query<Product>('SELECT id, name, category FROM products ORDER BY name, id').catch(() => {
      throw new Error('Database query failed');
    });
    return result.rows;
  }

  async findProduct(id: string): Promise<Product | undefined> {
    await this.initializeSchema();
    const result = await this.pool.query<Product>('SELECT id, name, category FROM products WHERE id = $1', [id]);
    return result.rows[0];
  }

  async updateProduct(id: string, changes: ProductChanges): Promise<Product | undefined> {
    await this.initializeSchema();
    const assignments: string[] = [];
    const values: string[] = [id];

    if (changes.name !== undefined) {
      assignments.push(`name = $${values.length + 1}`);
      values.push(changes.name);
    }
    if (changes.category !== undefined) {
      assignments.push(`category = $${values.length + 1}`);
      values.push(changes.category);
    }

    const result = await this.pool.query<Product>(
      `UPDATE products SET ${assignments.join(', ')} WHERE id = $1 RETURNING id, name, category`,
      values,
    );
    return result.rows[0];
  }

  async createOrder(productId: string, quantity: number): Promise<Order> {
    await this.initializeSchema();
    const result = await this.pool.query<Order>(
      'INSERT INTO orders (id, product_id, quantity) VALUES ($1, $2, $3) RETURNING id, product_id AS "productId", quantity',
      [randomUUID(), productId, quantity],
    );
    return result.rows[0];
  }

  async listOrders(): Promise<Order[]> {
    await this.initializeSchema();
    const result = await this.pool.query<Order>('SELECT id, product_id AS "productId", quantity FROM orders ORDER BY id');
    return result.rows;
  }

  async findOrder(id: string): Promise<Order | undefined> {
    await this.initializeSchema();
    const result = await this.pool.query<Order>(
      'SELECT id, product_id AS "productId", quantity FROM orders WHERE id = $1',
      [id],
    );
    return result.rows[0];
  }

  async createDistribution(orderId: string): Promise<Distribution> {
    await this.initializeSchema();
    const result = await this.pool.query<Distribution>(
      'INSERT INTO distributions (id, order_id, status) VALUES ($1, $2, $3) RETURNING id, order_id AS "orderId", status',
      [randomUUID(), orderId, 'pending'],
    );
    return result.rows[0];
  }

  async listDistributions(): Promise<Distribution[]> {
    await this.initializeSchema();
    const result = await this.pool.query<Distribution>(
      'SELECT id, order_id AS "orderId", status FROM distributions ORDER BY id',
    );
    return result.rows;
  }

  async findDistribution(id: string): Promise<Distribution | undefined> {
    await this.initializeSchema();
    const result = await this.pool.query<Distribution>(
      'SELECT id, order_id AS "orderId", status FROM distributions WHERE id = $1',
      [id],
    );
    return result.rows[0];
  }

  async updateDistribution(id: string, status: DistributionStatus): Promise<Distribution | undefined> {
    await this.initializeSchema();
    const result = await this.pool.query<Distribution>(
      `UPDATE distributions
       SET status = $2
       WHERE id = $1
         AND ((status = 'pending' AND $2 = 'in_transit') OR (status = 'in_transit' AND $2 = 'delivered'))
       RETURNING id, order_id AS "orderId", status`,
      [id, status],
    );
    return result.rows[0];
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }

  private async initializeSchema(): Promise<void> {
    if (this.schemaInitialization === undefined) {
      this.schemaInitialization = this.createSchema().catch((error: unknown) => {
        this.schemaInitialization = undefined;
        throw error;
      });
    }

    await this.schemaInitialization;
  }

  private async createSchema(): Promise<void> {
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id UUID PRIMARY KEY,
        name VARCHAR(160) NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 160),
        category VARCHAR(80) NOT NULL CHECK (char_length(btrim(category)) BETWEEN 1 AND 80)
      )
    `);
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id UUID PRIMARY KEY,
        product_id UUID NOT NULL REFERENCES products(id),
        quantity INTEGER NOT NULL CHECK (quantity > 0)
      )
    `);
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS distributions (
        id UUID PRIMARY KEY,
        order_id UUID NOT NULL REFERENCES orders(id),
        status VARCHAR(20) NOT NULL CHECK (status IN ('pending', 'in_transit', 'delivered'))
      )
    `);
  }
}
