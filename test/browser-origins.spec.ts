import { resolveBrowserOrigins } from '../src/config/browser-origins';

describe('Optional exact browser origins', () => {
  it.each([undefined, '[]'])('disables CORS for %s', (value) => {
    expect(resolveBrowserOrigins({ BROWSER_ALLOWED_ORIGINS: value })).toStrictEqual([]);
  });

  it('returns only the explicitly configured canonical origins', () => {
    const origins = ['https://ui.example.test', 'http://localhost:4200', 'http://127.0.0.1:4201'];
    expect(resolveBrowserOrigins({ BROWSER_ALLOWED_ORIGINS: JSON.stringify(origins) })).toStrictEqual(origins);
  });

  it.each([
    '', 'SYNTHETIC_PRIVATE_CONFIGURATION', 'null', '{}', '["null"]', '[null]', '[1]',
    '["*"]', '["https://*.example.test"]', '["ftp://ui.example.test"]',
    '["https://user:pass@ui.example.test"]', '["https://ui.example.test/path"]',
    '["https://ui.example.test/"]', '["https://ui.example.test?q=1"]',
    '["https://ui.example.test#fragment"]', '[" https://ui.example.test"]',
  ])('rejects invalid supplied configuration without retaining values: %s', (value) => {
    let error: unknown;
    try {
      resolveBrowserOrigins({ BROWSER_ALLOWED_ORIGINS: value });
    } catch (caught) {
      error = caught;
    }
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toBe('Browser origin configuration is invalid');
    expect((error as Error & { cause?: unknown }).cause).toBeUndefined();
  });
});
