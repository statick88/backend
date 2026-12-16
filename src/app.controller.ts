import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';

import { PublicHealth } from './auth/access-policy';
import { DatabaseService } from './database/database.service';

@Controller()
export class AppController {
  constructor(private readonly database: DatabaseService) {}

  @Get('health')
  @PublicHealth()
  async health(): Promise<{ status: 'ok' }> {
    if (!(await this.database.isReady())) {
      throw new ServiceUnavailableException({ status: 'unavailable' });
    }

    return { status: 'ok' };
  }
}
