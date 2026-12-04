import { Module } from '@nestjs/common';

import { ApprovedIndicatorsController } from './approved-indicators.controller';
import { ApprovedIndicatorsService } from './approved-indicators.service';

@Module({
  controllers: [ApprovedIndicatorsController],
  providers: [ApprovedIndicatorsService],
})
export class ApprovedIndicatorsModule {}
