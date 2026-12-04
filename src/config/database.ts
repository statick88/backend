export function resolveDatabaseUrl(value: string | undefined): string {
  if (value === undefined || value.length === 0) {
    throw new Error('DATABASE_URL is required');
  }

  if (!value.startsWith('postgresql://')) {
    throw new Error('DATABASE_URL must use the postgresql protocol');
  }

  return value;
}
