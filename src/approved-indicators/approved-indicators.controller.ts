import { Controller, Get } from '@nestjs/common';

import {
  ApprovedIndicatorsResponse,
  ApprovedIndicatorsService,
} from './approved-indicators.service';

@Controller('api/analytics/approved-indicators')
export class ApprovedIndicatorsController {
  constructor(private readonly approvedIndicators: ApprovedIndicatorsService) {}

  @Get()
  list(): ApprovedIndicatorsResponse {
    return this.approvedIndicators.list();
  }
}
