export type AuthRole = 'admin' | 'collaborator';

export interface AuthConfig {
  readonly audience: string;
  readonly accounts: ReadonlyMap<string, AuthRole>;
}

export const AUTH_CONFIG = Symbol('AUTH_CONFIG');
const configurationError = 'Authentication configuration is required and must be valid';

export function resolveAuthConfig(environment: NodeJS.ProcessEnv): AuthConfig {
  try {
    const audience = environment.GOOGLE_CLIENT_ID;
    if (!audience || audience.trim() !== audience) {
      throw new Error(configurationError);
    }

    const parsed: unknown = JSON.parse(environment.AUTH_AUTHORIZED_ACCOUNTS ?? '');
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(configurationError);
    }

    const entries = Object.entries(parsed as Record<string, unknown>);
    if (entries.length === 0) {
      throw new Error(configurationError);
    }

    const accounts = new Map<string, AuthRole>();
    for (const [subject, role] of entries) {
      if (!subject || subject.trim() !== subject || (role !== 'admin' && role !== 'collaborator')) {
        throw new Error(configurationError);
      }
      accounts.set(subject, role);
    }

    return { audience, accounts };
  } catch {
    // Never retain JSON/parser errors containing private configuration values.
    throw new Error(configurationError);
  }
}
