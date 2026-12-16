const configurationError = 'Browser origin configuration is invalid';

export function resolveBrowserOrigins(environment: NodeJS.ProcessEnv): readonly string[] {
  const raw = environment.BROWSER_ALLOWED_ORIGINS;
  if (raw === undefined) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error(configurationError);
    }
    const origins: string[] = [];
    for (const value of parsed as unknown[]) {
      if (typeof value !== 'string' || value.includes('*')) {
        throw new Error(configurationError);
      }
      const url = new URL(value);
      if ((url.protocol !== 'http:' && url.protocol !== 'https:') || value !== url.origin) {
        throw new Error(configurationError);
      }
      origins.push(value);
    }
    return Object.freeze(origins);
  } catch {
    // Do not retain parser errors, supplied origins, userinfo or upstream causes.
    throw new Error(configurationError);
  }
}
