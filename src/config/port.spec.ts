import { DEFAULT_PORT, resolvePort } from './port';

describe('resolvePort', () => {
  it('uses the documented default when PORT is absent', () => {
    expect(resolvePort(undefined)).toBe(DEFAULT_PORT);
  });

  it('preserves an explicitly configured port', () => {
    expect(resolvePort('4010')).toBe('4010');
  });
});
