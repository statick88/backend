import type { AccessEffect } from './access-policy';
import type { AuthRole } from './auth.config';

export interface AuthContext {
  readonly capabilities: readonly AccessEffect[];
}

export interface AuthContextRequest {
  authContext?: AuthContext;
}

export function createAuthContext(role: AuthRole): AuthContext {
  const capabilities: AccessEffect[] = role === 'admin' ? ['query', 'write'] : ['query'];
  return Object.freeze({ capabilities: Object.freeze(capabilities) });
}
