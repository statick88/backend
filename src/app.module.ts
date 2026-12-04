import { Module } from '@nestjs/common';

import { ApprovedIndicatorsModule } from './approved-indicators/approved-indicators.module';
import { AppController } from './app.controller';

@Module({
  imports: [ApprovedIndicatorsModule],
  controllers: [AppController],
})
export class AppModule {}
