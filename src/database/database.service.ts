import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

import { resolveDatabaseUrl } from '../config/database';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly pool = new Pool({
    connectionString: resolveDatabaseUrl(process.env.DATABASE_URL),
    connectionTimeoutMillis: 3_000,
    query_timeout: 3_000,
  });

  constructor() {
    this.pool.on('error', () => undefined);
  }

  async isReady(): Promise<boolean> {
    try {
      await this.pool.query('SELECT 1');
      return true;
    } catch {
      return false;
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
