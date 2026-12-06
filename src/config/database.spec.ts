import { resolveDatabaseUrl } from './database';

describe('resolveDatabaseUrl', () => {
  it('rejects missing database configuration', () => {
    expect(() => resolveDatabaseUrl(undefined)).toThrow('DATABASE_URL is required');
  });

  it('rejects an empty database configuration', () => {
    expect(() => resolveDatabaseUrl('')).toThrow('DATABASE_URL is required');
  });

  it('accepts a PostgreSQL connection URL', () => {
    expect(resolveDatabaseUrl('postgresql://postgres@postgres:5432/backend')).toBe(
      'postgresql://postgres@postgres:5432/backend',
    );
  });

  it('rejects non-PostgreSQL connection URLs', () => {
    expect(() => resolveDatabaseUrl('mysql://database')).toThrow(
      'DATABASE_URL must use the postgresql protocol',
    );
  });
});
