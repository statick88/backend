import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Pool } from 'pg';

import { resolveDatabaseUrl } from '../config/database';
import type { Product, ProductChanges } from '../products/product';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly pool = new Pool({
    connectionString: resolveDatabaseUrl(process.env.DATABASE_URL),
    connectionTimeoutMillis: 3_000,
    query_timeout: 3_000,
  });
  private productSchemaInitialization: Promise<void> | undefined;

  constructor() {
    this.pool.on('error', () => undefined);
  }

  async onModuleInit(): Promise<void> {
    try {
      await this.initializeProductSchema();
    } catch {
      // Keep the health endpoint available to report database readiness.
    }
  }

  async isReady(): Promise<boolean> {
    try {
      await this.initializeProductSchema();
      await this.pool.query('SELECT 1');
      return true;
    } catch {
      return false;
    }
  }

  async createProduct(name: string, category: string): Promise<Product> {
    await this.initializeProductSchema();
    const result = await this.pool.query<Product>(
      'INSERT INTO products (id, name, category) VALUES ($1, $2, $3) RETURNING id, name, category',
      [randomUUID(), name, category],
    );
    return result.rows[0];
  }

  async listProducts(): Promise<Product[]> {
    await this.initializeProductSchema();
    const result = await this.pool.query<Product>('SELECT id, name, category FROM products ORDER BY name, id');
    return result.rows;
  }

  async findProduct(id: string): Promise<Product | undefined> {
    await this.initializeProductSchema();
    const result = await this.pool.query<Product>('SELECT id, name, category FROM products WHERE id = $1', [id]);
    return result.rows[0];
  }

  async updateProduct(id: string, changes: ProductChanges): Promise<Product | undefined> {
    await this.initializeProductSchema();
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

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }

  private async initializeProductSchema(): Promise<void> {
    if (this.productSchemaInitialization === undefined) {
      this.productSchemaInitialization = this.pool
        .query(`
          CREATE TABLE IF NOT EXISTS products (
            id UUID PRIMARY KEY,
            name VARCHAR(160) NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 160),
            category VARCHAR(80) NOT NULL CHECK (char_length(btrim(category)) BETWEEN 1 AND 80)
          )
        `)
        .then(() => undefined)
        .catch((error: unknown) => {
          this.productSchemaInitialization = undefined;
          throw error;
        });
    }

    await this.productSchemaInitialization;
  }
}
