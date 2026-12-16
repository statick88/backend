import { SetMetadata } from '@nestjs/common';

export type AccessEffect = 'query' | 'write';
export const ACCESS_EFFECT = Symbol('ACCESS_EFFECT');
export const PUBLIC_HEALTH = Symbol('PUBLIC_HEALTH');

export const RequiresAccess = (effect: AccessEffect) => SetMetadata(ACCESS_EFFECT, effect);
export const PublicHealth = () => SetMetadata(PUBLIC_HEALTH, true);
