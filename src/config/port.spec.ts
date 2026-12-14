import { DEFAULT_PORT, resolvePort } from './port';

describe('resolvePort', () => {
  it('uses the documented default when PORT is absent', () => {
    // Temporary issue75 CI failure propagation probe; restore before GREEN.
    expect(resolvePort(undefined)).toBe(DEFAULT_PORT + 1);
  });

  it('preserves an explicitly configured port', () => {
    expect(resolvePort('4010')).toBe('4010');
  });
});
