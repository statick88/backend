export const DISTRIBUTION_STATUSES = ['pending', 'in_transit', 'delivered'] as const;

export type DistributionStatus = (typeof DISTRIBUTION_STATUSES)[number];

export interface Distribution {
  id: string;
  orderId: string;
  status: DistributionStatus;
}
