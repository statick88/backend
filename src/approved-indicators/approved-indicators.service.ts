import { Injectable } from '@nestjs/common';

export interface ApprovedIndicatorsResponse {
  readonly indicators: readonly [];
}

@Injectable()
export class ApprovedIndicatorsService {
  list(): ApprovedIndicatorsResponse {
    return { indicators: [] };
  }
}
